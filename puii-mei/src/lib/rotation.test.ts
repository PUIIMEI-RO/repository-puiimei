import { test } from "node:test";
import assert from "node:assert/strict";
import { completedRotations, CYCLE_POLICY, plannedPosition, rotationPlan, validCircuit } from "./rotation.ts";

test("GC-04 (fondator, 13.12.2026): rotația începe afară — ziua 22 → 1, 35 → 14, 36 → 1 (revenire), 60 → 11", () => {
  assert.equal(plannedPosition(1), null, "la interior nu există amplasament");
  assert.equal(plannedPosition(21), null);
  assert.equal(plannedPosition(22), 1);
  assert.equal(plannedPosition(35), 14);
  assert.equal(plannedPosition(36), 1);
  assert.equal(plannedPosition(49), 14);
  assert.equal(plannedPosition(50), 1);
  assert.equal(plannedPosition(60), 11);
});

test("GC-04: 14 amplasamente contigue, inclusiv 14 → 1; 2 rotații complete și 11 poziții în cele 39 de zile afară", () => {
  const plan = rotationPlan();
  assert.equal(plan.length, 39);
  assert.equal(plan[0].day, 22);
  for (let i = 1; i < plan.length; i++) {
    const prev = plan[i - 1].position, cur = plan[i].position;
    assert.equal(cur, prev === 14 ? 1 : prev + 1, `ziua ${plan[i].day}`);
  }
  assert.equal(completedRotations(60), 2);
  assert.equal(completedRotations(35), 1);
  assert.equal(completedRotations(21), 0);
  for (let p = 1; p <= 14; p++) assert.equal(plan.filter((x) => x.position === p).length, p <= 11 ? 3 : 2);
});

test("GC-04: în afara ciclului nu există poziție planificată; parametrii vin din politica versionată", () => {
  assert.equal(plannedPosition(0), null);
  assert.equal(plannedPosition(61), null);
  assert.equal(plannedPosition(Number.NaN), null);
  const alt = { ...CYCLE_POLICY, rotationStartDay: 1 };
  assert.equal(plannedPosition(1, alt), 1);
  assert.equal(plannedPosition(15, alt), 1);
  assert.equal(CYCLE_POLICY.rotationStartDay, 22);
  assert.match(`${CYCLE_POLICY.id}@${CYCLE_POLICY.version}`, /^G05-CICLU@/);
});

test("circuitul de pe plan: exact 1…14, fiecare o dată", () => {
  assert.equal(validCircuit([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14]), null);
  assert.match(validCircuit([1, 2, 3])!, /14/);
  assert.match(validCircuit([1, 1, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14])!, /o singură dată/);
});

import { nextPosition, routeProgress } from "./rotation.ts";

test("G05: mutarea confirmată duce pe amplasamentul următor; 14 → 1", () => {
  assert.equal(nextPosition(null), 2);
  assert.equal(nextPosition(1), 2);
  assert.equal(nextPosition(13), 14);
  assert.equal(nextPosition(14), 1);
});

test("G05: progresul traseului — circuit închis după 14 mutări, mutări lipsă față de calendar", () => {
  const steps = Array.from({ length: 14 }, (_, i) => ({ date: `d${i}`, position: nextPosition(i === 0 ? 1 : ((i) % 14) + 1) }));
  const p = routeProgress(steps, 16);
  assert.equal(p.moves, 14);
  assert.equal(p.closed, true);
  assert.equal(p.current, 1);
  assert.equal(p.behind, 2);
  assert.deepEqual(routeProgress([], 0), { moves: 0, current: 1, closed: false, behind: 0 });
});
