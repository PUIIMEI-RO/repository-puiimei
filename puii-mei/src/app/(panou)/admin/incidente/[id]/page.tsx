import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { ImposeForm, RestrictionRow } from "@/components/incidents/RestrictionViews";
import { INCIDENT_CATEGORIES, INCIDENT_STATUS_LABEL, MOVE_LABEL, SEVERITY_LABEL, type IncidentMove } from "@/lib/incidents";
import { ROLE_LABEL, STATUS_LABEL } from "@/lib/tasks";
import { todayRo } from "@/lib/today-ro";
import { farmRepository } from "@/server/repositories/catalog";
import { incidentById, restrictionById } from "@/server/incidents";
import { taskById } from "@/server/tasks";
import { adminCapsFor, requireAdminPage } from "@/server/session";
import { addMeasureAction, imposeRestrictionAction, liftRestrictionAction, moveIncidentAction, setCauseAction } from "../actions";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Incident", robots: { index: false, follow: false } };

const fmt = (iso: string) => new Date(iso).toLocaleString("ro-RO", { timeZone: "Europe/Bucharest" });
const NEXT: Record<string, IncidentMove[]> = { raportat: ["analizeaza"], "in-analiza": ["masuri"], masuri: ["inchide"], inchis: ["redeschide"] };

