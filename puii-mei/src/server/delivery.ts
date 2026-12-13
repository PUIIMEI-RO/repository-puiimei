import "server-only";
import { assertNotRestricted } from "./incidents";
import { canManageFarmVia } from "./corridor";
import { todayRo } from "@/lib/today-ro";
import { randomUUID } from "node:crypto";
import { headers } from "next/headers";
import type { GeoPoint, Parcel, Tour, User } from "@/lib/domain";
import { DELIVERY, PHOTO_SIDES, tempOk } from "@/lib/delivery";
import { availabilityDate } from "@/lib/lots";
import { toGrams } from "@/lib/economy-v2";
import { optimizeOrder } from "@/lib/route";
import { hashPassword, verifyPassword } from "./password";
import { farmRepository, lotRepository } from "./repositories/catalog";
import { preorderRepository } from "./repositories/preorders";
import { eventRepository, newPin, newToken, parcelRepository, tourRepository } from "./repositories/delivery";
import { sendEmail } from "./email";
import { notifyAdmins, notifyFarm, notifyOrderEvent } from "./notifications";
import { site } from "@/lib/site";
import { store } from "./db/store";
import { safeEqual } from "./session-token";
import { validFix } from "@/lib/gps-log";
import { evaluateProblem, evaluateStop, handoverBlocked, incidentKindLabels, resolveIncident, temperatureEvaluatedConform, type GpsCorroboration, type IncidentDecision, type ParcelIncident, type StopDecision, type StopKind } from "@/lib/stop-evidence";

/* ------------------------------------------------------------------ */
/* Utilitare                                                          */
/* ------------------------------------------------------------------ */

export async function requestOrigin() {
  const h = await headers();
  const host = h.get("x-forwarded-host") ?? h.get("host") ?? "www.puiimei.ro";
  const proto = h.get("x-forwarded-proto") ?? (host.startsWith("localhost") ? "http" : "https");
  return `${proto}://${host}`;
}

export const courierParcelUrl = (origin: string, p: Parcel) => `${origin}/livrare/c/${p.courierToken}`;
export const clientParcelUrl = (origin: string, p: Parcel) => `${origin}/confirmare/${p.clientToken}`;
export const courierTourUrl = (origin: string, t: Tour) => `${origin}/livrare/${t.token}`;

/** Gospodarul își administrează doar gospodăria; adminul, oricare. */
/** ICA pas 2: decizia vine din Librarian (`decide`), punctul unic de politică; echivalența e testată. */
export function canManageFarm(user: User, farmSlug: string) {
  return canManageFarmVia(user, farmSlug);
}

const actorOf = (user: User) => `${user.name} (${user.role})`;
const courierActor = (t: Tour) => `${t.courier?.name ?? "Curier"} (curier)`;

function log(tour: Tour, type: string, actor: string, message: string, extra: { lat?: number; lng?: number; accuracy?: number; alert?: boolean } = {}) {
  // GPS-LOG: se păstrează doar coordonate reale (fără 0,0 / NaN); lipsa poziției rămâne lipsă.
  const fix = validFix(extra) ? { lat: extra.lat, lng: extra.lng, ...(Number.isFinite(extra.accuracy) ? { accuracy: extra.accuracy } : {}) } : {};
  return eventRepository.add({ tourId: tour.id, type, actor, message, ...fix, ...(extra.alert ? { alert: true } : {}) });
}

/** GPS-LOG: adminul cere poziția curierului acum (doar în tura activă). */
export async function requestPosition(tour: Tour, user: User) {
  if (user.role !== "admin") throw new Error("Neautorizat");
  if (tour.status !== "in-curs") throw new Error("Poziția se poate cere doar în timpul turei active.");
  const positionRequest = { id: randomUUID(), at: new Date().toISOString(), by: actorOf(user) };
  await tourRepository.update(tour.id, { positionRequest });
  await log(tour, "cerere-pozitie", actorOf(user), "Cerere autorizată de poziție trimisă curierului.");
  return positionRequest;
}

/** Răspunsul curierului: poziția reală a telefonului (sau refuzul). Fără coordonate valide nu se salvează nimic. */
export async function answerPosition(tour: Tour, data: { lat?: number; lng?: number; accuracy?: number; decline?: boolean }) {
  const req = tour.positionRequest;
  if (!req || req.answeredAt || req.declinedAt) throw new Error("Nu există o cerere de poziție deschisă.");
  if (tour.status !== "in-curs") throw new Error("Tura nu este în curs.");
  const now = new Date().toISOString();
  if (data.decline) {
    await tourRepository.update(tour.id, { positionRequest: { ...req, declinedAt: now } });
    await log(tour, "pozitie-refuzata", courierActor(tour), "Curierul nu a putut trimite poziția (GPS indisponibil sau refuzat).");
    return;
  }
  if (!validFix(data)) throw new Error("Poziția telefonului nu e disponibilă. Activează localizarea sau apasă „Nu pot trimite”.");
  await tourRepository.update(tour.id, { positionRequest: { ...req, answeredAt: now } });
  await log(tour, "pozitie-cerere", courierActor(tour), `Poziție trimisă la cerere${Number.isFinite(data.accuracy) ? ` (±${Math.round(data.accuracy!)} m)` : ""}.`, { lat: data.lat, lng: data.lng, accuracy: data.accuracy });
}

