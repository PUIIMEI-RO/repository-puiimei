import Link from "next/link";
import type { Metadata } from "next";
import { requireUser } from "@/server/session";
import { farmsInScope } from "@/server/territory";
import { lotRepository } from "@/server/repositories/catalog";
import { preorderRepository } from "@/server/repositories/preorders";
import { growthLogRepository } from "@/server/repositories/growth-log";
import { parcelRepository } from "@/server/repositories/delivery";
import { documentRepository } from "@/server/repositories/documents";
import { incidentsOfFarm, restrictionsOfFarm } from "@/server/incidents";
import { masterFormulas } from "@/server/formulas";
import { blocking, RESTRICTIONS } from "@/lib/incidents";
import { expiringDocuments } from "@/lib/document-expiry";
import { documentCategoryLabels } from "@/lib/documents";
import { GROWTH } from "@/lib/growth";
import { pricing } from "@/lib/pricing";
import { todayRo } from "@/lib/today-ro";
import { formatDate, formatNumber } from "@/lib/format";
import { slaughterPlan, planCalendar, SLAUGHTER_STATE_LABEL, PLAN_HORIZON_DAYS, type PlanRow } from "@/lib/slaughter-plan";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Sacrificare și livrare", robots: { index: false, follow: false } };

const stateTone: Record<PlanRow["state"], string> = {
  curand: "bg-sky-50 text-sky-800 ring-sky-200",
  fereastra: "bg-emerald-50 text-emerald-800 ring-emerald-200",
  depasit: "bg-red-50 text-red-800 ring-red-200",
};

/**
 * ML09 / MZ09: calendarul sacrificărilor din teritoriu, efectivul estimat față de comenzi, verificările premergătoare
 * și stadiul coletelor. Doar vizualizare și semnalare: decizia de sacrificare rămâne la gospodar, cu abatorul autorizat.
 */
