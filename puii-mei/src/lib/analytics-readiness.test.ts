import { test } from "node:test";
import assert from "node:assert/strict";
import { breakdown, breakdownCsv, computeIndicators, lotPhase } from "./analytics.ts";
import { CRITERIA, evaluateFarm, summarizeReadiness, type FarmFacts } from "./readiness.ts";

const today = "2026-12-13";
const data = {
  farms: [{ slug: "a", name: "A", county: "Suceava" }, { slug: "b", name: "B", county: "Neamț" }, { slug: "c", name: "C", county: "Suceava", active: false }],
  lots: [
    { code: "L1", farmSlug: "a", startDate: "2026-12-01", growthDays: 60, totalBirds: 120, reservedBirds: 80, pens: 3 },
    { code: "L2", farmSlug: "b", startDate: "2026-09-01", growthDays: 60, totalBirds: 40, reservedBirds: 40 },
    { code: "L3", farmSlug: "a", startDate: "2027-01-10", growthDays: 60, totalBirds: 40, reservedBirds: 0 },
    { code: "SIM", farmSlug: "a", startDate: "2026-12-01", growthDays: 60, totalBirds: 999, reservedBirds: 999, _temp: "x" },
  ],
  preorders: [
    { id: "p1", createdAt: "2026-11-02T10:00:00Z", status: "livrata", birds: 2, lotCode: "L2", customer: { email: "X@y.ro", phone: "1" } },
    { id: "p2", createdAt: "2026-11-05T10:00:00Z", status: "confirmata", birds: 2, lotCode: "L1", customer: { email: "x@y.ro", phone: "1" } },
    { id: "p3", createdAt: "2026-12-05T10:00:00Z", status: "anulata", birds: 2, lotCode: "L1", customer: { email: "z@y.ro", phone: "2" } },
    { id: "p4", createdAt: "2026-12-05T10:00:00Z", status: "confirmata", birds: 2, lotCode: "SIM", customer: { email: "s@y.ro", phone: "3" }, _temp: "x" },
  ],
  settlements: [{ id: "s1", lotCode: "L2", farmSlug: "b", deliveredGrams: 7400, grossBani: 22200, parts: [{ role: "companie", bani: 2220 }], at: "2026-11-02T12:00:00Z" }],
  invoices: [{ farmSlug: "b", status: "emisa", totalBani: 2220, issueDate: "2026-11-10" }, { farmSlug: "b", status: "ciorna", totalBani: 500 }],
  incidents: [{ farmSlug: "a", status: "raportat", severity: "critica", reportedAt: "2026-12-12T08:00:00Z" }, { farmSlug: "a", status: "inchis", severity: "minora", reportedAt: "2026-10-01T08:00:00Z" }],
};

test("indicatorii rețelei: fără simulări, clienți distincți, kg și lei din decont", () => {
  assert.equal(lotPhase(data.lots[0], today), "growing");
  const i = computeIndicators(data, {}, today);
  assert.deepEqual(i.farms, { total: 3, active: 2, inactive: 1 });
  assert.deepEqual(i.lots, { planned: 1, growing: 1, finished: 1 });
  assert.equal(i.birdsGrowing, 80);
  assert.equal(i.pensActive, 3);
  assert.deepEqual(i.orders, { confirmed: 2, delivered: 1, cancelled: 1 });
  assert.equal(i.clients, 1);
  assert.equal(i.deliveredGrams, 7400);
  assert.equal(i.companyShareBani, 2220);
  assert.equal(i.feesInvoicedBani, 2220);
  assert.equal(i.incidentsOpen, 1);
});

test("filtrele: județ, gospodărie, perioadă; defalcare și CSV", () => {
  assert.equal(computeIndicators(data, { county: "Neamț" }, today).deliveredGrams, 7400);
  assert.equal(computeIndicators(data, { county: "Suceava" }, today).deliveredGrams, 0);
  assert.equal(computeIndicators(data, { from: "2026-12-01" }, today).orders.cancelled, 1);
  assert.equal(computeIndicators(data, { from: "2026-12-01" }, today).orders.delivered, 0);
  const rows = breakdown(data, {}, "county", today);
  assert.deepEqual(rows.map((r) => r.label), ["Neamț", "Suceava"]);
  const csv = breakdownCsv(rows);
  assert.match(csv.split("\r\n")[1], /^Neamț;0;0;1;1;1;7,4;222,00;22,20;22,20;0$/);
});

const ok: FarmFacts = { active: true, farmerActive: true, fiscalEntity: true, paymentAccount: true, landDeclared: true, landVerified: true, storageDeclared: true, storageVerified: true, exactPosition: true, vetRegistration: true, activeRestrictions: 0, expiredDocuments: 0, overdueTasks: 0, openCriticalIncidents: 0 };

test("pregătirea: criticul blochează oricât de mare e procentul; neverificat ≠ neîndeplinit", () => {
  assert.equal(evaluateFarm(ok).status, "pregatita");
  assert.equal(evaluateFarm(ok).percent, 100);
  const unverified = evaluateFarm({ ...ok, storageVerified: false });
  assert.equal(unverified.status, "blocata");
  assert.equal(unverified.results.find((r) => r.criterion.code === "PR-07")!.state, "neverificat");
  assert.equal(unverified.percent, Math.round((10 / 11) * 100));
  const soft = evaluateFarm({ ...ok, overdueTasks: 2, exactPosition: false });
  assert.equal(soft.status, "in-pregatire");
  assert.deepEqual(soft.blockers, []);
  const off = evaluateFarm({ ...ok, active: false });
  assert.equal(off.status, "inactiva");
  assert.ok(off.results.every((r) => r.state === "neaplicabil"));
  const s = summarizeReadiness([evaluateFarm(ok), unverified, soft, off]);
  assert.deepEqual([s.pregatite, s.blocate, s.inPregatire, s.inactive, s.neverificate, s.blocajeCritice], [1, 1, 1, 1, 1, 1]);
  assert.equal(new Set(CRITERIA.map((c) => c.code)).size, CRITERIA.length);
});
