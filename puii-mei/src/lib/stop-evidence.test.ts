import { test } from "node:test";
import assert from "node:assert/strict";
import { evaluateStop, handoverBlocked, resolveIncident, type ParcelIncident } from "./stop-evidence.ts";

const fix = { lat: 47.64, lng: 26.25 };

test("GC08-09: oprire completă → normal", () => {
  const d = evaluateStop({ kind: "predare", temp: 3, photos: 1, requiredPhotos: 1, fix });
  assert.ok(d.ok);
  assert.equal(d.outcome, "normal");
  assert.equal(d.evidence.gps, "valid");
});

test("GC08-09: fără fotografie sau temperatură → respins", () => {
  const d = evaluateStop({ kind: "ridicare", temp: null, photos: 3, requiredPhotos: 4, fix });
  assert.ok(!d.ok);
  assert.ok(d.errors.temp && d.errors.photo);
});

test("GC08-09: fără GPS și fără motiv → respins; cu motiv → excepție, nu oprire normală", () => {
  assert.ok(!evaluateStop({ kind: "predare", temp: 3, photos: 1, requiredPhotos: 1, fix: null }).ok);
  assert.ok(!evaluateStop({ kind: "predare", temp: 3, photos: 1, requiredPhotos: 1, fix: { lat: 0, lng: 0 }, gpsException: "scurt" }).ok);
  const d = evaluateStop({ kind: "predare", temp: 3, photos: 1, requiredPhotos: 1, fix: null, gpsException: "Telefonul nu are semnal GPS în bloc" });
  assert.ok(d.ok);
  assert.equal(d.outcome, "exceptie-gps");
  assert.equal(d.evidence.gps, "exceptie");
});

test("GC08-11: temperatură neconformă → incident (fail closed)", () => {
  for (const t of [-1, 4.5, 12]) {
    const d = evaluateStop({ kind: "predare", temp: t, photos: 1, requiredPhotos: 1, fix });
    assert.ok(d.ok && d.outcome === "incident-temperatura");
  }
  const ok = evaluateStop({ kind: "predare", temp: 4, photos: 1, requiredPhotos: 1, fix });
  assert.ok(ok.ok && ok.outcome === "normal");
});

test("GC08-11: incident deschis blochează predarea; se închide doar cu decizie și notă", () => {
  const inc: ParcelIncident = { id: "i1", kind: "temperatura", stage: "predare", temp: 9, at: "t", status: "deschis" };
  assert.ok(handoverBlocked([inc]));
  assert.throws(() => resolveIncident(inc, "conform-dupa-evaluare", "ok", "admin", "t2"));
  const closed = resolveIncident(inc, "conform-dupa-evaluare", "Evaluare veterinară: produs conform", "admin", "t2");
  assert.equal(handoverBlocked([closed]), null);
  assert.throws(() => resolveIncident(closed, "retras", "a doua oară închis", "admin", "t3"));
  const withdrawn = resolveIncident(inc, "retras", "Produs retras după evaluare", "admin", "t2");
  assert.ok(handoverBlocked([withdrawn]));
});

import { corroborateGps } from "./stop-evidence.ts";

test("coroborare GPS: curierul fără semnal + clientul fără semnal, ambii cu motiv → confirmată", () => {
  const exc = { gps: "exceptie" as const, gpsException: "Fără semnal în zonă", temperature: "conforma" as const };
  assert.equal(corroborateGps({ gps: "valid", temperature: "conforma" }, "indisponibila"), "nu-e-cazul");
  assert.equal(corroborateGps(exc, undefined), "in-asteptare");
  assert.equal(corroborateGps(exc, "indisponibila", "scurt"), "in-asteptare");
  assert.equal(corroborateGps(exc, "indisponibila", "Nici telefonul meu nu are semnal aici"), "confirmata-de-client");
  assert.equal(corroborateGps(exc, { lat: 47.6, lng: 26.2 }), "neconfirmata-client-cu-semnal");
});

import { evaluateProblem, temperatureEvaluatedConform } from "./stop-evidence.ts";

test("GC08-11: problema la predare cere tip, descriere, fotografie și GPS (sau excepție)", () => {
  const bad = evaluateProblem({ kind: "altceva", note: "x", photos: 0, fix: null });
  assert.ok(!bad.ok && bad.errors.kind && bad.errors.note && bad.errors.photo && bad.errors.gpsException);
  const ok = evaluateProblem({ kind: "client-absent", note: "Nu răspunde la ușă și nici la telefon", photos: 1, fix: { lat: 47.6, lng: 26.2 } });
  assert.ok(ok.ok && ok.kind === "client-absent" && ok.gps === "valid");
  const exc = evaluateProblem({ kind: "refuz", note: "Clientul refuză coletul", photos: 1, fix: null, gpsException: "Fără semnal în zonă" });
  assert.ok(exc.ok && exc.gps === "exceptie");
});

test("GC08-11: incident închis „reîncearcă” la client absent deblochează predarea, dar nu și temperatura neconformă", () => {
  const absent: ParcelIncident = { id: "a", kind: "client-absent", stage: "predare", at: "t", status: "deschis" };
  assert.match(handoverBlocked([absent])!, /client absent/);
  const closed = resolveIncident(absent, "conform-dupa-evaluare", "Reprogramat mâine la 10", "admin", "t2");
  assert.equal(handoverBlocked([closed]), null);
  assert.equal(temperatureEvaluatedConform([closed]), false);
});