/** Incidentul: clasificare, cauza, măsurile (ca sarcini), restricțiile legate, ciclul și istoricul. */
export default async function IncidentPage({ params, searchParams }: PageProps<"/admin/incidente/[id]">) {
  const user = await requireAdminPage("admin.incidente.citire", "/admin/incidente");
  const caps = adminCapsFor(user);
  const canWrite = caps.has("admin.incidente.scriere");
  const { id } = await params;
  const sp = await searchParams;
  const i = await incidentById(id);
  if (!i) notFound();
  const [farm, restrictions, tasks] = await Promise.all([
    farmRepository.bySlug(i.farmSlug, { includeInactive: true }),
    Promise.all(i.restrictionIds.map((r) => restrictionById(r))),
    Promise.all(i.measures.map((m) => (m.taskId ? taskById(m.taskId) : Promise.resolve(null)))),
  ]);
  const today = todayRo();
  const back = `/admin/incidente/${i.id}`;
  return (
    <Container className="max-w-3xl space-y-5 py-8">
      <Link href="/admin/incidente" className="text-sm underline">← Incidente</Link>
      {typeof sp.eroare === "string" && <p role="status" className="rounded-lg bg-red-50 p-3 text-sm font-medium text-red-800" data-error>{sp.eroare}</p>}
      {typeof sp.ok === "string" && <p role="status" className="rounded-lg bg-green-50 p-3 text-sm font-medium text-green-900">{sp.ok}</p>}
      <header data-incident={i.id} data-incident-status={i.status}>
        <p className="text-sm text-slate-500">{i.number} · {INCIDENT_CATEGORIES[i.category]} · gravitate {SEVERITY_LABEL[i.severity]} · <strong>{INCIDENT_STATUS_LABEL[i.status]}</strong></p>
        <h1 className="text-2xl font-semibold">{i.title}</h1>
        <p className="text-sm text-slate-600">{farm?.name ?? i.farmSlug}{i.lotCode ? ` · lotul ${i.lotCode}` : ""}{i.pen ? ` · țarcul ${i.pen}` : ""} · din {i.occurredOn} · raportat de {i.reportedBy} ({i.reporterRole})</p>
        <p className="mt-2 whitespace-pre-line">{i.description}</p>
      </header>

      <section className="rounded-xl bg-white p-4 ring-1 ring-slate-200">
        <h2 className="font-semibold">Cauza</h2>
        {i.cause ? <p className="mt-1 text-sm" data-cause>{i.cause}</p> : <p className="mt-1 text-sm text-slate-500">Nestabilită.</p>}
        {canWrite && i.status !== "inchis" && (
          <form action={setCauseAction} className="mt-2 flex gap-2">
            <input type="hidden" name="id" value={i.id} />
            <input name="cause" required defaultValue={i.cause ?? ""} placeholder="Cauza constatată" className="min-w-0 flex-1 rounded-lg border border-slate-300 px-2 py-1 text-sm" />
            <button className="rounded-lg bg-slate-900 px-3 py-1 text-sm text-white">Salvează cauza</button>
          </form>
        )}
      </section>

      <section className="rounded-xl bg-white p-4 ring-1 ring-slate-200" data-measures>
        <h2 className="font-semibold">Măsuri corective</h2>
        <ul className="mt-2 space-y-1 text-sm">
          {i.measures.map((m, k) => (
            <li key={m.id} data-measure>
              {m.text}
              {tasks[k] && <> · sarcina <Link className="underline" href={`/admin/sarcini/${tasks[k]!.id}`}>{STATUS_LABEL[tasks[k]!.status]}</Link> ({ROLE_LABEL[tasks[k]!.assigneeRole]})</>}
            </li>
          ))}
          {!i.measures.length && <li className="text-slate-500">Nicio măsură.</li>}
        </ul>
        {canWrite && (i.status === "in-analiza" || i.status === "masuri") && (
          <form action={addMeasureAction} className="mt-3 grid gap-2 sm:grid-cols-[1fr_auto_auto_auto]" data-measure-form>
            <input type="hidden" name="id" value={i.id} />
            <input name="text" required placeholder="Măsura (ex. reparat ventilația țarcului 2)" className="rounded-lg border border-slate-300 px-2 py-1 text-sm" />
            <select name="assigneeRole" className="rounded-lg border border-slate-300 px-2 py-1 text-sm" defaultValue="gospodar">
              {Object.entries(ROLE_LABEL).map(([k, l]) => <option key={k} value={k}>{l}</option>)}
            </select>
            <input name="dueAt" type="datetime-local" required className="rounded-lg border border-slate-300 px-2 py-1 text-sm" />
            <button className="rounded-lg bg-slate-900 px-3 py-1 text-sm text-white">Adaugă măsura</button>
          </form>
        )}
      </section>

      {caps.has("admin.sanitar.citire") && (
        <section className="rounded-xl bg-white p-4 ring-1 ring-slate-200" data-incident-restrictions>
          <h2 className="font-semibold">Restricții sanitar-veterinare</h2>
          <ul className="mt-2 space-y-2">
            {restrictions.filter((r) => r !== null).map((r) => <RestrictionRow key={r!.id} r={r!} today={today} farmName={farm?.name} lift={caps.has("admin.sanitar.scriere") ? liftRestrictionAction : undefined} back={back} />)}
            {!i.restrictionIds.length && <li className="text-sm text-slate-500">Nicio restricție legată.</li>}
          </ul>
          {caps.has("admin.sanitar.scriere") && i.status !== "inchis" && (
            <details className="mt-3">
              <summary className="cursor-pointer text-sm font-semibold">Impune o restricție pentru acest incident</summary>
              <div className="mt-2"><ImposeForm action={imposeRestrictionAction} farms={[]} incident={i} /></div>
            </details>
          )}
        </section>
      )}

      {canWrite && (
        <form action={moveIncidentAction} className="flex flex-wrap items-center gap-2" data-move-form>
          <input type="hidden" name="id" value={i.id} />
          <input name="note" placeholder="Notă (obligatorie la închidere și redeschidere)" className="min-w-0 flex-1 rounded-lg border border-slate-300 px-2 py-1 text-sm" />
          {NEXT[i.status].map((m) => <button key={m} name="move" value={m} className="rounded-lg bg-slate-900 px-3 py-1.5 text-sm text-white">{MOVE_LABEL[m]}</button>)}
        </form>
      )}

      <section className="rounded-xl bg-white p-4 ring-1 ring-slate-200" data-incident-history>
        <h2 className="font-semibold">Istoric</h2>
        <ol className="mt-2 space-y-1 text-sm">
          {i.history.map((e, k) => <li key={k}>{fmt(e.at)} · {e.by}: {e.from ? `${INCIDENT_STATUS_LABEL[e.from]} → ` : ""}{INCIDENT_STATUS_LABEL[e.to]}{e.note ? ` — ${e.note}` : ""}</li>)}
        </ol>
      </section>
    </Container>
  );
}
