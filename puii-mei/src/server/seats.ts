import "server-only";
import { lotRestricted } from "./incidents";
import { store } from "./db/store";
import { lotSeatCapacities, lotSeatCapacity } from "./repositories/catalog";
import { applyHold, CHECKOUT_HOLD_MS, emptyLedger, placeCheckoutHold, reconcile, release, releaseCheckoutHold, releaseHold, reserve, seatViolation, setCapacity, type PreorderSnapshot, type SeatLedger } from "./seats-core";

/**
 * Registrul de locuri al fiecărui lot (CG-04), colecția `lot-seats`. Fiecare operație citește, verifică și scrie
 * registrul într-o singură tranzacție (`store.transact`: SELECT … FOR UPDATE pe Postgres, lacăt pe fișiere JSON), deci
 * cererile simultane nu pot ocupa mai multe locuri decât are lotul. Logica (inclusiv reconcilierea cu precomenzile)
 * e în `seats-core.ts`, testată unitar.
 *
 * Fără blocaje la pool-ul de 3 conexiuni: funcția din tranzacție nu face nicio altă interogare (imaginea precomenzilor
 * și capacitatea se citesc ÎNAINTE), deci cine ține rândul blocat nu are nevoie de o a doua conexiune.
 *
 * Imaginea precomenzilor e doar a LOTULUI (review #82, C1): comenzile cu lotul scris (index `lotCode`) + comenzile din
 * registru (după id, ca să vedem anulările și mutările pe alt lot). Înainte se citeau toate comenzile la fiecare
 * rezervare. Reconcilierea (seats-core.ts) folosește exact aceste comenzi, deci rezultatul e același.
 */
const SEATS = "lot-seats";

type SnapshotRow = { id: string; lotCode: string | null; birds: number; status: string };

/** Comenzile relevante pentru registrul unui lot: cele scrise pe lot + cele aflate deja în registru. */
async function lotSnapshot(code: string, ledger?: SeatLedger | null): Promise<PreorderSnapshot> {
  const cur = ledger === undefined ? await store.get<SeatLedger>(SEATS, code) : ledger;
  const onLot = await store.findBy<SnapshotRow>("preorders", "lotCode", code);
  const seen = new Set(onLot.map((p) => p.id));
  const others = await Promise.all(Object.keys(cur?.allocations ?? {}).filter((id) => !seen.has(id)).map((id) => store.get<SnapshotRow>("preorders", id)));
  return [...onLot, ...others.filter((p): p is SnapshotRow => p !== null)];
}

/** Ocupă `birds` locuri pe lot pentru precomandă. `false` = nu mai e loc (registrul nu primește precomanda). */
export async function reserveSeats(code: string, preorderId: string, birds: number, opts: { fromHold?: string } = {}): Promise<boolean> {
  // Pasul 4 (AD10): carantina / suspiciunea de boală opresc precomenzile noi pe lot.
  if (await lotRestricted(code, "rezervari")) return false;
  const [cap, snap] = await Promise.all([lotSeatCapacity(code), lotSnapshot(code)]);
  if (!cap) return false;
  const now = new Date();
  return store.transact<SeatLedger, boolean>(
    SEATS,
    code,
    (cur) => {
      const r = reserve(cur ?? emptyLedger(code, cap.capacity, now), snap, preorderId, birds, now, opts);
      return { patch: r.ledger, result: r.ok };
    },
    emptyLedger(code, cap.capacity, now),
  );
}

/**
 * C02 (GC08-03): ține locurile unui coș pe TOATE loturile lui, tot sau nimic. Capacitatea și imaginea comenzilor se citesc
 * înainte; apoi, într-o singură tranzacție, registrele se blochează în ordinea codurilor (fără interblocări) și se pune
 * hold-ul pe fiecare. Dacă un lot nu mai are loc, tranzacția se anulează și niciun hold nu rămâne.
 */
export async function holdCart(cartId: string, parts: { lotCode: string; birds: number }[], ttlMs = CHECKOUT_HOLD_MS): Promise<{ ok: true; expiresAt: string } | { ok: false; lotCode: string; free: number }> {
  const sorted = [...parts].sort((a, b) => a.lotCode.localeCompare(b.lotCode));
  for (const p of sorted) if (await lotRestricted(p.lotCode, "rezervari")) return { ok: false, lotCode: p.lotCode, free: 0 };
  const pre = await Promise.all(sorted.map(async (p) => ({ ...p, cap: await lotSeatCapacity(p.lotCode), snap: await lotSnapshot(p.lotCode) })));
  const now = new Date();
  const missing = pre.find((p) => !p.cap);
  if (missing) return { ok: false, lotCode: missing.lotCode, free: 0 };
  class Full extends Error { constructor(public lotCode: string, public free: number) { super("fără loc"); } }
  try {
    await store.atomic(async () => {
      for (const p of pre) {
        const r = await store.transact<SeatLedger, { ok: boolean; free: number }>(
          SEATS,
          p.lotCode,
          (cur) => {
            const h = placeCheckoutHold(cur ?? emptyLedger(p.lotCode, p.cap!.capacity, now), p.snap, cartId, p.birds, now, ttlMs);
            return { patch: h.ok ? h.ledger : undefined, result: { ok: h.ok, free: h.free } };
          },
          emptyLedger(p.lotCode, p.cap!.capacity, now),
        );
        if (!r.ok) throw new Full(p.lotCode, r.free);
      }
    });
  } catch (e) {
    if (e instanceof Full) return { ok: false, lotCode: e.lotCode, free: e.free };
    throw e;
  }
  return { ok: true, expiresAt: new Date(now.getTime() + ttlMs).toISOString() };
}