/** Coordonatele de pornire ale turei: gospodăria (sau centrul zonei pilot). */
export async function tourStart(farmSlug: string): Promise<GeoPoint> {
  const farm = await farmRepository.bySlug(farmSlug, { includeInactive: true });
  return farm?.coordinates ?? { lat: 47.5303, lng: 25.5512 };
}

/* ------------------------------------------------------------------ */
/* Etichete (generate de gospodar)                                    */
/* ------------------------------------------------------------------ */

/**
 * Creează sau regenerează eticheta unei precomenzi. Regenerarea invalidează codurile vechi.
 * Decizia fondatorului (29.11.2026): **eticheta (QR) se generează după cântărirea coletului de către gospodar** și
 * conține kg-ul coletului; greutatea e baza decontului în lei/kg. Un colet decontat nu se mai recântărește.
 */
export async function generateLabel(preorderId: string, user: User, { regenerate = false, weightKg }: { regenerate?: boolean; weightKg?: number } = {}) {
  if (!(typeof weightKg === "number" && Number.isFinite(weightKg) && weightKg > 0 && weightKg <= 2000)) throw new Error("Cântărește coletul: greutatea (kg) e obligatorie pentru etichetă");
  const preorder = await preorderRepository.byId(preorderId);
  if (!preorder || preorder.status === "anulata") throw new Error("Precomanda nu există sau e anulată");
  if (!preorder.lotCode) throw new Error("Precomanda nu are lot alocat");
  const lot = await lotRepository.byCode(preorder.lotCode);
  if (!lot || !canManageFarm(user, lot.farmSlug)) throw new Error("Neautorizat");

  const existing = await parcelRepository.byId(preorderId);
  if (existing && !regenerate) return existing;
  if (existing?.delivered) throw new Error("Coletul a fost deja predat");
  if (existing && (await isSettled(existing.id))) throw new Error("Coletul e deja decontat");
  const weight = { weightGrams: toGrams(weightKg), weighedAt: new Date().toISOString(), weighedBy: actorOf(user) };

  const expires = new Date(availabilityDate(lot).getTime() + DELIVERY.shelfLifeDays * 86400_000);
  if (existing) {
    return parcelRepository.update(existing.id, {
      version: existing.version + 1,
      clientToken: newToken(),
      courierToken: newToken(),
      farmToken: newToken(),
      handover: undefined,
      replacedTokens: [
        ...existing.replacedTokens,
        { clientToken: existing.clientToken, courierToken: existing.courierToken, farmToken: existing.farmToken, replacedAt: new Date().toISOString() },
      ],
      createdAt: new Date().toISOString(),
      createdBy: actorOf(user),
      ...weight,
    });
  }
  return parcelRepository.create({
    id: preorder.id,
    preorderNumber: preorder.number,
    farmSlug: lot.farmSlug,
    lotCode: lot.code,
    birds: preorder.birds,
    version: 1,
    clientToken: newToken(),
    courierToken: newToken(),
    farmToken: newToken(),
    replacedTokens: [],
    createdAt: new Date().toISOString(),
    createdBy: actorOf(user),
    expiresOn: todayRo(expires),
    ...weight,
  });
}

const isSettled = async (parcelId: string) => Boolean(await store.get("settlements", parcelId));

/* ------------------------------------------------------------------ */
/* Ture                                                               */
/* ------------------------------------------------------------------ */

async function parcelPoints(parcels: Parcel[]) {
  const preorders = await Promise.all(parcels.map((p) => preorderRepository.byId(p.id)));
  return preorders.map((o) => o?.location ?? null);
}

/** Ordinea optimă a coletelor; cele fără pin rămân la final, în ordinea dată. */
export async function optimizedParcelOrder(farmSlug: string, parcelIds: string[]) {
  const parcels = (await Promise.all(parcelIds.map((id) => parcelRepository.byId(id)))).filter(Boolean) as Parcel[];
  const points = await parcelPoints(parcels);
  const withPts = parcels.map((p, i) => ({ id: p.id, pt: points[i] })).filter((x) => x.pt);
  const without = parcels.filter((_, i) => !points[i]).map((p) => p.id);
  const order = optimizeOrder(await tourStart(farmSlug), withPts.map((x) => x.pt!));
  return [...order.map((i) => withPts[i].id), ...without];
}

