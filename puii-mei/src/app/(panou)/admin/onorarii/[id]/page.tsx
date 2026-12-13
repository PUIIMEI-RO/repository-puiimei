import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { FeeInvoiceView } from "@/components/billing/FeeInvoiceView";
import { emissionBlockers } from "@/lib/fee-invoice";
import { todayRo } from "@/lib/today-ro";
import { farmRepository } from "@/server/repositories/catalog";
import { farmFiscal, invoiceById, issuerFiscal } from "@/server/fee-invoices";
import { adminCapsFor, requireAdminPage } from "@/server/session";
import { cancelDraftAction, issueAction, markPaidAction } from "../actions";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Factură de onorariu", robots: { index: false, follow: false } };

const input = "rounded-lg border border-slate-300 px-2 py-1";

export default async function FeeInvoicePage({ params, searchParams }: PageProps<"/admin/onorarii/[id]">) {
  const user = await requireAdminPage("admin.financiar.citire", "/admin/onorarii");
  const canWrite = adminCapsFor(user).has("admin.financiar.scriere");
  const { id } = await params;
  const sp = await searchParams;
  const inv = await invoiceById(id);
  if (!inv) notFound();
  const [farm, issuer, recipient] = await Promise.all([farmRepository.bySlug(inv.farmSlug, { includeInactive: true }), issuerFiscal(), farmFiscal(inv.farmSlug)]);
  const blockers = inv.status === "ciorna" ? emissionBlockers(inv, issuer, recipient) : [];
  return (
    <Container className="space-y-5 py-8">
      <Link href="/admin/onorarii" className="text-sm underline print:hidden">← Onorarii</Link>
      {typeof sp.eroare === "string" && <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm font-medium text-red-800">{sp.eroare}</p>}
      {typeof sp.ok === "string" && <p role="status" className="rounded-lg bg-green-50 p-3 text-sm font-medium text-green-900">{sp.ok}</p>}
      <FeeInvoiceView inv={inv} farmName={farm?.name ?? inv.farmSlug} />
      {blockers.length > 0 && (
        <section className="rounded-xl bg-amber-50 p-4 text-sm text-amber-900 print:hidden" data-blockers>
          <p className="font-semibold">Emiterea e blocată până se completează:</p>
          <ul className="mt-1 list-disc pl-5">{blockers.map((b) => <li key={b}>{b}</li>)}</ul>
          <p className="mt-2">Datele ECORATE: MASTER › Facturare ECORATE. Datele gospodăriei: <Link className="underline" href={`/admin/gospodarii/${inv.farmSlug}#fiscal`}>pagina gospodăriei</Link>.</p>
        </section>
      )}
      {canWrite && inv.status === "ciorna" && (
        <div className="flex flex-wrap gap-4 print:hidden">
          <form action={issueAction}>
            <input type="hidden" name="id" value={inv.id} />
            <button disabled={blockers.length > 0} className="rounded-lg bg-slate-900 px-4 py-2 text-white disabled:opacity-40">Emite factura</button>
          </form>
          <form action={cancelDraftAction} className="flex gap-2">
            <input type="hidden" name="id" value={inv.id} />
            <input name="reason" required placeholder="Motivul anulării" className={input} />
            <button className="rounded-lg bg-white px-3 py-2 ring-1 ring-slate-300">Anulează ciorna</button>
          </form>
        </div>
      )}
      {canWrite && inv.status === "emisa" && (
        <form action={markPaidAction} className="flex flex-wrap items-end gap-2 print:hidden" data-pay-form>
          <input type="hidden" name="id" value={inv.id} />
          <label className="text-sm">Data plății<input name="date" type="date" required defaultValue={todayRo()} className={`${input} block`} /></label>
          <label className="text-sm">Referința (OP / extras)<input name="reference" required className={`${input} block`} /></label>
          <button className="rounded-lg bg-slate-900 px-4 py-2 text-white">Marchează plătită</button>
        </form>
      )}
      {inv.status === "emisa" && <p className="text-xs text-slate-500 print:hidden">O factură emisă nu se șterge din platformă; corecturile se fac prin storno, în contabilitate.</p>}
    </Container>
  );
}
