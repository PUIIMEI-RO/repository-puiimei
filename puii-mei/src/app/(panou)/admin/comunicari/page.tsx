import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { requireAdminPage } from "@/server/session";
import { CATALOG, categoryLabels, deliveryLabel } from "@/lib/notify";
import { escalateCriticalUnread, notifyLog } from "@/server/notify";
import { outboxStatuses } from "@/server/outbox";
import { announceAction, digestAction } from "./actions";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Comunicări", robots: { index: false, follow: false } };

const when = (iso: string) => new Date(iso).toLocaleString("ro-RO", { timeZone: "Europe/Bucharest", dateStyle: "short", timeStyle: "short" });

/**
 * C07: evidența comunicărilor către clienți (starea reală pe fiecare canal: expediat ≠ citit), rezumatul săptămânal și
 * anunțurile de sezon (doar cu acord). Fără adrese sau telefoane: destinatarul e doar o cheie.
 */
export default async function AdminCommunicationsPage({ searchParams }: PageProps<"/admin/comunicari">) {
  await requireAdminPage("admin.comunicare.citire", "/admin/comunicari");
  const sp = await searchParams;
  // Escaladarea criticelor necitite (4 h) rulează și aici, nu doar în jobul zilnic.
  await escalateCriticalUnread().catch((err) => console.error("[puii-mei] escaladarea criticelor a eșuat", err));
  const records = await notifyLog.recent(100);
  const statuses = await outboxStatuses(records.flatMap((r) => r.channels.map((c) => c.outboxId).filter((x): x is string => Boolean(x))));
  const note = [sp.anunt, sp.rezumat, sp.eroare].find((x) => typeof x === "string");
  return (
    <Container className="py-8">
      <h1 className="text-2xl font-semibold">Comunicări cu clienții</h1>
      <p className="mt-1 text-sm text-slate-500">
        Importantele pleacă imediat (aplicație, e-mail, SMS); informativele intră în rezumatul săptămânal. „Expediat” nu înseamnă „citit”.
        Rezumatul săptămânal pleacă automat după ultima îngrijire a puilor din săptămână. Escaladarea mesajelor critice
        necitite e oprită până la o decizie.
      </p>
      {note && <p role="status" className="mt-4 rounded-xl bg-slate-50 p-3 text-sm">{note}</p>}
      <div className="mt-6 grid gap-4 md:grid-cols-2">
        <form action={announceAction} className="space-y-2 rounded-2xl bg-white p-4 text-sm ring-1 ring-slate-200" data-announce>
          <h2 className="font-semibold">Anunț de sezon (doar cu acord)</h2>
          <select name="event" className="w-full rounded-lg border px-2 py-1">
            <option value="preanunt-precomenzi">Preanunț: precomenzile se deschid curând</option>
            <option value="deschidere-precomenzi">Precomenzile s-au deschis</option>
          </select>
          <input name="season" placeholder="Sezonul, ex. vara 2027" className="w-full rounded-lg border px-2 py-1" />
          <input name="confirm" placeholder="Scrie din nou sezonul, pentru confirmare" className="w-full rounded-lg border px-2 py-1" />
          <p className="text-xs text-slate-500">Nu se face nicio comandă sau rezervare. Fiecare anunț pleacă o singură dată pe sezon.</p>
          <button className="rounded-lg bg-slate-900 px-3 py-1.5 text-white">Trimite anunțul</button>
        </form>
        <form action={digestAction} className="space-y-2 rounded-2xl bg-white p-4 text-sm ring-1 ring-slate-200" data-digest>
          <h2 className="font-semibold">Rezumate restante</h2>
          <p className="text-slate-500">Dacă îngrijirea de la sfârșitul săptămânii trecute n-a fost confirmată complet, rezumatul automat n-a plecat. Aici trimiți noutățile rămase în așteptare. O a doua rulare nu mai trimite nimic.</p>
          <button className="rounded-lg bg-slate-900 px-3 py-1.5 text-white">Trimite rezumatele restante</button>
        </form>
      </div>
      <h2 className="mt-8 text-lg font-semibold">Ultimele comunicări</h2>
      {records.length === 0 ? (
        <p className="mt-2 text-sm text-slate-500">Nicio comunicare încă.</p>
      ) : (
        <ul className="mt-3 divide-y divide-slate-100 rounded-2xl bg-white ring-1 ring-slate-200" data-notify-log>
          {records.map((r) => (
            <li key={r.id} className="p-3 text-sm" data-notify-event={r.event}>
              <p className="font-medium">{r.title}{CATALOG[r.event].critical ? " · CRITIC" : ""}{r.escalatedAt ? <span className="text-red-700" data-escalated> · escaladat la Admin ({when(r.escalatedAt)}): necitit după 4 ore</span> : null}</p>
              <p className="text-slate-500">{when(r.at)} · {categoryLabels[r.category]} · {r.importance} · {r.lang.toUpperCase()}</p>
              <p>{r.blocked ? `Netrimis: ${r.blocked}` : r.channels.map((c) => `${c.channel}: ${deliveryLabel(c, c.outboxId ? statuses.get(c.outboxId) : undefined)}`).join(" · ") || "—"}</p>
            </li>
          ))}
        </ul>
      )}
    </Container>
  );
}
