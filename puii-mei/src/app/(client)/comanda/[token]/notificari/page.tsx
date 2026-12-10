import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { ClientShell } from "@/components/orders/ClientShell";
import { buttonClasses } from "@/components/ui/Button";
import { CONSENT_TEXT, categoryLabels, consentValid, deliveryLabel } from "@/lib/notify";
import { formatDate } from "@/lib/format";
import { canViewOrder } from "@/server/order-access";
import { preorderRepository } from "@/server/repositories/preorders";
import { notifyLog, prefsOf, recipientKey } from "@/server/notify";
import { outboxStatuses } from "@/server/outbox";
import { partialWeekSummary } from "@/server/weekly-digest";
import { savePrefsAction } from "./actions";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Notificări", robots: { index: false, follow: false } };

/** C07: preferințele de notificare ale clientului și istoricul comunicărilor comenzii (expediat ≠ citit). */
export default async function OrderNotificationsPage({ params, searchParams }: PageProps<"/comanda/[token]/notificari">) {
  const { token } = await params;
  const sp = await searchParams;
  const order = await preorderRepository.byTrackingToken(token);
  if (!order) notFound();
  if (!(await canViewOrder(order))) redirect(`/comanda?nr=${encodeURIComponent(order.number)}`);
  const [prefs, history] = await Promise.all([prefsOf(recipientKey(order)), notifyLog.byOrder(order.id)]);
  const statuses = await outboxStatuses(history.flatMap((r) => r.channels.map((c) => c.outboxId).filter((x): x is string => Boolean(x))));
  const optedIn = prefs.preannounce && consentValid(prefs.consent);
  // C07: la cerere, rezumatul parțial al săptămânii în curs (nu trimite nimic).
  const summary = sp.rezumat === "1" ? await partialWeekSummary(order) : null;
  return (
    <ClientShell number={order.number} token={token}>
      <Container className="max-w-3xl py-10">
        <h1 className="text-3xl font-semibold">Notificări</h1>
        <p className="mt-2 text-muted">
          Mesajele importante (plată, livrare, contract, siguranță) vin imediat. Noutățile despre creștere le primești o dată pe săptămână, într-un rezumat.
        </p>
        {sp.salvat === "1" && <p role="status" className="mt-4 rounded-2xl bg-forest-50 p-4 text-sm font-medium">Preferințele au fost salvate.</p>}
        <form action={savePrefsAction.bind(null, token)} className="mt-6 space-y-4 rounded-3xl bg-white p-6 ring-1 ring-forest-900/10" data-notify-prefs>
          <fieldset>
            <legend className="mb-1.5 text-sm font-semibold">Limba mesajelor</legend>
            <label className="mr-4"><input type="radio" name="lang" value="ro" defaultChecked={prefs.lang === "ro"} /> Română</label>
            <label><input type="radio" name="lang" value="en" defaultChecked={prefs.lang === "en"} /> English</label>
          </fieldset>
          <label className="flex gap-2"><input type="checkbox" name="sms" defaultChecked={prefs.sms} /> <span>SMS pentru mesajele importante</span></label>
          <label className="flex gap-2"><input type="checkbox" name="digest" defaultChecked={prefs.digest} /> <span>Rezumatul săptămânal pe e-mail</span></label>
          <label className="flex gap-2" data-preannounce><input type="checkbox" name="preannounce" defaultChecked={optedIn} /> <span>{CONSENT_TEXT}</span></label>
          {prefs.consent?.revokedAt && !optedIn && <p className="text-sm text-muted">Acordul a fost retras pe {formatDate(prefs.consent.revokedAt)}.</p>}
          <p className="text-xs text-muted">E-mailurile importante despre comandă nu se pot opri: fac parte din contract.</p>
          <button className={buttonClasses("primary", "md")}>Salvează</button>
        </form>
        <h2 className="mt-10 text-xl font-semibold">Rezumatul săptămânii</h2>
        <p className="mt-1 text-sm text-muted">Îl primești automat după ultima îngrijire a puilor din săptămână. Până atunci, îl poți vedea parțial, oricând.</p>
        {sp.rezumat === "1" ? (
          summary ? (
            <ul className="mt-3 space-y-1 rounded-3xl bg-white p-5 text-sm ring-1 ring-forest-900/10" data-week-summary data-partial={summary.partial ? "1" : "0"}>
              {summary.lines.map((l, i) => <li key={i}>{l}</li>)}
            </ul>
          ) : (
            <p className="mt-3 text-sm text-muted" data-week-summary>Lotul comenzii n-a început încă; rezumatul apare după prima zi de creștere.</p>
          )
        ) : (
          <Link href={`/comanda/${token}/notificari?rezumat=1`} className={`${buttonClasses("ghost", "md")} mt-3`} data-week-summary-link>Vezi rezumatul de până acum</Link>
        )}
        <h2 className="mt-10 text-xl font-semibold">Ce ți-am trimis</h2>
        {history.length === 0 ? (
          <p className="mt-2 text-muted">Încă nimic.</p>
        ) : (
          <ul className="mt-4 divide-y divide-forest-900/8 rounded-3xl bg-white ring-1 ring-forest-900/10" data-notify-history>
            {history.map((r) => (
              <li key={r.id} className="p-4">
                <p className="font-semibold">{r.title}</p>
                <p className="text-sm text-muted">{formatDate(r.at)} · {categoryLabels[r.category]} · {r.importance === "importanta" ? "important" : "informativ"}</p>
                {r.blocked ? (
                  <p className="text-sm">Netrimis: {r.blocked}</p>
                ) : (
                  <p className="text-sm">{r.channels.map((c) => `${c.channel === "in-app" ? "aplicație" : c.channel === "rezumat" ? "rezumat" : c.channel.toUpperCase()}: ${deliveryLabel(c, c.outboxId ? statuses.get(c.outboxId) : undefined)}`).join(" · ")}</p>
                )}
              </li>
            ))}
          </ul>
        )}
        <p className="mt-6"><Link href={`/comanda/${token}`} className="text-sm underline">← Înapoi la comandă</Link></p>
      </Container>
    </ClientShell>
  );
}
