import { test } from "node:test";
import assert from "node:assert/strict";
import { autoClose, docExpiryTasks, journalTasks, planRuleRun, RULE_ACTOR } from "./task-rules.ts";
import { validateNewTask, type Task } from "./tasks.ts";

const now = new Date("2026-12-13T09:00:00Z");
const today = "2026-12-13";
const doc = (id: string, expiresOn: string, extra: Partial<{ category: string; uploadedAt: string; farmSlug: string }> = {}) => ({
  id, farmSlug: "g1", category: "dsv", title: `Doc ${id}`, expiresOn, uploadedAt: "2026-01-01T00:00:00Z", ...extra,
});
const task = (source: string, status: Task["status"] = "activa"): Task => ({
  id: source, title: "t", description: "", category: "documente", source, priority: "normala", status, createdAt: "", createdBy: "", dueAt: "2026-12-20T16:00:00.000Z",
  assigneeRole: "gospodar", requiresVerification: false, farmSlug: "g1", history: [],
});

test("documentele: sarcină doar la ≤ 30 de zile, prioritatea crește, cele înlocuite nu produc sarcini; intrarea e validă", () => {
  const out = docExpiryTasks([doc("a", "2026-12-20", { category: "dsv" }), doc("b", "2027-03-01", { category: "contract" }), doc("c", "2026-12-01", { category: "apa" }), doc("d", "2026-12-25", { category: "asigurare" }), doc("e", "2027-06-01", { category: "asigurare", uploadedAt: "2026-06-01T00:00:00Z" })], now, today);
  // a: 7 zile → ridicată; c: expirat → urgentă; b: 78 de zile → nimic; d (12 zile) e înlocuit de e (același tip, mai nou, expiră mai târziu).
  assert.deepEqual(out.map((o) => [o.source, o.input.priority]), [["regula:doc-expira:c:2026-12-01", "urgenta"], ["regula:doc-expira:a:2026-12-20", "ridicata"]]);
  for (const o of out) assert.doesNotThrow(() => validateNewTask(o.input, today));
  // Documentul expirat: termenul nu e în trecut (azi + 2 zile).
  assert.equal(out[0].input.dueAt.slice(0, 10), "2026-12-15");
  assert.equal(out[0].input.assigneeRole, "gospodar");
});

test("jurnalul: managerul local al comunei, altfel Adminul", () => {
  const alerts = [
    { id: "mutare:L1:2", lotCode: "L1", farmSlug: "g1", pen: 2, kind: "mutare" as const, text: "Țarcul 2 nu a mai fost mutat." },
    { id: "poza:L2", lotCode: "L2", farmSlug: "g2", kind: "poza" as const, text: "Poza lipsește." },
  ];
  const farms = [{ slug: "g1", name: "Gospodăria 1", commune: "Sulița" }, { slug: "g2", name: "Gospodăria 2", commune: "Alta" }];
  const out = journalTasks(alerts, farms, [{ id: "m1", name: "Manager", communes: ["Sulița"] }], today);
  assert.equal(out[0].input.assigneeRole, "manager-local");
  assert.equal(out[0].input.assigneeUserId, "m1");
  assert.equal(out[0].input.priority, "ridicata");
  assert.equal(out[1].input.assigneeRole, "admin");
  assert.equal(out[1].input.assigneeUserId, undefined);
  for (const o of out) assert.doesNotThrow(() => validateNewTask(o.input, today));
});

test("rularea: nu dublează o sarcină deschisă, închide doar sarcinile de regulă rezolvate, nu atinge sarcinile manuale", () => {
  const c = (source: string) => ({ source, input: {} as never });
  const existing = [task("regula:doc-expira:a:x"), task("regula:doc-expira:b:x"), task("manual"), task("regula:doc-expira:c:x", "finalizata")];
  const plan = planRuleRun([c("regula:doc-expira:a:x"), c("regula:doc-expira:c:x"), c("regula:jurnal-intarziat:poza:L1")], existing);
  assert.deepEqual(plan.create.map((x) => x.source), ["regula:doc-expira:c:x", "regula:jurnal-intarziat:poza:L1"]);
  assert.deepEqual(plan.close.map((t) => t.source), ["regula:doc-expira:b:x"]);

  const closed = autoClose(task("regula:doc-expira:b:x", "in-lucru"), now, today);
  assert.equal(closed.status, "finalizata");
  assert.equal(closed.history.at(-1)?.by, RULE_ACTOR);
  assert.equal(closed.history.at(-1)?.from, "in-lucru");
});
