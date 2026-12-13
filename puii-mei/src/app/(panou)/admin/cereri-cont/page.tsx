import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { requireAdminPage } from "@/server/session";
import { openRequests } from "@/server/account";
import { userRepository } from "@/server/repositories/users";
import { processAction } from "./actions";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Cereri de cont", robots: { index: false, follow: false } };

const when = (iso: string) => new Date(iso).toLocaleString("ro-RO", { timeZone: "Europe/Bucharest", dateStyle: "short", timeStyle: "short" });
const results: Record<string, string> = {
  procesata: "Contul a fost dezactivat (nu șters); sesiunile au fost închise.",
  "in-asteptare": "Clientul are încă obligații active: cererea rămâne în așteptare.",
  respinsa: "Cererea a fost respinsă.",
};

/** C08: cererile de dezactivare ale titularilor. Nimic nu se șterge automat; retenția urmează procedura juridică. */
export default async function AccountRequestsPage({ searchParams }: PageProps<"/admin/cereri-cont">) {
  await requireAdminPage("admin.inrolare.citire", "/admin/cereri-cont");
  const sp = await searchParams;
  const requests = await openRequests();
  const users = new Map((await Promise.all(requests.map((r) => userRepository.byId(r.userId)))).filter(Boolean).map((u) => [u!.id, u!]));
  return (
    <Container className="py-8">
      <h1 className="text-2xl font-semibold">Cereri de cont</h1>
      <p className="mt-1 text-sm text-slate-500">
        Cererile de dezactivare trimise de clienți din cont. Obligațiile active (comenzi în curs, sesizări deschise) se verifică din nou la procesare.
        Contul se dezactivează, nu se șterge: comenzile, contractele și actele rămân.
      </p>
      {typeof sp.rezultat === "string" && <p role="status" className="mt-4 rounded-xl bg-slate-50 p-3 text-sm">{results[sp.rezultat] ?? sp.rezultat}</p>}
      {requests.length === 0 ? (
        <p className="mt-6 text-sm text-slate-500">Nicio cerere deschisă.</p>
      ) : (
        <ul className="mt-6 space-y-3" data-account-requests>
          {requests.map((r) => {
            const u = users.get(r.userId);
            return (
              <li key={r.id} className="rounded-2xl bg-white p-4 text-sm ring-1 ring-slate-200" data-request={r.id}>
                <p className="font-medium">{u?.name ?? r.userId} · {u?.email} · {when(r.at)}</p>
                <p className="text-slate-500">{r.status === "in-asteptare" ? "În așteptare: obligații active" : "De procesat: fără obligații active"}{r.reason ? ` · motiv: ${r.reason}` : ""}</p>
                {r.obligations.length > 0 && <ul className="mt-1 list-disc pl-5">{r.obligations.map((o) => <li key={o}>{o}</li>)}</ul>}
                <form action={processAction} className="mt-2 flex flex-wrap gap-2">
                  <input type="hidden" name="id" value={r.id} />
                  <input name="note" placeholder="Notă (opțional)" className="rounded-lg border px-2 py-1" />
                  <button name="decision" value="dezactiveaza" className="rounded-lg bg-slate-900 px-3 py-1.5 text-white">Dezactivează contul</button>
                  <button name="decision" value="respinge" className="rounded-lg px-3 py-1.5 ring-1 ring-slate-300">Respinge</button>
                </form>
              </li>
            );
          })}
        </ul>
      )}
    </Container>
  );
}
