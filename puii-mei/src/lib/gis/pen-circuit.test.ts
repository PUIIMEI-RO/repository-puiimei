import { test } from "node:test";
import assert from "node:assert/strict";
import { adjacent, normalizeCells, ringOrder, simulateCircuit } from "./pen-circuit.ts";
import { contains, type Pt } from "./geometry.ts";

test("GC08-01: inelul are 14 amplasamente, fiecare lipit de următorul, iar 14 de 1", () => {
  const r = ringOrder();
  assert.equal(r.length, 14);
  for (let i = 0; i < 14; i++) assert.ok(adjacent(r[i], r[(i + 1) % 14]), `${i + 1}→${((i + 1) % 14) + 1}`);
});

test("zonă dreptunghiulară 7 × 24 m (~170 m²): 14 celule în contur, cât mai mari", () => {
  const zone: Pt[] = [[1000, 2000], [1024, 2000], [1024, 2007], [1000, 2007]];
  const r = simulateCircuit(zone);
  assert.ok(r.ok);
  assert.equal(r.cells.length, 14);
  assert.ok(r.cellM >= 3 && r.cellM <= 3.5, `celula ${r.cellM} m`);
  for (const c of r.cells) for (const p of c.corners) assert.ok(contains(zone, p));
});

test("zonă rotită și neregulată (patrulater oblic): încape, cu celulele în contur", () => {
  const a = Math.PI / 6;
  const base: Pt[] = [[0, 0], [30, 0], [28, 9], [2, 8]];
  const zone = base.map(([x, y]) => [x * Math.cos(a) - y * Math.sin(a) + 500, x * Math.sin(a) + y * Math.cos(a) + 800] as Pt);
  const r = simulateCircuit(zone);
  assert.ok(r.ok);
  for (const c of r.cells) for (const p of c.corners) assert.ok(contains(zone, p));
});

test("zonă prea mică sau prea îngustă → motiv explicit, nimic inventat", () => {
  assert.ok(!simulateCircuit([[0, 0], [4, 0], [4, 4], [0, 4]]).ok);
  const narrow = simulateCircuit([[0, 0], [100, 0], [100, 1.6], [0, 1.6]]);
  assert.ok(!narrow.ok);
});

test("C03: schița clientului e normalizată (0…1), fără coordonatele reale ale planului", () => {
  const r = simulateCircuit([[600000, 700000], [600024, 700000], [600024, 700007], [600000, 700007]]);
  assert.ok(r.ok);
  const n = normalizeCells(r.cells);
  assert.equal(n.length, 14);
  for (const c of n) for (const [x, y] of c.corners) assert.ok(x >= 0 && x <= 1 && y >= 0 && y <= 1);
});
