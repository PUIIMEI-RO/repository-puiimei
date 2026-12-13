import { test } from "node:test";
import assert from "node:assert/strict";
import { allowedActions, applyAction, effectiveStatus, escalationLevel, isAssignedTo, sortTasks, summarize, validateNewTask, type Task } from "./tasks.ts";

const now = new Date("2026-12-13T10:00:00Z");
const today = "2026-12-13";
const base = (p: Partial<Task> = {}): Task => ({
  id: "t1",
  title: "Vizită",
  description: "",
  category: "vizita",
  source: "manual",
  priority: "normala",
  status: "activa",
  createdAt: "2026-12-10T08:00:00Z",
  createdBy: "Admin",
  dueAt: "2026-12-15T16:00:00Z",
  assigneeRole: "manager-local",
  assigneeUserId: "u1",
  requiresVerification: true,
  history: [],
  ...p,
});
const admin = { name: "Admin", supervisor: true };
const resp = { name: "Manager", supervisor: false };

test("programată devine activă la data începerii", () => {
  assert.equal(effectiveStatus({ status: "programata", plannedStart: "2026-12-20" }, today), "programata");
  assert.equal(effectiveStatus({ status: "programata", plannedStart: "2026-12-13" }, today), "activa");
});

test("ciclul cu verificare: începe → finalizează (în verificare) → respinge cu motiv → finalizează → acceptă", () => {
  let t = applyAction(base(), "porneste", resp, "", now, today);
  assert.equal(t.status, "in-lucru");
  assert.ok(t.startedAt);
  t = applyAction(t, "finalizeaza", resp, "gata", now, today);
  assert.equal(t.status, "in-verificare");
  assert.throws(() => applyAction(t, "accepta", resp, "", now, today), /supervizorul/);
  assert.throws(() => applyAction(t, "respinge", admin, "", now, today), /motivul/);
  t = applyAction(t, "respinge", admin, "lipsește poza", now, today);
  assert.equal(t.status, "in-lucru");
  t = applyAction(applyAction(t, "finalizeaza", resp, "", now, today), "accepta", admin, "", now, today);
  assert.equal(t.status, "finalizata");
  assert.ok(t.completedAt);
  assert.equal(t.history.length, 5);
  assert.deepEqual(t.history.map((e) => e.to), ["in-lucru", "in-verificare", "in-lucru", "in-verificare", "finalizata"]);
});

test("fără verificare, finalizarea închide direct; tranzițiile nepermise sunt refuzate", () => {
  const t = applyAction(base({ requiresVerification: false }), "finalizeaza", resp, "", now, today);
  assert.equal(t.status, "finalizata");
  assert.throws(() => applyAction(t, "porneste", resp, "", now, today), /nu se poate aplica/);
  assert.throws(() => applyAction(base(), "blocheaza", resp, "", now, today), /motivul/);
  assert.deepEqual(allowedActions(base(), resp, today), ["porneste", "blocheaza", "finalizeaza"]);
  assert.ok(allowedActions(base(), admin, today).includes("anuleaza"));
});

test("escaladarea: restantă = 1; restantă > 48 h sau urgentă restantă = 2; blocată > 24 h = 1", () => {
  assert.equal(escalationLevel(base(), now), 0);
  assert.equal(escalationLevel(base({ dueAt: "2026-12-13T08:00:00Z" }), now), 1);
  assert.equal(escalationLevel(base({ dueAt: "2026-12-13T08:00:00Z", priority: "urgenta" }), now), 2);
  assert.equal(escalationLevel(base({ dueAt: "2026-12-11T08:00:00Z" }), now), 2);
  assert.equal(escalationLevel(base({ dueAt: "2026-12-11T08:00:00Z", status: "finalizata" }), now), 0);
  const blocked = base({ status: "blocata", history: [{ at: "2026-12-12T08:00:00Z", by: "M", action: "blocheaza", from: "in-lucru", to: "blocata" }] });
  assert.equal(escalationLevel(blocked, now), 1);
});

test("atribuirea: persoana, gospodăria (pentru gospodar), altfel rolul", () => {
  assert.ok(isAssignedTo(base(), { id: "u1", role: "manager-local" }));
  assert.ok(!isAssignedTo(base(), { id: "u2", role: "manager-local" }));
  const farm = base({ assigneeRole: "gospodar", assigneeUserId: undefined, farmSlug: "g1" });
  assert.ok(isAssignedTo(farm, { id: "x", role: "gospodar", farmSlug: "g1" }));
  assert.ok(!isAssignedTo(farm, { id: "x", role: "gospodar", farmSlug: "g2" }));
  assert.ok(isAssignedTo(base({ assigneeUserId: undefined, assigneeRole: "manager-zonal" }), { id: "z", role: "manager-zonal" }));
});

test("cifrele și ordinea: escaladate întâi, apoi prioritate, apoi termen", () => {
  const tasks = [
    base({ id: "a", priority: "scazuta" }),
    base({ id: "b", dueAt: "2026-12-12T08:00:00Z" }),
    base({ id: "c", priority: "urgenta" }),
    base({ id: "d", status: "finalizata" }),
    base({ id: "e", status: "in-verificare" }),
    base({ id: "f", status: "programata", plannedStart: "2026-12-14" }),
  ];
  assert.deepEqual(sortTasks(tasks, now).map((t) => t.id).slice(0, 2), ["b", "c"]);
  const s = summarize(tasks, now, today);
  assert.equal(s.active, 5);
  assert.equal(s.completed, 1);
  assert.equal(s.overdue, 1);
  assert.equal(s.urgent, 1);
  assert.equal(s.awaitingVerification, 1);
  assert.equal(s.scheduled, 1);
  assert.equal(s.escalated, 1);
  assert.equal(s.completionPct, 17);
});

test("validarea sarcinii noi", () => {
  const ok = { title: "Vizită la gospodărie", description: "", category: "vizita", priority: "normala", dueAt: "2026-12-20T12:00", assigneeRole: "gospodar", farmSlug: "g1", requiresVerification: true };
  assert.equal(validateNewTask(ok, today).assigneeRole, "gospodar");
  assert.throws(() => validateNewTask({ ...ok, farmSlug: "" }, today), /gospodăria/);
  assert.throws(() => validateNewTask({ ...ok, dueAt: "2026-12-01T12:00" }, today), /trecut/);
  assert.throws(() => validateNewTask({ ...ok, category: "x" }, today), /categoria/);
  assert.throws(() => validateNewTask({ ...ok, objectHref: "https://rau.example" }, today), /platformă/);
});

test("ora din formular e ora României (iarnă +2, vară +3)", async () => {
  const { roLocalToIso } = await import("./tasks.ts");
  assert.equal(roLocalToIso("2026-12-20T12:00"), "2026-12-20T10:00:00.000Z");
  assert.equal(roLocalToIso("2026-07-20T12:00"), "2026-07-20T09:00:00.000Z");
  assert.equal(roLocalToIso("x"), "");
});
