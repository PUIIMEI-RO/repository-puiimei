import { test } from "node:test";
import assert from "node:assert/strict";
import type { Lot } from "./domain";
import { canChangeAddress, checkAddressChange, slaughterDate } from "./delivery-address.ts";

const lot = { code: "L", farmSlug: "f", startDate: "2026-12-01", growthDays: 60 } as Lot;
const FARM = { lat: 47.65, lng: 26.25 };
const order = { status: "alocata-lot" as const, zoneId: "suceava" };
const before = new Date("2026-12-20T10:00:00Z");
const input = (location: { lat: number; lng: number } | null, address = "Strada Nouă 5, Suceava") => ({ address, location });

test("sacrificarea = pornire + durata creșterii; după ea adresa nu se mai schimbă", () => {
  assert.equal(slaughterDate(lot).toISOString().slice(0, 10), "2027-01-30");
  assert.equal(canChangeAddress(order, lot, before).ok, true);
  assert.equal(canChangeAddress(order, lot, new Date("2027-01-30T12:00:00Z")).ok, false);
});

test("livrată, anulată, în livrare sau ridicare personală: nu se schimbă", () => {
  for (const status of ["livrata", "anulata", "in-livrare"] as const) assert.equal(canChangeAddress({ ...order, status }, lot, before).ok, false);
  assert.equal(canChangeAddress({ ...order, zoneId: "ridicare-personala" }, lot, before).ok, false);
});

test("aceleași condiții de km: în limită trece, peste limită e refuzată, fără pin e refuzată", () => {
  const near = checkAddressChange(order, lot, FARM, input({ lat: 47.65, lng: 26.65 }), before);
  assert.equal(near.ok, true);
  const far = checkAddressChange(order, lot, FARM, input({ lat: 47.65, lng: 27.52 }), before);
  assert.equal(far.ok, false);
  assert.match((far as { error: string }).error, /km/);
  assert.equal(checkAddressChange(order, lot, FARM, input(null), before).ok, false);
  assert.equal(checkAddressChange(order, lot, FARM, input({ lat: 47.65, lng: 26.65 }, "x"), before).ok, false);
});

test("fără lot alocat: adresa se schimbă, iar limita se verifică la alocare", () => {
  const r = checkAddressChange({ status: "noua", zoneId: "suceava" }, null, null, input({ lat: 47.65, lng: 26.65 }), before);
  assert.deepEqual(r, { ok: true, geo: null });
});
