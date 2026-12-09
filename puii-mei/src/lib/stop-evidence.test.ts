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
