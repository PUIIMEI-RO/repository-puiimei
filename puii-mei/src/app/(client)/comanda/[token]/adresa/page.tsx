import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { DeliveryAddressForm } from "@/components/orders/DeliveryAddressForm";
import { canChangeAddress, slaughterDate } from "@/lib/delivery-address";
import { formatDate } from "@/lib/format";
import { GEO_POLICY } from "@/lib/geo-eligibility";
import { orderAccessUntil } from "@/server/order-access";
import { orderFarm } from "@/server/orders";
import { preorderRepository } from "@/server/repositories/preorders";
import { getCurrentUser } from "@/server/session";
import { changeAddressAction } from "./actions";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Adresa de livrare", robots: { index: false, follow: false } };

/** Adresa de livrare a comenzii: una singură, schimbabilă înainte de sacrificare, în aceeași limită de km. */
export default async function DeliveryAddressPage({ params, searchParams }: { params: Promise<{ token: string }>; searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const { token } = await params;
  const sp = await searchParams;
  const p = await preorderRepository.byTrackingToken(token);
  if (!p) notFound();
  const user = await getCurrentUser();
  const owner = (await orderAccessUntil(p)) || (user?.role === "client" && p.customerUserId === user.id);
  if (!owner) redirect(`/comanda?nr=${encodeURIComponent(p.number)}`);
  const { lot } = await orderFarm(p);
  const can = canChangeAddress(p, lot);

  return (
    <Container className="max-w-2xl py-10" data-delivery-address>
      <Link href={`/comanda/${token}`} className="text-sm underline">← Înapoi la comanda {p.number}</Link>
      <h1 className="mt-4 text-3xl font-semibold">Adresa de livrare</h1>
      <p className="mt-2 text-muted">
        Comanda are o singură adresă de livrare: cea de la precomandă. O poți schimba înainte de sacrificare
        {lot ? ` (${formatDate(slaughterDate(lot).toISOString())})` : ""}, cu condiția să rămână la cel mult {GEO_POLICY.limitKm} km în linie dreaptă de gospodărie.
      </p>
      {sp.salvat && <p role="status" className="mt-4 rounded-lg bg-forest-50 p-3 text-sm text-forest-900" data-address-saved>Adresa nouă a fost salvată. Gospodăria a fost anunțată.</p>}
      {typeof sp.eroare === "string" && <p role="alert" className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-800" data-address-error>{sp.eroare}</p>}
      <section className="mt-6 rounded-2xl bg-white p-5 ring-1 ring-forest-900/10">
        <h2 className="font-semibold">Adresa de acum</h2>
        <p className="mt-1" data-current-address>{p.address || "—"}{p.addressNote ? ` · ${p.addressNote}` : ""}</p>
        {(p.addressHistory?.length ?? 0) > 0 && <p className="mt-1 text-xs text-slate-500">Schimbată de {p.addressHistory!.length} ori; istoricul se păstrează.</p>}
      </section>
      <section className="mt-4 rounded-2xl bg-white p-5 ring-1 ring-forest-900/10">
        {can.ok ? (
          <DeliveryAddressForm action={changeAddressAction.bind(null, token)} initial={{ text: p.address, note: p.addressNote, location: p.location ?? null }} />
        ) : (
          <p className="text-sm" data-address-locked>{can.error}</p>
        )}
      </section>
    </Container>
  );
}
