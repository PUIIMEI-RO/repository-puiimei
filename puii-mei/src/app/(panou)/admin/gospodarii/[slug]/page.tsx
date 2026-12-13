import { LocalityPreview } from "@/components/maps/LocalityPreview";
import { requireAdminPage } from "@/server/session";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { inputClasses } from "@/components/forms/Field";
import { farmRepository } from "@/server/repositories/catalog";
import { saveFarm, toggleFarmActive } from "../../partner-actions";
import { saveCompanyAccountAction } from "./cont-actions";
import { saveFarmFiscalAction } from "./fiscal-actions";
import { farmFiscal } from "@/server/fee-invoices";
import { decideMeasurementAction } from "./plan-actions";
import { addEquipmentAdminAction, advanceIncidentAdminAction } from "./equipment-actions";
import { EquipmentPanel } from "@/components/equipment/EquipmentPanel";
import { equipmentRepository, incidentRepository } from "@/server/repositories/equipment";
import { landRepository } from "@/server/repositories/land";
import { MeasurementPlan, MeasurementTable, measurementStatus } from "@/components/gis/MeasurementPlan";
import { farmPaymentRepository } from "@/server/repositories/farm-payments";
import { maskIban } from "@/server/iban-core";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Editare gospodărie", robots: { index: false, follow: false } };

