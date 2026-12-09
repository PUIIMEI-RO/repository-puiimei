/**
 * Logica registrului de locuri al unui lot (CG-04), fără acces la baza de date: funcții pure, testate unitar.
 * `seats.ts` le aplică în interiorul unei tranzacții (`store.transact`), pe registrul blocat cu SELECT … FOR UPDATE.
 *
 * Rezervarea locurilor și scrierea lotului pe precomandă sunt DOUĂ tranzacții separate (registrul, apoi precomanda).
 * Nu e atomicitate cap-coadă. De aceea, la fiecare operație, registrul se **reconciliază** cu o imagine a precomenzilor:
 * - precomandă anulată sau mutată pe alt lot → locurile ei se eliberează;
 * - rezervare fără lot scris pe precomandă (cererea a căzut între cele două tranzacții) → eliberată după `GRACE_MS`;
 * - precomandă cu lotul scris, dar lipsă din registru (date istorice, import) → adoptată, chiar peste capacitate
 *   (adevărul din comenzi primează; depășirea se raportează de `seatViolation`, nu se ascunde).
 */
export const GRACE_MS = 10 * 60_000;

export type SeatLedger = {
  id: string;
  capacity: number;
  allocations: Record<string, number>;
  reservedAt?: Record<string, string>;
  /**
   * G07: blocări de capacitate (ex. incident critic la un echipament), separate de comenzi: nu se reconciliază cu
   * precomenzile și nu se eliberează singure. Iau doar locuri LIBERE (nu dislocă nicio comandă confirmată).
   */
  holds?: Record<string, number>;
  /**
   * C02 (GC08-03): locuri ținute temporar la checkout (coșul clientului), cu expirare. Se numără la capacitate cât sunt
   * active; expiră singure (reconcilierea le scoate) și NU ating comenzile confirmate. La confirmare se transformă în
   * rezervare (`reserve(..., { fromHold })`).
   */
  checkoutHolds?: Record<string, { birds: number; expiresAt: string }>;
  updatedAt: string;
};

/** Imaginea precomenzilor citită înainte de tranzacție (doar câmpurile necesare). */
export type PreorderSnapshot = { id: string; lotCode: string | null; birds: number; status: string }[];

export const usedSeats = (l: Pick<SeatLedger, "allocations">) => Object.values(l.allocations).reduce((s, n) => s + n, 0);
export const heldSeats = (l: Pick<SeatLedger, "holds">) => Object.values(l.holds ?? {}).reduce((s, n) => s + n, 0);
/** Locurile ținute ACUM la checkout (doar cele neexpirate), opțional fără un anumit hold. */
export const checkoutSeats = (l: Pick<SeatLedger, "checkoutHolds">, now: Date, except?: string) =>
  Object.entries(l.checkoutHolds ?? {}).reduce((s, [id, h]) => (id !== except && Date.parse(h.expiresAt) > now.getTime() ? s + h.birds : s), 0);
export const CHECKOUT_HOLD_MS = 15 * 60_000;

export function emptyLedger(code: string, capacity: number, now: Date): SeatLedger {
  return { id: code, capacity, allocations: {}, reservedAt: {}, updatedAt: now.toISOString() };
}

export function reconcile(ledger: SeatLedger, snapshot: PreorderSnapshot, now: Date): SeatLedger {
  const code = ledger.id;
  const byId = new Map(snapshot.map((p) => [p.id, p]));
  const allocations: Record<string, number> = {};
  const reservedAt: Record<string, string> = {};
  for (const [id, birds] of Object.entries(ledger.allocations)) {
    const p = byId.get(id);
    const at = ledger.reservedAt?.[id];
    if (p && (p.status === "anulata" || (p.lotCode && p.lotCode !== code))) continue; // anulată / mutată
    const written = p?.lotCode === code;
    const fresh = at !== undefined && now.getTime() - Date.parse(at) < GRACE_MS;
    if (!written && !fresh) continue; // rezervare rămasă fără lot scris pe precomandă
    allocations[id] = written ? p!.birds : birds;
    if (at) reservedAt[id] = at;
  }
  for (const p of snapshot) {
    if (p.lotCode === code && p.status !== "anulata" && !(p.id in allocations)) allocations[p.id] = p.birds; // adoptată
  }
  // Hold-urile de checkout expirate dispar (nu eliberează nicio comandă confirmată: acelea sunt în `allocations`).
  const checkoutHolds = Object.fromEntries(Object.entries(ledger.checkoutHolds ?? {}).filter(([, h]) => Date.parse(h.expiresAt) > now.getTime()));
  return { ...ledger, allocations, reservedAt, checkoutHolds, updatedAt: now.toISOString() };
}

