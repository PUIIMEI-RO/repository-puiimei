import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { TaskCard } from "@/components/tasks/TaskCard";
import { ACTION_LABEL, ROLE_LABEL, STATUS_LABEL } from "@/lib/tasks";
import { todayRo } from "@/lib/today-ro";
import { farmRepository } from "@/server/repositories/catalog";
import { taskById } from "@/server/tasks";
import { adminCapsFor, requireAdminPage } from "@/server/session";
import { taskActionBySupervisor } from "../actions";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Sarcină", robots: { index: false, follow: false } };

const fmt = (iso: string) => new Date(iso).toLocaleString("ro-RO", { timeZone: "Europe/Bucharest" });

/** Detaliul sarcinii: datele, responsabilul, istoricul complet al stărilor și acțiunile supervizorului. */
export default async function AdminTaskPage({ params, searchParams }: PageProps<"/admin/sarcini/[id]">) {
  const user = await requireAdminPage("admin.sarcini.citire", "/admin/sarcini");
  const canWrite = adminCapsFor(user).has("admin.sarcini.scriere");
  const { id } = await params;
  const sp = await searchParams;
  const task = await taskById(id);
  if (!task) notFound();
  const farm = task.farmSlug ? await farmRepository.bySlug(task.farmSlug, { includeInactive: true }) : null;
  const now = new Date();
  return (
    <Container className="max-w-3xl space-y-5 py-8">
      <Link href="/admin/sarcini" className="text-sm underline">← Sarcini</Link>
      {typeof sp.eroare === "string" && <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm font-medium text-red-800">{sp.eroare}</p>}
      {typeof sp.ok === "string" && <p role="status" className="rounded-lg bg-green-50 p-3 text-sm font-medium text-green-900">{sp.ok}</p>}
      <ul><TaskCard task={task} today={todayRo(now)} now={now} supervisor={canWrite} action={taskActionBySupervisor} farmName={farm?.name} /></ul>
      <dl className="grid grid-cols-2 gap-2 rounded-xl bg-white p-4 text-sm ring-1 ring-slate-200">
        <dt className="text-slate-500">Responsabil</dt><dd>{ROLE_LABEL[task.assigneeRole]}{task.assigneeName ? ` · ${task.assigneeName}` : farm ? ` · ${farm.name}` : ""}</dd>
        <dt className="text-slate-500">Sursa</dt><dd>{task.source === "manual" ? `creată de ${task.createdBy}` : task.source}</dd>
        <dt className="text-slate-500">Creată</dt><dd>{fmt(task.createdAt)}</dd>
        <dt className="text-slate-500">Termen</dt><dd>{fmt(task.dueAt)}</dd>
        {task.startedAt && <><dt className="text-slate-500">Începută</dt><dd>{fmt(task.startedAt)}</dd></>}
        {task.completedAt && <><dt className="text-slate-500">Finalizată</dt><dd>{fmt(task.completedAt)}</dd></>}
        <dt className="text-slate-500">Verificare</dt><dd>{task.requiresVerification ? "da, de admin" : "nu"}</dd>
      </dl>
      <section className="rounded-xl bg-white p-4 ring-1 ring-slate-200" data-task-history>
        <h2 className="font-semibold">Istoric</h2>
        <ol className="mt-2 space-y-1 text-sm">
          <li>{fmt(task.createdAt)} · {task.createdBy}: creată</li>
          {task.history.map((e, i) => (
            <li key={i}>{fmt(e.at)} · {e.by}: {ACTION_LABEL[e.action]} ({STATUS_LABEL[e.from]} → {STATUS_LABEL[e.to]}){e.note ? ` — ${e.note}` : ""}</li>
          ))}
        </ol>
      </section>
    </Container>
  );
}