export async function createTour(
  input: { farmSlug: string; date: string; parcelIds: string[]; durationHours: number },
  user: User,
) {
  if (!canManageFarm(user, input.farmSlug)) throw new Error("Neautorizat");
  const parcels = await Promise.all(input.parcelIds.map((id) => parcelRepository.byId(id)));
  for (const p of parcels) {
    if (!p || p.farmSlug !== input.farmSlug) throw new Error("Colet invalid");
    // Pasul 4 (AD10): o restricție sanitar-veterinară activă pe gospodărie / lot oprește livrarea.
    await assertNotRestricted({ farmSlug: p.farmSlug, lotCode: p.lotCode ?? undefined }, "livrare");
    if (p.tourId) {
      const t = await tourRepository.byId(p.tourId);
      if (t && t.status !== "anulata") throw new Error(`Coletul ${p.preorderNumber} e deja într-o tură`);
    }
  }
  const tour = await tourRepository.create({
    farmSlug: input.farmSlug,
    date: input.date,
    createdBy: actorOf(user),
    parcelIds: await optimizedParcelOrder(input.farmSlug, input.parcelIds),
    durationHours: input.durationHours,
  });
  for (const p of parcels) await parcelRepository.update(p!.id, { tourId: tour.id });
  for (const p of parcels) {
    const updated = await preorderRepository.updateStatus(p!.id, "in-livrare");
    if (updated) await notifyOrderEvent(updated, "livrare-programata", input.date.split("-").reverse().join("."));
  }
  await log(tour, "creare", actorOf(user), `Tură creată pentru ${input.date}, ${parcels.length} colete, traseu optimizat automat.`);
  return tour;
}

export async function reorderTour(tourId: string, parcelIds: string[], user: User, how: "manual" | "optim") {
  const tour = await tourRepository.byId(tourId);
  if (!tour || !canManageFarm(user, tour.farmSlug)) throw new Error("Neautorizat");
  if (tour.status !== "planificata") throw new Error("Traseul se poate schimba doar înainte de pornire");
  const same = parcelIds.length === tour.parcelIds.length && parcelIds.every((id) => tour.parcelIds.includes(id));
  if (!same) throw new Error("Lista de colete nu corespunde");
  const order = how === "optim" ? await optimizedParcelOrder(tour.farmSlug, parcelIds) : parcelIds;
  await tourRepository.update(tour.id, { parcelIds: order });
  await log(tour, "traseu", actorOf(user), how === "optim" ? "Traseu recalculat automat." : "Ordinea opririlor modificată manual.");
}

export async function cancelTour(tourId: string, user: User) {
  const tour = await tourRepository.byId(tourId);
  if (!tour || !canManageFarm(user, tour.farmSlug)) throw new Error("Neautorizat");
  if (tour.status !== "planificata") throw new Error("Doar o tură nepornită se poate anula");
  await tourRepository.update(tour.id, { status: "anulata" });
  for (const id of tour.parcelIds) {
    await parcelRepository.update(id, { tourId: undefined });
    await preorderRepository.updateStatus(id, "alocata-lot");
  }
  await log(tour, "anulare", actorOf(user), "Tură anulată.");
}

/* ------------------------------------------------------------------ */
/* Accesul temporar al curierului                                     */
/* ------------------------------------------------------------------ */

export type DriverData = { name: string; phone: string; plate: string; vehicleType: string; atp: string };

/**
 * Verifică un PIN de curier și ține contorul de încercări într-o singură operație atomică pe tură:
 * blocajul și limita de încercări se respectă și la cereri simultane. `onMatch` = modificările turei la PIN corect,
 * scrise în ACEEAȘI tranzacție (ex. împerecherea: PIN-ul de ridicare devine „folosit” o singură dată).
 */
async function countPinAttempt(
  tourId: string,
  matches: (t: Tour) => boolean | Promise<boolean>,
  { resetOnSuccess = false, onMatch }: { resetOnSuccess?: boolean; onMatch?: (t: Tour) => Partial<Tour> } = {},
) {
  type R = { ok: boolean; counted: boolean; failed: number; locked: boolean; tour?: Tour };
  return store.transact<Tour, R>("tours", tourId, async (t) => {
    if (!t) return { result: { ok: false, counted: false, failed: 0, locked: false } };
    if (t.locked) return { result: { ok: false, counted: false, failed: t.failedPins, locked: true } };
    if (await matches(t)) {
      const patch: Partial<Tour> = { ...(resetOnSuccess ? { failedPins: 0 } : {}), ...(onMatch ? onMatch(t) : {}) };
      return { patch: Object.keys(patch).length ? patch : undefined, result: { ok: true, counted: false, failed: 0, locked: false, tour: { ...t, ...patch } } };
    }
    const failed = t.failedPins + 1;
    const locked = failed >= DELIVERY.maxPinAttempts;
    return { patch: { failedPins: failed, locked }, result: { ok: false, counted: true, failed, locked } };
  });
}

