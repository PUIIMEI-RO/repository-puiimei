import "server-only";
import type { Lot, Preorder } from "@/lib/domain";
import { sellableBirds } from "@/lib/growth";
import { estimatePrice } from "@/lib/pricing";
import { site } from "@/lib/site";
import { notifyFarm, notifyOrderEvent } from "./notifications";
import { lotRepository, zoneRepository } from "./repositories/catalog";
import { deliverySettingsRepository } from "./repositories/settings";
import { preorderRepository } from "./repositories/preorders";
import { activeCart } from "@/lib/cart";
import { holdCart, releaseCart, releaseSeats, reserveSeats } from "./seats";
import { lotsForPreorder } from "@/lib/sandbox";
import { geoEligibleLots, geoForLot, geoRecord } from "./geo-eligibility";
import { freezeContract } from "./contract";
import type { GeoDecision } from "@/lib/geo-eligibility";

/**
 * Alocarea automată a precomenzilor (docs/plan-platforma.md §1b): clientul nu alege lotul;
 * comanda merge la primul loc disponibil în care încape întreagă. Dacă nu încape nicăieri,
 * clientul alege: împărțire în mai multe gospodării sau așteptare.
 */

/**
 * Loturile deschise în care poate intra precomanda `p`: doar din aceeași lume (reală sau simulare, src/lib/sandbox.ts)
 * și doar din gospodării eligibile GEO-80 (geodezic ≤ 80 km, fail closed — GC-09).
 */
async function openLots(p: Preorder): Promise<Lot[]> {
  return (await openLotsWithGeo(p)).lots;
}

async function openLotsWithGeo(p: Preorder) {
  const candidates = lotsForPreorder(await lotRepository.openForPreorder(), p).filter((l) => sellableBirds(l) > 0);
  return { candidates, ...(await geoEligibleLots(p, candidates)) };
}

async function assign(p: Preorder, lot: Lot) {
  // Decizia GEO-80 se recalculează și se înregistrează la momentul alocării (versiunea politicii inclusă).
  const geo = await geoForLot(p, lot);
  if (geo.status !== "eligibil") return null;
  const updated = await preorderRepository.update(p.id, {
    geo: geoRecord(geo, lot.farmSlug),
    lotCode: lot.code,
    status: "alocata-lot",
    allocation: { status: "alocata", at: new Date().toISOString() },
  });
  if (updated) {
    // C02: contractul se îngheață la alocare (gospodăria, lotul, prețul, avansul, adresa). O comandă care avea deja
    // contract cu ALTĂ gospodărie (lot eliberat, apoi alocare automată) primește o versiune nouă „realocare”, cu motivul
    // scris de sistem, iar clientul e anunțat explicit — nicio substituire silențioasă și nicio alocare blocată.
    const prevFarm = p.contractVersions?.at(-1)?.inputs.farm?.slug;
    const substitution = Boolean(prevFarm && prevFarm !== lot.farmSlug);
    const frozen = await freezeContract(updated.id, {
      by: "sistem (alocare automată)",
      reason: substitution ? "realocare" : "alocare",
      ...(substitution ? { note: "Alocare automată pe altă gospodărie: comanda era în așteptare după eliberarea lotului anterior." } : {}),
    });
    if (frozen && substitution) await notifyOrderEvent(updated, "contract-modificat", frozen.changes.join(", "));
    await notifyOrderEvent(updated, "alocata");
    await notifyFarm(lot.farmSlug, `Comandă nouă pe lotul ${lot.code}`, `Precomanda ${updated.number} (${updated.birds} pui) a fost alocată automat lotului ${lot.code}.\n${site.url}/cont/gospodar`);
  }
  return updated;
}

/**
 * Alocare cu rezervare atomică (CG-04): întâi se ocupă locurile în registrul lotului, apoi se scrie lotul pe
 * precomandă. Dacă între timp locurile au fost luate de altă cerere, întoarce null.
 */
async function tryAssign(p: Preorder, lot: Lot, opts: { fromHold?: string } = {}): Promise<Preorder | null> {
  if (!(await reserveSeats(lot.code, p.id, p.birds, opts))) return null;
  try {
    const updated = await assign(p, lot);
    if (!updated) await releaseSeats(lot.code, p.id);
    return updated;
  } catch (err) {
    await releaseSeats(lot.code, p.id);
    throw err;
  }
}

/**
 * Primul lot deschis în care încape toată comanda și în care rezervarea reușește. `raced` = a existat un lot în care
 * părea să încapă, dar locurile au fost luate între timp de alte cereri simultane.
 */
