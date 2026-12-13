import { test } from "node:test";
import assert from "node:assert/strict";
import { allowedMoves, estimatedBani, isOverduePo, markPaid, movePo, poNumber, receive, summarizePos, supplierCode, validateLines, validateSupplier, type PurchaseOrder } from "./procurement.ts";

const now = new Date("2026-12-13T10:00:00Z");
const buyer = { legalName: "Gospodăria Test II", cui: "RO123", address: "Sat Test 1" };
const po = (p: Partial<PurchaseOrder> = {}): PurchaseOrder => ({
  id: "p1",
  number: "CA-2026-00001",
  farmSlug: "g1",
  supplierId: "s1",
  supplierName: "Furnizor",
  lines: [
    { id: "l1", kind: "furaje", phase: "starter", description: "Starter", quantity: 48, unitPriceBani: 350 },
    { id: "l2", kind: "materiale", description: "Baloți paie", quantity: 4 },
  ],
  expectedOn: "2026-12-20",
  status: "ciorna",
  receptions: [],
  createdAt: now.toISOString(),
  createdBy: "Admin",
  history: [],
  ...p,
});

test("numerotare și validări", () => {
  assert.equal(poNumber(2026, 7), "CA-2026-00007");
  assert.equal(supplierCode(3), "FUR-0003");
  assert.throws(() => validateSupplier({ name: "AB", kinds: ["furaje"] }), /cel puțin 3/);
  assert.throws(() => validateSupplier({ name: "Furnizor", kinds: [] }), /ce livrează/);
  assert.throws(() => validateLines([{ kind: "furaje", description: "x furaj", quantity: 10 }], ["starter"]), /faza/);
  assert.throws(() => validateLines([{ kind: "pui", description: "Pui", quantity: 1.5 }], []), /întregi/);
  validateLines([{ kind: "furaje", phase: "starter", description: "Starter", quantity: 12.5 }], ["starter"]);
});

test("gospodăria aprobă; comanda pleacă la furnizor doar cu entitatea gospodăriei ca cumpărător", () => {
  const p = po();
  assert.deepEqual(allowedMoves(p, "admin"), ["anuleaza"]);
  assert.throws(() => movePo(p, "aproba", { role: "admin", name: "A" }, "", now), /nu se poate aplica/);
  const a = movePo(p, "aproba", { role: "gospodar", name: "G" }, "", now);
  assert.equal(a.status, "aprobata");
  assert.throws(() => movePo(a, "confirma", { role: "admin", name: "A" }, "", now, null), /entității gospodăriei/);
  const c = movePo(a, "confirma", { role: "admin", name: "A" }, "", now, buyer);
  assert.equal(c.status, "confirmata");
  assert.deepEqual(c.buyer, buyer);
  assert.throws(() => movePo(c, "anuleaza", { role: "admin", name: "A" }, "x", now), /motivul/);
});

test("recepția: nu peste cantitatea comandată, lotul furnizorului și țarcul la furaje; integral → recepționată", () => {
  let p = po({ status: "confirmata", buyer });
  assert.throws(() => receive(p, { lineId: "l1", quantity: 10, pen: 1, by: "G" }, "r0", now), /lotul furnizorului/);
  assert.throws(() => receive(p, { lineId: "l1", quantity: 10, supplierLot: "FL1", by: "G" }, "r0", now), /țarcul/);
  assert.throws(() => receive(p, { lineId: "l1", quantity: 60, supplierLot: "FL1", pen: 1, by: "G" }, "r0", now), /cel mult 48/);
  p = receive(p, { lineId: "l1", quantity: 48, supplierLot: "FL1", pen: 1, by: "G" }, "r1", now);
  assert.equal(p.status, "confirmata");
  p = receive(p, { lineId: "l2", quantity: 4, nonconformity: "Un balot ud", by: "G" }, "r2", now);
  assert.equal(p.status, "receptionata");
  assert.equal(summarizePos([p], "2026-12-25").neconforme, 1);
  assert.deepEqual(allowedMoves(p, "gospodar"), []);
});

test("restanțe, valoare estimată, plata gospodăriei", () => {
  const p = po({ status: "in-transport" });
  assert.equal(isOverduePo(p, "2026-12-21"), true);
  assert.equal(isOverduePo(p, "2026-12-20"), false);
  assert.equal(estimatedBani(p), 48 * 350);
  assert.throws(() => markPaid(po(), { date: "2026-12-14", reference: "OP 12" }, "G", now), /trimisă/);
  const paid = markPaid(p, { date: "2026-12-14", reference: "OP 12" }, "G", now);
  assert.equal(paid.paidByFarm?.reference, "OP 12");
  assert.throws(() => markPaid(paid, { date: "2026-12-14", reference: "OP 13" }, "G", now), /deja/);
  const s = summarizePos([p, po(), po({ status: "anulata" })], "2026-12-21");
  assert.equal(s.planificate, 1);
  assert.equal(s.inTransport, 1);
  assert.equal(s.restante, 2);
});