/** Curierul introduce PIN-ul de ridicare: împerechere temporară cu gospodarul. */
export async function pairWithPickupPin(tour: Tour, pin: string, driver: DriverData) {
  if (tour.status === "incheiata" || tour.status === "anulata") return { ok: false as const, error: "Tura nu mai este activă." };
  if (tour.locked) return { ok: false as const, error: "Accesul este blocat. Cere gospodarului să-l deblocheze." };
  if (tour.courier?.personalPinHash) return { ok: false as const, error: "Tura are deja un curier. Intră cu PIN-ul tău personal." };
  // Verificare + contor + împerechere într-o singură tranzacție: PIN-ul de ridicare se poate folosi o singură dată,
  // chiar și la cereri simultane (altfel doi curieri ar fi primit amândoi acces cu aceeași versiune de sesiune).
  const check = await countPinAttempt(
    tour.id,
    (t) => t.status !== "incheiata" && t.status !== "anulata" && !t.pickupPinUsed && !t.courier?.personalPinHash && safeEqual(pin, t.pickupPin),
    {
      onMatch: (t) => ({
        courier: { ...driver, pairedAt: new Date().toISOString(), pairedBy: "pin" as const, sessionVersion: (t.courier?.sessionVersion ?? 0) + 1 },
        pickupPinUsed: true,
        failedPins: 0,
      }),
    },
  );
  if (!check.ok) {
    if (check.counted) {
      await log(tour, "pin-gresit", driver.name || "Necunoscut", `PIN de ridicare greșit (${check.failed}/${DELIVERY.maxPinAttempts}).`, { alert: check.locked });
    }
    return { ok: false as const, error: check.locked ? (check.counted ? "Prea multe încercări. Accesul a fost blocat." : "Accesul este blocat. Cere gospodarului să-l deblocheze.") : "PIN greșit." };
  }
  await log(tour, "imperechere", `${driver.name} (curier)`, `Curier împerecheat cu PIN-ul de ridicare. Mașina ${driver.plate}.`);
  return { ok: true as const, tour: check.tour! };
}

export async function requestPin(tour: Tour, driver: DriverData) {
  const request = { id: randomUUID(), at: new Date().toISOString(), status: "asteapta" as const, ...driver };
  await tourRepository.update(tour.id, { pinRequest: request });
  await log(tour, "cerere-pin", `${driver.name} (curier)`, `Curierul cere confirmarea ridicării (tel. ${driver.phone}).`);
  return request;
}

/** Gospodarul (sau adminul) confirmă cererea curierului. Atomic: o cerere se decide o singură dată. */
export async function decidePinRequest(tourId: string, requestId: string, approve: boolean, user: User) {
  const tour = await tourRepository.byId(tourId);
  if (!tour || !canManageFarm(user, tour.farmSlug)) throw new Error("Neautorizat");
  const decided = await store.transact<Tour, boolean>("tours", tour.id, (t) => {
    if (!t?.pinRequest || t.pinRequest.id !== requestId || t.pinRequest.status !== "asteapta") return { result: false };
    return { patch: { pinRequest: { ...t.pinRequest, status: approve ? "aprobata" : "respinsa" } }, result: true };
  });
  if (!decided) throw new Error("Cererea nu mai este valabilă");
  await log(tour, "cerere-pin", actorOf(user), approve ? "Gospodarul a confirmat ridicarea pentru curier." : "Cererea curierului a fost respinsă.");
}

/** Curierul a cerut PIN-ul și gospodarul a confirmat: împerechere (atomică, o singură dată pe cerere). */
export async function pairByApprovedRequest(tour: Tour, requestId: string) {
  const updated = await store.transact<Tour, Tour | null>("tours", tour.id, (t) => {
    if (!t?.pinRequest || t.pinRequest.id !== requestId || t.pinRequest.status !== "aprobata" || t.courier?.personalPinHash) return { result: null };
    const { name, phone, plate, vehicleType, atp } = t.pinRequest;
    const courier = { name, phone, plate, vehicleType, atp, pairedAt: new Date().toISOString(), pairedBy: "confirmare" as const, sessionVersion: (t.courier?.sessionVersion ?? 0) + 1 };
    const patch: Partial<Tour> = { courier, pickupPinUsed: true, pinRequest: undefined, failedPins: 0 };
    return { patch, result: { ...t, ...patch } };
  });
  if (updated?.courier) await log(tour, "imperechere", `${updated.courier.name} (curier)`, `Curier împerecheat prin confirmarea gospodarului. Mașina ${updated.courier.plate}.`);
  return updated;
}

export async function setPersonalPin(tour: Tour, pin: string) {
  if (!/^\d{4}$/.test(pin) || !tour.courier) throw new Error("PIN invalid");
  await tourRepository.update(tour.id, { courier: { ...tour.courier, personalPinHash: await hashPassword(pin) } });
  await log(tour, "pin-personal", courierActor(tour), "Curierul și-a setat PIN-ul personal.");
}

export async function loginWithPersonalPin(tour: Tour, pin: string) {
  if (tour.locked) return { ok: false as const, error: "Accesul este blocat. Cere gospodarului să-l deblocheze." };
  if (!tour.courier?.personalPinHash) return { ok: false as const, error: "Tura nu are încă un curier." };
  const check = await countPinAttempt(tour.id, async (t) => Boolean(t.courier?.personalPinHash && (await verifyPassword(pin, t.courier.personalPinHash))), { resetOnSuccess: true });
  if (check.ok) {
    await log(tour, "reintrare", courierActor(tour), "Curierul a reintrat cu PIN-ul personal.");
    return { ok: true as const, sessionVersion: check.tour!.courier!.sessionVersion };
  }
  if (check.counted) await log(tour, "pin-gresit", "Necunoscut", `PIN personal greșit (${check.failed}/${DELIVERY.maxPinAttempts}).`, { alert: check.locked });
  return { ok: false as const, error: check.locked ? (check.counted ? "Prea multe încercări. Accesul a fost blocat." : "Accesul este blocat. Cere gospodarului să-l deblocheze.") : "PIN greșit." };
}

