import { test } from "node:test";
import assert from "node:assert/strict";
import type { Lot } from "./domain";
import { dailyPenWork, expectedMoves, growthAlerts, penPlannedPosition } from "./growth-log.ts";

const lot = { code: "TEST", farmSlug: "TEST", season: "vara", startDate: "2026-11-01", growthDays: 60, penStarts: [{ n: 1, date: "2026-11-01", by: "test", at: "" }] } as const;
const fixture = { ...lot, penStarts: [...lot.penStarts] } as Lot;
const now = new Date("2026-11-24T11:00:00Z");

test("sezonul ales prevalează, țarcurile tinere nu se mută înainte de termen", () => {
  assert.equal(dailyPenWork(fixture, "2026-11-01", now), "mutare");
  assert.equal(dailyPenWork(fixture, "2026-11-07", now), null);
  assert.equal(dailyPenWork({ ...fixture, season: "iarna" }, "2026-11-07", now), "asternut");
  assert.equal(dailyPenWork({ ...fixture, season: undefined }, "2026-11-01", now), "asternut");
});

test("iarna nu generează alerte false de mutare", () => {
  assert.ok(growthAlerts([fixture], [], now).some((a) => a.kind === "mutare"));
  assert.ok(!growthAlerts([{ ...fixture, season: "iarna" }], [], now).some((a) => a.kind === "mutare"));
});

test("G05: amplasamentul zilei — la interior nimic; prima zi afară (vârsta 21) → 1; vârsta 34 → 14, 35 → 1", () => {
  const now = new Date("2026-12-09T10:00:00Z");
  const started = (daysAgo: number) => new Date(now.getTime() - daysAgo * 86_400_000).toISOString().slice(0, 10);
  assert.equal(penPlannedPosition(started(0), now), null);
  assert.equal(penPlannedPosition(started(20), now), null);
  assert.equal(penPlannedPosition(started(21), now), 1);
  assert.equal(penPlannedPosition(started(34), now), 14);
  assert.equal(penPlannedPosition(started(35), now), 1);
  // CP-PROD-APR (11.12.2026): ciclul implicit e 60 de zile; ziua 60 → poziția 11, ziua 61 nu mai există.
  assert.equal(penPlannedPosition(started(59), now), 11);
  assert.equal(penPlannedPosition(started(60), now), null);
});

test("vremea (fondator, 13.12.2026): ziua notată „rămâne la interior” ține locul mutării — fără alertă, fără restanță", () => {
  const now = new Date("2026-12-09T10:00:00Z");
  const lotAlerts = (entries: Parameters<typeof growthAlerts>[1]) => growthAlerts([fixture], entries, now).filter((a) => a.kind === "mutare");
  assert.ok(lotAlerts([]).length > 0);
  const pens = fixture.penStarts ?? [];
  const yesterday = new Date(now.getTime() - 86_400_000).toISOString().slice(0, 10);
  const weather = pens.map((p, i) => ({ id: `w${i}`, lotCode: fixture.code, farmSlug: fixture.farmSlug, pen: p.n, type: "interior-vreme" as const, date: yesterday, at: `${yesterday}T08:00:00Z`, note: "ploaie", by: "test" }));
  assert.equal(lotAlerts(weather).length, 0);
  const start = pens[0].date;
  assert.equal(expectedMoves(fixture, start, now, 2), Math.max(0, expectedMoves(fixture, start, now) - 2));
});