async function assignFirstFit(p: Preorder, lots: Lot[]): Promise<{ lot: Lot | null; raced: boolean }> {
  let raced = false;
  for (const l of lots.filter((x) => sellableBirds(x) >= p.birds)) {
    if (await tryAssign(p, l)) return { lot: l, raced: false };
    raced = true;
  }
  return { lot: null, raced };
}

/**
 * Când nu rămâne niciun lot eligibil, motivul GEO-80 se păstrează pe comandă (cea mai apropiată gospodărie sau
 * „nedeterminat”), ca Adminul să vadă de ce comanda nu s-a alocat. Fără loturi deschise deloc → nimic de înregistrat.
 */
function geoBlock(candidates: Lot[], decisions: Map<string, GeoDecision>): Partial<Preorder> {
  if (!candidates.length) return {};
  const best = candidates
    .map((l) => ({ l, d: decisions.get(l.code)! }))
    .sort((a, b) => (a.d.distanceKm ?? Infinity) - (b.d.distanceKm ?? Infinity))[0];
  return { geo: geoRecord(best.d, best.l.farmSlug) };
}

export type AllocationResult =
  | { kind: "alocata"; lot: Lot }
  | { kind: "alegere"; maxSingle: number; totalFree: number }
  | { kind: "asteapta" };

/** Alocă o precomandă nouă: întreagă în primul lot cu loc, altfel cere alegerea clientului. */
export async function allocateNewPreorder(p: Preorder): Promise<AllocationResult> {
  const fit = await assignFirstFit(p, await openLots(p));
  if (fit.lot) return { kind: "alocata", lot: fit.lot };
  const { lots, candidates, decisions } = await openLotsWithGeo(p);
  const totalFree = lots.reduce((s, l) => s + sellableBirds(l), 0);
  // Pierdută cursa pentru ultimele locuri: numărul de locuri afișat e deja depășit, deci comanda intră în așteptare
  // (primește automat locurile eliberate), nu la „alegere”.
  const status = totalFree > 0 && !fit.raced ? "alegere" : "asteapta";
  await preorderRepository.update(p.id, { allocation: { status, at: new Date().toISOString() }, ...(lots.length ? {} : geoBlock(candidates, decisions)) });
  if (status === "alegere") {
    await notifyOrderEvent(p, "alegere");
    return { kind: "alegere", maxSingle: Math.max(0, ...lots.map((l) => sellableBirds(l))), totalFree };
  }
  return { kind: "asteapta" };
}

/** Clientul alege să aștepte o gospodărie în care încape toată comanda. */
export async function chooseWait(p: Preorder) {
  if (p.lotCode || p.status === "anulata") return p;
  return preorderRepository.update(p.id, { allocation: { status: "asteapta", at: new Date().toISOString() } });
}

/** Planul de împărțire pe loturile eligibile (GEO-80), în ordine; ce nu încape rămâne în așteptare. */
async function splitPlan(p: Preorder): Promise<{ lot: Lot | null; birds: number }[]> {
  const lots = await openLots(p);
  let left = p.birds;
  const plan: { lot: Lot | null; birds: number }[] = [];
  for (const l of lots) {
    if (!left) break;
    const take = Math.min(left, sellableBirds(l));
    if (take > 0) {
      plan.push({ lot: l, birds: take });
      left -= take;
    }
  }
  if (left > 0) plan.push({ lot: null, birds: left });
  return plan;
}

export const cartIdOf = (p: Preorder) => `cos:${p.id}`;
const cartActive = (p: Preorder) => Boolean(activeCart(p));

/**
 * C02 (GC08-03): clientul cere împărțirea → coșul: propunerea pe gospodării, cu locurile ȚINUTE pe toate loturile (tot
 * sau nimic) cât timp confirmă. Două checkout-uri simultane nu pot depăși capacitatea; un coș expirat eliberează doar
 * locurile ținute, niciodată o comandă confirmată.
 */
export async function proposeSplit(p: Preorder): Promise<Preorder | null> {
  if (p.lotCode || p.status === "anulata" || p.allocation?.status === "impartita") return null;
  if (cartActive(p)) return p;
  for (let attempt = 0; attempt < 3; attempt++) {
    const plan = await splitPlan(p);
    const parts = plan.filter((x): x is { lot: Lot; birds: number } => x.lot !== null).map((x) => ({ lotCode: x.lot.code, farmSlug: x.lot.farmSlug, birds: x.birds }));
    if (!parts.length) return null;
    const held = await holdCart(cartIdOf(p), parts.map(({ lotCode, birds }) => ({ lotCode, birds })));
    if (!held.ok) continue; // alt checkout a luat locurile între timp: se recalculează planul
    const waitingBirds = plan.filter((x) => !x.lot).reduce((s2, x) => s2 + x.birds, 0);
    return preorderRepository.update(p.id, { cart: { id: cartIdOf(p), parts, waitingBirds, expiresAt: held.expiresAt, at: new Date().toISOString() } });
  }
  return null;
}

