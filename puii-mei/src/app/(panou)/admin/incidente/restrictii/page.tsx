import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { ImposeForm, RestrictionRow } from "@/components/incidents/RestrictionViews";
import { isActive } from "@/lib/incidents";
import { todayRo } from "@/lib/today-ro";
import { farmRepository } from "@/server/repositories/catalog";
import { allRestrictions } from "@/server/incidents";
import { adminCapsFor, requireAdminPage } from "@/server/session";
import { imposeRestrictionAction, liftRestrictionAction } from "../actions";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Restricții sanitar-veterinare", robots: { index: false, follow: false } };

/** AD10: restricțiile sanitar-veterinare pe gospodării, loturi și țarcuri (carantină, suspiciune, perioadă de așteptare…). */
export default async function RestrictionsPage({ searchParams }: PageProps<"/admin/incidente/restrictii">) {
  const user = await requireAdminPage("admin.sanitar.citire", "/admin/incidente/restrictii");
  const caps = adminCapsFor(user);
  const sp = await searchParams;
  const today = todayRo();
  const [restrictions, farms] = await Promise.all([allRestrictions(), farmRepository.listAll()]);
  const farmName = new Map(farms.map((f) => [f.slug, f.name]));
  const active = restrictions.filter((r) => isActive(r, today));
  return (
    <Container className="space-y-6 py-8">
      <h1 className="text-2xl font-semibold">Restricții sanitar-veterinare</h1>
      <nav className="flex gap-4 text-sm" aria-label="Secțiuni">
        <Link href="/admin/incidente" className="underline">Registrul central de incidente</Link>
        <span className="font-semibold underline">Restricții ({active.length} active)</span>
      </nav>
      {typeof sp.eroare === "string" && <p role="status" className="rounded-lg bg-red-50 p-3 text-sm font-medium text-red-800" data-error>{sp.eroare}</p>}
      {typeof sp.ok === "string" && <p role="status" className="rounded-lg bg-green-50 p-3 text-sm font-medium text-green-900">{sp.ok}</p>}
      <p className="text-sm text-slate-600">
        O restricție activă oprește pe server ce scrie în dreptul ei: livrarea (ture, ridicarea coletelor), pornirea țarcurilor sau precomenzile noi.
        Se ridică doar cu motiv și cu actul veterinar; perioada de așteptare după tratament expiră singură.
      </p>
      <ul className="space-y-2">
        {restrictions.map((r) => <RestrictionRow key={r.id} r={r} today={today} farmName={farmName.get(r.farmSlug)} lift={caps.has("admin.sanitar.scriere") ? liftRestrictionAction : undefined} back="/admin/incidente/restrictii" />)}
        {!restrictions.length && <li className="text-sm text-slate-500">Nicio restricție.</li>}
      </ul>
      {caps.has("admin.sanitar.scriere") && (
        <section className="rounded-xl bg-white p-4 ring-1 ring-slate-200">
          <h2 className="font-semibold">Impune o restricție</h2>
          <div className="mt-3"><ImposeForm action={imposeRestrictionAction} farms={farms} /></div>
        </section>
      )}
    </Container>
  );
}
