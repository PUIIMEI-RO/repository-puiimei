import { test } from "node:test";
import assert from "node:assert/strict";
import { NO_SIGNALS, farmMapState, positionQuality } from "./admin-map.ts";

test("culoarea: restricția și incidentul critic bat tot; apoi restanțele; apoi producția", () => {
  assert.equal(farmMapState({ ...NO_SIGNALS }).tone, "activa");
  assert.equal(farmMapState({ ...NO_SIGNALS, active: false, restrictions: 1 }).tone, "inactiva");
  assert.equal(farmMapState({ ...NO_SIGNALS, lotsGrowing: 1, birdsGrowing: 40 }).tone, "productie");
  assert.equal(farmMapState({ ...NO_SIGNALS, lotsGrowing: 1, posOverdue: 1 }).tone, "atentie");
  const s = farmMapState({ ...NO_SIGNALS, lotsGrowing: 1, birdsGrowing: 40, restrictions: 1, incidentsOpen: 2, incidentsCritical: 1 });
  assert.equal(s.tone, "critic");
  assert.deepEqual(s.reasons, ["1 restricție sanitar-veterinară activă", "1 incident critic deschis", "1 incident deschis", "1 lot în creștere (40 pui)"]);
  assert.equal(s.badge, "3");
});

test("straturile arată doar gospodăriile relevante, cu cifra lor", () => {
  const sig = { ...NO_SIGNALS, lotsGrowing: 1, birdsGrowing: 120, posOpen: 2, posOverdue: 1, toursActive: 1, parcelsActive: 8 };
  assert.deepEqual([farmMapState(sig, "productie").visible, farmMapState(sig, "productie").badge], [true, "120"]);
  assert.equal(farmMapState(sig, "incidente").visible, false);
  assert.deepEqual([farmMapState(sig, "aprovizionare").badge, farmMapState(sig, "aprovizionare").tone], ["2", "atentie"]);
  assert.equal(farmMapState(sig, "livrari").badge, "8");
  assert.equal(farmMapState({ ...NO_SIGNALS }, "livrari").visible, false);
});

test("calitatea poziției", () => {
  assert.equal(positionQuality(true, { approx: false }), "exacta");
  assert.equal(positionQuality(false, { approx: false }), "localitate");
  assert.equal(positionQuality(false, { approx: true }), "judet");
  assert.equal(positionQuality(false, null), "lipsa");
});
