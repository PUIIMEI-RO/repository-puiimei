import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { TourDetail } from "@/components/delivery/TourDetail";
import { PhotoCompare } from "@/components/delivery/PhotoCompare";
import { TripleQrStatus } from "@/components/delivery/TripleQrStatus";
import { ratingTargets } from "@/lib/delivery";
import { tourRepository } from "@/server/repositories/delivery";
import { loadTourView } from "@/server/tour-view";
import { requireAdminPage } from "@/server/session";
import { eventRepository } from "@/server/repositories/delivery";
import { fixSourceLabels, fixState, lastFix, requestState } from "@/lib/gps-log";
import { requestPositionAction, resolveIncidentAction } from "./actions";
import { geodesicKm } from "@/lib/geo-eligibility";
import { corroborateGps, incidentKindLabels, resumeLabels } from "@/lib/stop-evidence";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Tură", robots: { index: false, follow: false } };

export default async function AdminTourPage({ params }: PageProps<"/admin/livrari/[id]">) {
  const { id } = await params;
  const user = await requireAdminPage("admin.livrari.citire", `/admin/livrari/${id}`);
  const tour = await tourRepository.byId(id);
  if (!tour) notFound();
  const { stops } = await loadTourView(tour);
  const now = new Date();
  const position = fixState(lastFix(await eventRepository.forTour(tour.id)), now);
  const req = tour.positionRequest ? requestState(tour.positionRequest, now) : null;
  return (
    <Container className="py-8">
      <div className="mt-4">
        <TourDetail tour={tour} user={user} space="admin" />
      </div>
      <section className="mt-8 rounded-3xl bg-white p-5 ring-1 ring-forest-900/10" data-courier-position={position.state}>
        <h2 className="text-lg font-semibold">Poziția curierului</h2>
        {position.state === "indisponibil" ? (
          <p className="mt-1 text-sm text-muted">Indisponibilă: nicio poziție reală înregistrată încă (se salvează la ridicare, la fiecare predare sau la cerere).</p>
        ) : (
          <p className="mt-1 text-sm">
            <strong>{position.state === "proaspat" ? "Proaspătă" : `Ultima cunoscută, acum ${position.ageMinutes} min`}</strong>{" "}
            ({new Date(position.fix.at).toLocaleTimeString("ro-RO", { timeZone: "Europe/Bucharest", hour: "2-digit", minute: "2-digit" })}, la {fixSourceLabels[position.fix.source]}
            {position.fix.accuracy ? `, ±${Math.round(position.fix.accuracy)} m` : ""}) ·{" "}
            <a className="text-forest-700 underline" href={`https://www.google.com/maps?q=${position.fix.lat},${position.fix.lng}`} target="_blank" rel="noopener noreferrer">vezi pe hartă</a>
          </p>
        )}
        {req && <p className="mt-1 text-xs text-muted" data-position-request-state={req}>Ultima cerere: {req === "asteapta" ? "așteaptă răspunsul curierului" : req === "raspuns" ? "a primit răspuns" : req === "refuzat" ? "curierul nu a putut trimite" : "expirată (fără răspuns în 10 min)"}.</p>}
        {tour.status === "in-curs" && req !== "asteapta" && (
          <form action={requestPositionAction.bind(null, tour.id)} className="mt-2">
            <button className="rounded-full px-4 py-2 text-sm font-semibold ring-1 ring-forest-900/20">Cere poziția acum</button>
          </form>
        )}
      </section>

      <section className="mt-10">
        <h2 className="text-xl font-semibold">Colete: ridicare ↔ primire</h2>
        <div className="mt-4 grid gap-4 lg:grid-cols-2">
          {stops.map(({ parcel, preorder }) => (
            <div key={parcel.id} className="rounded-3xl bg-white p-5 ring-1 ring-forest-900/10">
              <p className="font-mono font-semibold">{parcel.preorderNumber}</p>
              <p className="text-sm text-muted">
                {preorder?.customer.name} · {parcel.birds} pui
                {parcel.loaded ? ` · încărcat ${parcel.loaded.temp} °C` : ""}
                {parcel.delivered ? ` · predat ${parcel.delivered.temp} °C` : ""}
              </p>
              {parcel.answers && (
                <p className={`mt-2 text-sm font-semibold ${parcel.answers.conditionOk ? "text-forest-700" : "text-red-700"}`}>
                  Client: {parcel.answers.conditionOk ? "confirmat în condițiile promise" : `problemă – ${parcel.answers.problem}`} ({parcel.answers.birdsReceived}/{parcel.birds} pui)
                </p>
              )}
              {parcel.ratings && (
                <p className="mt-1 text-sm text-muted">
                  {ratingTargets.map((t) => `${t.label} ${parcel.ratings![t.key]}/5`).join(" · ")}
                  {parcel.ratings.comment ? ` · „${parcel.ratings.comment}”` : ""}
                </p>
              )}
              {[parcel.loaded?.evidence?.gps, parcel.delivered?.evidence?.gps].includes("exceptie") && (
                <p className="mt-2 text-sm font-semibold text-amber-800" data-gps-exception>
                  Excepție GPS: {[parcel.loaded?.evidence?.gpsException, parcel.delivered?.evidence?.gpsException].filter(Boolean).join(" · ")}
                </p>
              )}
              {parcel.delivered?.evidence?.gps === "exceptie" && (() => {
                const c = corroborateGps(parcel.delivered.evidence, parcel.answers?.location, parcel.answers?.noSignalReason);
                return (
                  <p data-gps-corroboration={c} className={`mt-1 text-sm ${c === "neconfirmata-client-cu-semnal" ? "font-semibold text-red-700" : "text-muted"}`}>
                    {c === "confirmata-de-client"
                      ? `Excepția GPS la predare e confirmată de client: „${parcel.answers?.noSignalReason}”`
                      : c === "neconfirmata-client-cu-semnal"
                        ? "Excepția GPS la predare NU e susținută: telefonul clientului a trimis locația la recepție."
                        : "Excepția GPS la predare așteaptă confirmarea clientului."}
                  </p>
                );
              })()}
              {(parcel.incidents ?? []).map((inc) => (
                <div key={inc.id} className={`mt-2 rounded-2xl p-3 text-sm ${inc.status === "deschis" ? "bg-red-50" : "bg-cream-100"}`} data-incident={inc.status}>
                  <p className="font-semibold" data-incident-kind={inc.kind}>
                    {incidentKindLabels[inc.kind]} {inc.stage === "ridicare" ? "la ridicare" : "la predare"}{inc.temp !== undefined ? `: ${inc.temp} °C` : ""} ·{" "}
                    {inc.status === "deschis" ? "deschis, predarea normală e blocată" : inc.resolution?.decision === "retras" ? "închis: retras" : `închis: ${resumeLabels[inc.kind].toLowerCase()}`}
                  </p>
                  {inc.note && <p className="mt-1">Curierul: „{inc.note}”</p>}
                  <p className="mt-1 flex flex-wrap gap-3 text-muted">
                    {inc.photoId && <a className="font-semibold text-forest-700 underline" href={`/foto/${inc.photoId}`} target="_blank" rel="noopener noreferrer">Fotografia</a>}
                    {inc.lat !== undefined && <a className="font-semibold text-forest-700 underline" href={`https://www.google.com/maps?q=${inc.lat},${inc.lng}`} target="_blank" rel="noopener noreferrer">Locul (GPS)</a>}
                    {inc.gpsException && <span>Fără GPS: {inc.gpsException}</span>}
                  </p>
                  {inc.resolution && <p className="text-muted">{inc.resolution.by}: {inc.resolution.note}</p>}
                  {inc.status === "deschis" && (
                    <form action={resolveIncidentAction.bind(null, tour.id, parcel.id, inc.id)} className="mt-2 space-y-2">
                      <label className="block text-muted" htmlFor={`note-${inc.id}`}>Decizia (cine a evaluat, ce s-a stabilit: ex. reprogramare, retur)</label>
                      <textarea id={`note-${inc.id}`} name="note" rows={2} required minLength={10} className="w-full rounded-xl p-2 ring-1 ring-forest-900/20" />
                      <div className="flex flex-wrap gap-2">
                        <button name="decision" value="conform-dupa-evaluare" className="rounded-full px-4 py-2 font-semibold ring-1 ring-forest-900/20">{resumeLabels[inc.kind]}</button>
                        <button name="decision" value="retras" className="rounded-full px-4 py-2 font-semibold text-red-800 ring-1 ring-red-800/30">Retrage coletul</button>
                      </div>
                    </form>
                  )}
                </div>
              ))}
              <div className="mt-2">
                <TripleQrStatus parcel={parcel} showHandoverPhoto />
              </div>
              <div className="mt-3">
                <PhotoCompare loadIds={parcel.loaded?.photoIds} clientIds={parcel.answers?.photoIds} />
              </div>
              {parcel.delivered && (
                <div className="mt-3 flex flex-wrap gap-3 text-sm">
                  <a href={`/foto/${parcel.delivered.signaturePhotoId}`} target="_blank" rel="noopener noreferrer" className="font-semibold text-forest-700 underline">Semnătura clientului</a>
                  <a href={`/foto/${parcel.delivered.tempPhotoId}`} target="_blank" rel="noopener noreferrer" className="font-semibold text-forest-700 underline">Termometru la predare</a>
                  {parcel.delivered.lat && (
                    <a href={`https://www.google.com/maps?q=${parcel.delivered.lat},${parcel.delivered.lng}`} target="_blank" rel="noopener noreferrer" className="font-semibold text-forest-700 underline">Locul predării (GPS)</a>
                  )}
                  {parcel.answers?.location && parcel.answers.location !== "indisponibila" && (
                    <a data-reception-location href={`https://www.google.com/maps?q=${parcel.answers.location.lat},${parcel.answers.location.lng}`} target="_blank" rel="noopener noreferrer" className="font-semibold text-forest-700 underline">
                      Locul recepției (fotografiile clientului)
                      {parcel.delivered.lat && parcel.delivered.lng
                        ? ` · la ${Math.round(geodesicKm({ lat: parcel.delivered.lat, lng: parcel.delivered.lng }, parcel.answers.location) * 1000)} m de locul predării`
                        : ""}
                    </a>
                  )}
                  {parcel.answers?.location === "indisponibila" && <span className="text-muted">Locația recepției: indisponibilă (refuzată sau fără semnal)</span>}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>
    </Container>
  );
}
