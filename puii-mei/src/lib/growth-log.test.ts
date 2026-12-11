import { test } from "node:test";
import assert from "node:assert/strict";
import type { Lot } from "./domain";
import { dailyPenWork, growthAlerts, penPlannedPosition } from "./growth-log.ts";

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

test("G05: amplasamentul zilei pentru un țarc pornit (ziua 1 → 1, ziua 15 → 1, ziua 22 → 8)", () => {
  const now = new Date("2026-12-09T10:00:00Z");
  const started = (daysAgo: number) => new Date(now.getTime() - daysAgo * 86_400_000).toISOString().slice(0, 10);
  assert.equal(penPlannedPosition(started(0), now), 1);
  assert.equal(penPlannedPosition(started(14), now), 1);
  assert.equal(penPlannedPosition(started(21), now), 8);
  // CP-PROD-APR (11.12.2026): ciclul implicit e 60 de zile; ziua 60 → poziția 4, ziua 61 nu mai există.
  assert.equal(penPlannedPosition(started(59), now), 4);
  assert.equal(penPlannedPosition(started(60), now), null);
});
