import { test } from "node:test";
import assert from "node:assert/strict";
import { fixState, lastFix, requestState, validFix } from "./gps-log.ts";

const now = new Date("2026-12-09T15:00:00Z");
const at = (minAgo: number) => new Date(now.getTime() - minAgo * 60_000).toISOString();

test("GC-12: ultimul fix real din jurnal; evenimentele fără coordonate sau cu 0,0 nu contează", () => {
  const ev = [
    { at: at(30), type: "incarcare", actor: "Curier", lat: 47.6, lng: 25.2, accuracy: 12 },
    { at: at(10), type: "predare", actor: "Curier", lat: 47.65, lng: 25.3 },
    { at: at(2), type: "predare", actor: "Curier" },
    { at: at(1), type: "pozitie-cerere", actor: "Curier", lat: 0, lng: 0 },
    { at: at(0), type: "nota", actor: "Admin", lat: 47.7, lng: 25.4 },
  ];
  const f = lastFix(ev)!;
  assert.equal(f.source, "predare");
  assert.equal(f.lat, 47.65);
  assert.equal(lastFix([]), null);
  assert.equal(validFix({ lat: 0, lng: 0 }), false);
  assert.equal(validFix({ lat: "47", lng: 25 }), false);
});

test("GC-12: proaspăt (≤ 5 min) / ultim cunoscut cu vârsta / indisponibil — fără poziție inventată", () => {
  const fix = (m: number) => ({ lat: 47, lng: 25, at: at(m), actor: "c", source: "cerere" as const });
  assert.equal(fixState(fix(3), now).state, "proaspat");
  const old = fixState(fix(42), now);
  assert.equal(old.state, "ultim-cunoscut");
  assert.equal(old.state === "ultim-cunoscut" ? old.ageMinutes : -1, 42);
  assert.deepEqual(fixState(null, now), { state: "indisponibil" });
});

test("GC-12: cererea autorizată expiră după 10 minute fără răspuns", () => {
  assert.equal(requestState({ id: "r", at: at(3), by: "a" }, now), "asteapta");
  assert.equal(requestState({ id: "r", at: at(11), by: "a" }, now), "expirat");
  assert.equal(requestState({ id: "r", at: at(11), by: "a", answeredAt: at(9) }, now), "raspuns");
  assert.equal(requestState({ id: "r", at: at(2), by: "a", declinedAt: at(1) }, now), "refuzat");
});
