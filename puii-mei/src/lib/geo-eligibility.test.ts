import { test } from "node:test";
import assert from "node:assert/strict";
import { destinationPoint, evaluateGeo, geodesicKm, validPoint } from "./geo-eligibility.ts";

const farm = { lat: 47.668, lng: 25.247 }; // Moldova-Sulița (date demo)

test("Vincenty: distanțe de referință (WGS84)", () => {
  // Ecuator, 1° longitudine = 111,319 km pe elipsoid.
  assert.ok(Math.abs(geodesicKm({ lat: 0, lng: 0 }, { lat: 0, lng: 1 }) - 111.3195) < 0.001);
  assert.equal(geodesicKm(farm, farm), 0);
  for (const bearing of [0, 45, 133, 270]) {
    const p = destinationPoint(farm, bearing, 57.25);
    assert.ok(Math.abs(geodesicKm(farm, p) - 57.25) < 1e-6, `azimut ${bearing}`);
  }
});

test("GC-09: 79,99 / 80 / 80,01 km geodezic → trece / trece / pică (limita inclusă)", () => {
  for (const bearing of [10, 100, 200, 300]) {
    const at = (km: number) => evaluateGeo({ farm, destination: destinationPoint(farm, bearing, km) }).status;
    assert.equal(at(79.99), "eligibil");
    assert.equal(at(80), "eligibil");
    assert.equal(at(80.01), "peste-limita");
  }
});

test("GC-09: coordonate lipsă, invalide, aproximative sau în afara României → nedeterminat (fail closed)", () => {
  const ok = destinationPoint(farm, 90, 10);
  for (const bad of [undefined, null, {}, { lat: NaN, lng: 25 }, { lat: "47", lng: 25 }, { lat: 52.5, lng: 13.4 }, { ...ok, approx: true }]) {
    assert.equal(evaluateGeo({ farm, destination: bad }).status, "nedeterminat");
    assert.equal(evaluateGeo({ farm: bad, destination: ok }).status, "nedeterminat");
  }
  assert.equal(validPoint(ok), true);
});

test("GC-09: ridicarea din gospodărie e la 0 km; politica e înregistrată în decizie", () => {
  const d = evaluateGeo({ farm: undefined, destination: undefined, pickup: true });
  assert.equal(d.status, "eligibil");
  assert.equal(d.distanceKm, 0);
  assert.match(evaluateGeo({ farm, destination: destinationPoint(farm, 0, 5) }).policy, /^GEO-80@/);
});