/** Deblocare (PIN-uri greșite) sau resetarea completă a accesului curierului. */
export async function resetCourierAccess(tourId: string, user: User, mode: "deblocare" | "resetare") {
  const tour = await tourRepository.byId(tourId);
  if (!tour || !canManageFarm(user, tour.farmSlug)) throw new Error("Neautorizat");
  if (mode === "deblocare") {
    await tourRepository.update(tour.id, { locked: false, failedPins: 0 });
    await log(tour, "deblocare", actorOf(user), "Acces deblocat.");
    return;
  }
  await tourRepository.update(tour.id, {
    locked: false,
    failedPins: 0,
    pickupPin: newPin(),
    pickupPinUsed: false,
    pinRequest: undefined,
    courier: tour.courier
      ? { ...tour.courier, personalPinHash: undefined, sessionVersion: tour.courier.sessionVersion + 1 }
      : undefined,
  });
  await log(tour, "resetare", actorOf(user), "Accesul curierului a fost resetat: PIN de ridicare nou, sesiunile vechi închise.", { alert: true });
}

/* ------------------------------------------------------------------ */
/* Pe traseu                                                          */
/* ------------------------------------------------------------------ */

export function assertActive(tour: Tour) {
  if (tour.status === "incheiata" || tour.status === "anulata") throw new Error("Tura nu mai este activă");
  if (tour.status === "in-curs" && tour.deadlineAt) {
    const extra = tour.extensions.filter((e) => e.status === "aprobata").reduce((s, e) => s + (e.hours ?? 0), 0);
    if (Date.now() > new Date(tour.deadlineAt).getTime() + extra * 3600_000) {
      throw new Error("Termenul turei a expirat. Cere o prelungire.");
    }
  }
}

export async function startTour(
  tour: Tour,
  data: { odometer: number; odometerPhotoId: string; platePhotoId: string; compartmentTemp: number; tempPhotoId: string; hygieneOk: boolean; lat?: number; lng?: number },
) {
  if (tour.status !== "planificata") throw new Error("Tura a pornit deja");
  const now = new Date();
  await tourRepository.update(tour.id, {
    status: "in-curs",
    startedAt: now.toISOString(),
    deadlineAt: new Date(now.getTime() + tour.durationHours * 3600_000).toISOString(),
    start: { at: now.toISOString(), ...data },
  });
  await log(tour, "pornire", courierActor(tour), `Tura a pornit. Km ${data.odometer}, compartiment ${data.compartmentTemp} °C, igienă ${data.hygieneOk ? "ok" : "neconformă"}. Termen: ${tour.durationHours} ore.`, { lat: data.lat, lng: data.lng, alert: !tempOk(data.compartmentTemp) || !data.hygieneOk });
}

type StopData = { temp: number; lat?: number; lng?: number; accuracy?: number; gpsException?: string };

/** C05: verifică dovezile opririi; respinge (eroare) dacă lipsesc fotografia, temperatura sau GPS-ul fără motiv. */
function checkStop(kind: StopKind, data: StopData, photos: number, requiredPhotos: number): Extract<StopDecision, { ok: true }> {
  const fix = validFix(data) ? { lat: data.lat, lng: data.lng } : null;
  const d = evaluateStop({ kind, temp: data.temp, photos, requiredPhotos, fix, gpsException: data.gpsException });
  if (!d.ok) throw new Error(Object.values(d.errors).join(" "));
  return d;
}

/** C05: excepția GPS și incidentul de temperatură se auditează pe tură și se escaladează la admini. */
async function escalateStop(tour: Tour, parcel: Parcel, kind: StopKind, d: Extract<StopDecision, { ok: true }>, temp: number) {
  const where = kind === "ridicare" ? "la ridicare" : "la predare";
  if (d.evidence.gps === "exceptie") {
    const msg = `Excepție GPS ${where}, colet ${parcel.preorderNumber}: „${d.evidence.gpsException}”. Nicio poziție nu a fost înregistrată.`;
    await log(tour, "exceptie-gps", courierActor(tour), msg, { alert: true });
    await notifyAdmins(`Excepție GPS: ${parcel.preorderNumber}`, `${msg}\n${site.url}/admin/livrari/${tour.id}`);
  }
  if (d.outcome === "incident-temperatura") {
    const msg = `Incident: temperatură neconformă ${where} (${temp} °C), colet ${parcel.preorderNumber}. Predarea normală e blocată până la evaluarea autorizată.`;
    await log(tour, "incident-temperatura", courierActor(tour), msg, { alert: true });
    await notifyAdmins(`Incident temperatură: ${parcel.preorderNumber}`, `${msg}\n${site.url}/admin/livrari/${tour.id}`);
  }
}

const newIncident = (kind: StopKind, temp: number): ParcelIncident => ({ id: randomUUID(), kind: "temperatura", stage: kind, temp, at: new Date().toISOString(), status: "deschis" });

