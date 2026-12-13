import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { requireAdminPage } from "@/server/session";
import { supportRepository } from "@/server/support";
import { canTransition, categoryLabels, priorityLabels, slaState, statusLabels, type CaseStatus } from "@/lib/support";
import { adminPriorityAction, adminReplyAction, adminStepAction } from "../actions";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Sesizare", robots: { index: false, follow: false } };

const when = (iso: string) => new Date(iso).toLocaleString("ro-RO", { timeZone: "Europe/Bucharest", dateStyle: "short", timeStyle: "short" });
const STEPS: CaseStatus[] = ["in-analiza", "solutie-propusa", "inchisa"];

/** C06: cazul complet pentru Admin — conversația publică și notele interne (marcate), pașii permişi, P1 cu coletele blocate. */
export default async function AdminCasePage({ params, searchParams }: PageProps<"/admin/sesizari/[id]">) {
  const { id } = await params;
  await requireAdminPage("admin.incidente.citire", `/admin/sesizari/${id}`);
  const sp = await searchParams;
  const c = await supportRepository.byId(id);
  if (!c) notFound();
  const events = await supportRepository.events(c.id);
  const sla = slaState(c, new Date());
  const err = typeof sp.eroare === "string" ? sp.eroare : null;
  const steps = STEPS.filter((to) => canTransition(c.status, to, "staff"));
  return (
    <Container className="max-w-3xl py-8">
      <p className="text-sm"><Link href="/admin/sesizari" className="underline">← Sesizări</Link></p>
      <h1 className="mt-2 text-2xl font-semibold">{c.number} · {c.title}</h1>
      <p className="mt-1 text-sm text-slate-600" data-case-status={c.status}>
        {statusLabels[c.status]} · {priorityLabels[c.priority]} · {categoryLabels[c.category]} · sursa: {c.source}
        {c.orderNumber ? <> · comanda <Link className="underline" href={`/admin/comenzi/${encodeURIComponent(c.orderNumber)}`}>{c.orderNumber}</Link></> : null}
        {c.lotCode ? ` · lot ${c.lotCode}` : ""}
      </p>
      <p className={`mt-1 text-sm ${sla.overdue ? "font-semibold text-red-700" : "text-slate-500"}`}>{sla.overdue ? "Termen depășit: escaladează." : `Termen: ${when(sla.due)}`}</p>
      {c.p1 && (
        <p className="mt-3 rounded-xl bg-red-50 p-3 text-sm text-red-800" data-case-p1>
          P1: {c.p1.blocked.length} colete nepredate din lot blocate automat (decizia pe pagina livrării, la incident); {c.p1.alreadyDelivered.length} deja predate — de contactat.
        </p>
      )}
      {c.rating && <p className="mt-2 text-sm">Evaluarea clientului: {c.rating.score}/5{c.rating.comment ? ` · „${c.rating.comment}”` : ""}</p>}
      {err && <p role="alert" className="mt-3 rounded-xl bg-red-50 p-3 text-sm text-red-800">{err}</p>}

      <ol className="mt-6 space-y-3" data-admin-thread>
        {events.map((e) => (
          <li key={e.id} data-event-visibility={e.visibility} className={`rounded-xl p-3 text-sm ${e.visibility === "intern" ? "bg-amber-50 ring-1 ring-amber-200" : e.actorType === "client" ? "bg-slate-50" : "bg-white ring-1 ring-slate-200"}`}>
            <p className="text-xs text-slate-500">{e.visibility === "intern" ? "Notă internă · " : ""}{e.actor} · {when(e.at)}{e.to ? ` · ${e.from} → ${e.to}` : ""}</p>
            <p className="mt-1 whitespace-pre-line">{e.body}</p>
          </li>
        ))}
      </ol>

      {steps.length > 0 && (
        <form action={adminStepAction.bind(null, c.id)} className="mt-6 space-y-2 rounded-2xl bg-white p-4 ring-1 ring-slate-200" data-admin-steps>
          <label className="block text-sm font-semibold" htmlFor="note">Soluția / motivul (public, îl vede clientul)</label>
          <textarea id="note" name="note" rows={3} className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" />
          <div className="flex flex-wrap gap-2">
            {steps.map((to) => <button key={to} name="to" value={to} className="rounded-lg bg-slate-900 px-3 py-2 text-sm font-semibold text-white">{statusLabels[to]}</button>)}
          </div>
          <p className="text-xs text-slate-500">Cazul se închide doar după ce clientul acceptă soluția. Rambursările nu se aprobă aici.</p>
        </form>
      )}

      {c.status !== "inchisa" && (
        <form action={adminReplyAction.bind(null, c.id)} className="mt-4 space-y-2">
          <textarea name="body" rows={3} className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" aria-label="Mesaj" />
          <div className="flex flex-wrap gap-2">
            <button name="visibility" value="public" className="rounded-lg px-3 py-2 text-sm font-semibold ring-1 ring-slate-300">Răspunde clientului</button>
            <button name="visibility" value="intern" className="rounded-lg bg-amber-100 px-3 py-2 text-sm font-semibold">Notă internă</button>
          </div>
        </form>
      )}

      <form action={adminPriorityAction.bind(null, c.id)} className="mt-4 flex flex-wrap items-center gap-2 text-sm">
        <select name="priority" defaultValue={c.priority} className="rounded-lg border border-slate-300 px-2 py-1">{(["P1", "P2", "P3", "P4"] as const).map((p) => <option key={p} value={p}>{priorityLabels[p]}</option>)}</select>
        <input name="reason" placeholder="Motivul" className="rounded-lg border border-slate-300 px-2 py-1" />
        <button className="rounded-lg px-3 py-1 font-semibold ring-1 ring-slate-300">Schimbă prioritatea</button>
      </form>
    </Container>
  );
}
