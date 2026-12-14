import "server-only";
import { advancePaid, cancelPhase, CANCEL_POLICY, takeoverError, type Cancellation } from "@/lib/cancellation";
import type { Lot, Preorder } from "@/lib/domain";
import { GEO_POLICY } from "@/lib/geo-eligibility";
import { orderPens } from "@/lib/order-pens";
import { site } from "@/lib/site";
import { freezeContract } from "./contract";
import { store } from "./db/store";
import { geoForLot, geoRecord } from "./geo-eligibility";
import { notifyAdmins, notifyFarm, notifyOrderEvent } from "./notifications";
import { lotRepository } from "./repositories/catalog";
import { preorderRepository } from "./repositories/preorders";
import { processWaitingPreorders } from "./allocation";
import { releaseSeats, reserveSeats } from "./seats";

/**
 * Anularea comenzii după decizia fondatorului (13.12.2026), vezi lib/cancellation.ts. ECORATE nu mișcă bani: avansul
 * stă în contul gospodăriei; aici se înregistrează doar ce i se datorează clientului („de-rambursat” / „pierdut”), iar
 * gospodăria e anunțată.
 */
export async function cancelContext(p: Preorder) {
  const lot = p.lotCode ? await lotRepository.byCode(p.lotCode, { all: true }) : null;
  const pens = lot ? orderPens(p, lot, await preorderRepository.byLots([lot.code])) : [];
  return { lot, pens, phase: cancelPhase(p, lot, pens) };
}

const record = (outcome: Cancellation["outcome"], by: string, p: Preorder, takenBy?: string): Cancellation => ({
  at: new Date().toISOString(),
  outcome,
  by,
  policy: `${CANCEL_POLICY.id}@${CANCEL_POLICY.version}`,
  advance: outcome === "avans-pierdut" ? "pierdut" : advancePaid(p) ? "de-rambursat" : "nimic-de-returnat",
  ...(takenBy ? { takenBy } : {}),
});

async function finishCancel(p: Preorder, cancellation: Cancellation, extra: Partial<Preorder> = {}) {
  const updated = await preorderRepository.update(p.id, { status: "anulata", cancellation, ...extra });
  if (p.lotCode) await releaseSeats(p.lotCode, p.id);
  if (updated) await notifyOrderEvent(updated, "anulata");
  const lot = p.lotCode ? await lotRepository.byCode(p.lotCode, { all: true }) : null;
  if (lot) {
    const money = cancellation.advance === "de-rambursat" ? " Avansul primit se rambursează clientului, din contul gospodăriei." : cancellation.advance === "pierdut" ? " Avansul rămâne gospodăriei (anulare fără preluare, după intrarea în producție)." : "";
    await notifyFarm(lot.farmSlug, `Comandă anulată: ${p.number}`, `Comanda ${p.number} (${p.birds} pui, lotul ${lot.code}) a fost anulată.${money}\n${site.url}/cont/gospodar`).catch(() => undefined);
  }
  return updated;
}

/** Anulare liberă: înainte ca țarcul comenzii să intre în producție. */
export async function cancelFree(p: Preorder, by: string) {
  const { phase } = await cancelContext(p);
  if (phase !== "libera") throw new Error(phase === "inchisa" ? "Comanda nu mai poate fi anulată." : "Țarcul comenzii e deja în producție: poți cere anularea, care se face doar prin preluare.");
  const updated = await finishCancel(p, record("libera", by, p));
  if (p.lotCode) await processWaitingPreorders();
  return updated;
}

/** După intrarea în producție: clientul cere anularea; comanda rămâne activă până o preia cineva (sau până la sacrificare). */
export async function requestCancel(p: Preorder, by: string, reason?: string) {
  const { phase } = await cancelContext(p);
  if (phase !== "doar-preluare") throw new Error(phase === "libera" ? "Comanda se poate anula direct, gratuit." : "Comanda nu mai poate fi anulată.");
  if (p.cancelRequest?.status === "in-asteptare") return p;
  const updated = await preorderRepository.update(p.id, { cancelRequest: { at: new Date().toISOString(), by, status: "in-asteptare", ...(reason?.trim() ? { reason: reason.trim().slice(0, 500) } : {}) } });
  await notifyAdmins(`Cerere de anulare: ${p.number}`, `Clientul comenzii ${p.number} (${p.birds} pui, lotul ${p.lotCode}) cere anularea după intrarea țarcului în producție. Se anulează doar dacă o preia altă precomandă.\n${site.url}/admin/comenzi/${encodeURIComponent(p.number)}`);
  return updated;
}

export async function withdrawCancel(p: Preorder) {
  if (p.cancelRequest?.status !== "in-asteptare") return p;
  return preorderRepository.update(p.id, { cancelRequest: { ...p.cancelRequest, status: "retrasa", closedAt: new Date().toISOString() } });
}

