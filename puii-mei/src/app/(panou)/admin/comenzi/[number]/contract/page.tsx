import type { Metadata } from "next";
import { masterFormulas } from "@/server/formulas";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { ContractDocument } from "@/components/orders/ContractDocument";
import { contractInputs, contractProps } from "@/lib/contract-snapshot";
import { PrintButton } from "@/components/admin/PrintButton";
import { orderFarm } from "@/server/orders";
import { preorderRepository } from "@/server/repositories/preorders";
import { zoneRepository } from "@/server/repositories/catalog";
import { requireAdminPage } from "@/server/session";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Contractul comenzii (admin)", robots: { index: false, follow: false } };

/** Contractul de creștere al comenzii, în spațiul Admin (același text ca în panoul clientului). */
export default async function AdminOrderContractPage({ params }: PageProps<"/admin/comenzi/[number]/contract">) {
  const { number } = await params;
  await requireAdminPage("admin.comenzi.citire", `/admin/comenzi/${number}/contract`);
  const order = await preorderRepository.byNumber(decodeURIComponent(number));
  if (!order) notFound();
  const [{ lot, farm, payment }, zone] = await Promise.all([orderFarm(order), zoneRepository.byId(order.zoneId, { includeInactive: true })]);
  return (
    <Container className="max-w-3xl py-8 print:py-0">
      <div className="mb-4 flex justify-end print:hidden"><PrintButton label="Tipărește contractul" /></div>
      <ContractDocument {...contractProps(order, contractInputs(order, lot, farm, payment, zone, (await masterFormulas()).feedKgPerBird))} />
    </Container>
  );
}
