import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { FeeInvoiceView } from "@/components/billing/FeeInvoiceView";
import { farmRepository } from "@/server/repositories/catalog";
import { invoicesOfFarm } from "@/server/fee-invoices";
import { requireUser } from "@/server/session";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Onorarii ECORATE", robots: { index: false, follow: false } };

/** SC-041: gospodăria vede facturile de onorariu primite de la ECORATE (doar ale ei, doar emise / plătite). */
export default async function FarmFeeInvoicesPage() {
  const user = await requireUser(["gospodar"], "/cont/gospodar/onorarii");
  const farm = user.farmSlug ? await farmRepository.bySlug(user.farmSlug, { includeInactive: true }) : null;
  if (!farm) return <Container className="py-8"><p>Contul nu e legat de o gospodărie.</p></Container>;
  const invoices = (await invoicesOfFarm(farm.slug)).filter((i) => i.status === "emisa" || i.status === "platita");
  return (
    <Container className="space-y-6 py-8">
      <h1 className="text-2xl font-semibold">Onorarii ECORATE</h1>
      <p className="text-sm text-slate-600">
        ECORATE vă facturează serviciile de consultanță și administrare, pe bază de contract și mandat. Onorariul se plătește din contul gospodăriei
        în contul ECORATE de pe factură. Banii clienților și ai producției rămân în contul gospodăriei.
      </p>
      {invoices.map((i) => <FeeInvoiceView key={i.id} inv={i} farmName={farm.name} />)}
      {!invoices.length && <p className="text-sm text-slate-500" data-no-invoices>Nicio factură de onorariu emisă încă.</p>}
    </Container>
  );
}