export async function loadParcel(tour: Tour, parcel: Parcel, data: StopData & { photoIds: string[] }) {
  assertActive(tour);
  if (tour.status !== "in-curs") throw new Error("Pornește întâi tura");
  if (parcel.tourId !== tour.id) throw new Error("Coletul nu face parte din această tură");
  if (parcel.loaded) throw new Error("Coletul a fost deja încărcat");
  await assertNotRestricted({ farmSlug: parcel.farmSlug, lotCode: parcel.lotCode ?? undefined }, "livrare");
  const d = checkStop("ridicare", data, data.photoIds.length, PHOTO_SIDES.length);
  const fix = d.evidence.gps === "valid" ? { lat: data.lat, lng: data.lng, accuracy: data.accuracy } : {};
  await parcelRepository.update(parcel.id, {
    // Ridicarea e un fapt fizic: se înregistrează; un incident de temperatură blochează însă predarea normală.
    loaded: { at: new Date().toISOString(), temp: data.temp, photoIds: data.photoIds, ...fix, evidence: d.evidence },
    ...(d.outcome === "incident-temperatura" ? { incidents: [...(parcel.incidents ?? []), newIncident("ridicare", data.temp)] } : {}),
  });
  await log(tour, "incarcare", courierActor(tour), `Colet ${parcel.preorderNumber} încărcat, ${data.temp} °C, ${data.photoIds.length} fotografii.`, { ...fix, alert: d.outcome !== "normal" });
  await escalateStop(tour, parcel, "ridicare", d, data.temp);
  // Triple QR: ridicarea fără predarea confirmată de gospodar nu se blochează (livrarea continuă), dar rămâne excepție auditată.
  if (parcel.farmToken && !parcel.handover) {
    const msg = `Excepție: coletul ${parcel.preorderNumber} a fost ridicat fără confirmarea gospodarului (QR „Gospodar”).`;
    await log(tour, "exceptie-qr", courierActor(tour), msg, { alert: true });
    await notifyAdmins(`Excepție Triple QR: ${parcel.preorderNumber}`, `${msg}\n${site.url}/admin/livrari/${tour.id}`);
  }
  return d.outcome;
}

/**
 * Triple QR · predarea din gospodărie: gospodarul (sau adminul) scanează QR-ul „Gospodar” de pe etichetă și fotografiază
 * coletul închis. Codul e comparat în timp constant; un cod înlocuit (etichetă regenerată) nu mai e valabil.
 */
export async function handoverParcel(parcel: Parcel, token: string, user: User, data: { photoId: string; note?: string }) {
  if (!parcel.farmToken || !safeEqual(parcel.farmToken, token)) throw new Error("Codul QR nu este valid pentru acest colet");
  if (!canManageFarm(user, parcel.farmSlug)) throw new Error("Neautorizat");
  if (parcel.handover) throw new Error("Predarea a fost deja confirmată");
  if (parcel.loaded) throw new Error("Coletul a fost deja ridicat de curier");
  const handover = { at: new Date().toISOString(), by: actorOf(user), photoId: data.photoId, ...(data.note ? { note: data.note } : {}) };
  const updated = await parcelRepository.update(parcel.id, { handover });
  if (parcel.tourId) {
    const tour = await tourRepository.byId(parcel.tourId);
    if (tour) await log(tour, "predare-gospodar", actorOf(user), `Colet ${parcel.preorderNumber} predat din gospodărie (QR „Gospodar”, cu fotografie).`);
  }
  return updated ?? { ...parcel, handover };
}

/**
 * C05: predarea la client. Dovezi obligatorii (fotografia termometrului, semnătura, temperatura, GPS sau excepție
 * explicită). Temperatură neconformă → incident deschis și NU se predă (coletul rămâne neîncheiat); după o evaluare
 * autorizată „conform”, predarea poate continua, cu temperatura reală păstrată în dovezi.
 */
export async function deliverParcel(
  tour: Tour,
  parcel: Parcel,
  data: StopData & { tempPhotoId: string; signaturePhotoId: string },
): Promise<"predat" | "incident"> {
  assertActive(tour);
  if (parcel.tourId !== tour.id) throw new Error("Coletul nu face parte din această tură");
  if (!parcel.loaded) throw new Error("Coletul nu a fost încărcat la ridicare");
  if (parcel.delivered) throw new Error("Coletul a fost deja predat");
  const blocked = handoverBlocked(parcel.incidents);
  if (blocked) throw new Error(blocked);
  const d = checkStop("predare", data, [data.tempPhotoId, data.signaturePhotoId].filter(Boolean).length, 2);
  const evaluatedConform = temperatureEvaluatedConform(parcel.incidents);
  if (d.outcome === "incident-temperatura" && !evaluatedConform) {
    await parcelRepository.update(parcel.id, { incidents: [...(parcel.incidents ?? []), newIncident("predare", data.temp)] });
    await escalateStop(tour, parcel, "predare", d, data.temp);
    return "incident";
  }
  const fix = d.evidence.gps === "valid" ? { lat: data.lat, lng: data.lng, accuracy: data.accuracy } : {};
  const now = new Date();
  await parcelRepository.update(parcel.id, {
    delivered: { at: now.toISOString(), temp: data.temp, tempPhotoId: data.tempPhotoId, signaturePhotoId: data.signaturePhotoId, ...fix, evidence: d.evidence },
    confirmationDeadline: new Date(now.getTime() + DELIVERY.confirmationHours * 3600_000).toISOString(),
  });
  const preorder = await preorderRepository.byId(parcel.id);
  await preorderRepository.update(parcel.id, {
    status: "livrata",
    deliveredAt: now.toISOString(),
    // Prima livrare reală fixează locația exactă a clientului, dacă lipsea.
    ...(!preorder?.location && fix.lat && fix.lng ? { location: { lat: fix.lat, lng: fix.lng } } : {}),
  });
  const note = d.evidence.temperature === "neconforma" ? " (temperatură acceptată după evaluarea autorizată)" : "";
  await log(tour, "predare", courierActor(tour), `Colet ${parcel.preorderNumber} predat, ${data.temp} °C${note}, semnătură client.`, { ...fix, alert: d.outcome !== "normal" });
  if (d.evidence.gps === "exceptie") await escalateStop(tour, parcel, "predare", { ...d, outcome: "exceptie-gps" }, data.temp);

  if (preorder) {
    const link = clientParcelUrl(await requestOrigin(), parcel);
    await sendEmail({
      to: preorder.customer.email,
      subject: `Confirmă primirea comenzii ${preorder.number} – Puii mei`,
      text: `Comanda ta ${preorder.number} a fost predată. Scanează codul QR „Client” de pe colet sau deschide ${link}, verifică pachetul și confirmă primirea în ${DELIVERY.confirmationHours} ore.`,
      html: `<p>Comanda ta <strong>${preorder.number}</strong> a fost predată.</p><p>Scanează codul QR „Client” de pe colet sau <a href="${link}">deschide confirmarea</a>, verifică pachetul și confirmă primirea în ${DELIVERY.confirmationHours} ore.</p>`,
    });
  }
  return "predat";
}

