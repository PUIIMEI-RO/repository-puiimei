import { test } from "node:test";
import assert from "node:assert/strict";
import { applyHold, emptyLedger, GRACE_MS, heldSeats, reconcile, release, releaseHold, reserve, seatViolation, setCapacity, usedSeats, type PreorderSnapshot } from "./seats-core.ts";

const now = new Date("2026-11-23T12:00:00Z");
const later = (ms: number) => new Date(now.getTime() + ms);
const lot = (cap = 40) => emptyLedger("MS-2026-01", cap, now);
const p = (id: string, birds: number, lotCode: string | null = null, status = "noua") => ({ id, birds, lotCode, status });

test("rezervarea respectă capacitatea", () => {
  let l = lot(40);
  for (const id of ["a", "b", "c", "d", "e"]) l = reserve(l, [], id, 8, now).ledger;
  assert.equal(usedSeats(l), 40);
  const r = reserve(l, [], "f", 8, now);
  assert.equal(r.ok, false);
  assert.equal(usedSeats(r.ledger), 40);
});

test("idempotentă: aceeași precomandă rezervată de două ori se numără o dată", () => {
  const a = reserve(lot(), [], "a", 8, now).ledger;
  const b = reserve(a, [], "a", 8, now);
  assert.equal(b.ok, true);
  assert.equal(usedSeats(b.ledger), 8);
});

test("eliberarea scoate locurile; eliberarea unei precomenzi necunoscute nu schimbă nimic", () => {
  const l = reserve(lot(), [], "a", 8, now).ledger;
  assert.equal(usedSeats(release(l, "a", now)!), 0);
  assert.equal(release(l, "x", now), null);
});

test("anularea sau mutarea pe alt lot din precomenzi eliberează locurile la reconciliere", () => {
  let l = reserve(lot(), [], "a", 8, now).ledger;
  l = reserve(l, [], "b", 8, now).ledger;
  const snap: PreorderSnapshot = [p("a", 8, "MS-2026-01", "anulata"), p("b", 8, "FM-2026-01", "alocata-lot")];
  assert.equal(usedSeats(reconcile(l, snap, now)), 0);
});

test("cădere între rezervare și scrierea precomenzii: locul e păstrat în perioada de grație, apoi eliberat", () => {
  const l = reserve(lot(), [], "a", 8, now).ledger; // rezervat, dar lotul nu a fost scris pe precomandă
  const snap = [p("a", 8)];
  assert.equal(usedSeats(reconcile(l, snap, later(GRACE_MS - 1000))), 8, "o cerere în curs nu pierde locul");
  assert.equal(usedSeats(reconcile(l, snap, later(GRACE_MS + 1000))), 0, "rezervarea rămasă se eliberează");
});

test("o rezervare făcută de altă cerere după imagine (precomandă necunoscută) nu e ștearsă în grație", () => {
  const l = reserve(lot(), [], "nou", 8, now).ledger;
  assert.equal(usedSeats(reconcile(l, [], later(1000))), 8);
});

test("date istorice: precomenzile cu lotul scris, lipsă din registru, sunt adoptate", () => {
  const snap = [p("v1", 30, "MS-2026-01", "alocata-lot"), p("v2", 20, "MS-2026-01", "confirmata")];
  const l = reconcile(lot(40), snap, now);
  assert.equal(usedSeats(l), 50);
  assert.deepEqual(seatViolation(l), { lot: "MS-2026-01", used: 50, capacity: 40 }, "depășirea istorică se raportează");
  assert.equal(reserve(l, snap, "nou", 1, now).ok, false, "nu se mai adaugă nimic peste");
});

test("adoptarea folosește numărul de pui din precomandă", () => {
  const l = reserve(lot(), [], "a", 8, now).ledger;
  assert.equal(usedSeats(reconcile(l, [p("a", 12, "MS-2026-01", "alocata-lot")], now)), 12);
});

test("capacitatea nu poate scădea sub locurile ocupate", () => {
  const l = reserve(lot(80), [], "a", 50, now).ledger;
  assert.equal(setCapacity(l, [], 40, now).ok, false);
  const ok = setCapacity(l, [], 60, now);
  assert.equal(ok.ok, true);
  assert.equal(ok.ledger.capacity, 60);
  assert.equal(seatViolation(ok.ledger), null);
});

