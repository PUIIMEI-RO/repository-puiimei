import { test } from "node:test";
import assert from "node:assert/strict";
import { finalRegularization, settleDeliveries } from "./delivery-settlement.ts";

const base = { orderedBirds: 10, priceBaniPerKg: 3000, advanceBani: 45000 };

test("GC08-06: 8 pui / 28 kg apoi 2 pui / 7 kg", () => {
  const r = settleDeliveries({ ...base, deliveries: [{ deliveryId: "L1", birds: 8, grams: 28000 }, { deliveryId: "L2", birds: 2, grams: 7000 }] });
  assert.deepEqual(r.lines.map((l) => [l.valueBani, l.advanceCreditBani, l.toPayBani]), [[84000, 36000, 48000], [21000, 9000, 12000]]);
  assert.equal(r.creditedBani, 45000);
  const f = finalRegularization({ ...base, deliveries: [{ deliveryId: "L1", birds: 8, grams: 28000 }, { deliveryId: "L2", birds: 2, grams: 7000 }] });
  assert.equal(f.totalValueBani, 105000);
  assert.equal(f.remainingCreditBani, 0);
  assert.equal(f.toPayBani, 0);
  assert.equal(f.refundBani, 0);
});

test("idempotent: aceeași livrare nu se numără de două ori", () => {
  const r = settleDeliveries({ ...base, deliveries: [{ deliveryId: "L1", birds: 8, grams: 28000 }, { deliveryId: "L1", birds: 8, grams: 28000 }] });
  assert.equal(r.lines.length, 1);
  assert.equal(r.creditedBani, 36000);
});

test("rotunjire: suma creditelor = avansul exact", () => {
  const deliveries = [1, 1, 1].map((b, i) => ({ deliveryId: `L${i}`, birds: b, grams: 3500 }));
  const r = settleDeliveries({ orderedBirds: 3, priceBaniPerKg: 3000, advanceBani: 10000, deliveries });
  assert.deepEqual(r.lines.map((l) => l.advanceCreditBani), [3333, 3333, 3334]);
  assert.equal(r.creditedBani, 10000);
});

test("pui nelivrați: restul avansului se creditează la regularizare, fără dublare", () => {
  const f = finalRegularization({ ...base, deliveries: [{ deliveryId: "L1", birds: 8, grams: 28000 }] });
  assert.equal(f.remainingCreditBani, 9000);
  assert.equal(f.totalValueBani, 84000);
  // datorat total 84000 − 45000 = 39000; plătit deja pe livrare 48000 → restituire 9000
  assert.equal(f.toPayBani, 0);
  assert.equal(f.refundBani, 9000);
});

test("credit peste valoare → restituire, nu sold negativ", () => {
  const r = settleDeliveries({ orderedBirds: 1, priceBaniPerKg: 1000, advanceBani: 5000, deliveries: [{ deliveryId: "L1", birds: 1, grams: 2000 }] });
  assert.equal(r.lines[0].toPayBani, 0);
  assert.equal(r.lines[0].refundBani, 3000);
});

test("validări", () => {
  assert.throws(() => settleDeliveries({ ...base, deliveries: [{ deliveryId: "L1", birds: 11, grams: 1 }] }));
  assert.throws(() => settleDeliveries({ ...base, orderedBirds: 0, deliveries: [] }));
  assert.throws(() => settleDeliveries({ ...base, advanceBani: 1.5, deliveries: [] }));
});

import { orderSettlementView } from "./delivery-settlement.ts";

test("vedere: fără colet cântărit și predat → estimat", () => {
  assert.equal(orderSettlementView({ ...base, advanceConfirmed: true, parcel: null, closed: false }).state, "estimat");
  assert.equal(orderSettlementView({ ...base, advanceConfirmed: true, parcel: { id: "P", birds: 10, weightGrams: 35000, delivered: false }, closed: false }).state, "estimat");
});

test("vedere: livrare cu 8 din 10 pui, apoi regularizare finală", () => {
  const parcel = { id: "P", birds: 8, weightGrams: 28000, delivered: true };
  const v = orderSettlementView({ ...base, advanceConfirmed: true, parcel, closed: false });
  assert.ok(v.state === "pe-livrare");
  assert.deepEqual([v.line.valueBani, v.line.advanceCreditBani, v.line.toPayBani], [84000, 36000, 48000]);
  const f = orderSettlementView({ ...base, advanceConfirmed: true, parcel, closed: true });
  assert.ok(f.state === "final" && f.final);
  assert.equal(f.final.remainingCreditBani, 9000);
  assert.equal(f.final.refundBani, 9000);
});

test("vedere: avans neconfirmat → credit 0", () => {
  const v = orderSettlementView({ ...base, advanceConfirmed: false, parcel: { id: "P", birds: 10, weightGrams: 35000, delivered: true }, closed: false });
  assert.ok(v.state === "pe-livrare");
  assert.equal(v.line.advanceCreditBani, 0);
  assert.equal(v.line.toPayBani, 105000);
});