export async function finishTour(tour: Tour, data: { odometer: number; odometerPhotoId: string; note: string; lat?: number; lng?: number }) {
  if (tour.status !== "in-curs") throw new Error("Tura nu este în curs");
  const parcels = await Promise.all(tour.parcelIds.map((id) => parcelRepository.byId(id)));
  const undelivered = parcels.filter((p) => p && !p.delivered).length;
  if (undelivered && data.note.trim().length < 10) throw new Error("Explică de ce nu au fost predate toate coletele.");
  await tourRepository.update(tour.id, { status: "incheiata", finishedAt: new Date().toISOString(), finish: { at: new Date().toISOString(), odometer: data.odometer, odometerPhotoId: data.odometerPhotoId, note: data.note } });
  const km = tour.start ? data.odometer - tour.start.odometer : 0;
  await log(tour, "final", courierActor(tour), `Tura s-a încheiat. ${km} km parcurși.${undelivered ? ` ${undelivered} colete nepredate.` : ""}${data.note ? ` Observații: ${data.note}` : ""}`, { lat: data.lat, lng: data.lng, alert: undelivered > 0 });
}

export async function requestExtension(tour: Tour, data: { reason: string; description: string; photoId: string; lat?: number; lng?: number }) {
  if (tour.status !== "in-curs") throw new Error("Tura nu este în curs");
  const ext = { id: randomUUID(), at: new Date().toISOString(), status: "asteapta" as const, ...data };
  await tourRepository.update(tour.id, { extensions: [...tour.extensions, ext] });
  await log(tour, "prelungire", courierActor(tour), `Cerere de prelungire: ${data.reason} – ${data.description}`, { lat: data.lat, lng: data.lng, alert: true });
  const text = `${tour.courier?.name ?? "Curierul"} cere prelungirea turei ${tour.code}: ${data.reason}${data.description ? ` – ${data.description}` : ""}.`;
  await notifyAdmins(`Cerere de prelungire · tura ${tour.code}`, `${text}\nDecide aici: ${site.url}/admin/livrari/${tour.id}#prelungiri`);
  await notifyFarm(tour.farmSlug, `Curierul cere prelungirea turei ${tour.code}`, `${text}\nDecizia o ia administratorul Puii mei.`);
}

/** Doar adminul aprobă sau respinge prelungirile. */
export async function decideExtension(tourId: string, extId: string, approve: boolean, hours: number, comment: string, user: User) {
  if (user.role !== "admin") throw new Error("Neautorizat");
  const tour = await tourRepository.byId(tourId);
  const ext = tour?.extensions.find((e) => e.id === extId);
  if (!tour || !ext || ext.status !== "asteapta") throw new Error("Cererea nu mai este valabilă");
  const decided = { ...ext, status: approve ? ("aprobata" as const) : ("respinsa" as const), hours: approve ? hours : 0, decidedAt: new Date().toISOString(), decidedBy: user.name, comment };
  await tourRepository.update(tour.id, { extensions: tour.extensions.map((e) => (e.id === extId ? decided : e)) });
  await log(tour, "prelungire", actorOf(user), approve ? `Prelungire aprobată: +${hours} ore. ${comment}` : `Prelungire respinsă. ${comment}`);
}

/* ------------------------------------------------------------------ */
/* Clientul                                                           */
/* ------------------------------------------------------------------ */

export async function openRating(parcel: Parcel) {
  if (parcel.ratingToken) return parcel;
  const patch = { ratingToken: newToken(), ratingExpiresAt: new Date(Date.now() + DELIVERY.ratingDays * 86400_000).toISOString() };
  return (await parcelRepository.update(parcel.id, patch)) ?? { ...parcel, ...patch };
}

