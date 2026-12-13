import "server-only";
import { store } from "@/server/db/store";
import { systemEvent } from "@/server/audit";
import { allTasks, createTask } from "@/server/tasks";
import { documentRepository } from "@/server/repositories/documents";
import { farmRepository, lotRepository } from "@/server/repositories/catalog";
import { growthLogRepository } from "@/server/repositories/growth-log";
import { userRepository } from "@/server/repositories/users";
import { growthAlerts } from "@/lib/growth-log";
import { todayRo } from "@/lib/today-ro";
import { autoClose, docExpiryTasks, journalTasks, planRuleRun, RULE_ACTOR, ruleOf } from "@/lib/task-rules";
import type { Task } from "@/lib/tasks";

const CLAIMS = "task-rule-claims";

/**
 * Rularea regulilor de sarcini: zilnic (Vercel Cron, împreună cu alertele de documente) sau din Admin › Sarcini.
 * Idempotentă: o situație are cel mult o sarcină deschisă; sarcinile rezolvate se închid automat, atomic.
 * Gospodăriile din simulare (`_temp`) și cele inactive sunt ignorate.
 */
export async function runTaskRules(now = new Date()) {
  const today = todayRo();
  const [farms, docs, lots, entries, users, existing] = await Promise.all([
    farmRepository.listAll(),
    documentRepository.list(),
    lotRepository.list({ all: true }),
    growthLogRepository.list(),
    userRepository.list(),
    allTasks(),
  ]);
  const real = farms.filter((f) => f.active !== false && !(f as { _temp?: unknown })._temp);
  const realSlugs = new Set(real.map((f) => f.slug));
  const managers = users.filter((u) => u.role === "manager-local" && u.status === "activ").map((u) => ({ id: u.id, name: u.name, communes: u.communes }));

  const candidates = [
    ...docExpiryTasks(docs.filter((d) => d.farmSlug && realSlugs.has(d.farmSlug) && d.expiresOn), now, today),
    ...journalTasks(growthAlerts(lots.filter((l) => realSlugs.has(l.farmSlug)), entries, now), real, managers, today),
  ];
  const plan = planRuleRun(candidates, existing);

  let created = 0;
  for (const c of plan.create) {
    // Protecție la rulări simultane (cron + buton): o sursă primește cel mult o sarcină nouă pe zi, rezervat atomic.
    const key = `${c.source}@${today}`;
    const claimed = await store.transact<{ id: string; at?: string }, boolean>(CLAIMS, key, (cur) => (cur?.at ? { result: false } : { patch: { at: now.toISOString() }, result: true }), { id: key });
    if (!claimed) continue;
    await createTask(c.input, { name: RULE_ACTOR }, c.source);
    created++;
  }

  let closed = 0;
  for (const t of plan.close) {
    const done = await store.transact<Task, boolean>("tasks", t.id, (cur) => {
      if (!cur || !ruleOf(cur) || cur.status === "finalizata" || cur.status === "anulata") return { result: false };
      return { patch: JSON.parse(JSON.stringify(autoClose(cur, now, today))), result: true };
    });
    if (done) closed++;
  }

  if (created || closed) await systemEvent("tasks.rules.run", "sarcini", { changes: { create: created, inchise: closed } });
  return { candidates: candidates.length, created, closed };
}
