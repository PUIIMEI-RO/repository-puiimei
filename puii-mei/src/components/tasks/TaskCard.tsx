import { ACTION_LABEL, PRIORITY_LABEL, STATUS_LABEL, TASK_CATEGORIES, allowedActions, effectiveStatus, escalationLevel, isOverdue, type Task } from "@/lib/tasks";

const fmt = (iso: string) => new Date(iso).toLocaleString("ro-RO", { timeZone: "Europe/Bucharest", day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" });
const TONE = { urgenta: "bg-red-100 text-red-900", ridicata: "bg-amber-100 text-amber-900", normala: "bg-slate-100 text-slate-800", scazuta: "bg-slate-50 text-slate-600" } as const;

/**
 * O sarcină, cu acțiunile permise acum celui care o vede (responsabil sau supervizor). Acțiunile cu motiv obligatoriu
 * cer textul în același formular; serverul reverifică tranziția (src/lib/tasks.ts).
 */
export function TaskCard({ task, today, now, supervisor, action, farmName, detailHref }: { task: Task; today: string; now: Date; supervisor: boolean; action: (fd: FormData) => Promise<void>; farmName?: string; detailHref?: string }) {
  const status = effectiveStatus(task, today);
  const level = escalationLevel(task, now);
  const actions = allowedActions(task, { supervisor }, today);
  return (
    <li className="rounded-xl bg-white p-4 text-slate-900 ring-1 ring-slate-200" data-task={task.id} data-task-status={status} data-escalation={level}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="font-semibold">{detailHref ? <a href={detailHref} className="underline">{task.title}</a> : task.title}</p>
        <span className="flex flex-wrap gap-1 text-xs">
          <span className={`rounded-full px-2 py-0.5 ${TONE[task.priority]}`}>{PRIORITY_LABEL[task.priority]}</span>
          <span className="rounded-full bg-slate-100 px-2 py-0.5" data-status-label>{STATUS_LABEL[status]}</span>
          {level > 0 && <span className="rounded-full bg-red-600 px-2 py-0.5 text-white" data-escalated>{level === 2 ? "escaladată · critică" : "escaladată"}</span>}
        </span>
      </div>
      <p className="mt-1 text-sm text-slate-600">
        {TASK_CATEGORIES[task.category]} · termen <span className={isOverdue(task, now) ? "font-semibold text-red-700" : ""}>{fmt(task.dueAt)}</span>
        {task.plannedStart && status === "programata" ? ` · începe ${task.plannedStart}` : ""}
        {farmName ? ` · ${farmName}` : ""}
        {task.lotCode ? ` · lotul ${task.lotCode}` : ""}
        {task.assigneeName ? ` · ${task.assigneeName}` : ""}
      </p>
      {task.description && <p className="mt-2 whitespace-pre-line text-sm">{task.description}</p>}
      {task.objectHref && <p className="mt-1 text-sm"><a className="underline" href={task.objectHref}>Deschide obiectul asociat</a></p>}
      {task.history.at(-1)?.note && <p className="mt-2 text-xs text-slate-600">Ultima notă ({task.history.at(-1)!.by}): {task.history.at(-1)!.note}</p>}
      {actions.length > 0 && (
        <form action={action} className="mt-3 flex flex-wrap items-center gap-2">
          <input type="hidden" name="id" value={task.id} />
          <input name="note" placeholder="Notă (obligatorie la blocare, respingere, anulare)" className="min-w-0 flex-1 rounded-lg border border-slate-300 px-2 py-1 text-sm" />
          {actions.map((a) => (
            <button key={a} name="action" value={a} className={`rounded-lg px-3 py-1 text-sm ${a === "anuleaza" || a === "respinge" || a === "blocheaza" ? "bg-white ring-1 ring-slate-300" : "bg-slate-900 text-white"}`}>{ACTION_LABEL[a]}</button>
          ))}
        </form>
      )}
    </li>
  );
}