/** Ocupă locuri pentru precomandă. Idempotent: aceeași precomandă se numără o singură dată. */
export function reserve(ledger: SeatLedger, snapshot: PreorderSnapshot, preorderId: string, birds: number, now: Date, opts: { fromHold?: string } = {}) {
  const l = reconcile(ledger, snapshot, now);
  const allocations = { ...l.allocations };
  const reservedAt = { ...l.reservedAt };
  const checkoutHolds = { ...(l.checkoutHolds ?? {}) };
  delete allocations[preorderId];
  // C02: confirmarea unui checkout folosește locurile ținute de propriul hold (dacă n-a expirat), apoi îl consumă.
  const own = opts.fromHold ? opts.fromHold : undefined;
  if (own) delete checkoutHolds[own];
  // Locurile blocate (G07) și cele ținute de ALTE checkout-uri active nu se vând: comenzi + blocări + cererea ≤ capacitate.
  if (usedSeats({ allocations }) + heldSeats(l) + checkoutSeats({ checkoutHolds }, now) + birds > l.capacity) return { ok: false as const, ledger: l };
  allocations[preorderId] = birds;
  reservedAt[preorderId] = now.toISOString();
  return { ok: true as const, ledger: { ...l, allocations, reservedAt, checkoutHolds } };
}

/**
 * C02 (GC08-03): ține `birds` locuri pentru un checkout, până la `now + ttlMs`. Tot sau nimic pe lot; idempotent pe id
 * (reînnoiește expirarea). Nu ia niciodată din locurile comenzilor confirmate sau ale altor checkout-uri active.
 */
export function placeCheckoutHold(ledger: SeatLedger, snapshot: PreorderSnapshot, holdId: string, birds: number, now: Date, ttlMs = CHECKOUT_HOLD_MS) {
  const l = reconcile(ledger, snapshot, now);
  const n = Math.floor(birds);
  const free = l.capacity - usedSeats(l) - heldSeats(l) - checkoutSeats(l, now, holdId);
  if (n <= 0 || n > free) return { ok: false as const, free: Math.max(0, free), ledger: l };
  const checkoutHolds = { ...(l.checkoutHolds ?? {}), [holdId]: { birds: n, expiresAt: new Date(now.getTime() + ttlMs).toISOString() } };
  return { ok: true as const, free: free - n, ledger: { ...l, checkoutHolds } };
}

export function releaseCheckoutHold(ledger: SeatLedger, holdId: string, now: Date): SeatLedger | null {
  if (!ledger.checkoutHolds || !(holdId in ledger.checkoutHolds)) return null;
  const checkoutHolds = { ...ledger.checkoutHolds };
  delete checkoutHolds[holdId];
  return { ...ledger, checkoutHolds, updatedAt: now.toISOString() };
}

export function release(ledger: SeatLedger, preorderId: string, now: Date): SeatLedger | null {
  if (!(preorderId in ledger.allocations)) return null;
  const allocations = { ...ledger.allocations };
  const reservedAt = { ...ledger.reservedAt };
  delete allocations[preorderId];
  delete reservedAt[preorderId];
  return { ...ledger, allocations, reservedAt, updatedAt: now.toISOString() };
}

/** Schimbă capacitatea; refuză dacă ar rămâne sub locurile ocupate. */
export function setCapacity(ledger: SeatLedger, snapshot: PreorderSnapshot, capacity: number, now: Date) {
  const l = reconcile(ledger, snapshot, now);
  const used = usedSeats(l);
  if (used > capacity) return { ok: false as const, used, ledger: l };
  return { ok: true as const, used, ledger: { ...l, capacity } };
}

/**
 * G07: blochează până la `birds` locuri pentru `holdId`, doar din cele libere; întoarce cât s-a luat și deficitul
 * (comenzile deja confirmate rămân neatinse — deficitul devine incident / compensare, nu anulare). Idempotent pe id.
 */
export function applyHold(ledger: SeatLedger, snapshot: PreorderSnapshot, holdId: string, birds: number, now: Date) {
  const l = reconcile(ledger, snapshot, now);
  const holds = { ...(l.holds ?? {}) };
  delete holds[holdId];
  const free = Math.max(0, l.capacity - usedSeats(l) - heldSeats({ holds }) - checkoutSeats(l, now));
  const taken = Math.max(0, Math.min(Math.floor(birds), free));
  if (taken > 0) holds[holdId] = taken;
  return { taken, deficit: Math.max(0, Math.floor(birds) - taken), ledger: { ...l, holds } };
}

/** Ridică blocarea (reactivare după verificare). */
export function releaseHold(ledger: SeatLedger, holdId: string, now: Date): SeatLedger | null {
  if (!ledger.holds || !(holdId in ledger.holds)) return null;
  const holds = { ...ledger.holds };
  delete holds[holdId];
  return { ...ledger, holds, updatedAt: now.toISOString() };
}

/** Invariantul `ocupat ≤ capacitate`; null = respectat. */
export function seatViolation(ledger: SeatLedger) {
  const used = usedSeats(ledger);
  return used > ledger.capacity ? { lot: ledger.id, used, capacity: ledger.capacity } : null;
}
