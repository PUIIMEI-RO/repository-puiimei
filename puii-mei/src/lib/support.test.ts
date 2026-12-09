import { test } from "node:test";
import assert from "node:assert/strict";
import { affectedByLot, canTransition, defaultPriority, publicThread, routeCase, slaState } from "./support.ts";

test("C06: clasificare și rutare automată; fallback Admin", () => {
  assert.equal(defaultPriority("siguranta-alimentara"), "P1");
  assert.equal(defaultPriority("livrare"), "P2");
  assert.equal(defaultPriority("comanda"), "P3");
  assert.equal(defaultPriority("altele"), "P4");
  assert.deepEqual(routeCase("siguranta-alimentara"), { role: "admin", specialist: "medic-veterinar" });
  assert.equal(routeCase("crestere").role, "manager-local");
  assert.deepEqual(routeCase("plata-documente"), { role: "admin", specialist: "financiar" });
  assert.equal(routeCase("altele").role, "admin");
});

test("C06: fluxul — clientul doar acceptă / contestă soluția și redeschide; restul îl face personalul", () => {
  assert.ok(canTransition("deschisa", "in-analiza", "staff"));
  assert.ok(!canTransition("deschisa", "in-analiza", "client"));
  assert.ok(canTransition("solutie-propusa", "in-executie", "client"));
  assert.ok(canTransition("solutie-propusa", "contestata", "client"));
  assert.ok(!canTransition("solutie-propusa", "inchisa", "staff"), "nu se închide fără acceptarea soluției");
  assert.ok(canTransition("inchisa", "in-analiza", "client"));
  assert.ok(!canTransition("in-analiza", "inchisa", "staff"));
});

test("C06: termen și escaladare după prioritate; închis nu escaladează", () => {
  const openedAt = "2026-12-09T10:00:00Z";
  assert.equal(slaState({ priority: "P1", openedAt, status: "deschisa" }, new Date("2026-12-09T13:59:00Z")).overdue, false);
  assert.equal(slaState({ priority: "P1", openedAt, status: "deschisa" }, new Date("2026-12-09T14:01:00Z")).escalate, true);
  assert.equal(slaState({ priority: "P1", openedAt, status: "inchisa" }, new Date("2026-12-10T00:00:00Z")).escalate, false);
});

test("C06: notele interne nu ajung la client", () => {
  const t = publicThread([{ visibility: "public" as const, body: "a" }, { visibility: "intern" as const, body: "b" }]);
  assert.deepEqual(t.map((x) => x.body), ["a"]);
});

test("C06 / P1: coletele nepredate din același lot se blochează; cele predate se listează", () => {
  const r = affectedByLot([{ id: "a", lotCode: "L" }, { id: "b", lotCode: "L", delivered: {} }, { id: "c", lotCode: "X" }], "L");
  assert.deepEqual(r, { toBlock: ["a"], alreadyDelivered: ["b"] });
});