/**
 * Preluarea: altă precomandă (fără lot) ia locurile comenzii cu cerere de anulare — același lot, același loc în țarcuri.
 * Comanda inițială se anulează, iar avansul ei devine „de rambursat” de gospodărie.
 */
export async function takeOver(originalId: string, takerNumber: string, by: string) {
  const res = await store.atomic(async () => {
    const original = await preorderRepository.byId(originalId);
    const taker = await preorderRepository.byNumber(takerNumber.trim());
    if (!original) throw new Error("Comanda nu există.");
    if (!taker) throw new Error(`Precomanda ${takerNumber} nu există.`);
    const err = takeoverError(original, taker);
    if (err) throw new Error(err);
    const lot = await lotRepository.byCode(original.lotCode!, { all: true });
    if (!lot) throw new Error("Lotul comenzii nu există.");
    const geo = await geoForLot(taker, lot);
    if (geo.status !== "eligibil") throw new Error(geo.status === "peste-limita" ? `Precomanda ${taker.number} e la ${geo.distanceKm} km de gospodărie (limita GEO-80 e ${GEO_POLICY.limitKm} km).` : `Distanța precomenzii ${taker.number} nu se poate verifica: ${geo.reason}.`);
    // Locurile trec direct de la o comandă la alta (fără să le ia între timp lista de așteptare). Comanda inițială se
    // anulează ÎNAINTE de mutarea locurilor: registrul se reconciliază cu precomenzile lotului, iar o comandă încă activă
    // și-ar păstra locurile. Totul e într-o singură tranzacție, deci un refuz anulează și anularea.
    const now = new Date().toISOString();
    const cancellation = record("preluata", by, original, taker.number);
    const cancelled = await preorderRepository.update(original.id, { status: "anulata", cancellation, takenOverBy: taker.number, cancelRequest: { ...original.cancelRequest!, status: "preluata", closedAt: now, takenBy: taker.number } });
    await releaseSeats(lot.code, original.id);
    if (!(await reserveSeats(lot.code, taker.id, taker.birds))) throw new Error(`Lotul ${lot.code} nu are locuri pentru ${taker.birds} pui.`);
    const takenTaker = await preorderRepository.update(taker.id, { lotCode: lot.code, status: "alocata-lot", geo: geoRecord(geo, lot.farmSlug), takeoverOf: original.number, seatAt: original.seatAt ?? original.createdAt });
    return { original: cancelled!, taker: takenTaker!, lot };
  });
  await notifyOrderEvent(res.original, "anulata");
  await notifyOrderEvent(res.taker, "alocata");
  await freezeContract(res.taker.id, { by, reason: "alocare", note: `preluare a comenzii ${res.original.number}` }).catch((e) => console.error("[puii-mei] contractul preluării", e));
  const money = res.original.cancellation?.advance === "de-rambursat" ? " Avansul primit de la clientul inițial se rambursează, din contul gospodăriei." : "";
  await notifyFarm(res.lot.farmSlug, `Comandă preluată: ${res.original.number} → ${res.taker.number}`, `Precomanda ${res.taker.number} a preluat locurile comenzii ${res.original.number} în lotul ${res.lot.code}.${money}\n${site.url}/cont/gospodar`).catch(() => undefined);
  if (res.original.birds > res.taker.birds) await processWaitingPreorders();
  return res;
}

/** Candidații la preluare: precomenzi active fără lot, cu cel mult atâția pui, în limita GEO-80 față de gospodărie. */
export async function takeoverCandidates(order: Preorder, lot: Lot, limit = 10) {
  const pool = (await preorderRepository.list())
    .filter((p) => p.id !== order.id && !p.lotCode && p.status !== "anulata" && p.status !== "livrata" && p.status !== "in-livrare" && p.birds <= order.birds)
    .sort((a, b) => b.birds - a.birds || a.createdAt.localeCompare(b.createdAt));
  const cache = new Map<string, unknown>();
  const out: Preorder[] = [];
  for (const p of pool) {
    if ((await geoForLot(p, lot, cache)).status === "eligibil") out.push(p);
    if (out.length >= limit) break;
  }
  return out;
}

/** La sacrificare, cererile neacoperite de o preluare se închid: comanda se anulează, avansul se pierde. */
export async function expireCancelRequests(now = new Date()) {
  const { slaughterDate } = await import("@/lib/delivery-address");
  const pending = (await preorderRepository.list()).filter((p) => p.cancelRequest?.status === "in-asteptare" && p.status !== "anulata" && p.lotCode);
  let expired = 0;
  for (const p of pending) {
    const lot = await lotRepository.byCode(p.lotCode!, { all: true });
    if (!lot || now.getTime() < slaughterDate(lot).getTime()) continue;
    await finishCancel(p, record("avans-pierdut", "Sistem (sacrificare fără preluare)", p), { cancelRequest: { ...p.cancelRequest!, status: "expirata", closedAt: now.toISOString() } });
    expired++;
  }
  return { pending: pending.length, expired };
}
