import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { ClientShell } from "@/components/orders/ClientShell";
import { buttonClasses } from "@/components/ui/Button";
import { priorityLabels, publicThread, statusLabels } from "@/lib/support";
import { canViewOrder } from "@/server/order-access";
import { preorderRepository } from "@/server/repositories/preorders";
import { supportRepository } from "@/server/support";
import { clientStepAction, rateCaseAction, replyCaseAction } from "../actions";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Sesizare", robots: { index: false, follow: false } };

const when = (iso: string) => new Date(iso).toLocaleString("ro-RO", { timeZone: "Europe/Bucharest", dateStyle: "short", timeStyle: "short" });

/** C06: o sesizare a clientului — doar conversația publică (notele interne nu ajung aici). */
export default async function OrderCasePage({ params, searchParams }: PageProps<"/comanda/[token]/sesizari/[id]">) {
  const { token, id } = await params;
  const sp = await searchParams;
  const order = await preorderRepository.byTrackingToken(token);
  if (!order) notFound();
  if (!(await canViewOrder(order))) redirect(`/comanda?nr=${encodeURIComponent(order.number)}`);
  const c = await supportRepository.byId(id);
  if (!c || c.preorderId !== order.id) notFound();
  const thread = publicThread(await supportRepository.events(c.id));
  const err = typeof sp.eroare === "string" ? sp.eroare : null;
  return (
    <ClientShell number={order.number} token={token}>
      <Container className="max-w-3xl py-10">
        <p className="text-sm text-muted"><Link href={`/comanda/${token}/sesizari`} className="underline">← Toate sesizările</Link></p>
        <h1 className="mt-2 text-2xl font-semibold">{c.number} · {c.title}</h1>
        <p className="mt-1 text-sm text-muted" data-case-status={c.status}>{statusLabels[c.status]} · {priorityLabels[c.priority]}</p>
        {err && <p role="alert" className="mt-4 rounded-2xl bg-red-50 p-4 text-sm font-medium text-red-800">{err}</p>}
        {sp.multumim && <p role="status" className="mt-4 rounded-2xl bg-forest-50 p-4 text-sm">Mulțumim pentru evaluare!</p>}
        <ol className="mt-6 space-y-3" data-case-thread>
          {thread.map((e) => (
            <li key={e.id} className={`rounded-2xl p-4 text-sm ${e.actorType === "client" ? "bg-cream-100" : "bg-white ring-1 ring-forest-900/10"}`}>
              <p className="text-xs text-muted">{e.actorType === "client" ? "Tu" : "Puii mei"} · {when(e.at)}{e.to ? ` · ${statusLabels[e.to as keyof typeof statusLabels]}` : ""}</p>
              <p className="mt-1 whitespace-pre-line">{e.body}</p>
            </li>
          ))}
        </ol>
        {c.status === "solutie-propusa" && (
          <form action={clientStepAction.bind(null, token, c.id)} className="mt-6 space-y-3 rounded-3xl bg-white p-5 ring-1 ring-forest-900/10" data-case-decision>
            <p className="font-semibold">Ești de acord cu soluția propusă?</p>
            <textarea name="note" rows={2} placeholder="Dacă o contești, spune de ce" className="w-full rounded-xl border border-forest-900/15 px-3 py-2 text-sm" />
            <div className="flex flex-wrap gap-2">
              <button name="choice" value="accept" className={buttonClasses("primary", "md")}>Accept soluția</button>
              <button name="choice" value="contest" className={buttonClasses("ghost", "md")}>Contest</button>
            </div>
          </form>
        )}
        {c.status === "inchisa" && !c.rating && (
          <form action={rateCaseAction.bind(null, token, c.id)} className="mt-6 space-y-3 rounded-3xl bg-white p-5 ring-1 ring-forest-900/10" data-case-rating>
            <p className="font-semibold">Cum a fost rezolvată sesizarea?</p>
            <select name="score" defaultValue="5" className="rounded-xl border border-forest-900/15 px-3 py-2">{[5, 4, 3, 2, 1].map((n) => <option key={n} value={n}>{n} / 5</option>)}</select>
            <textarea name="comment" rows={2} placeholder="Comentariu (opțional)" className="w-full rounded-xl border border-forest-900/15 px-3 py-2 text-sm" />
            <button className={buttonClasses("primary", "md")}>Trimite evaluarea</button>
          </form>
        )}
        {c.status === "inchisa" && (
          <form action={clientStepAction.bind(null, token, c.id)} className="mt-3">
            <input type="hidden" name="note" value="Redeschid: problema nu e rezolvată." />
            <button name="choice" value="reopen" className="text-sm underline">Problema nu e rezolvată? Redeschide</button>
          </form>
        )}
        {c.status !== "inchisa" && (
          <form action={replyCaseAction.bind(null, token, c.id)} className="mt-6 space-y-3">
            <label htmlFor="body" className="block text-sm font-semibold">Mesaj</label>
            <textarea id="body" name="body" rows={3} className="w-full rounded-xl border border-forest-900/15 px-3 py-2" />
            <button className={buttonClasses("secondary", "md")}>Trimite</button>
          </form>
        )}
      </Container>
    </ClientShell>
  );
}
