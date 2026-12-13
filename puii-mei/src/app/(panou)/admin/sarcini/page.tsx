import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { TaskCard } from "@/components/tasks/TaskCard";
import { PRIORITY_LABEL, ROLE_LABEL, TASK_CATEGORIES, escalationLevel, isOpen, isOverdue, sortTasks, summarize, type Task } from "@/lib/tasks";
import { todayRo } from "@/lib/today-ro";
import { farmRepository } from "@/server/repositories/catalog";
import { userRepository } from "@/server/repositories/users";
import { allTasks } from "@/server/tasks";
import { adminCapsFor, requireAdminPage } from "@/server/session";
import { createTaskAction, runRulesAction, taskActionBySupervisor } from "./actions";
import { TASK_RULES, ruleOf } from "@/lib/task-rules";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Sarcini", robots: { index: false, follow: false } };

const input = "mt-1 w-full rounded-lg border border-slate-300 bg-white px-2 py-1.5 text-sm font-normal";
const FILTERS: Record<string, { label: string; keep: (t: Task, now: Date, today: string) => boolean }> = {
  deschise: { label: "Deschise", keep: (t) => isOpen(t.status) },
  restante: { label: "Restante", keep: (t, now) => isOverdue(t, now) },
  escaladate: { label: "Escaladate", keep: (t, now) => escalationLevel(t, now) > 0 },
  verificare: { label: "De verificat", keep: (t) => t.status === "in-verificare" },
  blocate: { label: "Blocate", keep: (t) => t.status === "blocata" },
  toate: { label: "Toate", keep: () => true },
};

