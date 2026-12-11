import { test } from "node:test";
import assert from "node:assert/strict";
import { lastCareDayOfWeek, lotLastCareDate, weekCareComplete, weekDates, weekSummary, weekday } from "./weekly-summary.ts";

test("C07: săptămâna luni → duminică și ultima zi de îngrijire", () => {
  assert.equal(weekday("2026-12-13"), 7, "13.12.2026 e duminică");
  assert.deepEqual([weekDates("2026-12-10")[0], weekDates("2026-12-10")[6]], ["2026-12-07", "2026-12-13"]);
  assert.equal(lastCareDayOfWeek("2026-12-10", "2027-02-01"), "2026-12-13", "duminica");
  assert.equal(lastCareDayOfWeek("2026-12-08", "2026-12-10"), "2026-12-10", "lotul se termină joi ⇒ joi");
});

test("C07 (fondator 10.12): rezumatul automat pleacă după ultima îngrijire a săptămânii, nu înainte", () => {
  assert.equal(weekCareComplete("2026-12-13", "2027-02-01", 5, 5), true, "duminică, toți pașii confirmați");
  assert.equal(weekCareComplete("2026-12-13", "2027-02-01", 4, 5), false, "duminică, încă un pas");
  assert.equal(weekCareComplete("2026-12-12", "2027-02-01", 5, 5), false, "sâmbătă nu e ultima zi");
  assert.equal(weekCareComplete("2026-12-10", "2026-12-10", 3, 3), true, "ultima zi a lotului, în mijlocul săptămânii");
  assert.equal(weekCareComplete("2026-12-13", "2027-02-01", 0, 0), false, "fără pași, fără rezumat");
});

test("C07: rezumatul (parțial la cerere) numără doar săptămâna, până azi, fără date private", () => {
  const s = weekSummary(
    {
      lotCode: "L1",
      lotDay: 20,
      growthDays: 60,
      upTo: "2026-12-10",
      partial: true,
      checks: [
        { date: "2026-12-06", task: "hrana-dimineata" }, // săptămâna trecută
        { date: "2026-12-07", task: "hrana-dimineata" },
        { date: "2026-12-07", task: "hrana-seara" },
        { date: "2026-12-09", task: "stare" },
        { date: "2026-12-11", task: "hrana-seara" }, // după „azi”
      ],
      journal: [
        { date: "2026-12-08", type: "mutare", photoId: "p1", position: 3, pen: 1 },
        { date: "2026-12-09", type: "mortalitate", count: 2 },
      ],
      notes: ["Avansul pentru P-1 a fost primit"],
    },
    "2026-W50",
  );
  assert.deepEqual({ careDays: s.careDays, feedings: s.feedings, moves: s.moves, photos: s.photos, losses: s.losses }, { careDays: 3, feedings: 2, moves: 1, photos: 1, losses: 2 });
  assert.match(s.lines[0], /incompletă \(2026-12-07 – 2026-12-10\)/);
  assert.match(s.lines.join("\n"), /ziua 21 din 60/);
  assert.match(s.lines.at(-1)!, /Avansul/);
  assert.doesNotMatch(s.lines.join("\n"), /\d{2}\.\d{4,}/, "fără coordonate");
  const en = weekSummary({ lotCode: "L1", lotDay: 20, growthDays: 60, upTo: "2026-12-13", partial: false, checks: [], journal: [] }, "2026-W50", "en");
  assert.match(en.lines[0], /^Week 2026-12-07 – 2026-12-13/);
});

test("C07: ultima zi de îngrijire pe calendar, și peste schimbarea orei (octombrie → decembrie)", () => {
  assert.equal(lotLastCareDate("2026-10-02", 70), "2026-12-10");
  assert.equal(lotLastCareDate("2026-03-20", 10), "2026-03-29", "peste trecerea la ora de vară");
});
