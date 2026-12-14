import type { Metadata } from "next";
import { masterFormulas } from "@/server/formulas";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui/Container";
import type { PreorderStatus } from "@/lib/domain";
import { formatDate, formatLei } from "@/lib/format";
import { DeliverySettlement } from "@/components/orders/DeliverySettlement";
import { orderRealAdvance } from "@/server/real-advance";
import { orderSettlementView } from "@/lib/delivery-settlement";
import { toBani } from "@/lib/economy-v2";
import { compensationProposal } from "@/server/compensation";
import { orderPens } from "@/lib/order-pens";
import { feedAdvance } from "@/lib/pricing";
import { store } from "@/server/db/store";
import { orderFarm } from "@/server/orders";
import { parcelRepository, tourRepository } from "@/server/repositories/delivery";
import { preorderRepository } from "@/server/repositories/preorders";
import { passportFrom } from "@/server/passport";
import { OrderPassport } from "@/components/orders/OrderPassport";
import { zoneRepository } from "@/server/repositories/catalog";
import { requireAdminPage } from "@/server/session";
import { takeOverAction } from "./actions";
import { takeoverCandidates } from "@/server/cancellation";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Comanda (admin)", robots: { index: false, follow: false } };

const status: Record<PreorderStatus, string> = {
  noua: "Nouă", confirmata: "Confirmată", "alocata-lot": "Alocată pe lot", "in-livrare": "În livrare", livrata: "Livrată", anulata: "Anulată",
};

/**
 * Comanda văzută din Admin (decizia fondatorului, 24.11.2026 — Admin Central Command Center): toate legăturile
 * (client, gospodărie, lot, țarc, plăți, livrare, etichetă, contract, audit) rămân în spațiul Admin. Adresa folosește
 * numărul comenzii, nu codul secret al clientului. „Înapoi” (traseul de sus) revine la pagina de origine, ex. țarcul.
 */
