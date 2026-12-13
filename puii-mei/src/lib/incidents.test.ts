import { test } from "node:test";
import assert from "node:assert/strict";
import { blocking, blockMessage, defaultSeverity, incidentNumber, isActive, liftRestriction, moveIncident, validateRestriction, type Incident, type VetRestriction } from "./incidents.ts";

const now = new Date("2026-12-13T10:00:00Z");
const inc = (p: Partial<Incident> = {}): Incident => ({
  id: "i1",
  number: "INC-2026-00001",
  farmSlug: "g1",
  category: "mortalitate",
  severity: "majora",
  title: "Mortalitate",
  description: "",
  occurredOn: "2026-12-12",
  reportedAt: "2026-12-12T08:00:00Z",
  reportedBy: "Gospodar",
  reporterRole: "gospodar",
  status: "raportat",
  measures: [],
  restrictionIds: [],
  history: [],
  ...p,
});

test("ciclul incidentului: analiză → cauză obligatorie → măsuri → închidere cu măsură și rezultat → redeschidere cu motiv", () => {
  let i = moveIncident(inc(), "analizeaza", "Admin", "", now);
  assert.equal(i.status, "in-analiza");
  assert.throws(() => moveIncident(i, "masuri", "Admin", "", now), /cauza/);
  i = moveIncident({ ...i, cause: "Ventilație defectă în țarcul 2" }, "masuri", "Admin", "", now);
  assert.equal(i.status, "masuri");
  assert.throws(() => moveIncident(i, "inchide", "Admin", "rezolvat", now), /măsură/);
  i = { ...i, measures: [{ id: "m1", text: "Reparat ventilatorul", at: now.toISOString(), by: "Admin" }] };
  assert.throws(() => moveIncident(i, "inchide", "Admin", "", now), /rezultatul/);
  i = moveIncident(i, "inchide", "Admin", "Mortalitatea a revenit la normal", now);
  assert.equal(i.status, "inchis");
  assert.ok(i.closedAt);
  assert.throws(() => moveIncident(i, "redeschide", "Admin", "", now), /motivul/);
  i = moveIncident(i, "redeschide", "Admin", "A reapărut mortalitatea", now);
  assert.equal(i.status, "in-analiza");
  assert.equal(i.closedAt, undefined);
  assert.deepEqual(i.history.map((e) => e.to), ["in-analiza", "masuri", "inchis", "in-analiza"]);
  assert.throws(() => moveIncident(inc(), "inchide", "Admin", "x", now), /nu se poate aplica/);
});

test("gravitatea implicită și numărul", () => {
  assert.equal(defaultSeverity("boala-suspiciune"), "critica");
  assert.equal(defaultSeverity("mortalitate"), "majora");
  assert.equal(defaultSeverity("livrare"), "minora");
  assert.equal(incidentNumber(2026, 7), "INC-2026-00007");
});

const r = (p: Partial<VetRestriction> = {}): VetRestriction => ({ id: "r1", kind: "carantina", farmSlug: "g1", reason: "Focar în zonă", imposedAt: now.toISOString(), imposedBy: "Admin", ...p });

test("efectele restricțiilor: gospodărie / lot / țarc, tip, expirare, ridicare", () => {
  const today = "2026-12-13";
  // Carantina pe gospodărie oprește tot, pe orice lot.
  assert.equal(blocking([r()], { farmSlug: "g1", lotCode: "L1" }, "livrare", today).length, 1);
  assert.equal(blocking([r()], { farmSlug: "g1", lotCode: "L1", pen: 2 }, "populare", today).length, 1);
  assert.equal(blocking([r()], { farmSlug: "g2", lotCode: "L9" }, "livrare", today).length, 0);
  // Pe lot: celelalte loturi nu sunt afectate.
  assert.equal(blocking([r({ lotCode: "L1" })], { farmSlug: "g1", lotCode: "L2" }, "livrare", today).length, 0);
  // Perioada de așteptare: doar livrarea, până la data ei inclusiv.
  const wait = r({ kind: "perioada-asteptare", lotCode: "L1", validUntil: "2026-12-15" });
  assert.equal(blocking([wait], { farmSlug: "g1", lotCode: "L1" }, "livrare", today).length, 1);
  assert.equal(blocking([wait], { farmSlug: "g1", lotCode: "L1" }, "rezervari", today).length, 0);
  assert.equal(isActive(wait, "2026-12-15"), true);
  assert.equal(isActive(wait, "2026-12-16"), false);
  // Interdicția de populare pe țarcuri anume.
  const pens = r({ kind: "interdictie-populare", lotCode: "L1", pens: [2] });
  assert.equal(blocking([pens], { farmSlug: "g1", lotCode: "L1", pen: 1 }, "populare", today).length, 0);
  assert.equal(blocking([pens], { farmSlug: "g1", lotCode: "L1", pen: 2 }, "populare", today).length, 1);
  // Ridicată: nu mai blochează.
  const lifted = liftRestriction(r(), "Admin", "Analize negative", "Adeverința DSV 123/13.12.2026", now);
  assert.equal(blocking([lifted], { farmSlug: "g1" }, "livrare", today).length, 0);
  assert.match(blockMessage([r({ lotCode: "L1" })], "livrare"), /Carantină.*lotul L1.*livrarea/);
});

test("ridicarea cere motiv și actul veterinar; validarea restricției noi", () => {
  assert.throws(() => liftRestriction(r(), "Admin", "ok", "DSV", now), /motivul/);
  assert.throws(() => liftRestriction(r(), "Admin", "Analize negative", "", now), /actului veterinar/);
  assert.throws(() => liftRestriction(liftRestriction(r(), "A", "Analize negative", "DSV 1", now), "A", "Analize negative", "DSV 1", now), /deja/);
  const today = "2026-12-13";
  assert.throws(() => validateRestriction({ kind: "perioada-asteptare", reason: "Tratament antibiotic" }, today), /data de sfârșit/);
  assert.throws(() => validateRestriction({ kind: "carantina", reason: "x" }, today), /motivul/);
  assert.throws(() => validateRestriction({ kind: "carantina", reason: "Focar în zonă", pens: [1] }, today), /lot/);
  assert.doesNotThrow(() => validateRestriction({ kind: "perioada-asteptare", reason: "Tratament antibiotic", validUntil: "2026-12-20", lotCode: "L1" }, today));
});
