import { test } from "node:test";
import assert from "node:assert/strict";
import { advanceTotal, compensate, COMPENSATION_DISCLOSURE, finalSettlement, MORTALITY_POLICY, mortalityPolicyAt, reserveFromPolicy, reserveState, type ReserveEvent } from "./mortality-reserve.ts";

// GC-10, exemplul din CP-GC01: valoare 1200 lei, avans 550 lei din care 50 rezervă → rest 650 oricum s-ar folosi rezerva.
const LEI = 100;
const priceBaniPerKg = 30 * LEI;
const deliveredGrams = 40_000; // 40 kg × 30 lei = 1200 lei
const advance = advanceTotal(500 * LEI, 50 * LEI);
const constituted: ReserveEvent = { kind: "constituita", bani: 50 * LEI, at: "t0" };

test("GC-10: rest de plată 650 lei, indiferent de cât s-a folosit din rezervă; rezerva se închide la 0", () => {
  assert.equal(advance, 550 * LEI);
  for (const used of [0, 20, 50, 80]) {
    const ev: ReserveEvent[] = [constituted, ...(used ? [{ kind: "utilizata", costId: "c1", bani: used * LEI, at: "t1" } as const] : [])];
    const s = finalSettlement({ deliveredGrams, priceBaniPerKg, advanceBani: advance, reserveEvents: ev });
    assert.equal(s.totalBani, 1200 * LEI);
    assert.equal(s.toPayBani, 650 * LEI, `utilizat ${used}`);
    assert.equal(s.refundBani, 0);
    assert.equal(s.reserveClosingBani, 0);
    assert.equal(s.reserve.available, 0);
  }
});

test("GC-10: costul efectiv se înregistrează o singură dată; peste rezervă rămâne la gospodărie, nu la client", () => {
  const st = reserveState([constituted, { kind: "utilizata", costId: "c1", bani: 30 * LEI, at: "t1" }, { kind: "utilizata", costId: "c1", bani: 30 * LEI, at: "t2" }, { kind: "utilizata", costId: "c2", bani: 40 * LEI, at: "t3" }]);
  assert.equal(st.used, 50 * LEI);
  assert.equal(st.uncovered, 20 * LEI);
  assert.equal(st.available, 0);
});

test("GC-10: avans peste total → anomalie semnalată (nu există rambursare), nu sold negativ; fără supliment de mortalitate", () => {
  const s = finalSettlement({ deliveredGrams: 15_000, priceBaniPerKg, advanceBani: advance, reserveEvents: [constituted] }); // 450 lei
  assert.equal(s.totalBani, 450 * LEI);
  assert.equal(s.toPayBani, 0);
  assert.equal(s.refundBani, 100 * LEI);
});

test("ECO-MORT: rezerva acoperă 11% mortalitate (fondator, seriile reale 2026): necesar × 11/89; politică nedecisă → „indisponibil”", () => {
  assert.equal(MORTALITY_POLICY.status, "aprobata");
  assert.equal(MORTALITY_POLICY.coveredMortalityPct, 11);
  assert.equal(MORTALITY_POLICY.version, "2026-12-12");
  const r = reserveFromPolicy(890 * LEI);
  assert.deepEqual(r.state === "calculat" ? r.reserveBani : null, 110 * LEI); // 890 + 110 = 1000 → după 11% pierderi rămân 890
  // Versiunea veche (5%) rămâne calculabilă explicit, pentru istoric.
  const old = reserveFromPolicy(950 * LEI, { ...MORTALITY_POLICY, version: "2026-12-09", coveredMortalityPct: 5 });
  assert.deepEqual(old.state === "calculat" ? old.reserveBani : null, 50 * LEI);
  assert.equal(reserveFromPolicy(500 * LEI, { ...MORTALITY_POLICY, status: "nedecisa" }).state, "indisponibil");
});

test("GC-11: deficitul se compensează din alte loturi, parțial, la același preț, doar cu informarea acceptată", () => {
  const lots = [{ lotCode: "A", free: 3 }, { lotCode: "B", free: 0 }, { lotCode: "C", free: 10 }];
  assert.equal(compensate({ deficitBirds: 5, contractPriceBaniPerKg: priceBaniPerKg, lots }).state, "indisponibil");
  const r = compensate({ deficitBirds: 5, contractPriceBaniPerKg: priceBaniPerKg, lots, acceptedDisclosureVersion: COMPENSATION_DISCLOSURE.version });
  assert.equal(r.state, "alocat");
  if (r.state !== "alocat") return;
  assert.deepEqual(r.parts, [{ lotCode: "A", birds: 3, priceBaniPerKg }, { lotCode: "C", birds: 2, priceBaniPerKg }]);
  assert.equal(r.remainingDeficit, 0);
  const short = compensate({ deficitBirds: 20, contractPriceBaniPerKg: priceBaniPerKg, lots, acceptedDisclosureVersion: COMPENSATION_DISCLOSURE.version });
  assert.equal(short.state === "alocat" ? short.remainingDeficit : -1, 7);
});

test("ECO-MORT: procentul în vigoare la data contractului (fără retroactivitate)", () => {
  assert.equal(mortalityPolicyAt("2026-12-10T10:00:00Z").coveredMortalityPct, 5);
  assert.equal(mortalityPolicyAt("2026-12-12T00:30:00Z").coveredMortalityPct, 11);
  assert.equal(mortalityPolicyAt("2026-11-01").coveredMortalityPct, 5);
});