export async function logClientConfirmation(parcel: Parcel, ok: boolean) {
  if (!parcel.tourId) return;
  const tour = await tourRepository.byId(parcel.tourId);
  if (tour) await log(tour, "confirmare-client", "Client", `Clientul a confirmat primirea coletului ${parcel.preorderNumber}: ${ok ? "în condițiile promise" : "PROBLEMĂ semnalată"}.`, { alert: !ok });
}

/**
 * C05 (GC08-11): curierul nu poate preda (client absent, refuz, colet lipsă sau deteriorat). Se deschide un incident cu
 * descriere, fotografie și poziție (GPS sau excepție cu motiv); predarea normală se blochează până la decizia adminului.
 * Comanda NU devine „livrată” și nimic nu se închide fals.
 */
export async function reportDeliveryProblem(
  tour: Tour,
  parcel: Parcel,
  data: { kind: string; note: string; photoId?: string; lat?: number; lng?: number; accuracy?: number; gpsException?: string },
) {
  assertActive(tour);
  if (tour.status !== "in-curs") throw new Error("Tura nu este în curs");
  if (parcel.tourId !== tour.id) throw new Error("Coletul nu face parte din această tură");
  if (parcel.delivered) throw new Error("Coletul a fost deja predat");
  if ((parcel.incidents ?? []).some((i) => i.status === "deschis")) throw new Error("Coletul are deja un incident deschis. Așteaptă decizia adminului.");
  const fix = validFix(data) ? { lat: data.lat!, lng: data.lng!, ...(data.accuracy !== undefined ? { accuracy: data.accuracy } : {}) } : null;
  const d = evaluateProblem({ kind: data.kind, note: data.note, photos: data.photoId ? 1 : 0, fix, gpsException: data.gpsException });
  if (!d.ok) throw new Error(Object.values(d.errors).join(" "));
  const incident: ParcelIncident = {
    id: randomUUID(), kind: d.kind, stage: "predare", note: data.note.trim().slice(0, 1000), photoId: data.photoId,
    ...(fix ?? {}), ...(d.gpsException ? { gpsException: d.gpsException } : {}), actor: courierActor(tour), at: new Date().toISOString(), status: "deschis",
  };
  await parcelRepository.update(parcel.id, { incidents: [...(parcel.incidents ?? []), incident] });
  const msg = `Incident la predare, colet ${parcel.preorderNumber}: ${incidentKindLabels[d.kind]}. „${incident.note}”${d.gps === "exceptie" ? ` (fără GPS: ${d.gpsException})` : ""}.`;
  await log(tour, "incident-predare", courierActor(tour), msg, { ...(fix ?? {}), alert: true });
  await notifyAdmins(`Incident la predare: ${parcel.preorderNumber}`, `${msg}\n${site.url}/admin/livrari/${tour.id}`);
  return incident;
}

/** C05: rezultatul coroborării excepției GPS a curierului cu recepția clientului, pe tură; necoroborată → adminii. */
export async function logReceptionGps(parcel: Parcel, status: GpsCorroboration) {
  if (status === "nu-e-cazul" || status === "in-asteptare" || !parcel.tourId) return;
  const tour = await tourRepository.byId(parcel.tourId);
  if (!tour) return;
  if (status === "confirmata-de-client") {
    await log(tour, "gps-coroborat", "Client", `Excepția GPS a curierului la predarea ${parcel.preorderNumber} e confirmată de client: nici telefonul lui nu avea locație.`);
  } else {
    const msg = `Excepția GPS a curierului la predarea ${parcel.preorderNumber} NU e susținută: telefonul clientului a trimis locația la recepție.`;
    await log(tour, "gps-necoroborat", "Client", msg, { alert: true });
    await notifyAdmins(`Excepție GPS necoroborată: ${parcel.preorderNumber}`, `${msg}\n${site.url}/admin/livrari/${tour.id}`);
  }
}

/** C05 (GC08-11): închiderea unui incident de colet, doar prin decizie autorizată (admin), cu notă; auditată pe tură. */
export async function resolveParcelIncident(parcelId: string, incidentId: string, decision: IncidentDecision, note: string, user: User) {
  const parcel = await parcelRepository.byId(parcelId);
  if (!parcel) throw new Error("Coletul nu există");
  const list = parcel.incidents ?? [];
  const cur = list.find((i) => i.id === incidentId);
  if (!cur) throw new Error("Incidentul nu există");
  const closed = resolveIncident(cur, decision, note, actorOf(user), new Date().toISOString());
  await parcelRepository.update(parcel.id, { incidents: list.map((i) => (i.id === incidentId ? closed : i)) });
  const tour = parcel.tourId ? await tourRepository.byId(parcel.tourId) : null;
  const label = decision === "retras" ? "retras (nu se predă)" : "predarea poate continua";
  if (tour) await log(tour, "incident-inchis", actorOf(user), `Incident colet ${parcel.preorderNumber} (${incidentKindLabels[cur.kind].toLowerCase()}) închis: ${label}. Notă: ${closed.resolution!.note}`, { alert: decision === "retras" });
  return closed;
}
