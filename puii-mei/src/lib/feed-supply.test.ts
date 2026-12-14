import { test } from "node:test";
import assert from "node:assert/strict";
import { PROPOSED_FEED_SCHEMA as S, assertFeedOnlyDepot, coveredDays, feedKgPerBird, slaughterWindow, withWindow, penFeedState, penRequirement, startCheck, totalGramsPerBird, validateSchema, type FeedReception } from "./feed-supply.ts";
import { feedAdvance } from "./pricing.ts";

const approved = { ...S, status: "aprobată" as const };
const rec = (pen: number, phase: string, grams: number): FeedReception => ({ id: `${pen}${phase}${grams}`, lotCode: "L", farmSlug: "f", pen, phase, grams, feedLot: "FL-1", supplier: "Furnizor", at: "x", by: "g" });

test("GL-APR-001: schema propusă (din seriile reale 2026) e coerentă (zilele 1–60 + fereastra 61–65), 8,65 kg / pui", () => {
  assert.deepEqual(validateSchema(S), []);
  assert.equal(totalGramsPerBird(S), 8650);
  assert.equal(coveredDays(S), 65);
  assert.equal(feedKgPerBird(S), 8.65);
  assert.match(validateSchema({ ...S, phases: S.phases.slice(1) }).join(" "), /ziua 1/);
  assert.match(validateSchema({ ...S, plannedDays: 70 }).join(" "), /exact 75/);
  assert.match(validateSchema({ ...S, phases: [{ ...S.phases[0], gramsPerBird: 0 }, ...S.phases.slice(1)] }).join(" "), /pozitiv/);
});

test("GL-APR-001: necesarul = efectivul confirmat × necesarul pe pui și fază, exact, fără rezervă", () => {
  const r = penRequirement(1, 40, S);
  assert.deepEqual(r.phases.map((p) => p.grams), [48_000, 112_000, 140_000, 46_000]);
  assert.equal(r.grams, 346_000, "40 × 8,65 kg = 346 kg (fereastra inclusă), fără procent în plus");
  assert.equal(penRequirement(2, 37, S).grams, 37 * 8650);
});

test("GL-APR-001: recepția pe fază, stoc = primit − consumat − pierdut, fără dublă contabilizare", () => {
  const req = penRequirement(1, 40, S);
  const st = penFeedState(req, [rec(1, "starter", 48_000), rec(1, "crestere", 108_000), rec(2, "starter", 48_000)], [
    { id: "c", lotCode: "L", pen: 1, phase: "starter", kind: "consum", grams: 5_000, at: "x", by: "g" },
    { id: "p", lotCode: "L", pen: 1, phase: "starter", kind: "pierdere", grams: 500, at: "x", by: "g" },
  ]);
  assert.equal(st.complete, false);
  assert.deepEqual(st.missing.map((m) => [m.key, m.grams]), [["crestere", 4_000], ["finisare", 140_000], ["fereastra", 46_000]]);
  assert.equal(st.stock, 156_000 - 5_000 - 500, "recepția altui țarc nu contează aici");
});

test("GL-APR-001: gărzile pornirii — avertizează cu schema propusă, blochează cu schema aprobată; excepția documentată trece", () => {
  const req = penRequirement(1, 40, S);
  const empty = penFeedState(req, [], []);
  const full = penFeedState(req, S.phases.map((p) => rec(1, p.key, 40 * p.gramsPerBird)), []);
  const storage = { farmSlug: "f", declaredKg: 650, verifiedKg: 650, verifiedAt: "x", verifiedBy: "m", shared: false };
  const draft = startCheck({ schema: S, pen: empty, lotRequirementGrams: 600_000, storage: null });
  assert.deepEqual([draft.ok, draft.enforced], [true, false]);
  assert.equal(draft.problems.length, 3);
  const blocked = startCheck({ schema: approved, pen: empty, lotRequirementGrams: 600_000, storage });
  assert.equal(blocked.ok, false);
  assert.match(blocked.problems.join(" "), /lipsesc/);
  assert.equal(startCheck({ schema: approved, pen: full, lotRequirementGrams: 600_000, storage }).ok, true);
  assert.equal(startCheck({ schema: approved, pen: full, lotRequirementGrams: 700_000, storage }).ok, false, "spațiu sub necesarul integral simultan");
  assert.equal(startCheck({ schema: approved, pen: full, lotRequirementGrams: 600_000, storage: { ...storage, verifiedAt: undefined } }).ok, false, "spațiu declarat, neverificat");
  const exc = { id: "e", lotCode: "L", pen: 1, reason: "furnizor întârziat, restul vine mâine", at: "x", by: "admin" };
  assert.equal(startCheck({ schema: approved, pen: empty, lotRequirementGrams: 600_000, storage, exception: exc }).ok, true);
});

test("GL-LOG-001: depozitele temporare sunt doar pentru furaje", () => {
  assert.doesNotThrow(() => assertFeedOnlyDepot("furaje"));
  assert.throws(() => assertFeedOnlyDepot("pui"), /doar pentru furaje/);
});

test("Fereastra de sacrificare (fondator, 13.12.2026): MASTER o schimbă, faza se mută după ciclu, necesarul și avansul o urmează", () => {
  const w3 = withWindow(S, 3, 690);
  assert.deepEqual(validateSchema(w3), []);
  assert.deepEqual(w3.phases.at(-1), { ...S.phases.at(-1)!, fromDay: 61, toDay: 63, gramsPerBird: 690 });
  assert.equal(feedKgPerBird(w3), 8.19);
  const none = withWindow(S, 0, 0);
  assert.deepEqual([none.windowDays, none.phases.length, coveredDays(none), feedKgPerBird(none)], [0, 3, 60, 7.5]);
  assert.deepEqual(slaughterWindow({ startDate: "2027-03-01", growthDays: 60 }, 5), { from: "2027-04-30", to: "2027-05-05" });
  // Avansul folosește exact furajul din schemă: 10 pui × 8,65 kg × 3,5 lei + 10 × 7 lei, plus rezerva ECO-MORT.
  const adv = feedAdvance(10, 3.5, 7, feedKgPerBird(S));
  assert.equal(adv.kg, 86.5);
  assert.equal(adv.feedAmount, 302.75);
  assert.equal(feedAdvance(10, 3.5, 7).kg, 86.5, "implicit = schema propusă, nu vechiul ~9,8 kg");
  assert.equal(feedAdvance(10, 3.5, 7, feedKgPerBird(w3)).kg, 81.9, "o schimbare în MASTER se vede în avans");
});