/** C02: renunțarea la coș eliberează locurile ținute (expirarea le-ar elibera oricum). */
export async function releaseCart(cartId: string, lotCodes: string[]): Promise<void> {
  for (const code of [...lotCodes].sort()) {
    await store.transact<SeatLedger, void>(SEATS, code, (cur) => {
      const next = cur ? releaseCheckoutHold(cur, cartId, new Date()) : null;
      return { patch: next ?? undefined, result: undefined };
    });
  }
}

/** G07: blochează locuri libere pe lot (incident critic); aceeași tranzacție cu blocare pe rând ca rezervările. */
export async function holdSeats(code: string, holdId: string, birds: number): Promise<{ taken: number; deficit: number }> {
  const [cap, snap] = await Promise.all([lotSeatCapacity(code), lotSnapshot(code)]);
  if (!cap) return { taken: 0, deficit: birds };
  const now = new Date();
  return store.transact<SeatLedger, { taken: number; deficit: number }>(
    SEATS,
    code,
    (cur) => {
      const r = applyHold(cur ?? emptyLedger(code, cap.capacity, now), snap, holdId, birds, now);
      return { patch: r.ledger, result: { taken: r.taken, deficit: r.deficit } };
    },
    emptyLedger(code, cap.capacity, now),
  );
}

/** G07: ridică blocarea (reactivare după verificare). */
export async function releaseSeatHold(code: string, holdId: string): Promise<void> {
  await store.transact<SeatLedger, void>(SEATS, code, (cur) => {
    const next = cur ? releaseHold(cur, holdId, new Date()) : null;
    return { patch: next ?? undefined, result: undefined };
  });
}

/** Eliberează locurile precomenzii (anulare, mutare pe alt lot). */
export async function releaseSeats(code: string, preorderId: string): Promise<void> {
  await store.transact<SeatLedger, void>(SEATS, code, (cur) => {
    const next = cur ? release(cur, preorderId, new Date()) : null;
    return { patch: next ?? undefined, result: undefined };
  });
}

/** Schimbă numărul total de păsări al lotului; refuză dacă ar rămâne sub locurile deja ocupate. */
export async function setLotCapacity(code: string, totalBirds: number): Promise<{ ok: true } | { ok: false; used: number }> {
  const [cap, snap] = await Promise.all([lotSeatCapacity(code, totalBirds), lotSnapshot(code)]);
  if (!cap) return { ok: true };
  const now = new Date();
  return store.transact<SeatLedger, { ok: true } | { ok: false; used: number }>(
    SEATS,
    code,
    (cur) => {
      const r = setCapacity(cur ?? emptyLedger(code, cap.capacity, now), snap, cap.capacity, now);
      return { patch: r.ledger, result: r.ok ? { ok: true } : { ok: false, used: r.used + cap.baseReserved } };
    },
    emptyLedger(code, cap.capacity, now),
  );
}

/**
 * Verificarea invariantului `ocupat ≤ capacitate` pe toate loturile cu comenzi, din registru reconciliat cu precomenzile
 * de acum (prinde și depășirile din date istorice). Doar raport: nu modifică nimic.
 */
export async function seatViolations() {
  // Loturile cu registru sau cu comenzi active (agregat în baza de date), fiecare verificat cu imaginea lui.
  const [ledgers, perLot] = await Promise.all([
    store.list<SeatLedger>(SEATS),
    store.aggregate("preorders", { sum: [], groupBy: "lotCode", exclude: { field: "status", values: ["anulata"] } }),
  ]);
  const byCode = new Map(ledgers.map((l) => [l.id, l]));
  const codes = [...new Set([...byCode.keys(), ...perLot.flatMap((g) => (g.key ? [g.key] : []))])];
  const now = new Date();
  // Aceleași imagini ca `lotSnapshot`, dar citite o singură dată pentru toate loturile (înainte: 2–3 citiri pe lot).
  const [caps, onLots] = await Promise.all([lotSeatCapacities(codes), codes.length ? store.findBy<SnapshotRow>("preorders", "lotCode", codes) : []]);
  // Comenzile din registru care nu mai sunt pe lotul lor (mutate sau fără lot): din citirea de mai sus dacă sunt pe alt
  // lot, altfel după id (rare: anulate / fără lot).
  const byId = new Map(onLots.map((p) => [p.id, p]));
  const missing = [...new Set(ledgers.flatMap((l) => Object.keys(l.allocations ?? {})).filter((id) => !byId.has(id)))];
  for (const p of await Promise.all(missing.map((id) => store.get<SnapshotRow>("preorders", id)))) if (p) byId.set(p.id, p);
  const out = [];
  for (const code of codes) {
    const cap = caps.get(code);
    if (!cap) continue;
    const ledger = byCode.get(code) ?? null;
    // Exact ca `lotSnapshot(code)`: comenzile cu lotul scris + cele din registru care nu sunt printre ele.
    const onLot = onLots.filter((p) => p.lotCode === code);
    const here = new Set(onLot.map((p) => p.id));
    const snap: PreorderSnapshot = [
      ...onLot,
      ...Object.keys(ledger?.allocations ?? {}).filter((id) => !here.has(id)).flatMap((id) => (byId.has(id) ? [byId.get(id)!] : [])),
    ];
    const v = seatViolation(reconcile({ ...(ledger ?? emptyLedger(code, cap.capacity, now)), capacity: cap.capacity }, snap, now));
    if (v) out.push(v);
  }
  return out;
}
