import { test } from "node:test";
import assert from "node:assert/strict";
import { PROPOSED_FEED_SCHEMA as S, assertFeedOnlyDepot, penFeedState, penRequirement, startCheck, totalGramsPerBird, validateSchema, type FeedReception } from "./feed-supply.ts";

const approved = { ...S, status: "aprobată" as const };
const rec = (pen: number, phase: string, grams: number): FeedReception => ({ id: `${pen}${phase}${grams}`, lotCode: "L", farmSlug: "f", pen, phase, grams, feedLot: "FL-1", supplier: "Furnizor", at: "x", by: "g" });

test("GL-APR-001: schema propusă e coerentă (zilele 1–60, fără goluri), 6,6 kg / pui", () => {
  assert.deepEqual(validateSchema(S), []);
  assert.equal(totalGramsPerBird(S), 6600);
  assert.match(validateSchema({ ...S, phases: S.phases.slice(1) }).join(" "), /ziua 1/);
  assert.match(validateSchema({ ...S, plannedDays: 70 }).join(" "), /exact 70/);
  assert.match(validateSchema({ ...S, phases: [{ ...S.phases[0], gramsPerBird: 0 }, ...S.phases.slice(1)] }).join(" "), /pozitiv/);
});

test("GL-APR-001: necesarul = efectivul confirmat × necesarul pe pui și fază, exact, fără rezervă", () => {
  const r = penRequirement(1, 40, S);
  assert.deepEqual(r.phases.map((p) => p.grams), [36_000, 104_000, 124_000]);
  assert.equal(r.grams, 264_000, "40 × 6,6 kg = 264 kg, fără procent în plus");
  assert.equal(penRequirement(2, 37, S).grams, 37 * 6600);
});

test("GL-APR-001: recepția pe fază, stoc = primit − consumat − pierdut, fără dublă contabilizare", () => {
  const req = penRequirement(1, 40, S);
  const st = penFeedState(req, [rec(1, "starter", 36_000), rec(1, "crestere", 100_000), rec(2, "starter", 36_000)], [
    { id: "c", lotCode: "L", pen: 1, phase: "starter", kind: "consum", grams: 5_000, at: "x", by: "g" },
    { id: "p", lotCode: "L", pen: 1, phase: "starter", kind: "pierdere", grams: 500, at: "x", by: "g" },
  ]);
  assert.equal(st.complete, false);
  assert.deepEqual(st.missing.map((m) => [m.key, m.grams]), [["crestere", 4_000], ["finisare", 124_000]]);
  assert.equal(st.stock, 136_000 - 5_000 - 500, "recepția altui țarc nu contează aici");
});

test("GL-APR-001: gărzile pornirii — avertizează cu schema propusă, blochează cu schema aprobată; excepția documentată trece", () => {
  const req = penRequirement(1, 40, S);
  const empty = penFeedState(req, [], []);
  const full = penFeedState(req, S.phases.map((p) => rec(1, p.key, 40 * p.gramsPerBird)), []);
  const storage = { farmSlug: "f", declaredKg: 600, verifiedKg: 600, verifiedAt: "x", verifiedBy: "m", shared: false };
  const draft = startCheck({ schema: S, pen: empty, lotRequirementGrams: 528_000, storage: null });
  assert.deepEqual([draft.ok, draft.enforced], [true, false]);
  assert.equal(draft.problems.length, 3);
  const blocked = startCheck({ schema: approved, pen: empty, lotRequirementGrams: 528_000, storage });
  assert.equal(blocked.ok, false);
  assert.match(blocked.problems.join(" "), /lipsesc/);
  assert.equal(startCheck({ schema: approved, pen: full, lotRequirementGrams: 528_000, storage }).ok, true);
  assert.equal(startCheck({ schema: approved, pen: full, lotRequirementGrams: 700_000, storage }).ok, false, "spațiu sub necesarul integral simultan");
  assert.equal(startCheck({ schema: approved, pen: full, lotRequirementGrams: 528_000, storage: { ...storage, verifiedAt: undefined } }).ok, false, "spațiu declarat, neverificat");
  const exc = { id: "e", lotCode: "L", pen: 1, reason: "furnizor întârziat, restul vine mâine", at: "x", by: "admin" };
  assert.equal(startCheck({ schema: approved, pen: empty, lotRequirementGrams: 528_000, storage, exception: exc }).ok, true);
});

test("GL-LOG-001: depozitele temporare sunt doar pentru furaje", () => {
  assert.doesNotThrow(() => assertFeedOnlyDepot("furaje"));
  assert.throws(() => assertFeedOnlyDepot("pui"), /doar pentru furaje/);
});
