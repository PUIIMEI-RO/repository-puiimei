import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { breakdown, computeIndicators, filterFromParams } from "@/lib/analytics";
import { fmtLei } from "@/lib/procurement";
import { fmtKg } from "@/lib/feed-supply";
import { todayRo } from "@/lib/today-ro";
import { analyticsData } from "@/server/analytics";
import { adminCapsFor, requireAdminPage } from "@/server/session";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Analize", robots: { index: false, follow: false } };

const input = "rounded-lg border border-slate-300 bg-white px-2 py-1 text-sm";

/**
 * AD15 (pasul 7): situația consolidată a rețelei din date reale — gospodării, loturi, pui, comenzi, clienți, kg
 * livrate, valoare (doar cu profil financiar), incidente — cu filtre combinabile și comparația pe județe / gospodării.
 * Simulările nu intră. Fiecare cifră duce la lista de unde vine.
 */
export default async function AnalyticsPage({ searchParams }: PageProps<"/admin/analize">) {
  const user = await requireAdminPage("admin.analize.citire", "/admin/analize");
  const money = adminCapsFor(user).has("admin.financiar.citire");
  const sp = await searchParams;
  const f = filterFromParams((k) => (typeof sp[k] === "string" ? (sp[k] as string) : ""));
  const by = sp.pe === "gospodarie" ? "farm" : "county";
  const today = todayRo();
  const d = await analyticsData();
  const i = computeIndicators(d, f, today);
  const rows = breakdown(d, f, by, today);
  const counties = [...new Set(d.farms.map((x) => x.county).filter((c): c is string => Boolean(c)))].sort((a, b) => a.localeCompare(b, "ro"));
  const qs = new URLSearchParams(Object.entries({ judet: f.county, gospodarie: f.farmSlug, de: f.from, pana: f.to, pe: by === "farm" ? "gospodarie" : undefined }).filter((e): e is [string, string] => Boolean(e[1])));
  const tiles: { k: string; label: string; value: string; href: string; money?: boolean }[] = [
    { k: "gospodarii", label: "Gospodării active / total", value: `${i.farms.active} / ${i.farms.total}`, href: "/admin/gospodarii" },
    { k: "loturi", label: "Loturi: în pregătire · în creștere · încheiate", value: `${i.lots.planned} · ${i.lots.growing} · ${i.lots.finished}`, href: "/admin/loturi" },
    { k: "pui", label: "Pui în creștere (țarcuri active)", value: `${i.birdsGrowing} (${i.pensActive})`, href: "/admin/monitorizare" },
    { k: "comenzi", label: "Comenzi confirmate · livrate · anulate", value: `${i.orders.confirmed} · ${i.orders.delivered} · ${i.orders.cancelled}`, href: "/admin" },
    { k: "clienti", label: "Clienți (distincți)", value: String(i.clients), href: "/admin" },
    { k: "livrat", label: "Livrat (kg acceptate)", value: fmtKg(i.deliveredGrams), href: "/admin/livrari" },
    { k: "productie", label: "Valoarea producției gospodăriilor", value: fmtLei(i.productionBani), href: "/admin/loturi", money: true },
    { k: "companie", label: "Partea companiei (din decont)", value: fmtLei(i.companyShareBani), href: "/admin/onorarii", money: true },
    { k: "onorarii", label: "Onorarii facturate", value: fmtLei(i.feesInvoicedBani), href: "/admin/onorarii", money: true },
    { k: "incidente", label: "Incidente deschise · raportate în perioadă", value: `${i.incidentsOpen} · ${i.incidentsReported}`, href: "/admin/incidente" },
  ];
  return (
    <Container className="space-y-5 py-8">
      <h1 className="text-2xl font-semibold">Analize</h1>
      <p className="text-sm text-slate-600">Din datele reale (fără simulări). Cantitățile livrate și valorile vin din decontul livrărilor acceptate, nu din estimări. Actualizat la {new Date(d.at).toLocaleString("ro-RO", { timeZone: "Europe/Bucharest" })}.</p>
      <form className="flex flex-wrap items-end gap-2 text-sm" data-analytics-filter>
        <label>Județul
          <select name="judet" defaultValue={f.county ?? ""} className={`${input} ml-1`}>
            <option value="">Toată rețeaua</option>
            {counties.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
        </label>
        <label>Gospodăria
          <select name="gospodarie" defaultValue={f.farmSlug ?? ""} className={`${input} ml-1`}>
            <option value="">Toate</option>
            {d.farms.map((x) => <option key={x.slug} value={x.slug}>{x.name}</option>)}
          </select>
        </label>
        <label>De la<input type="date" name="de" defaultValue={f.from} className={`${input} ml-1`} /></label>
        <label>Până la<input type="date" name="pana" defaultValue={f.to} className={`${input} ml-1`} /></label>
        <label>Compară pe
          <select name="pe" defaultValue={by === "farm" ? "gospodarie" : "judet"} className={`${input} ml-1`}>
            <option value="judet">județe</option>
            <option value="gospodarie">gospodării</option>
          </select>
        </label>
        <button className="rounded-lg bg-slate-900 px-3 py-1.5 text-white">Aplică</button>
        <Link href="/admin/analize" className="underline">Resetează</Link>
      </form>
      <p className="text-xs text-slate-500">Perioada se aplică fluxurilor (comenzi, livrări, facturi, incidente raportate); loturile și puii sunt starea de azi.</p>

      <section className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-5" data-indicators>
        {tiles.filter((t) => !t.money || money).map((t) => (
          <Link key={t.k} href={t.href} className="rounded-xl bg-white p-3 ring-1 ring-slate-200 hover:ring-slate-400" data-indicator={t.k}>
            <span className="block text-xs text-slate-500">{t.label}</span>
            <span className="text-lg font-semibold" data-value>{t.value}</span>
          </Link>
        ))}
      </section>
      {!money && <p className="text-xs text-slate-500">Valorile în lei apar doar cu profilul financiar.</p>}

      <section className="rounded-xl bg-white p-4 ring-1 ring-slate-200">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="font-semibold">Comparația pe {by === "farm" ? "gospodării" : "județe"}</h2>
          <a href={`/admin/analize/raport?${qs}`} className="text-sm underline" data-csv>Descarcă raportul (CSV)</a>
        </div>
        <div className="mt-2 overflow-x-auto">
          <table className="w-full min-w-[40rem] text-left text-sm">
            <thead className="text-xs text-slate-500">
              <tr><th>{by === "farm" ? "Gospodăria" : "Județul"}</th><th>Loturi în creștere</th><th>Pui</th><th>Comenzi conf.</th><th>Livrate</th><th>Clienți</th><th>Kg livrate</th>{money && <th>Producție</th>}<th>Incidente deschise</th></tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.key} className="border-t border-slate-100" data-breakdown={r.key}>
                  <td>{r.label}</td><td>{r.ind.lots.growing}</td><td>{r.ind.birdsGrowing}</td><td>{r.ind.orders.confirmed}</td><td>{r.ind.orders.delivered}</td><td>{r.ind.clients}</td><td>{fmtKg(r.ind.deliveredGrams)}</td>{money && <td>{fmtLei(r.ind.productionBani)}</td>}<td>{r.ind.incidentsOpen}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </Container>
  );
}
