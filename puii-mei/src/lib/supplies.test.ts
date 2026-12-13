import { test } from "node:test";
import assert from "node:assert/strict";
import { penStartUsage, supplyItemOfLine, supplyStock, validateOutflow } from "./supplies.ts";

const moves = [
  { item: "pui" as const, kind: "intrare" as const, quantity: 120 },
  { item: "pui" as const, kind: "pierdere" as const, quantity: 2, lossKind: "mort-sosire" as const },
  { item: "pui" as const, kind: "folosire" as const, quantity: 100 },
  { item: "asternut" as const, kind: "intrare" as const, quantity: 250.5 },
  { item: "asternut" as const, kind: "folosire" as const, quantity: 40.2 },
];

test("stocul pe articol: intrări − folosiri − pierderi, cu pierderile pe motiv; articolele fără mișcări apar cu zero", () => {
  const s = supplyStock(moves);
  assert.deepEqual(s.find((x) => x.item === "pui"), { item: "pui", received: 120, used: 100, lost: 2, stock: 18, losses: { "mort-sosire": 2 } });
  assert.equal(s.find((x) => x.item === "asternut")?.stock, 210.3);
  assert.equal(s.find((x) => x.item === "materiale")?.stock, 0);
});

test("ieșirea: nu sub zero, bucăți întregi, motiv obligatoriu la pierdere", () => {
  const s = supplyStock(moves);
  assert.throws(() => validateOutflow({ item: "pui", kind: "folosire", quantity: 19 }, s), /doar 18/);
  assert.throws(() => validateOutflow({ item: "pui", kind: "folosire", quantity: 1.5 }, s), /întregi/);
  assert.throws(() => validateOutflow({ item: "pui", kind: "pierdere", quantity: 1 }, s), /motivul/);
  assert.throws(() => validateOutflow({ item: "pui", kind: "pierdere", quantity: 1, lossKind: "altul", note: "" }, s), /Scrie motivul/);
  assert.throws(() => validateOutflow({ item: "materiale", kind: "folosire", quantity: 1 }, s), /doar 0/);
  assert.throws(() => validateOutflow({ item: "furaje", kind: "folosire", quantity: 1 }, s), /articolul/);
  assert.deepEqual(validateOutflow({ item: "asternut", kind: "folosire", quantity: 10.04 }, s), { item: "asternut", kind: "folosire", quantity: 10 });
  assert.deepEqual(validateOutflow({ item: "pui", kind: "pierdere", quantity: 18, lossKind: "mort-sosire" }, s), { item: "pui", kind: "pierdere", quantity: 18, lossKind: "mort-sosire" });
  assert.equal(supplyItemOfLine("furaje"), null);
  assert.equal(supplyItemOfLine("asternut"), "asternut");
});

test("pornirea țarcului: scade puii doar când stocul îi acoperă integral", () => {
  const s = supplyStock(moves); // 18 pui în stoc
  assert.equal(penStartUsage(s, 18), 18);
  assert.equal(penStartUsage(s, 40), null);
  assert.equal(penStartUsage(s, 0), null);
});
