import { test } from "node:test";
import assert from "node:assert/strict";
import { slaughterPlan, planCalendar, deliveryProgress, daysBetween } from "./slaughter-plan.ts";

const base = {
  orders: [] as { lotCode: string | null; birds: number; status: string; advance: string }[],
  journal: [] as { lotCode: string; type: string; count?: number }[],
  parcels: [] as { lotCode: string | null; birds: number; delivered?: unknown; handover?: unknown; loaded?: unknown }[],
  farmChecks: new Map<string, { restrictions: string[]; expiredDocs: string[]; criticalIncidents: number }>(),
  windowDays: 5,
  avgWeightKg: 2,
};

test("fereastra, efectivul estimat și deficitul", () => {
  const rows = slaughterPlan({
    ...base,
    today: "2026-12-14",
    lots: [{ code: "L1", farmSlug: "f", startDate: "2026-10-20", growthDays: 60, startedBirds: 100 }],
    orders: [
      { lotCode: "L1", birds: 60, status: "alocata-lot", advance: "primita" },
      { lotCode: "L1", birds: 40, status: "confirmata", advance: "de-platit" },
      { lotCode: "L1", birds: 30, status: "anulata", advance: "primita" },
    ],
    journal: [{ lotCode: "L1", type: "mortalitate", count: 3 }, { lotCode: "L1", type: "observatie" }],
  });
  assert.equal(rows.length, 1);
  const r = rows[0];
  assert.equal(r.from, "2026-12-19");
  assert.equal(r.to, "2026-12-24");
  assert.equal(r.state, "curand");
  assert.equal(r.daysToWindow, 5);
  assert.equal(r.live, 97);
  assert.equal(r.ordered, 100);
  assert.equal(r.balance, -3);
  assert.equal(r.kg, 194);
  assert.equal(r.unpaid, 1);
  assert.equal(r.ready, false);
  assert.ok(!r.checks.some((c) => c.key === "etichete"), "etichetele nu se cer înainte de fereastră");
  assert.equal(r.checks.find((c) => c.key === "efectiv")?.detail, "lipsesc 3 pui");
});

test("loturile departe de fereastră, nepornite sau livrate complet nu apar", () => {
  const rows = slaughterPlan({
    ...base,
    today: "2026-12-14",
    lots: [
      { code: "DEPARTE", farmSlug: "f", startDate: "2026-12-01", growthDays: 60, startedBirds: 100 },
      { code: "NEPORNIT", farmSlug: "f", startDate: "2026-10-20", growthDays: 60, startedBirds: 0 },
      { code: "LIVRAT", farmSlug: "f", startDate: "2026-10-01", growthDays: 60, startedBirds: 100 },
    ],
    orders: [{ lotCode: "LIVRAT", birds: 10, status: "livrata", advance: "primita" }],
    parcels: [{ lotCode: "LIVRAT", birds: 10, delivered: {} }],
  });
  assert.deepEqual(rows, []);
});

test("în fereastră: verificările blochează și etichetele lipsă contează", () => {
  const rows = slaughterPlan({
    ...base,
    today: "2026-12-20",
    lots: [{ code: "L1", farmSlug: "f", startDate: "2026-10-20", growthDays: 60, startedBirds: 100 }],
    orders: [{ lotCode: "L1", birds: 10, status: "alocata-lot", advance: "primita" }],
    lotRestrictions: new Map([["L1", ["Perioadă de așteptare"]]]),
  });
  const r = rows[0];
  assert.equal(r.state, "fereastra");
  assert.equal(r.checks.find((c) => c.key === "restrictii")?.detail, "Perioadă de așteptare");
  assert.equal(r.checks.find((c) => c.key === "etichete")?.ok, false);
  assert.equal(r.ready, false);
});

test("calendarul grupează pe zile și marchează zilele aglomerate", () => {
  const rows = slaughterPlan({
    ...base,
    today: "2026-12-14",
    lots: ["a", "b", "c"].map((f, i) => ({ code: `L${i}`, farmSlug: f, startDate: "2026-10-20", growthDays: 60, startedBirds: 100 })),
  });
  const days = planCalendar(rows);
  assert.equal(days.length, 1);
  assert.equal(days[0].farms, 3);
  assert.equal(days[0].busy, true);
});

test("stadiul coletelor", () => {
  const d = deliveryProgress([{ lotCode: "L", birds: 1, handover: {}, loaded: {} }, { lotCode: "L", birds: 1, delivered: {}, handover: {}, loaded: {} }], 3);
  assert.deepEqual([d.handedOver, d.loaded, d.delivered, d.missing], [2, 2, 1, 1]);
  assert.equal(daysBetween("2026-12-14", "2026-12-10"), -4);
});
