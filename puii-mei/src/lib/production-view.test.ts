import { test } from "node:test";
import assert from "node:assert/strict";
import { clientJournal, feedView, mortalityView, orderSeatRange } from "./production-view.ts";
import type { GrowthEntry } from "./growth-log.ts";

const e = (x: Partial<GrowthEntry>): GrowthEntry => ({ id: Math.random().toString(36), lotCode: "L", farmSlug: "f", type: "altele", date: "2026-12-01", at: "2026-12-01T10:00:00Z", note: "", by: "gospodar@x.ro", ...x });
const orders = [
  { id: "a", lotCode: "L", status: "confirmata" as const, createdAt: "1", birds: 30 },
  { id: "b", lotCode: "L", status: "confirmata" as const, createdAt: "2", birds: 20 }, // locurile 30..50: țarc 1 (30..40) + țarc 2 (40..50)
  { id: "x", lotCode: "L", status: "anulata" as const, createdAt: "0", birds: 99 },
];

test("GC08-05: jurnalul clientului nu are coordonate și nici autorul intern", () => {
  const j = clientJournal([e({ type: "mutare", lat: 47.123456, lng: 26.654321, by: "ion@ferma.ro", position: 3 })]);
  assert.equal("lat" in j[0], false);
  assert.equal("lng" in j[0], false);
  assert.equal(j[0].by, "Gospodarul");
  assert.equal(j[0].position, 3);
});

test("GC08-05: mortalitatea lotului e reală; efectul pe comandă e proporțional cu puii proprii din țarc", () => {
  const r = orderSeatRange({ id: "b" }, { code: "L" }, orders);
  assert.deepEqual(r, { start: 30, end: 50, total: 50 });
  // 4 morți în țarcul 1 (40 de pui, din care 10 ai lui b) → 1; 2 morți în țarcul 2 (10 pui, toți ai lui b) → 2; 5 pe tot lotul → 2.
  const m = mortalityView([e({ type: "mortalitate", pen: 1, count: 4 }), e({ type: "mortalitate", pen: 2, count: 2 }), e({ type: "mortalitate", count: 5 })], r);
  assert.equal(m.lotDeaths, 11);
  assert.equal(m.lotPct, 22);
  assert.equal(m.orderEffect, 5);
  assert.equal(m.orderBirds, 20);
});

test("GC08-05: furajul fără costuri", () => {
  assert.deepEqual(feedView({ feed: "porumb + grâu, fără promotori" }, [e({ type: "hranire" }), e({ type: "hranire" }), e({ type: "apa" })]), { type: "porumb + grâu, fără promotori", feedings: 2 });
});
