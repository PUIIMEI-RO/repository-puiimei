import { LocalityPreview } from "@/components/maps/LocalityPreview";
import { lotFeedView, storageOf } from "@/server/feed-supply";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { requireUser } from "@/server/session";
import { farmsInScope } from "@/server/territory";
import { farmerDayBatch } from "@/server/farmer-day";
import { careToday, todayRo } from "@/server/care";
import { lotRepository } from "@/server/repositories/catalog";
import { userRepository } from "@/server/repositories/users";
import { careCheckRepository } from "@/server/repositories/care-checks";
import { lotStatus } from "@/lib/lots";
import { ManagerFarmDetail } from "@/components/panel/ManagerFarm";
import { landRepository } from "@/server/repositories/land";
import { governanceRepository } from "@/server/repositories/governance";
import { fundingLabels } from "@/lib/funding";
import { addEquipmentAction, advanceFundingAction, advanceIncidentManagerAction, measureLandAction, reportFarmIncidentManagerAction, reportIncidentManagerAction, uploadMeasurementAction, verifyFeedStorageManagerAction, verifyRouteAction } from "../../actions";
import { EquipmentPanel } from "@/components/equipment/EquipmentPanel";
import { equipmentRepository, incidentRepository } from "@/server/repositories/equipment";
import { MeasurementPlan, circuitIssues, measurementStatus } from "@/components/gis/MeasurementPlan";
import { growthLogRepository } from "@/server/repositories/growth-log";
import { expectedMoves } from "@/lib/growth-log";
import { routeProgress } from "@/lib/rotation";
import { SUPPORTED_CRS } from "@/lib/gis/measurement";
import { IncidentReportForm } from "@/components/incidents/IncidentReportForm";
import { incidentsOfFarm } from "@/server/incidents";
import { INCIDENT_CATEGORIES, INCIDENT_STATUS_LABEL, SEVERITY_LABEL } from "@/lib/incidents";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Gospodăria", robots: { index: false, follow: false } };

/**
 * ICA Mobile Remote, detaliul la cerere: o singură gospodărie din teritoriul managerului. Scope-ul se verifică pe server
 * (`farmsInScope`, din IAM); o gospodărie din afara teritoriului întoarce 404, fără să spună dacă există.
 */