/** C02: clientul renunță la coș; locurile ținute se eliberează imediat. */
export async function cancelCart(p: Preorder) {
  if (!p.cart) return p;
  await releaseCart(p.cart.id, p.cart.parts.map((x) => x.lotCode));
  return preorderRepository.update(p.id, { cart: undefined });
}

/**
 * Clientul confirmă împărțirea: comanda se împarte pe loturi, în ordine. Fiecare parte e o precomandă separată
 * (gospodăria ei, plata ei, livrarea ei, contractul ei, linkul ei). Cu un coș activ, părțile folosesc exact locurile
 * ținute (GC08-03); cu coșul expirat, se încearcă din nou locurile libere, iar ce nu încape așteaptă.
 */
export async function splitPreorder(p: Preorder) {
  if (p.lotCode || p.status === "anulata" || p.allocation?.status === "impartita") return [];
  const cart = cartActive(p) ? p.cart! : null;
  const zone = await zoneRepository.byId(p.zoneId, { includeInactive: true });
  let plan: { lot: Lot | null; birds: number }[];
  if (cart) {
    const lots = await Promise.all(cart.parts.map((x) => lotRepository.byCode(x.lotCode)));
    plan = cart.parts.map((x, i) => ({ lot: lots[i], birds: x.birds }));
    if (cart.waitingBirds > 0) plan.push({ lot: null, birds: cart.waitingBirds });
  } else {
    if (p.cart) await cancelCart(p); // coș expirat: curățenie
    plan = await splitPlan(p);
  }
  const fromHold = cart ? { fromHold: cart.id } : {};
  if (plan.length < 2 && plan[0]?.lot) {
    const one = await tryAssign(p, plan[0].lot, fromHold);
    if (one) {
      await preorderRepository.update(p.id, { cart: undefined });
      return [p.number];
    }
    // Locurile au fost luate între timp de altă comandă: comanda așteaptă.
    await chooseWait(p);
    return [];
  }

  const parts: Preorder[] = [];
  for (const [i, part] of plan.entries()) {
    const base = {
      birds: part.birds,
      // Părțile păstrează prețul pe kg de la plasarea comenzii.
      estimate: estimatePrice(part.birds, zone, p.estimate.pricePerKg, (await deliverySettingsRepository.get()).freeDeliveryFrom),
      parentNumber: p.number,
    };
    let piece: Preorder | null;
    if (i === 0) {
      piece = await preorderRepository.update(p.id, { ...base, cart: undefined });
    } else {
      const created = await preorderRepository.create({
        customer: p.customer,
        birds: part.birds,
        lotCode: null,
        zoneId: p.zoneId,
        address: p.address,
        location: p.location,
        addressNote: p.addressNote,
        notes: p.notes,
        estimate: base.estimate,
        marketingConsent: p.marketingConsent,
        compensationDisclosure: p.compensationDisclosure,
      });
      piece = await preorderRepository.update(created.id, { parentNumber: p.number });
    }
    if (!piece) continue;
    // Hold-ul coșului e pe id-ul coșului, pe fiecare lot: partea îl consumă la rezervare.
    const placed = part.lot ? await tryAssign(piece, part.lot, fromHold) : null;
    if (placed) piece = placed;
    else piece = (await preorderRepository.update(piece.id, { allocation: { status: "asteapta", at: new Date().toISOString() } })) ?? piece;
    parts.push(piece);
  }
  // Comanda inițială ține lista părților (linkuri către fiecare).
  const first = parts[0];
  if (first) {
    await preorderRepository.update(first.id, {
      allocation: { ...(first.allocation ?? { status: "alocata", at: new Date().toISOString() }), parts: parts.map((x) => x.number) },
    });
  }
  return parts.map((x) => x.number);
}

/** Comenzile în așteptare primesc loc când apare unul suficient (lot nou, aprobat, anulări). */
export async function processWaitingPreorders() {
  const waiting = (await preorderRepository.list())
    .filter((p) => !p.lotCode && p.status !== "anulata" && p.allocation?.status === "asteapta")
    .sort((a, b) => a.createdAt.localeCompare(b.createdAt));
  for (const p of waiting) await assignFirstFit(p, await openLots(p));
}
