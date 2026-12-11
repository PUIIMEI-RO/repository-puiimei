import { test } from "node:test";
import assert from "node:assert/strict";
import { calendarDaysSince } from "./today-ro.ts";

/** `lotDay` (lots.ts) = calendarDaysSince(startDate): ziua lotului pe calendarul României. */
test("ziua lotului se schimbă la miezul nopții în România, și după trecerea la ora de iarnă", () => {
  // Lot pornit pe 2 octombrie (ora de vară); 10 decembrie (ora de iarnă).
  assert.equal(calendarDaysSince("2026-10-02", new Date("2026-12-10T21:13:00Z")), 69, "23:13 în România: tot ziua 69");
  assert.equal(calendarDaysSince("2026-10-02", new Date("2026-12-10T22:00:00Z")), 70, "00:00 în România: ziua 70");
  assert.equal(calendarDaysSince("2026-12-10", new Date("2026-12-09T22:30:00Z")), 0, "00:30 în România, ziua de start");
  assert.equal(calendarDaysSince("2026-12-11", new Date("2026-12-10T12:00:00Z")), -1, "înainte de start");
});
