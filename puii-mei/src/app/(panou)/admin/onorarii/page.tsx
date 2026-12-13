import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { STATUS_LABEL, baniLei } from "@/lib/fee-invoice";
import { farmRepository } from "@/server/repositories/catalog";
import { allInvoices, issuerFiscal, unbilledLots } from "@/server/fee-invoices";
import { adminCapsFor, requireAdminPage } from "@/server/session";
import { createDraftAction } from "./actions";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Onorarii ECORATE", robots: { index: false, follow: false } };

/**
 * SC-041: ECORATE îi facturează gospodăriei (producătorul local) serviciile de consultanță și administrare. Onorariul =
 * partea „companie” din decontul lei/kg, pe lot. Ciornă → emisă (număr din serie) → plătită din contul gospodăriei.
 */
export default async function FeeInvoicesPage({ searchParams }: PageProps<"/admin/onorarii">) {
  const user = await requireAdminPage("admin.financiar.citire", "/admin/onorarii");
  const canWrite = adminCapsFor(user).has("admin.financiar.scriere");
  const sp = await searchParams;
  const [invoices, lots, farms, issuer] = await Promise.all([allInvoices(), unbilledLots(), farmRepository.listAll(), issuerFiscal()]);
  const farmName = new Map(farms.map((f) => [f.slug, f.name]));
  return (
    <Container className="space-y-6 py-8">
      <h1 className="text-2xl font-semibold">Onorarii ECORATE</h1>
      <p className="text-sm text-slate-600">
        ECORATE nu este intermediar: este plătită doar de gospodărie și îi facturează producătorului local servicii de consultanță și administrare, pe
        bază de contract și mandat. Onorariul e partea ECORATE din decontul fiecărui lot (tarif × kg livrate).
      </p>
      {!issuer && <p className="rounded-lg bg-amber-50 p-3 text-sm text-amber-900" data-issuer-missing>Datele fiscale ECORATE nu sunt configurate (MASTER › Facturare ECORATE): ciornele se pot pregăti, emiterea e blocată.</p>}
      {typeof sp.eroare === "string" && <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm font-medium text-red-800">{sp.eroare}</p>}
      {typeof sp.ok === "string" && <p role="status" className="rounded-lg bg-green-50 p-3 text-sm font-medium text-green-900">{sp.ok}</p>}

      <section className="rounded-xl bg-white p-4 ring-1 ring-slate-200">
        <h2 className="font-semibold">Loturi cu onorariu nefacturat</h2>
        <ul className="mt-2 divide-y divide-slate-100">
          {lots.map((l) => (
            <li key={l.lotCode} className="flex flex-wrap items-center justify-between gap-2 py-2 text-sm" data-unbilled-lot={l.lotCode}>
              <span>{l.lotCode} · {farmName.get(l.farmSlug) ?? l.farmSlug} · {l.lines} {l.lines === 1 ? "livrare" : "livrări"} · {baniLei(l.bani)}</span>
              {canWrite && (
                <form action={createDraftAction}>
                  <input type="hidden" name="lotCode" value={l.lotCode} />
                  <button className="rounded-lg bg-slate-900 px-3 py-1 text-white">Creează ciorna</button>
                </form>
              )}
            </li>
          ))}
          {!lots.length && <li className="py-2 text-sm text-slate-500">Niciun onorariu decontat nefacturat.</li>}
        </ul>
      </section>

      <section className="rounded-xl bg-white p-4 ring-1 ring-slate-200">
        <h2 className="font-semibold">Facturi</h2>
        <table className="mt-2 w-full text-sm">
          <thead><tr className="text-left text-slate-600"><th>Număr</th><th>Lot</th><th>Gospodăria</th><th>Stare</th><th className="text-right">Total</th></tr></thead>
          <tbody>
            {invoices.map((i) => (
              <tr key={i.id} className="border-t border-slate-100" data-invoice-row={i.id}>
                <td className="py-1"><Link href={`/admin/onorarii/${i.id}`} className="underline">{i.number ?? "ciornă"}</Link></td>
                <td>{i.lotCode}</td>
                <td>{farmName.get(i.farmSlug) ?? i.farmSlug}</td>
                <td>{STATUS_LABEL[i.status]}</td>
                <td className="text-right">{baniLei(i.totalBani ?? i.netBani)}</td>
              </tr>
            ))}
            {!invoices.length && <tr><td colSpan={5} className="py-2 text-slate-500">Nicio factură încă.</td></tr>}
          </tbody>
        </table>
      </section>
    </Container>
  );
}