export default async function ManagerFarmPage({ params, searchParams }: PageProps<"/cont/manager/gospodarii/[slug]">) {
  const { slug } = await params;
  const sp = await searchParams;
  const user = await requireUser(["manager-local", "manager-zonal"], `/cont/manager/gospodarii/${slug}`);
  const farm = (await farmsInScope(user)).find((f) => f.slug === slug);
  if (!farm) notFound();
  const [lots, items, people, care, checks, land, gov, equipment, incidents] = await Promise.all([
    lotRepository.byFarms([slug], { all: true }),
    farmerDayBatch([slug]),
    userRepository.byFarm(slug),
    careToday([slug]),
    careCheckRepository.forDay(slug, todayRo()),
    landRepository.bySlug(slug),
    governanceRepository.bySlug(slug),
    equipmentRepository.byFarm(slug),
    incidentRepository.byFarm(slug),
  ]);
  const [farmIncidents, storage] = await Promise.all([incidentsOfFarm(slug), storageOf(slug)]);
  const openLot = lots.find((l) => lotStatus(l) !== "livrat") ?? null;
  const feedNeed = openLot ? (await lotFeedView(openLot)).lotRequirementGrams / 1000 : null;
  const funding = gov?.funding;
  const lei = (b: number) => `${(b / 100).toLocaleString("ro-RO")} lei`;
  const row = {
    farm,
    lot: lots.find((l) => lotStatus(l) !== "livrat") ?? null,
    items: items.get(slug) ?? [],
    farmer: people.find((u) => u.role === "gospodar") ?? null,
    care: care.get(slug) ?? [],
    notes: checks.filter((c) => c.note),
  };
  // G05: traseul țarcurilor lotului în creștere — mutările confirmate față de cel proiectat, până la închiderea circuitului.
  const journal = row.lot ? await growthLogRepository.byLot(row.lot.code) : [];
  const routes = (row.lot?.penStarts ?? []).map((st) => {
    const mine = journal.filter((e) => e.pen === st.n);
    const steps = mine.filter((e) => e.type === "mutare").sort((a, b) => a.at.localeCompare(b.at)).map((e) => ({ date: e.date, position: e.position ?? 0 }));
    return { pen: st.n, steps, progress: routeProgress(steps, expectedMoves(row.lot!, st.date, undefined, mine.filter((e) => e.type === "interior-vreme").length)), weatherDays: mine.filter((e) => e.type === "interior-vreme").length, verified: mine.find((e) => e.type === "verificare-traseu") ?? null };
  });
  const current = Object.fromEntries(routes.map((r) => [r.pen, r.progress.current]));
  const approved = [...(land?.measurements ?? [])].reverse().find((m) => m.status === "aprobata") ?? null;
  return (
    <div className="mx-auto max-w-3xl px-4 pt-4 sm:px-6 sm:pt-6">
      <Link href="/cont/manager" className="text-sm text-slate-600 hover:underline">← Înapoi la Astăzi în teritoriu</Link>
      <h1 className="mt-2 text-2xl font-semibold tracking-tight">{farm.name}</h1>
      <p className="text-sm text-slate-500">Comuna {farm.commune} · validări în teren; deciziile finale rămân la admin</p>
      <div className="mt-4">
        <ManagerFarmDetail {...row} />
      </div>
      <section aria-label="Zona gospodăriei" className="dash-glass mt-4 p-4 sm:p-5">
        <p className="mb-2 text-base font-medium">Zona gospodăriei</p>
        <LocalityPreview village={farm.village} commune={farm.commune} county={farm.county} coordinates={farm.coordinates} label={farm.name} layer="satelit" />
      </section>
      {typeof sp.eroare === "string" && <p role="alert" className="mt-4 rounded-lg bg-red-50 p-3 text-sm font-medium text-red-800">{sp.eroare}</p>}
      {typeof sp.ok === "string" && <p role="status" className="mt-4 rounded-lg bg-green-50 p-3 text-sm font-medium text-green-900" data-ok>{sp.ok}</p>}
      {sp.salvat && <p className="mt-4 rounded-lg bg-green-50 p-3 text-sm font-medium text-green-900">Salvat. Adminul a primit notificarea.</p>}
      <section id="teren" data-manager-teren className="dash-glass mt-6 p-4 sm:p-5">
        <h2 className="text-lg font-semibold">Suprafața, măsurată în teren</h2>
        <p className="mt-1 text-sm text-slate-600">
          Declarată de gospodar: <strong>{land?.declaredM2 ? `${land.declaredM2.toLocaleString("ro-RO")} m²` : "—"}</strong> · măsurată:{" "}
          <strong>{land?.fieldM2 ? `${land.fieldM2.toLocaleString("ro-RO")} m² (${land.fieldBy})` : "—"}</strong> · confirmată de admin:{" "}
          <strong>{land?.verifiedM2 ? `${land.verifiedM2.toLocaleString("ro-RO")} m²` : "nu încă"}</strong>
        </p>
        <form action={measureLandAction} className="mt-3 grid min-w-0 grid-cols-1 gap-3 sm:grid-cols-[180px_1fr_auto]">
          <input type="hidden" name="farmSlug" value={slug} />
          <label className="text-sm font-semibold">Suprafață măsurată (m²)<input name="fieldM2" type="number" min={50} required defaultValue={land?.fieldM2 ?? land?.declaredM2} className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" /></label>
          <label className="text-sm font-semibold">Observații<input name="note" defaultValue={land?.fieldNote} placeholder="Ex. pășune îngrădită, acces auto" className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" /></label>
          <div className="self-end"><button className="w-full rounded-xl bg-green-700 px-4 py-2.5 text-sm font-semibold text-white">Trimite măsurătoarea</button></div>
        </form>
      </section>
      <section id="furaje" data-manager-furaje className="dash-glass mt-4 scroll-mt-6 p-4 sm:p-5">
        <h2 className="text-lg font-semibold">Spațiul pentru furaje, verificat în teren</h2>
        <p className="mt-1 text-sm text-slate-600">
          Declarat de gospodar: <strong>{storage ? `${storage.declaredKg.toLocaleString("ro-RO")} kg` : "—"}</strong> · verificat:{" "}
          <strong data-storage-verified={storage?.verifiedKg ?? ""}>{storage?.verifiedKg ? `${storage.verifiedKg.toLocaleString("ro-RO")} kg (${storage.verifiedBy})` : "nu încă"}</strong>
          {feedNeed !== null && <> · necesarul integral al lotului {openLot!.code}: <strong>{feedNeed.toLocaleString("ro-RO")} kg</strong></>}
        </p>
        <p className="mt-1 text-xs text-slate-500">La pornirea țarcurilor contează doar capacitatea verificată; ea trebuie să încapă necesarul integral al lotului.</p>
        {storage ? (
          <form action={verifyFeedStorageManagerAction} className="mt-3 flex flex-wrap items-end gap-3">
            <input type="hidden" name="farmSlug" value={slug} />
            <label className="text-sm font-semibold">Capacitate verificată (kg)<input name="kg" type="number" min={1} required defaultValue={storage.verifiedKg ?? storage.declaredKg} className="mt-1 block w-40 rounded-lg border border-slate-300 px-3 py-2 text-sm" /></label>
            <button className="rounded-xl bg-green-700 px-4 py-2.5 text-sm font-semibold text-white">Confirmă verificarea</button>
          </form>
        ) : (
          <p className="mt-3 text-sm text-slate-500">Gospodarul n-a declarat încă spațiul (Contul meu › Furaje).</p>
        )}
      </section>
      <section id="incidente" data-manager-incidente className="dash-glass mt-4 scroll-mt-6 p-4 sm:p-5">
        <h2 className="text-lg font-semibold">Incidente în gospodărie</h2>
        <p className="text-sm text-slate-600">Ce constatați în teren: mortalitate neobișnuită, semne de boală, probleme cu furajele sau apa. Compania și gospodarul sunt anunțați. La suspiciune de boală, livrările și pornirea țarcurilor se opresc preventiv.</p>
        <IncidentReportForm action={reportFarmIncidentManagerAction} lots={lots} today={todayRo()} farmSlug={slug} observedLabel="Ce ați constatat în teren" />
        <ul className="mt-4 space-y-2">
          {farmIncidents.map((i) => (
            <li key={i.id} className="rounded-xl bg-white p-3 text-sm ring-1 ring-slate-200" data-farm-incident={i.number}>
              <p className="font-medium">{i.number} · {i.title}</p>
              <p className="text-slate-600">{INCIDENT_CATEGORIES[i.category]} · {SEVERITY_LABEL[i.severity]} · <strong>{INCIDENT_STATUS_LABEL[i.status]}</strong> · raportat de {i.reportedBy}</p>
            </li>
          ))}
          {!farmIncidents.length && <li className="text-sm text-slate-500">Niciun incident raportat.</li>}
        </ul>
      </section>
      <section id="echipamente" data-manager-echipamente className="dash-glass mt-4 scroll-mt-6 p-4 sm:p-5">
        <h2 className="text-lg font-semibold">Echipamente și incidente</h2>
        <div className="mt-3"><EquipmentPanel farmSlug={slug} equipment={equipment} incidents={incidents} actor="manager" addAction={addEquipmentAction} reportAction={reportIncidentManagerAction} advanceAction={advanceIncidentManagerAction} /></div>
      </section>
      <section id="traseu" data-manager-route className="dash-glass mt-4 scroll-mt-6 p-4 sm:p-5">
        <h2 className="text-lg font-semibold">Traseul țarcurilor (14 amplasamente)</h2>
        <p className="mt-1 text-sm text-slate-600">
          Pozițiile sunt simulate în conturul măsurat al fiecărui țarc. Țarcul trece pe următoarea poziție la fiecare mutare confirmată în
          jurnal. Verifică în teren traseul față de cel proiectat, din ziua 1 până se închide circuitul; zona se marchează pentru ghidaj.
        </p>
        {approved ? (
          <>
            <div className="mt-3"><MeasurementPlan m={approved} circuit current={current} width={520} /></div>
            {circuitIssues(approved).length > 0 && <p className="mt-2 text-xs text-amber-800" data-circuit-issues>{circuitIssues(approved).join(" ")}</p>}
          </>
        ) : (
          <p className="mt-2 text-sm text-slate-500">Traseul se simulează după aprobarea planului măsurat (DXF).</p>
        )}
        {routes.length > 0 && (
          <ul className="mt-3 space-y-2 text-sm">
            {routes.map((r) => (
              <li key={r.pen} data-route-pen={r.pen} data-route-closed={r.progress.closed ? "da" : "nu"} className="rounded-xl bg-white/70 p-3 ring-1 ring-slate-200">
                <p>
                  <strong>Țarcul {r.pen}</strong> · {Math.min(r.progress.moves, 14)}/14 mutări · acum pe poziția {r.progress.current}
                  {r.progress.closed ? " · circuit închis" : ""}
                  {r.progress.behind > 0 ? <span className="text-amber-800"> · {r.progress.behind} mutări neconfirmate față de calendar</span> : null}
                  {r.weatherDays > 0 ? <span className="text-slate-500" data-route-weather> · {r.weatherDays} {r.weatherDays === 1 ? "zi" : "zile"} la interior din cauza vremii</span> : null}
                </p>
                {r.steps.length > 0 && <p className="mt-1 text-xs text-slate-500">Traseu confirmat: {r.steps.map((x) => x.position).join(" → ")}</p>}
                {r.verified ? (
                  <p className="mt-1 text-xs font-semibold text-green-700">Verificat în teren: {r.verified.note} ({r.verified.by}, {r.verified.date})</p>
                ) : r.progress.closed && row.lot ? (
                  <form action={verifyRouteAction} className="mt-2 flex flex-wrap gap-2">
                    <input type="hidden" name="lotCode" value={row.lot.code} />
                    <input type="hidden" name="pen" value={r.pen} />
                    <input name="note" placeholder="Observații din teren (opțional)" className="min-w-0 flex-1 rounded-lg border border-slate-300 px-3 py-2 text-sm" />
                    <button className="rounded-lg bg-forest-700 px-3 py-2 text-sm font-semibold text-white">Traseu verificat în teren</button>
                  </form>
                ) : null}
              </li>
            ))}
          </ul>
        )}
      </section>
      <section id="plan" data-manager-plan className="dash-glass mt-4 scroll-mt-6 p-4 sm:p-5">
        <h2 className="text-lg font-semibold">Planul măsurat (DXF)</h2>
        <p className="mt-1 text-sm text-slate-600">
          Exportul din programul de măsurare, în Stereo70: parcela pe stratul <code>PARCELA</code>, țarcurile pe <code>TARC</code>, doar segmente drepte.
          Adminul aprobă versiunea; centrul parcelei devine poziția exactă a gospodăriei (regula de 80 km).
        </p>
        {(land?.measurements ?? []).length > 0 && (
          <ul className="mt-3 space-y-3">
            {[...(land?.measurements ?? [])].reverse().map((m) => (
              <li key={m.version} data-plan-version={m.version} className="rounded-xl bg-white/70 p-3 ring-1 ring-slate-200">
                <p className="text-sm"><strong>v{m.version}</strong> · {measurementStatus[m.status]} · parcela {m.parcelAreaM2.toLocaleString("ro-RO")} m² · {m.pens.length} țarcuri · {m.submittedBy}</p>
                {m.warnings.length > 0 && <p className="mt-1 text-xs text-amber-800">{m.warnings.join(" ")}</p>}
                <div className="mt-2"><MeasurementPlan m={m} /></div>
              </li>
            ))}
          </ul>
        )}
        <form action={uploadMeasurementAction} className="mt-3 grid min-w-0 grid-cols-1 gap-3 sm:grid-cols-[180px_1fr_auto]">
          <input type="hidden" name="farmSlug" value={slug} />
          <label className="text-sm font-semibold">Sistem de coordonate
            <select name="crs" defaultValue="EPSG:3844" className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm">
              {Object.entries(SUPPORTED_CRS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
            </select>
          </label>
          <label className="text-sm font-semibold">Fișier .dxf<input name="file" type="file" accept=".dxf" required className="mt-1 w-full text-sm" /></label>
          <div className="self-end"><button className="w-full rounded-xl bg-green-700 px-4 py-2.5 text-sm font-semibold text-white">Încarcă planul</button></div>
        </form>
      </section>
      <section id="finantare" data-manager-finantare className="dash-glass mt-4 p-4 sm:p-5">
        <h2 className="text-lg font-semibold">Modernizare</h2>
        {!funding && <p className="mt-1 text-sm text-slate-600">Fără program de modernizare.</p>}
        {funding && (
          <>
            <p className="mt-1 text-sm text-slate-600">
              Stare: <strong data-funding-status={funding.status}>{fundingLabels[funding.status]}</strong> · finanțat {lei(funding.confirmed)} din {lei(funding.target)}
            </p>
            <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-[var(--pd-track,#e5e7eb)]" aria-hidden>
              <div className="h-full rounded-full bg-[linear-gradient(90deg,#16a34a,#84cc16)]" style={{ width: `${funding.target ? Math.min(100, Math.round((funding.confirmed / funding.target) * 100)) : 100}%` }} />
            </div>
            {(funding.status === "finantat" || funding.status === "implementare") && (
              <form action={advanceFundingAction} className="mt-3 grid min-w-0 grid-cols-1 gap-3 sm:grid-cols-[1fr_auto]">
                <input type="hidden" name="farmSlug" value={slug} />
                <label className="text-sm font-semibold">Constatare în teren<input name="note" placeholder="Ex. adăpost montat, țarcuri livrate" className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" /></label>
                <div className="self-end"><button className="w-full rounded-xl bg-green-700 px-4 py-2.5 text-sm font-semibold text-white">{funding.status === "finantat" ? "Pornește implementarea" : "Lucrări gata: cer activarea"}</button></div>
              </form>
            )}
          </>
        )}
      </section>
    </div>
  );
}
