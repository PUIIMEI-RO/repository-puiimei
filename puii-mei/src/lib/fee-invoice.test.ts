import { test } from "node:test";
import assert from "node:assert/strict";
import { dueDate, emissionBlockers, feeLinesFor, invoiceNumber, totals, validCui, type IssuerFiscal, type SettlementLike } from "./fee-invoice.ts";

const s = (id: string, lotCode: string, companie: number, grams = 10_000): SettlementLike => ({
  id, lotCode, farmSlug: "f", preorderNumber: `PM-${id}`, deliveredGrams: grams, tariffVersion: "v2",
  parts: [{ role: "companie", baniPerKg: 300, bani: companie }, { role: "manager-local", baniPerKg: 100, bani: 1000 }],
});

const issuer: IssuerFiscal = { legalName: "ECORATE S.R.L.", cui: "RO99000018", regCom: "J33/1/2027", address: "Suceava", iban: "RO49AAAA1B31007593840000", bank: "Banca", vatRatePct: 19, series: "ECR", paymentTermDays: 15 };
const recipient = { legalName: "Producător Local Gospodăria Test", cui: "99000026", address: "Sat Test" };

test("liniile: doar partea companiei, doar lotul cerut, fără ce e deja facturat (nu manager, nu preț)", () => {
  const lines = feeLinesFor([s("a", "L1", 3000), s("b", "L1", 1500), s("c", "L2", 900), s("d", "L1", 0)], "L1", new Set(["b"]));
  assert.deepEqual(lines.map((l) => [l.settlementId, l.bani]), [["a", 3000]]);
});

test("totaluri cu TVA (rotunjire la ban) și fără TVA", () => {
  const lines = feeLinesFor([s("a", "L", 3000), s("b", "L", 1333)], "L", new Set());
  assert.deepEqual(totals(lines, 19), { netBani: 4333, vatBani: 823, totalBani: 5156 });
  assert.deepEqual(totals(lines, 0), { netBani: 4333, vatBani: 0, totalBani: 4333 });
});

test("CUI: cifra de control", () => {
  assert.ok(validCui("99000018"));
  assert.ok(validCui("RO 99000018"));
  assert.ok(!validCui("99000019"));
  assert.ok(!validCui("—"));
  assert.ok(!validCui(""));
});

test("emiterea e blocată fără date fiscale reale; nimic inventat", () => {
  const draft = { status: "ciorna" as const, lines: feeLinesFor([s("a", "L", 3000)], "L", new Set()) };
  assert.deepEqual(emissionBlockers(draft, issuer, recipient), []);
  assert.ok(emissionBlockers(draft, null, recipient).some((m) => m.includes("MASTER")));
  assert.ok(emissionBlockers(draft, { ...issuer, legalName: "ECORATE S.R.L. (în curs de înființare)", cui: "—" }, recipient).length >= 2);
  assert.ok(emissionBlockers(draft, { ...issuer, vatRatePct: null }, recipient).some((m) => m.includes("TVA")));
  assert.ok(emissionBlockers(draft, issuer, null).some((m) => m.includes("gospodăriei")));
  assert.ok(emissionBlockers(draft, issuer, { ...recipient, cui: "123" }).some((m) => m.includes("CUI-ul gospodăriei")));
  assert.ok(emissionBlockers({ ...draft, status: "emisa" }, issuer, recipient).some((m) => m.includes("ciornă")));
  assert.ok(emissionBlockers({ ...draft, lines: [] }, issuer, recipient).some((m) => m.includes("linii")));
});

test("număr și scadență", () => {
  assert.equal(invoiceNumber("ECR", 2026, 7), "ECR-2026-00007");
  assert.equal(dueDate("2026-12-20", 15), "2027-01-04");
});
