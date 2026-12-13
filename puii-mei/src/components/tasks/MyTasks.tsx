import { TaskCard } from "@/components/tasks/TaskCard";
import { isOpen, sortTasks, type Task } from "@/lib/tasks";
import { todayRo } from "@/lib/today-ro";

/** Sarcinile responsabilului: deschise (în ordinea de lucru), apoi ultimele închise. */
export function MyTasks({ tasks, action, sp }: { tasks: Task[]; action: (fd: FormData) => Promise<void>; sp: Record<string, string | string[] | undefined> }) {
  const now = new Date();
  const today = todayRo(now);
  const open = sortTasks(tasks.filter((t) => isOpen(t.status)), now);
  const closed = tasks.filter((t) => !isOpen(t.status)).sort((a, b) => (b.completedAt ?? b.createdAt).localeCompare(a.completedAt ?? a.createdAt)).slice(0, 10);
  return (
    <div className="mx-auto max-w-3xl space-y-5 px-4 pt-4 sm:px-6 sm:pt-6">
      <h1 className="text-2xl font-semibold tracking-tight">Sarcinile mele</h1>
      <p className="text-sm text-slate-500">Sarcinile primite de la companie, cu termen. Începi, notezi ce te blochează sau finalizezi; adminul verifică.</p>
      {typeof sp.eroare === "string" && <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm font-medium text-red-800">{sp.eroare}</p>}
      {typeof sp.ok === "string" && <p role="status" className="rounded-lg bg-green-50 p-3 text-sm font-medium text-green-900">{sp.ok}</p>}
      <ul className="space-y-3">{open.map((t) => <TaskCard key={t.id} task={t} today={today} now={now} supervisor={false} action={action} />)}</ul>
      {!open.length && <p className="rounded-xl bg-white p-4 text-sm text-slate-600 ring-1 ring-slate-200" data-no-tasks>Nicio sarcină deschisă.</p>}
      {closed.length > 0 && (
        <details className="text-sm">
          <summary className="cursor-pointer font-semibold">Închise recent ({closed.length})</summary>
          <ul className="mt-2 space-y-3">{closed.map((t) => <TaskCard key={t.id} task={t} today={today} now={now} supervisor={false} action={action} />)}</ul>
        </details>
      )}
    </div>
  );
}