export default async function ManagerSlaughterPage() {
  const user = await requireUser(["manager-local", "manager-zonal"], "/cont/manager/sacrificare");
  const farms = await farmsInScope(user);
  const slugs = farms.map((f) => f.slug);
  const farmOf = new Map(farms.map((f) => [f.slug, f]));
  const today = todayRo();
  const now = new Date();
  const [lots, formulas, parcels, docs, restrictions] = await Promise.all([
    lotRepository.byFarms(slugs, { all: true }),
    masterFormulas(),
    slugs.length ? parcelRepository.byFarm(slugs) : Promise.resolve([]),
    slugs.length ? documentRepository.byFarm(slugs) : Promise.resolve([]),
    slugs.length ? restrictionsOfFarm(slugs) : Promise.resolve([]),
  ]);
  const codes = lots.map((l) => l.code);
  const [orders, journal, incidents] = await Promise.all([
    codes.length ? preorderRepository.byLots(codes) : Promise.resolve([]),
    codes.length ? growthLogRepository.byLot(codes) : Promise.resolve([]),
    Promise.all(slugs.map((s) => incidentsOfFarm(s))).then((x) => x.flat()),
  ]);

  const farmChecks = new Map(
    slugs.map((slug) => [
      slug,
      {
        restrictions: blocking(restrictions, { farmSlug: slug }, "livrare", today).map((r) => RESTRICTIONS[r.kind].label),
        expiredDocs: expiringDocuments(docs.filter((d) => d.farmSlug === slug), now, 0).map(({ doc }) => documentCategoryLabels[doc.category] ?? doc.title),
        criticalIncidents: incidents.filter((i) => i.farmSlug === slug && i.severity === "critica" && i.status !== "inchis").length,
      },
    ]),
  );
  const lotRestrictions = new Map(
    lots.map((l) => [l.code, blocking(restrictions, { farmSlug: l.farmSlug, lotCode: l.code }, "livrare", today).filter((r) => r.lotCode).map((r) => RESTRICTIONS[r.kind].label)]),
  );
  const rows = slaughterPlan({
    lots: lots.map((l) => ({ code: l.code, farmSlug: l.farmSlug, startDate: l.startDate, growthDays: l.growthDays, startedBirds: (l.penStarts?.length ?? 0) * GROWTH.birdsPerPen })),
    orders: orders.map((o) => ({ lotCode: o.lotCode, birds: o.birds, status: o.status, advance: o.feedPayment?.status ?? "de-platit" })),
    journal,
    parcels,
    farmChecks,
    lotRestrictions,
    windowDays: formulas.windowDays,
    avgWeightKg: pricing.avgWeightKg,
    today,
  });
  const days = planCalendar(rows);
  const zonal = user.role !== "manager-local";
  const byCommune = new Map<string, PlanRow[]>();
  for (const r of rows) {
    const c = farmOf.get(r.farmSlug)?.commune ?? "–";
    byCommune.set(c, [...(byCommune.get(c) ?? []), r]);
  }
  const live = rows.reduce((s, r) => s + r.live, 0);
  const ordered = rows.reduce((s, r) => s + r.ordered, 0);
  const notReady = rows.filter((r) => !r.ready).length;

  return (
    <div className="mx-auto max-w-6xl px-4 pt-4 sm:px-6 sm:pt-6 lg:px-8" data-manager-sacrificare>
      <h1 className="text-3xl font-semibold tracking-tight">Sacrificare și livrare</h1>
      <p className="mt-1 text-sm text-slate-500">
        Loturile care intră în fereastra de sacrificare în următoarele {PLAN_HORIZON_DAYS} zile, sunt în ea sau au depășit-o ·
        fereastra: {formulas.windowDays} zile după ziua {formulas.plannedDays} (setare MASTER).
      </p>

      <dl className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {[
          ["Loturi", rows.length, "data-plan-lots"],
          ["Pui vii estimați", formatNumber(live), "data-plan-live"],
          ["Pui comandați", formatNumber(ordered), "data-plan-ordered"],
          ["Loturi cu verificări deschise", notReady, "data-plan-not-ready"],
        ].map(([label, value, attr]) => (
          <div key={label as string} className="rounded-2xl bg-white p-4 ring-1 ring-slate-200" {...{ [attr as string]: value }}>
            <dt className="text-xs text-slate-500">{label}</dt>
            <dd className="mt-1 text-2xl font-semibold tabular-nums">{value}</dd>
          </div>
        ))}
      </dl>

      {rows.length === 0 ? (
        <p className="mt-6 rounded-2xl bg-white p-5 text-sm text-slate-600 ring-1 ring-slate-200" data-plan-empty>
          Niciun lot din teritoriu nu se apropie de sacrificare. Loturile apar aici cu {PLAN_HORIZON_DAYS} zile înainte de fereastră.
        </p>
      ) : (
        <>
          <section aria-labelledby="calendar" className="mt-6">
            <h2 id="calendar" className="text-lg font-semibold">Calendar</h2>
            <ol className="mt-2 space-y-2">
              {days.map((d) => (
                <li key={d.date} data-plan-day={d.date} data-busy={d.busy || undefined} className={`rounded-2xl p-4 ring-1 ${d.busy ? "bg-amber-50 ring-amber-200" : "bg-white ring-slate-200"}`}>
                  <p className="font-semibold">
                    {formatDate(d.date)} · {d.lots.length} {d.lots.length === 1 ? "lot" : "loturi"} · {d.farms} {d.farms === 1 ? "gospodărie" : "gospodării"} · {formatNumber(d.birds)} pui
                    {d.busy && <span className="ml-2 text-sm font-normal text-amber-800">zi aglomerată: verifică programarea la abator și transportul</span>}
                  </p>
                  <p className="text-sm text-slate-600">{d.lots.map((l) => `${farmOf.get(l.farmSlug)?.name ?? l.farmSlug} (${l.code})`).join(" · ")}</p>
                </li>
              ))}
            </ol>
          </section>

          {[...byCommune.entries()].map(([commune, list]) => (
            <section key={commune} aria-label={`Loturi ${commune}`} className="mt-6" data-plan-commune={commune}>
              {zonal && <h2 className="text-lg font-semibold">Comuna {commune}</h2>}
              <div className="mt-2 space-y-3">
                {list.map((r) => (
                  <article key={r.code} data-plan-lot={r.code} data-ready={r.ready ? "da" : "nu"} className="rounded-2xl bg-white p-4 ring-1 ring-slate-200">
                    <header className="flex flex-wrap items-center gap-2">
                      <Link href={`/cont/manager/gospodarii/${r.farmSlug}`} className="font-semibold underline-offset-2 hover:underline">{farmOf.get(r.farmSlug)?.name ?? r.farmSlug}</Link>
                      <span className="font-mono text-sm text-slate-500">{r.code}</span>
                      <span data-plan-state={r.state} className={`rounded-full px-2 py-0.5 text-xs ring-1 ${stateTone[r.state]}`}>{SLAUGHTER_STATE_LABEL[r.state]}</span>
                      <span className="text-sm text-slate-600">
                        {formatDate(r.from)} – {formatDate(r.to)}
                        {r.state === "curand" && ` · peste ${r.daysToWindow} zile`}
                      </span>
                    </header>
                    <dl className="mt-3 grid grid-cols-2 gap-2 text-sm sm:grid-cols-5">
                      <div><dt className="text-slate-500">Pui porniți</dt><dd className="tabular-nums">{r.started}</dd></div>
                      <div><dt className="text-slate-500">Pierderi notate</dt><dd className="tabular-nums" data-plan-losses={r.losses}>{r.losses}</dd></div>
                      <div><dt className="text-slate-500">Vii estimați</dt><dd className="tabular-nums" data-plan-live-lot={r.live}>{r.live}</dd></div>
                      <div><dt className="text-slate-500">Comandați</dt><dd className="tabular-nums">{r.ordered} în {r.orders} comenzi</dd></div>
                      <div>
                        <dt className="text-slate-500">{r.balance < 0 ? "Deficit" : "Disponibili"}</dt>
                        <dd className={`tabular-nums ${r.balance < 0 ? "font-semibold text-red-700" : ""}`} data-plan-balance={r.balance}>{Math.abs(r.balance)} pui · ~{formatNumber(r.kg)} kg</dd>
                      </div>
                    </dl>
                    <ul className="mt-3 grid gap-1 text-sm sm:grid-cols-2">
                      {r.checks.map((c) => (
                        <li key={c.key} data-plan-check={c.key} data-ok={c.ok ? "da" : "nu"} className={c.ok ? "text-slate-600" : "font-medium text-red-700"}>
                          {c.ok ? "✓" : "✗"} {c.label}{c.detail && <span className="font-normal"> – {c.detail}</span>}
                        </li>
                      ))}
                    </ul>
                    {r.delivery.parcels > 0 && (
                      <p className="mt-3 text-sm text-slate-600" data-plan-delivery>
                        Colete: {r.delivery.parcels} etichetate · {r.delivery.handedOver} predate din gospodărie · {r.delivery.loaded} încărcate ·{" "}
                        <span data-plan-delivered={r.delivery.delivered}>{r.delivery.delivered} livrate</span>
                        {r.delivery.openIncidents > 0 && <span className="font-semibold text-red-700"> · {r.delivery.openIncidents} incidente de livrare deschise</span>}
                      </p>
                    )}
                  </article>
                ))}
              </div>
            </section>
          ))}
        </>
      )}
      <p className="mt-6 text-xs text-slate-500">
        Cifrele sunt estimări: efectivul viu = puii porniți minus pierderile notate în jurnal; kilogramele = efectivul × {formatNumber(pricing.avgWeightKg)} kg (carcasă medie).
        Sacrificarea se face doar la abatorul autorizat; managerul urmărește și semnalează, nu decide în locul gospodarului.
      </p>
    </div>
  );
}