/** AD11: panoul sarcinilor operaționale. Adminul creează, atribuie, verifică; escaladarea se calculează din termen. */
export default async function AdminTasksPage({ searchParams }: PageProps<"/admin/sarcini">) {
  const user = await requireAdminPage("admin.sarcini.citire", "/admin/sarcini");
  const canWrite = adminCapsFor(user).has("admin.sarcini.scriere");
  const sp = await searchParams;
  const now = new Date();
  const today = todayRo(now);
  const [tasks, farms, users] = await Promise.all([allTasks(), farmRepository.listAll(), userRepository.list()]);
  const farmName = new Map(farms.map((f) => [f.slug, f.name]));
  const filter = typeof sp.stare === "string" && sp.stare in FILTERS ? sp.stare : "deschise";
  const role = typeof sp.rol === "string" && sp.rol in ROLE_LABEL ? sp.rol : "";
  const shown = sortTasks(tasks.filter((t) => FILTERS[filter].keep(t, now, today) && (!role || t.assigneeRole === role)), now);
  const s = summarize(tasks, now, today);
  const people = users.filter((u) => u.status === "activ" && ["admin", "manager-zonal", "manager-local", "gospodar"].includes(u.role));
  const cards: [string, number, string?][] = [
    ["Active", s.active], ["În lucru", s.inProgress], ["Programate", s.scheduled], ["Restante", s.overdue, "restante"], ["Urgente", s.urgent],
    ["Blocate", s.blocked, "blocate"], ["De verificat", s.awaitingVerification, "verificare"], ["Escaladate", s.escalated, "escaladate"], ["Finalizate", s.completed], ["Îndeplinire", s.completionPct],
  ];
  return (
    <Container className="space-y-6 py-8">
      <h1 className="text-2xl font-semibold">Sarcini</h1>
      <p className="text-sm text-slate-600">
        Sarcinile operaționale ale echipei: cine, ce, până când. O sarcină restantă se escaladează automat (după 48 de ore sau, dacă e urgentă, imediat:
        critică). Finalizările cu verificare ajung în <a href="/admin/aprobari" className="underline">Aprobări</a>.
      </p>
      {typeof sp.eroare === "string" && <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm font-medium text-red-800">{sp.eroare}</p>}
      {typeof sp.ok === "string" && <p role="status" className="rounded-lg bg-green-50 p-3 text-sm font-medium text-green-900">{sp.ok}</p>}

      <section aria-label="Cifrele sarcinilor" className="grid grid-cols-2 gap-2 sm:grid-cols-5" data-task-summary>
        {cards.map(([label, n, f]) => (
          <a key={label} href={f ? `?stare=${f}` : undefined} className="rounded-xl bg-white p-3 ring-1 ring-slate-200" data-kpi={label}>
            <p className="text-xs text-slate-500">{label}</p>
            <p className="text-xl font-semibold">{label === "Îndeplinire" ? `${n}%` : n}</p>
          </a>
        ))}
      </section>
      <p className="text-sm text-slate-600" data-horizons>
        Cu termen: azi {s.dueToday} · în 24 h {s.due24h} · în 7 zile {s.due7d} · în 30 de zile {s.due30d}
      </p>

      <nav className="flex flex-wrap gap-3 text-sm" aria-label="Filtre">
        {Object.entries(FILTERS).map(([k, f]) => (
          <a key={k} href={`?stare=${k}${role ? `&rol=${role}` : ""}`} className={k === filter ? "font-semibold underline" : "underline"}>{f.label}</a>
        ))}
        <span className="text-slate-400">|</span>
        {Object.entries(ROLE_LABEL).map(([k, l]) => (
          <a key={k} href={`?stare=${filter}&rol=${k}`} className={k === role ? "font-semibold underline" : "underline"}>{l}</a>
        ))}
        {role && <a href={`?stare=${filter}`} className="underline">toate rolurile</a>}
      </nav>

      <ul className="space-y-3">
        {shown.map((t) => <TaskCard key={t.id} task={t} today={today} now={now} supervisor={canWrite} action={taskActionBySupervisor} farmName={t.farmSlug ? farmName.get(t.farmSlug) : undefined} detailHref={`/admin/sarcini/${t.id}`} />)}
      </ul>
      {!shown.length && <p className="text-sm text-slate-500" data-no-tasks>Nicio sarcină în acest filtru.</p>}

      <section id="reguli" className="scroll-mt-6 rounded-xl bg-white p-4 ring-1 ring-slate-200" data-task-rules>
        <h2 className="font-semibold">Sarcini generate automat</h2>
        <p className="mt-1 text-sm text-slate-600">
          Regulile rulează zilnic, odată cu alertele de documente. Fiecare situație are cel mult o sarcină deschisă, iar sarcina se închide singură când situația se rezolvă.
        </p>
        <ul className="mt-2 space-y-1 text-sm">
          {Object.entries(TASK_RULES).map(([k, r]) => (
            <li key={k} data-rule={k}>
              <strong>{r.label}</strong>: {r.when} Responsabil: {r.who}. Închidere: {r.closes}{" "}
              <span className="text-slate-500">({tasks.filter((t) => ruleOf(t) === k && isOpen(t.status)).length} deschise)</span>
            </li>
          ))}
        </ul>
        {canWrite && (
          <form action={runRulesAction} className="mt-3">
            <button className="rounded-lg bg-[var(--pd-green)] px-3 py-1.5 text-sm font-semibold text-white" data-run-rules>Rulează regulile acum</button>
          </form>
        )}
      </section>

      {canWrite && (
        <section id="noua" className="scroll-mt-6 rounded-xl bg-white p-4 ring-1 ring-slate-200">
          <h2 className="font-semibold">Sarcină nouă</h2>
          <form action={createTaskAction} className="mt-3 grid gap-3 sm:grid-cols-2" data-new-task>
            <label className="text-sm font-medium sm:col-span-2">Titlul<input name="title" required maxLength={140} className={input} /></label>
            <label className="text-sm font-medium sm:col-span-2">Descriere<textarea name="description" rows={3} className={input} /></label>
            <label className="text-sm font-medium">Categoria
              <select name="category" className={input} defaultValue="vizita">{Object.entries(TASK_CATEGORIES).map(([k, l]) => <option key={k} value={k}>{l}</option>)}</select>
            </label>
            <label className="text-sm font-medium">Prioritatea
              <select name="priority" className={input} defaultValue="normala">{Object.entries(PRIORITY_LABEL).map(([k, l]) => <option key={k} value={k}>{l}</option>)}</select>
            </label>
            <label className="text-sm font-medium">Rolul responsabil
              <select name="assigneeRole" className={input} defaultValue="manager-local">{Object.entries(ROLE_LABEL).map(([k, l]) => <option key={k} value={k}>{l}</option>)}</select>
            </label>
            <label className="text-sm font-medium">Persoana (opțional; fără ea, sarcina e a rolului / gospodăriei)
              <select name="assigneeUserId" className={input} defaultValue="">
                <option value="">—</option>
                {people.map((u) => <option key={u.id} value={u.id}>{u.name} · {ROLE_LABEL[u.role as keyof typeof ROLE_LABEL]}</option>)}
              </select>
            </label>
            <label className="text-sm font-medium">Gospodăria (obligatorie pentru gospodar)
              <select name="farmSlug" className={input} defaultValue="">
                <option value="">—</option>
                {farms.map((f) => <option key={f.slug} value={f.slug}>{f.name}</option>)}
              </select>
            </label>
            <label className="text-sm font-medium">Lotul (opțional)<input name="lotCode" className={input} /></label>
            <label className="text-sm font-medium">Termenul (ora României)<input name="dueAt" type="datetime-local" required className={input} /></label>
            <label className="text-sm font-medium">Începe pe (opțional)<input name="plannedStart" type="date" className={input} /></label>
            <label className="text-sm font-medium sm:col-span-2">Legătura spre obiect (opțional, ex. /admin/loturi?deschis=…)<input name="objectHref" className={input} /></label>
            <label className="flex items-center gap-2 text-sm"><input type="checkbox" name="requiresVerification" defaultChecked /> Cere verificarea adminului la finalizare</label>
            <div className="sm:col-span-2"><button className="rounded-lg bg-slate-900 px-4 py-2 text-white">Creează sarcina</button></div>
          </form>
        </section>
      )}
    </Container>
  );
}
