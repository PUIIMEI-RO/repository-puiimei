import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { requireAdminPage } from "@/server/session";
import { supportRepository } from "@/server/support";
import { priorityLabels, slaState, statusLabels } from "@/lib/support";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Sesizări", robots: { index: false, follow: false } };

const when = (iso: string) => new Date(iso).toLocaleString("ro-RO", { timeZone: "Europe/Bucharest", dateStyle: "short", timeStyle: "short" });

/** C06: coada sesizărilor deschise, după prioritate și vechime; termenul depășit e marcat pentru escaladare. */
export default async function AdminCasesPage() {
  await requireAdminPage("admin.incidente.citire", "/admin/sesizari");
  const cases = await supportRepository.open();
  const now = new Date();
  return (
    <Container className="py-8">
      <h1 className="text-2xl font-semibold">Sesizări deschise</h1>
      <p className="mt-1 text-sm text-slate-500">P1 = siguranță alimentară (coletele lotului se blochează automat). Termenele sunt propuneri de politică (C06), de validat.</p>
      {cases.length === 0 ? (
        <p className="mt-6 text-sm text-slate-500">Nicio sesizare deschisă.</p>
      ) : (
        <ul className="mt-6 divide-y divide-slate-100 rounded-2xl bg-white ring-1 ring-slate-200" data-admin-cases>
          {cases.map((c) => {
            const sla = slaState(c, now);
            return (
              <li key={c.id} className="flex flex-wrap items-baseline justify-between gap-2 p-4 text-sm" data-case-row={c.number} data-case-priority={c.priority}>
                <div>
                  <Link href={`/admin/sesizari/${c.id}`} className="font-semibold underline">{c.number} · {c.title}</Link>
                  <p className="text-slate-500">
                    {priorityLabels[c.priority]} · {statusLabels[c.status]} · comanda {c.orderNumber}{c.lotCode ? ` · lot ${c.lotCode}` : ""}
                    {c.route.role === "manager-local" ? " · managerul gospodăriei" : " · Admin"}{c.route.specialist ? ` (${c.route.specialist === "medic-veterinar" ? "medic veterinar" : "financiar"})` : ""}
                  </p>
                </div>
                <span className={sla.overdue ? "font-semibold text-red-700" : "text-slate-500"} data-case-overdue={sla.overdue ? "da" : "nu"}>
                  {sla.overdue ? "Termen depășit · escaladare" : `Termen ${when(sla.due)}`}
                </span>
              </li>
            );
          })}
        </ul>
      )}
    </Container>
  );
}