export default async function EditFarmPage({ params, searchParams }: PageProps<"/admin/gospodarii/[slug]">) {
  // Gardă proprie (defense in depth, P2 din CLAUDE-ICA-PAS0-5.md): nu doar layout-ul Admin.
  await requireAdminPage("admin.gospodarii.citire", "/admin/gospodarii");
  const { slug } = await params;
  const sp = await searchParams;
  const farm = await farmRepository.bySlug(slug, { includeInactive: true });
  if (!farm) notFound();
  const [payment, land, equipment, incidents, fiscal] = await Promise.all([farmPaymentRepository.bySlug(slug), landRepository.bySlug(slug), equipmentRepository.byFarm(slug), incidentRepository.byFarm(slug), farmFiscal(slug)]);
  const plans = [...(land?.measurements ?? [])].reverse();

  return (
    <Container className="max-w-3xl py-8">
      <h1 className="mt-3 text-3xl font-semibold">{farm.name}</h1>
      <p className="mt-1 text-sm text-muted">
        Adresă pe site: <Link href={`/gospodarii/${farm.slug}`} target="_blank" rel="noopener noreferrer" className="font-mono text-forest-700 underline">/gospodarii/{farm.slug} ↗</Link>
        {!farm.active && " (ascunsă)"}
      </p>
      <p className="mt-3 flex flex-wrap gap-2 text-sm">
        <Link href={`/admin/gospodarii/${farm.slug}/jurnal?inapoi=${encodeURIComponent(`/admin/gospodarii/${farm.slug}`)}`} className="rounded-full px-4 py-1.5 font-semibold text-forest-700 ring-1 ring-forest-900/15">
          Jurnal de creștere
        </Link>
        <Link href={`/admin/gospodarii/${farm.slug}/regim`} className="rounded-full px-4 py-1.5 font-semibold text-forest-700 ring-1 ring-forest-900/15">
          Regim și suprafață
        </Link>
        <Link href={`/admin/gospodarii/${farm.slug}/documente?inapoi=${encodeURIComponent(`/admin/gospodarii/${farm.slug}`)}`} className="rounded-full px-4 py-1.5 font-semibold text-forest-700 ring-1 ring-forest-900/15">
          Documente și cheltuieli
        </Link>
      </p>
      {farm.source === "demo" && (
        <p className="mt-3 rounded-2xl bg-cream-100 p-3 text-sm text-muted">
          Gospodărie demonstrativă: modificările se salvează în baza de date, peste datele din cod. Schimbarea localității schimbă
          și prefixul codurilor de lot noi (ex. Moldova-Sulița → MS).
        </p>
      )}

      {sp.nou && <Notice tone="ok">Profilul a fost creat din solicitare și e vizibil pe site. Completează descrierea și practicile.</Notice>}
      {sp.salvat && <Notice tone="ok">Modificările au fost salvate.</Notice>}
      {typeof sp.eroare === "string" && <Notice tone="error">{sp.eroare}</Notice>}

      <section aria-label="Zona gospodăriei" className="mt-6 rounded-3xl bg-white p-6 ring-1 ring-forest-900/10 sm:p-8">
        <h2 className="text-xl">Zona gospodăriei</h2>
        <div className="mt-3"><LocalityPreview village={farm.village} commune={farm.commune} county={farm.county} coordinates={farm.coordinates} label={farm.name} layer="satelit" /></div>
        <p className="mt-2 text-sm text-muted" data-coordinates-source={farm.coordinatesSource?.kind ?? (farm.coordinates ? "localitate" : "lipsa")}>
          Poziția pentru regula de 80 km:{" "}
          {farm.coordinatesSource?.kind === "dxf"
            ? `exactă, din planul măsurat v${farm.coordinatesSource.version}`
            : farm.coordinates ? "din localitate (aproximativă până la aprobarea planului măsurat)" : "lipsă: comenzile cu livrare nu se alocă"}
          .
        </p>
      </section>

      <section id="echipamente" className="mt-6 scroll-mt-6 rounded-3xl bg-white p-6 ring-1 ring-forest-900/10 sm:p-8">
        <h2 className="text-xl font-semibold">Echipamente și incidente</h2>
        <div className="mt-3"><EquipmentPanel farmSlug={farm.slug} equipment={equipment} incidents={incidents} actor="admin" addAction={addEquipmentAdminAction} advanceAction={advanceIncidentAdminAction} /></div>
      </section>

      <section id="plan" className="mt-6 scroll-mt-6 rounded-3xl bg-white p-6 ring-1 ring-forest-900/10 sm:p-8">
        <h2 className="text-xl font-semibold">Planul măsurat (DXF)</h2>
        {plans.length === 0 && <p className="mt-2 text-sm text-muted">Încă nu există. Îl încarcă managerul local din pagina gospodăriei.</p>}
        <ul className="mt-3 space-y-4">
          {plans.map((m) => (
            <li key={m.version} data-plan-version={m.version} data-plan-status={m.status} className="rounded-2xl p-4 ring-1 ring-forest-900/10">
              <p className="text-sm"><strong>v{m.version}</strong> · {measurementStatus[m.status]} · încărcat de {m.submittedBy}{m.decidedBy ? ` · decis de ${m.decidedBy}` : ""} ·{" "}
                <Link href={`/admin/gospodarii/${farm.slug}/plan/${m.version}`} className="text-forest-700 underline">Anexa (de tipărit)</Link></p>
              {m.warnings.length > 0 && <p className="mt-1 text-xs text-amber-800">{m.warnings.join(" ")}</p>}
              <div className="mt-2 grid gap-3 sm:grid-cols-2">
                <MeasurementPlan m={m} />
                <MeasurementTable m={m} />
              </div>
              {m.status === "propusa" && (
                <form action={decideMeasurementAction} className="mt-3 flex flex-wrap items-end gap-2">
                  <input type="hidden" name="farmSlug" value={farm.slug} />
                  <input type="hidden" name="version" value={m.version} />
                  <label className="min-w-0 flex-1 text-sm">Observație<input name="note" className={inputClasses} /></label>
                  <button name="decision" value="aproba" className="rounded-full bg-forest-700 px-4 py-2 text-sm font-semibold text-white">Aprobă versiunea</button>
                  <button name="decision" value="respinge" className="rounded-full px-4 py-2 text-sm font-semibold text-red-800 ring-1 ring-red-200">Respinge</button>
                </form>
              )}
            </li>
          ))}
        </ul>
      </section>

      <section id="cont" className="mt-6 scroll-mt-6 rounded-3xl bg-white p-6 ring-1 ring-forest-900/10 sm:p-8">
        <h2 className="text-xl font-semibold">Contul Producător Local și prețurile de achiziție</h2>
        <p className="mt-1 text-sm text-muted">
          Contul entității „Producător Local” e deschis și gestionat de companie: aici clienții plătesc avansul, iar compania
          confirmă primirea. Gospodarul doar îl vede. Prețurile puiului de o zi și ale furajului vin de la furnizor; avansul se
          calculează din ele, iar la plata finală se recalculează după facturile reale și kg livrate.
        </p>
        {payment?.iban && (
          <p className="mt-3 text-sm" data-cont-activ>
            Contul activ: <span className="font-mono">{maskIban(payment.iban)}</span> · {payment.holder}
            {payment.bank ? ` · ${payment.bank}` : ""} · actualizat de {payment.updatedBy}
          </p>
        )}
        {sp.contSalvat && <Notice tone="ok">Contul și prețurile au fost salvate.</Notice>}
        {typeof sp.eroareCont === "string" && <Notice tone="error">{sp.eroareCont}</Notice>}
        <form action={saveCompanyAccountAction} className="mt-4 grid gap-4 sm:grid-cols-2">
          <input type="hidden" name="farmSlug" value={farm.slug} />
          <label className="text-sm font-medium sm:col-span-2">
            Titular (entitatea Producător Local)
            <input name="holder" required defaultValue={payment?.holder ?? `Producător Local ${farm.name}`} className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2" />
          </label>
          <label className="text-sm font-medium">
            IBAN
            <input name="iban" required defaultValue={payment?.iban ?? ""} autoComplete="off" className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 font-mono" />
          </label>
          <label className="text-sm font-medium">
            Banca
            <input name="bank" defaultValue={payment?.bank ?? ""} className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2" />
          </label>
          <label className="text-sm font-medium">
            Prețul furajului (lei / kg)
            <input name="feedPricePerKg" required inputMode="decimal" defaultValue={payment?.feedPricePerKg ?? ""} className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2" />
          </label>
          <label className="text-sm font-medium">
            Prețul puiului de o zi (lei / pui)
            <input name="chickPricePerBird" required inputMode="decimal" defaultValue={payment?.chickPricePerBird ?? ""} className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2" />
          </label>
          <button className="rounded-full bg-forest-700 px-5 py-2.5 font-semibold text-white sm:col-span-2 sm:justify-self-start">Salvează contul și prețurile</button>
        </form>
      </section>

      <section id="fiscal" className="mt-6 scroll-mt-6 rounded-3xl bg-white p-6 ring-1 ring-forest-900/10 sm:p-8" data-farm-fiscal>
        <h2 className="text-xl font-semibold">Datele fiscale ale entității (pentru facturile de onorariu)</h2>
        <p className="mt-1 text-sm text-muted">
          ECORATE îi facturează producătorului local (entitatea juridică a gospodăriei) serviciile de consultanță și administrare, pe bază
          de contract și mandat. Fără aceste date, factura de onorariu rămâne ciornă.
        </p>
        {sp.fiscalSalvat && <Notice tone="ok">Datele fiscale au fost salvate.</Notice>}
        {typeof sp.eroareFiscal === "string" && <Notice tone="error">{sp.eroareFiscal}</Notice>}
        <form action={saveFarmFiscalAction} className="mt-4 grid gap-4 sm:grid-cols-2">
          <input type="hidden" name="farmSlug" value={farm.slug} />
          <label className="text-sm font-medium sm:col-span-2">
            Denumirea entității (ex. PFA / II / ÎF)
            <input name="legalName" required defaultValue={fiscal?.legalName ?? ""} className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2" />
          </label>
          <label className="text-sm font-medium">
            CUI / CIF
            <input name="cui" required defaultValue={fiscal?.cui ?? ""} autoComplete="off" className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 font-mono" />
          </label>
          <label className="text-sm font-medium">
            Sediul / adresa
            <input name="address" required defaultValue={fiscal?.address ?? ""} className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2" />
          </label>
          <button className="rounded-full bg-forest-700 px-5 py-2.5 font-semibold text-white sm:col-span-2 sm:justify-self-start">Salvează datele fiscale</button>
        </form>
      </section>

      <form action={saveFarm} className="mt-6 grid gap-5 rounded-3xl bg-white p-6 ring-1 ring-forest-900/10 sm:grid-cols-2 sm:p-8">
        <input type="hidden" name="slug" value={farm.slug} />
        <AdminField label="Numele gospodăriei" className="sm:col-span-2">
          <input name="name" defaultValue={farm.name} required className={inputClasses} />
        </AdminField>
        <AdminField label="Proprietar / familie">
          <input name="owner" defaultValue={farm.owner} required className={inputClasses} />
        </AdminField>
        <AdminField label="Capacitate pe lot (pui)">
          <input name="capacityPerLot" type="number" min={1} defaultValue={farm.capacityPerLot} required className={inputClasses} />
        </AdminField>
        <AdminField label="Localitate">
          <input name="village" defaultValue={farm.village} required className={inputClasses} />
        </AdminField>
        <AdminField label="Județ">
          <input name="county" defaultValue={farm.county} required className={inputClasses} />
        </AdminField>
        <AdminField label="Descriere scurtă (apare pe card)" className="sm:col-span-2">
          <textarea name="shortDescription" defaultValue={farm.shortDescription} rows={2} maxLength={220} required className={inputClasses} />
        </AdminField>
        <AdminField label="Descriere completă" className="sm:col-span-2">
          <textarea name="description" defaultValue={farm.description} rows={5} required className={inputClasses} />
        </AdminField>
        <AdminField label="Practici de creștere (câte una pe rând)" className="sm:col-span-2">
          <textarea name="practices" defaultValue={farm.practices.join("\n")} rows={4} className={inputClasses} />
        </AdminField>
        <AdminField label="Înregistrare sanitar-veterinară" className="sm:col-span-2">
          <input name="veterinaryRegistration" defaultValue={farm.veterinaryRegistration} className={inputClasses} />
        </AdminField>
        <div className="sm:col-span-2">
          <button className="rounded-full bg-forest-700 px-6 py-3 font-semibold text-white">Salvează modificările</button>
        </div>
      </form>

      <div className="mt-6 rounded-3xl bg-cream-100 p-6 text-sm">
        <p className="font-semibold text-forest-900">Fotografii</p>
        <p className="mt-1 text-muted">
          Adaugă în proiect, în <code className="font-mono">public/images/gospodarii/</code>, fișierele{" "}
          {(farm.photos ?? []).map((p, i) => (
            <span key={p.src}>
              <code className="font-mono">{p.src.split("/").at(-1)}</code>
              {i < (farm.photos ?? []).length - 1 ? ", " : "."}
            </span>
          ))}{" "}
          Până atunci se afișează imagini de rezervă.
        </p>
      </div>

      <form action={toggleFarmActive} className="mt-6">
        <input type="hidden" name="slug" value={farm.slug} />
        <button className="rounded-full px-5 py-2.5 text-sm font-semibold text-forest-800 ring-1 ring-forest-900/15 hover:bg-white">
          {farm.active ? "Ascunde gospodăria de pe site" : "Afișează gospodăria pe site"}
        </button>
      </form>
    </Container>
  );
}

function AdminField({ label, className, children }: { label: string; className?: string; children: React.ReactNode }) {
  return (
    <label className={className}>
      <span className="mb-1.5 block text-sm font-semibold text-forest-900">{label}</span>
      {children}
    </label>
  );
}

function Notice({ tone, children }: { tone: "ok" | "error"; children: React.ReactNode }) {
  return (
    <p role="status" className={tone === "ok" ? "mt-5 rounded-2xl bg-forest-50 p-4 text-sm text-forest-800" : "mt-5 rounded-2xl bg-red-50 p-4 text-sm font-medium text-red-800"}>
      {children}
    </p>
  );
}