export default async function AdminOrderPage({ params, searchParams }: PageProps<"/admin/comenzi/[number]">) {
  const { number } = await params;
  await requireAdminPage("admin.comenzi.citire", `/admin/comenzi/${number}`);
  const order = await preorderRepository.byNumber(decodeURIComponent(number));
  if (!order) notFound();
  const sp = await searchParams;
  const deficitRaw = Number(typeof sp.compensare === "string" ? sp.compensare : NaN);
  const deficit = Number.isInteger(deficitRaw) && deficitRaw > 0 && deficitRaw <= order.birds ? deficitRaw : null;
  const proposal = deficit ? await compensationProposal(order, deficit) : null;
  const [{ lot, farm, payment }, zone, parcel, family] = await Promise.all([
    orderFarm(order),
    zoneRepository.byId(order.zoneId, { includeInactive: true }),
    parcelRepository.byId(order.id),
    preorderRepository.family(order.parentNumber ?? order.number),
  ]);
  // Doar comenzile lotului (pentru țarcuri) și ale aceleiași comenzi împărțite, citite prin index.
  const lotOrders = lot ? await preorderRepository.byLots([lot.code]) : [];
  const tour = parcel?.tourId ? await tourRepository.byId(parcel.tourId) : null;
  const pens = lot ? orderPens(order, lot, lotOrders) : [];
  // Candidații pentru preluare: precomenzi active fără lot, cu cel mult atâția pui (distanța se verifică la preluare).
  // Doar cele în limita de km față de gospodăria lotului; cele mai mari întâi (ocupă cele mai multe locuri), apoi cele mai vechi.
  const takers = order.cancelRequest?.status === "in-asteptare" && lot ? await takeoverCandidates(order, lot) : [];
  const advance = order.feedPayment?.amount ?? feedAdvance(order.birds, payment?.feedPricePerKg, payment?.chickPricePerBird, (await masterFormulas()).feedKgPerBird).amount;
  const parts = family.filter((p) => p.id !== order.id);
  const settlement = orderSettlementView({
    orderedBirds: order.birds,
    priceBaniPerKg: toBani(order.estimate.pricePerKg),
    advanceBani: toBani(advance),
    advanceConfirmed: order.feedPayment?.status === "primita",
    parcel: parcel ? { id: parcel.id, birds: parcel.birds, weightGrams: parcel.weightGrams, delivered: Boolean(parcel.delivered) } : null,
    closed: order.status === "livrata" && Boolean(parcel?.submittedAt),
  });
  const realAdv = settlement.state !== "estimat" ? await orderRealAdvance(order, advance) : undefined;
  const [audit, passport] = await Promise.all([store.auditList({ resourceId: order.id, limit: 50 }), passportFrom(order, lot, parcel)]);
  const self = `/admin/comenzi/${encodeURIComponent(order.number)}`;
  const back = (to: string) => `${to}${to.includes("?") ? "&" : "?"}inapoi=${encodeURIComponent(self)}`;
  const row = "flex flex-wrap justify-between gap-x-4 gap-y-0.5 py-1.5";
  const box = "rounded-2xl bg-white p-5 text-sm ring-1 ring-forest-900/10";

  return (
    <Container className="py-8">
      <p className="text-xs font-semibold tracking-wide text-slate-500 uppercase">Comanda</p>
      <h1 className="font-mono text-3xl font-semibold">{order.number}</h1>
      <p className="mt-1 text-sm">
        <span className="rounded-full bg-slate-100 px-2.5 py-0.5 font-semibold">{status[order.status]}</span>{" "}
        · {order.birds} pui · plasată {formatDate(order.createdAt)}
        {order.parentNumber && <> · parte din <Link className="font-mono underline" href={`/admin/comenzi/${encodeURIComponent(order.parentNumber)}`}>{order.parentNumber}</Link></>}
      </p>

      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        <section className={box}>
          <h2 className="text-base font-semibold">Clientul</h2>
          <dl className="mt-2 divide-y divide-slate-100">
            <div className={row}><dt className="text-slate-500">Nume</dt><dd className="font-medium">{order.customer.name}</dd></div>
            <div className={row}><dt className="text-slate-500">Telefon</dt><dd><a className="underline" href={`tel:${order.customer.phone}`}>{order.customer.phone}</a></dd></div>
            <div className={row}><dt className="text-slate-500">Email</dt><dd>{order.customer.email || "—"}</dd></div>
            <div className={row}><dt className="text-slate-500">Livrare</dt><dd>{zone?.name ?? order.zoneId}{order.address ? ` · ${order.address}` : ""}</dd></div>
          </dl>
        </section>

        <section className={box}>
          <h2 className="text-base font-semibold">Gospodăria, lotul și țarcul</h2>
          {lot && farm ? (
            <dl className="mt-2 divide-y divide-slate-100">
              <div className={row}><dt className="text-slate-500">Gospodăria</dt><dd><Link className="underline" href={back(`/admin/gospodarii/${farm.slug}`)}>{farm.name}</Link></dd></div>
              <div className={row}><dt className="text-slate-500">Lotul</dt><dd><Link className="font-mono underline" href={`/admin/loturi?deschis=${lot.code}#lot-${lot.code}`}>{lot.code}</Link></dd></div>
              <div className={row}>
                <dt className="text-slate-500">{pens.length > 1 ? "Țarcurile" : "Țarcul"}</dt>
                <dd className="flex gap-2">
                  {pens.map((n) => <Link key={n} data-pen-link className="underline" href={`/admin/loturi?deschis=${lot.code}#tarc-${lot.code}-${n}`}>Țarcul {n}</Link>)}
                </dd>
              </div>
              <div className={row}><dt className="text-slate-500">Jurnalul de creștere</dt><dd><Link className="underline" href={back(`/admin/gospodarii/${farm.slug}/jurnal`)}>Deschide</Link></dd></div>
            </dl>
          ) : (
            <p className="mt-2 text-slate-600">Încă nealocată pe un lot{order.allocation?.status === "asteapta" ? " (în așteptare)" : order.allocation?.status === "alegere" ? " (clientul alege)" : ""}.</p>
          )}
          {order.geo && (
            <p className="mt-2 text-sm text-slate-600" data-geo={order.geo.status}>
              GEO-80: <strong>{order.geo.status === "eligibil" ? "eligibilă" : order.geo.status === "peste-limita" ? "peste limită" : "nedeterminată"}</strong> — {order.geo.reason} ({order.geo.policy}, gospodăria {order.geo.farmSlug}).
            </p>
          )}
          <div className="mt-3 rounded-xl bg-slate-50 p-3 text-sm" data-compensation>
            <p>
              Completare din alte loturi (mortalitate):{" "}
              <strong>{order.compensationDisclosure ? `acceptată de client (v${order.compensationDisclosure.version})` : "neacceptată de client"}</strong>. Fără supliment de preț.
            </p>
            <form className="mt-2 flex flex-wrap items-end gap-2">
              <label className="text-xs font-semibold">Pui de completat<input name="compensare" type="number" min={1} max={order.birds} defaultValue={deficit ?? ""} className="mt-1 block w-24 rounded-lg border border-slate-300 px-2 py-1" /></label>
              <button className="rounded-lg px-3 py-1.5 text-xs font-semibold ring-1 ring-slate-300">Vezi propunerea</button>
            </form>
            {proposal && (
              proposal.state === "indisponibil" ? (
                <p className="mt-2 text-amber-800" data-compensation-state="indisponibil">{proposal.reason}</p>
              ) : (
                <div className="mt-2" data-compensation-state="alocat">
                  {proposal.parts.length === 0 ? <p>Niciun lot eligibil (sezon, 80 km, locuri libere).</p> : (
                    <ul className="list-disc pl-5">{proposal.parts.map((p) => <li key={p.lotCode}>{p.birds} pui din lotul {p.lotCode}, la {formatLei(p.priceBaniPerKg / 100)} / kg</li>)}</ul>
                  )}
                  {proposal.remainingDeficit > 0 && <p className="mt-1 text-amber-800">Rămân neacoperiți: {proposal.remainingDeficit} pui (nu se livrează și nu se facturează; nu există rambursare, diferența se scade din restul de plată).</p>}
                  <p className="mt-1 text-xs text-slate-500">Doar propunere: alocarea efectivă se face separat, cu acordul clientului.</p>
                </div>
              )
            )}
          </div>
        </section>

        <section className={box}>
          <h2 className="text-base font-semibold">Plăți</h2>
          <dl className="mt-2 divide-y divide-slate-100">
            <div className={row}><dt className="text-slate-500">Total estimat</dt><dd className="font-semibold">{formatLei(order.estimate.total)}</dd></div>
            <div className={row}><dt className="text-slate-500">Avans (pui de o zi + furaj)</dt><dd>{formatLei(advance)}</dd></div>
            <div className={row}>
              <dt className="text-slate-500">Starea avansului</dt>
              <dd>{order.feedPayment?.status === "primita" ? `primit${order.feedPayment.confirmedBy ? `, confirmat de ${order.feedPayment.confirmedBy}` : ""}` : order.feedPayment?.status === "declarata" ? "declarat de client, neconfirmat" : "de plătit"}</dd>
            </div>
            <div className={row}><dt className="text-slate-500">Cont gospodărie</dt><dd>{payment?.iban ? `${payment.iban.slice(0, 4)} •••• ${payment.iban.slice(-4)}` : "neconfigurat"}</dd></div>
          </dl>
          {settlement.state !== "estimat" && (
            <div className="mt-3 border-t border-slate-100 pt-2">
              <p className="font-semibold">{settlement.state === "final" ? "Decont final (C04)" : "Decont pe livrare (C04)"}</p>
              <DeliverySettlement view={settlement} real={realAdv} internal rowClass={row} mutedClass="text-slate-500" />
            </div>
          )}
        </section>

        <section className={box}>
          <h2 className="text-base font-semibold">Livrare și documente</h2>
          <dl className="mt-2 divide-y divide-slate-100">
            <div className={row}><dt className="text-slate-500">Eticheta coletului</dt><dd>{parcel ? <Link className="underline" href={back(`/admin/livrari/etichete?ids=${order.id}`)}>Vezi eticheta</Link> : "negenerată"}</dd></div>
            <div className={row}><dt className="text-slate-500">Tura de livrare</dt><dd>{tour ? <Link className="font-mono underline" href={back(`/admin/livrari/${tour.id}`)}>{tour.code}</Link> : "—"}</dd></div>
            <div className={row}><dt className="text-slate-500">Predat clientului</dt><dd>{parcel?.delivered ? formatDate(parcel.delivered.at) : "—"}</dd></div>
            <div className={row}><dt className="text-slate-500">Contractul de creștere</dt><dd><Link className="underline" href={back(`${self}/contract`)}>Vezi contractul</Link></dd></div>
          </dl>
        </section>
      </div>

      <div className="mt-4">
        <OrderPassport passport={passport} number={order.number} />
      </div>

      {(order.cancelRequest || order.cancellation) && (
        <section className={`${box} mt-4`} id="anulare" data-admin-cancel>
          <h2 className="text-base font-semibold">Anulare</h2>
          {typeof sp.preluata === "string" && <p role="status" className="mt-2 text-green-800" data-takeover-ok>Preluată de {sp.preluata}.</p>}
          {typeof sp["preluare-eroare"] === "string" && <p className="mt-2 text-red-800" data-takeover-error>{sp["preluare-eroare"]}</p>}
          {order.cancellation ? (
            <p className="mt-2" data-cancel-outcome={order.cancellation.outcome}>
              Anulată pe {formatDate(order.cancellation.at)} · {order.cancellation.outcome === "libera" ? "gratuit, înainte de producție" : order.cancellation.outcome === "preluata" ? `prin preluare (${order.cancellation.takenBy})` : "fără preluare, la sacrificare"} · avansul:{" "}
              {order.cancellation.advance === "de-rambursat" ? "de rambursat de gospodărie" : order.cancellation.advance === "pierdut" ? "pierdut" : "nimic de returnat"} ({order.cancellation.policy}).
            </p>
          ) : order.cancelRequest?.status === "in-asteptare" ? (
            <>
              <p className="mt-2">
                Clientul a cerut anularea pe {formatDate(order.cancelRequest.at)}{order.cancelRequest.reason ? ` („${order.cancelRequest.reason}”)` : ""}. Țarcul e în producție: comanda se anulează doar dacă
                o preia altă precomandă (avansul se rambursează de gospodărie). Dacă nu o preia nimeni până la sacrificare, se anulează și avansul se pierde.
              </p>
              {takers.length > 0 && (
                <p className="mt-2 text-slate-600" data-takeover-candidates>Precomenzi care pot prelua (fără lot, cel mult {order.birds} pui): {takers.map((t) => `${t.number} (${t.birds} pui)`).join(", ")}.</p>
              )}
              <form action={takeOverAction} className="mt-3 flex flex-wrap items-end gap-2" data-takeover-form>
                <input type="hidden" name="id" value={order.id} />
                <label className="text-sm">Numărul precomenzii care preia<input name="taker" required className="mt-1 block rounded-lg border border-slate-300 px-3 py-2 font-mono" /></label>
                <button className="rounded-lg bg-slate-900 px-3 py-2 text-white">Preia comanda</button>
              </form>
            </>
          ) : (
            <p className="mt-2 text-slate-600">Cererea de anulare: {order.cancelRequest?.status}.</p>
          )}
        </section>
      )}

      {parts.length > 0 && (
        <section className={`${box} mt-4`}>
          <h2 className="text-base font-semibold">Comanda împărțită</h2>
          <ul className="mt-2 flex flex-wrap gap-3">
            {parts.map((p) => <li key={p.id}><Link className="font-mono underline" href={`/admin/comenzi/${encodeURIComponent(p.number)}`}>{p.number}</Link> ({p.birds} pui)</li>)}
          </ul>
        </section>
      )}

      <section className={`${box} mt-4`} id="audit">
        <h2 className="text-base font-semibold">Istoric (jurnal de audit)</h2>
        {audit.length === 0 ? (
          <p className="mt-2 text-slate-600">Nicio acțiune înregistrată pe această comandă.</p>
        ) : (
          <ul className="mt-2 space-y-1">
            {audit.map((e) => (
              <li key={e.id} className="flex flex-wrap gap-x-2">
                <span className="text-slate-500">{new Date(e.occurredAt).toLocaleString("ro-RO", { timeZone: "Europe/Bucharest" })}</span>
                <span className="font-mono text-xs">{e.action}</span>
                <span>{e.actorRole ?? e.actorType} · {e.workspace}</span>
                <span className={e.result === "ok" ? "text-forest-800" : "text-red-700"}>{e.result}</span>
              </li>
            ))}
          </ul>
        )}
      </section>
    </Container>
  );
}
