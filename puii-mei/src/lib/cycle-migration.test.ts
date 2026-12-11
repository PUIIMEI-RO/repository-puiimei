import { test } from "node:test";
import assert from "node:assert/strict";
import { canMigrate, legacyLots } from "./cycle-migration.ts";

const today = "2026-12-11";
const lot = (code: string, startDate: string, growthDays: number, reservedBirds = 0) => ({ code, farmSlug: "f", startDate, growthDays, reservedBirds });

test("CP-PROD-APR: inventarul cuprinde doar loturile neîncepute cu durata veche", () => {
  const r = legacyLots([lot("inceput", "2026-11-01", 70), lot("nou60", "2027-01-10", 60), lot("vechi", "2027-01-05", 70), lot("rezervat", "2027-01-02", 70, 30)], today, 60);
  assert.deepEqual(r.map((l) => [l.code, l.migratable]), [["rezervat", false], ["vechi", true]]);
  assert.match(r[0].reason, /modificare de contract/);
});

test("CP-PROD-APR: migrarea nu atinge loturile începute, pe cele cu rezervări sau pe cele deja la 60", () => {
  assert.deepEqual(canMigrate(lot("vechi", "2027-01-05", 70), today, 60), { ok: true });
  assert.equal(canMigrate(lot("azi", today, 70), today, 60).ok, false, "ziua de start contează ca început");
  assert.equal(canMigrate(lot("rez", "2027-01-05", 70, 1), today, 60).ok, false);
  assert.equal(canMigrate(lot("ok", "2027-01-05", 60), today, 60).ok, false);
});
