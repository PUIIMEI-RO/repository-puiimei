import "server-only";
import { randomUUID } from "node:crypto";
import { store } from "@/server/db/store";
import { auditNote } from "@/server/audit";
import { deliverInApp } from "@/server/inbox";
import { userRepository } from "@/server/repositories/users";
import { todayRo } from "@/lib/today-ro";
import { applyAction, isAssignedTo, validateNewTask, type NewTask, type Task, type TaskAction } from "@/lib/tasks";

/**
 * Sarcinile (pasul 3, AD11): create de Admin (sau de reguli, `source: "regula:<cod>"`), atribuite unui rol / unei
 * persoane / unei gospodării, cu termen și verificare. Responsabilul le vede în contul lui; adminul le supraveghează.
 * Tranzițiile sunt verificate în src/lib/tasks.ts și scrise atomic (fără pierderi la acțiuni simultane).
 */
const TASKS = "tasks";

export const taskById = (id: string) => store.get<Task>(TASKS, id);
export const allTasks = () => store.list<Task>(TASKS);

export async function tasksFor(user: { id: string; role: string; farmSlug?: string }) {
  const byUser = await store.findBy<Task>(TASKS, "assigneeUserId", user.id);
  const byRole = user.role === "gospodar" && user.farmSlug ? await store.findBy<Task>(TASKS, "farmSlug", user.farmSlug) : user.role === "gospodar" ? [] : await store.findBy<Task>(TASKS, "assigneeRole", user.role);
  const seen = new Map([...byUser, ...byRole].map((t) => [t.id, t]));
  return [...seen.values()].filter((t) => isAssignedTo(t, user));
}

async function recipients(t: Task) {
  if (t.assigneeUserId) return [t.assigneeUserId];
  if (t.assigneeRole === "gospodar" && t.farmSlug) return (await userRepository.byFarm(t.farmSlug)).filter((u) => u.role === "gospodar" && u.status === "activ").map((u) => u.id);
  return [];
}

/** Pagina sarcinilor pentru responsabil, după rol. */
export const taskHomeFor = (role: string) => (role === "gospodar" ? "/cont/gospodar/sarcini" : role.startsWith("manager-") ? "/cont/manager/sarcini" : "/admin/sarcini");

export async function createTask(input: NewTask, by: { name: string }, source = "manual"): Promise<Task> {
  const clean = validateNewTask(input, todayRo());
  const now = new Date().toISOString();
  const task: Task = {
    id: randomUUID(),
    ...clean,
    source,
    status: clean.plannedStart && clean.plannedStart > todayRo() ? "programata" : "activa",
    createdAt: now,
    createdBy: by.name,
    history: [],
  };
  // JSON-ul nu păstrează câmpurile `undefined`; le scoatem ca documentul să fie curat.
  const doc = JSON.parse(JSON.stringify(task)) as Task;
  await store.append(TASKS, doc);
  auditNote({ householdId: doc.farmSlug, resourceId: doc.id, changes: { titlu: doc.title, responsabil: doc.assigneeRole, termen: doc.dueAt, prioritate: doc.priority } });
  const to = await recipients(doc);
  if (to.length) await deliverInApp(to, { title: `Sarcină nouă: ${doc.title}`, body: `Termen ${new Date(doc.dueAt).toLocaleString("ro-RO", { timeZone: "Europe/Bucharest" })}`, href: taskHomeFor(doc.assigneeRole), priority: doc.priority === "urgenta" ? "ridicata" : "normala" });
  return doc;
}

/** O acțiune pe sarcină, atomic; responsabilul doar pe sarcinile lui, supervizorul pe toate. */
export async function actOnTask(id: string, action: TaskAction, note: string, actor: { id: string; name: string; role: string; farmSlug?: string; supervisor: boolean }) {
  const today = todayRo();
  const updated = await store.transact<Task, Task>(TASKS, id, (cur) => {
    if (!cur) throw new Error("Sarcina nu există.");
    if (!actor.supervisor && !isAssignedTo(cur, actor)) throw new Error("Sarcina nu îți este atribuită.");
    const next = applyAction(cur, action, { name: actor.name, supervisor: actor.supervisor }, note, new Date(), today);
    return { patch: JSON.parse(JSON.stringify(next)), result: next };
  });
  auditNote({ householdId: updated.farmSlug, resourceId: id, changes: { actiune: action, stare: updated.status } });
  // Rezultatul verificării ajunge la responsabil.
  if (action === "respinge" || action === "accepta") {
    const to = await recipients(updated);
    if (to.length) await deliverInApp(to, { title: action === "accepta" ? `Sarcină acceptată: ${updated.title}` : `Sarcină de refăcut: ${updated.title}`, body: note || undefined, href: taskHomeFor(updated.assigneeRole) });
  }
  return updated;
}
