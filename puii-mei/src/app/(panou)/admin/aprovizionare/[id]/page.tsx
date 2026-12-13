import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { PoView } from "@/components/procurement/PoView";
import { lotPens } from "@/lib/growth";
import { farmRepository, lotRepository } from "@/server/repositories/catalog";
import { poById } from "@/server/procurement";
import { adminCapsFor, requireAdminPage } from "@/server/session";
import { movePoAction, paidPoAction, receivePoAction } from "../actions";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Comandă de aprovizionare", robots: { index: false, follow: false } };

export default async function PoPage({ params, searchParams }: PageProps<"/admin/aprovizionare/[id]">) {
  const { id } = await params;
  const user = await requireAdminPage("admin.aprovizionare.citire", `/admin/aprovizionare/${id}`);
  const caps = adminCapsFor(user);
  const sp = await searchParams;
  const po = await poById(id);
  if (!po) notFound();
  const [farm, lot] = await Promise.all([farmRepository.bySlug(po.farmSlug, { includeInactive: true }), po.lotCode ? lotRepository.byCode(po.lotCode, { all: true }) : null]);
  const pens = lot ? Array.from({ length: lotPens(lot) }, (_, i) => i + 1) : [];
  const write = caps.has("admin.aprovizionare.scriere");
  return (
    <Container className="max-w-3xl space-y-4 py-8">
      <Link href="/admin/aprovizionare" className="text-sm underline">← Aprovizionare</Link>
      <h1 className="text-2xl font-semibold">Comanda {po.number}</h1>
      <p className="text-sm text-slate-600">Gospodăria: {farm?.name ?? po.farmSlug} · pregătită de {po.createdBy}</p>
      {typeof sp.eroare === "string" && <p role="status" className="rounded-lg bg-red-50 p-3 text-sm font-medium text-red-800" data-error>{sp.eroare}</p>}
      {typeof sp.ok === "string" && <p role="status" className="rounded-lg bg-green-50 p-3 text-sm font-medium text-green-900">{sp.ok}</p>}
      {po.status === "ciorna" && <p className="text-sm text-slate-600" data-awaits-farm>Așteaptă aprobarea gospodăriei (cumpărătorul) în pagina ei „Furaje”.</p>}
      <PoView po={po} role="admin" pens={pens} actions={write ? { move: movePoAction, receive: receivePoAction, paid: paidPoAction } : {}} />
    </Container>
  );
}
