import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { RestrictionRow } from "@/components/incidents/RestrictionViews";
import { INCIDENT_CATEGORIES, INCIDENT_STATUS_LABEL, SEVERITY_LABEL, defaultSeverity, isActive } from "@/lib/incidents";
import { todayRo } from "@/lib/today-ro";
import { farmRepository, lotRepository } from "@/server/repositories/catalog";
import { incidentsOfFarm, restrictionsOfFarm } from "@/server/incidents";
import { requireUser } from "@/server/session";
import { reportIncidentFarmerAction } from "../incidente-actions";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Incidente", robots: { index: false, follow: false } };

const input = "mt-1 w-full rounded-lg border border-slate-300 bg-white px-2 py-1.5 text-sm font-normal";

/** Gospodarul: raportează incidente, vede ce a raportat și restricțiile sanitar-veterinare active pe gospodărie. */
export default async function FarmIncidentsPage({ searchParams }: PageProps<"/cont/gospodar/incidente">) {
  const user = await requireUser(["gospodar"], "/cont/gospodar/incidente");
  const sp = await searchParams;
  const farm = user.farmSlug ? await farmRepository.bySlug(user.farmSlug, { includeInactive: true }) : null;
  if (!farm) return <Container className="py-8"><p>Contul nu e legat de o gospodărie.</p></Container>;
  const today = todayRo();
  const [incidents, restrictions, lots] = await Promise.all([incidentsOfFarm(farm.slug), restrictionsOfFarm(farm.slug), lotRepository.byFarm(farm.slug, { all: true })]);
  const active = restrictions.filter((r) => isActive(r, today));
  return (
    <Container className="max-w-3xl space-y-6 py-8">
      <h1 className="text-2xl font-semibold">Incidente</h1>
      {typeof sp.eroare === "string" && <p role="status" className="rounded-lg bg-red-50 p-3 text-sm font-medium text-red-800" data-error>{sp.eroare}</p>}
      {typeof sp.ok === "string" && <p role="status" className="rounded-lg bg-green-50 p-3 text-sm font-medium text-green-900">{sp.ok}</p>}
      {active.length > 0 && (
        <section data-farm-restrictions>
          <h2 className="font-semibold text-red-800">Restricții sanitar-veterinare active</h2>
          <p className="text-sm text-slate-600">Cât timp sunt active, platforma oprește ce scrie în dreptul lor. Le ridică doar compania, cu actul medicului veterinar.</p>
          <ul className="mt-2 space-y-2">{active.map((r) => <RestrictionRow key={r.id} r={r} today={today} farmName={farm.name} />)}</ul>
        </section>
      )}
      <section className="rounded-xl bg-white p-4 ring-1 ring-slate-200">
        <h2 className="font-semibold">Raportează un incident</h2>
        <p className="text-sm text-slate-600">Mortalitate neobișnuită, semne de boală, probleme cu furajele sau apa, animale străine în adăpost. La suspiciune de boală, livrările și pornirea țarcurilor se opresc preventiv până la verificarea medicului veterinar.</p>
        <form action={reportIncidentFarmerAction} className="mt-3 grid gap-3 sm:grid-cols-2" data-report-form>
          <label className="text-sm font-medium">Categoria
            <select name="category" className={input} defaultValue="mortalitate">{Object.entries(INCIDENT_CATEGORIES).map(([k, l]) => <option key={k} value={k}>{l}</option>)}</select>
          </label>
          <label className="text-sm font-medium">Gravitatea
            <select name="severity" className={input} defaultValue={defaultSeverity("mortalitate")}>{Object.entries(SEVERITY_LABEL).map(([k, l]) => <option key={k} value={k}>{l}</option>)}</select>
          </label>
          <label className="text-sm font-medium">Lotul (opțional)
            <select name="lotCode" className={input} defaultValue="">
              <option value="">—</option>
              {lots.map((l) => <option key={l.code} value={l.code}>{l.code}</option>)}
            </select>
          </label>
          <label className="text-sm font-medium">Țarcul (opțional)<input name="pen" inputMode="numeric" className={input} /></label>
          <label className="text-sm font-medium">Data<input name="occurredOn" type="date" required defaultValue={today} className={input} /></label>
          <label className="text-sm font-medium">Pe scurt<input name="title" required maxLength={140} className={input} /></label>
          <label className="text-sm font-medium sm:col-span-2">Ce ați observat<textarea name="description" required rows={3} className={input} /></label>
          <div className="sm:col-span-2"><button className="rounded-lg bg-slate-900 px-4 py-2 text-white">Trimite</button></div>
        </form>
      </section>
      <section>
        <h2 className="font-semibold">Incidentele gospodăriei</h2>
        <ul className="mt-2 space-y-2">
          {incidents.map((i) => (
            <li key={i.id} className="rounded-xl bg-white p-3 text-sm ring-1 ring-slate-200" data-farm-incident={i.number}>
              <p className="font-medium">{i.number} · {i.title}</p>
              <p className="text-slate-600">{INCIDENT_CATEGORIES[i.category]} · {SEVERITY_LABEL[i.severity]} · <strong>{INCIDENT_STATUS_LABEL[i.status]}</strong>{i.cause ? ` · cauza: ${i.cause}` : ""}</p>
            </li>
          ))}
          {!incidents.length && <li className="text-sm text-slate-500">Niciun incident raportat.</li>}
        </ul>
      </section>
    </Container>
  );
}