test("GC-07: blocarea ia doar locuri libere; comenzile confirmate rămân; deficitul se raportează", () => {
  let l = lot(80);
  for (const id of ["a", "b", "c"]) l = reserve(l, [], id, 20, now).ledger; // 60 ocupate
  const h = applyHold(l, [], "inc:1", 40, now);
  assert.equal(h.taken, 20);
  assert.equal(h.deficit, 20);
  assert.equal(usedSeats(h.ledger), 60); // nicio comandă dislocată
  assert.equal(seatViolation(h.ledger), null);
  // Idempotentă pe id: re-aplicarea nu dublează.
  assert.equal(heldSeats(applyHold(h.ledger, [], "inc:1", 40, now).ledger), 20);
});

test("GC-08: după blocare nu se mai vinde peste capacitate; ridicarea blocării eliberează locurile", () => {
  let l: ReturnType<typeof lot> = applyHold(lot(80), [], "inc:2", 40, now).ledger;
  l = reserve(l, [], "a", 40, now).ledger;
  assert.equal(reserve(l, [], "b", 1, now).ok, false); // 40 comenzi + 40 blocate = 80
  const released = releaseHold(l, "inc:2", now)!;
  assert.equal(heldSeats(released), 0);
  assert.equal(reserve(released, [], "b", 40, now).ok, true);
  assert.equal(releaseHold(released, "inc:2", now), null);
});

test("GC-08: blocarea supraviețuiește reconcilierii cu precomenzile (nu e o rezervare de comandă)", () => {
  const l = applyHold(lot(40), [], "inc:3", 40, now).ledger;
  const r = reconcile(l, [], later(GRACE_MS * 10));
  assert.equal(heldSeats(r), 40);
});

import { CHECKOUT_HOLD_MS, checkoutSeats, placeCheckoutHold, releaseCheckoutHold } from "./seats-core.ts";

const t0 = new Date("2026-12-09T20:00:00Z");
const plus = (ms: number) => new Date(t0.getTime() + ms);

test("GC08-03: două checkout-uri concurente nu depășesc capacitatea (al doilea e refuzat, nu supra-rezervat)", () => {
  let l = emptyLedger("L", 30, t0);
  const a = placeCheckoutHold(l, [], "cos-A", 20, t0);
  assert.ok(a.ok);
  l = a.ledger;
  const b = placeCheckoutHold(l, [], "cos-B", 20, t0);
  assert.ok(!b.ok);
  assert.equal(b.free, 10);
  // Nici o precomandă fără checkout nu poate lua locurile ținute.
  assert.equal(reserve(l, [], "p-x", 11, t0).ok, false);
  assert.equal(reserve(l, [], "p-x", 10, t0).ok, true);
});

test("GC08-03: confirmarea transformă hold-ul în rezervare; hold expirat dispare fără să elibereze comenzi confirmate", () => {
  let l = emptyLedger("L", 30, t0);
  l = placeCheckoutHold(l, [], "cos-A", 20, t0).ledger;
  const conf = reserve(l, [], "p-A", 20, plus(60_000), { fromHold: "cos-A" });
  assert.ok(conf.ok);
  l = conf.ledger;
  assert.equal(usedSeats(l), 20);
  assert.equal(checkoutSeats(l, plus(60_000)), 0);
  // Alt checkout ține restul, apoi expiră: locurile lui se eliberează, comanda confirmată rămâne.
  l = placeCheckoutHold(l, [], "cos-B", 10, plus(60_000)).ledger;
  assert.equal(reserve(l, [], "p-y", 1, plus(120_000)).ok, false);
  const after = reconcile(l, [{ id: "p-A", lotCode: "L", birds: 20, status: "confirmata" }], plus(60_000 + CHECKOUT_HOLD_MS + 1));
  assert.equal(checkoutSeats(after, plus(60_000 + CHECKOUT_HOLD_MS + 1)), 0);
  assert.equal(after.allocations["p-A"], 20);
  assert.equal(reserve(after, [{ id: "p-A", lotCode: "L", birds: 20, status: "confirmata" }], "p-y", 10, plus(60_000 + CHECKOUT_HOLD_MS + 1)).ok, true);
});

test("hold idempotent (reînnoiește) și eliberabil", () => {
  let l = emptyLedger("L", 10, t0);
  l = placeCheckoutHold(l, [], "cos", 8, t0).ledger;
  const again = placeCheckoutHold(l, [], "cos", 8, plus(5000));
  assert.ok(again.ok);
  assert.equal(checkoutSeats(again.ledger, plus(5000)), 8);
  const freed = releaseCheckoutHold(again.ledger, "cos", plus(6000))!;
  assert.equal(checkoutSeats(freed, plus(6000)), 0);
});
