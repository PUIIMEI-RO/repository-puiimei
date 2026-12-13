import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { CRITERIA, READINESS_VERSION, STATE_LABEL, STATUS_LABEL, summarizeReadiness, type ReadinessStatus } from "@/lib/readiness";
import { readinessByFarm } from "@/server/analytics";
import { requireAdminPage } from "@/server/session";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Pregătire operațională", robots: { index: false, follow: false } };

const STATUS_TONE: Record<ReadinessStatus, string> = { pregatita: "bg-green-100 text-green-900", blocata: "bg-red-600 text-white", "in-pregatire": "bg-amber-100 text-amber-900", inactiva: "bg-slate-100 text-slate-600" };
const STATE_TONE = { indeplinit: "text-green-800", neindeplinit: "text-red-700 font-semibold", neverificat: "text-amber-700 font-semibold", neaplicabil: "text-slate-400" } as const;

/**
 * AD18 (pasul 7): pregătirea operațională a fiecărei gospodării, din dovezile ICA. Criteriile sunt versionate în cod
 * (Adminul nu le poate schimba); o condiție critică neîndeplinită sau neverificată blochează, oricât de mare e procentul.
 */
export default async function ReadinessPage({ searchParams }: PageProps<"/admin/pregatire">) {
  await requireAdminPage("admin.pregatire.citire", "/admin/pregatire");
  const sp = await searchParams;
  const all = await readinessByFarm();
  const counties = [...new Set(all.map((x) => x.farm.county).filter((c): c is string => Boolean(c)))].sort((a, b) => a.localeCompare(b, "ro"));
  const county = typeof sp.judet === "string" && counties.includes(sp.judet) ? sp.judet : "";
  const status = typeof sp.stare === "string" && sp.stare in STATUS_LABEL ? (sp.stare as ReadinessStatus) : "";
  const scoped = all.filter((x) => !county || x.farm.county === county);
  const sum = summarizeReadiness(scoped.map((x) => x.readiness));
  const rows = scoped.filter((x) => !status || x.readiness.status === status).sort((a, b) => b.readiness.blockers.length - a.readiness.blockers.length || a.readiness.percent - b.readiness.percent);
  // Intervențiile prioritare (AD18.022): fiecare blocaj critic, grupat pe criteriu.
  const priority = CRITERIA.filter((c) => c.critical).map((c) => ({ c, farms: scoped.filter((x) => x.readiness.blockers.some((b) => b.code === c.code)) })).filter((p) => p.farms.length);
  const link = (p: Record<string, string>) => `?${new URLSearchParams({ ...(county ? { judet: county } : {}), ...p })}`;
  return (
    <Container className="space-y-5 py-8">
      <h1 className="text-2xl font-semibold">Pregătire operațională</h1>
      <p className="text-sm text-slate-600">
        Criteriile pentru activarea și funcționarea unei gospodării, verificate din datele platformei. Metodologia: {READINESS_VERSION}.
        „Neverificat” = declarat, dar nevalidat; nu se socotește îndeplinit.
      </p>
      <form className="flex flex-wrap items-end gap-2 text-sm" data-readiness-filter>
        {status && <input type="hidden" name="stare" value={status} />}
        <label>Județul
          <select name="judet" defaultValue={county} className="ml-1 rounded-lg border border-slate-300 bg-white px-2 py-1">
            <option value="">Toate</option>
            {counties.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
        </label>
        <button className="rounded-lg bg-slate-900 px-3 py-1 text-white">Arată</button>
      </form>

      <section className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6" data-readiness-summary>
        <Link href={link({ stare: "pregatita" })} className="rounded-xl bg-white p-3 ring-1 ring-slate-200" data-count="pregatita"><span className="block text-xs text-slate-500">Pregătite</span><span className="text-xl font-semibold">{sum.pregatite}</span></Link>
        <Link href={link({ stare: "blocata" })} className="rounded-xl bg-white p-3 ring-1 ring-slate-200" data-count="blocata"><span className="block text-xs text-slate-500">Blocate</span><span className="text-xl font-semibold">{sum.blocate}</span></Link>
        <Link href={link({ stare: "in-pregatire" })} className="rounded-xl bg-white p-3 ring-1 ring-slate-200" data-count="in-pregatire"><span className="block text-xs text-slate-500">În pregătire</span><span className="text-xl font-semibold">{sum.inPregatire}</span></Link>
        <div className="rounded-xl bg-white p-3 ring-1 ring-slate-200" data-count="blocaje"><span className="block text-xs text-slate-500">Blocaje critice</span><span className="text-xl font-semibold">{sum.blocajeCritice}</span></div>
        <div className="rounded-xl bg-white p-3 ring-1 ring-slate-200" data-count="neverificate"><span className="block text-xs text-slate-500">Condiții neverificate</span><span className="text-xl font-semibold">{sum.neverificate}</span></div>
        <div className="rounded-xl bg-white p-3 ring-1 ring-slate-200" data-count="grad"><span className="block text-xs text-slate-500">Gradul general</span><span className="text-xl font-semibold">{sum.grad}%</span></div>
      </section>

      {priority.length > 0 && (
        <section className="rounded-xl bg-red-50 p-4 ring-1 ring-red-200" data-priority>
          <h2 className="font-semibold text-red-900">Intervenții prioritare</h2>
          <ul className="mt-2 space-y-1 text-sm">
            {priority.map(({ c, farms }) => (
              <li key={c.code} data-priority-criterion={c.code}>
                <strong>{c.code} {c.label}</strong> — {farms.length} gospodării · se rezolvă din: {c.fix}
                <span className="block text-xs text-red-900">{farms.slice(0, 8).map((x) => x.farm.name).join(", ")}{farms.length > 8 ? ` și încă ${farms.length - 8}` : ""}</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="space-y-2">
        <h2 className="font-semibold">Gospodăriile ({rows.length}){status && <> · {STATUS_LABEL[status]} <Link href={link({})} className="text-sm font-normal underline">toate</Link></>}</h2>
        {rows.map(({ farm, readiness }) => (
          <details key={farm.slug} className="rounded-xl bg-white p-3 text-sm ring-1 ring-slate-200" data-readiness-farm={farm.slug} data-status={readiness.status} data-percent={readiness.percent}>
            <summary className="flex cursor-pointer flex-wrap items-center justify-between gap-2">
              <span className="font-medium">{farm.name} <span className="text-xs text-slate-500">{farm.county}</span></span>
              <span className="flex items-center gap-2">
                <span className="text-xs">{readiness.percent}%</span>
                <span className={`rounded-full px-2 py-0.5 text-xs ${STATUS_TONE[readiness.status]}`}>{STATUS_LABEL[readiness.status]}</span>
              </span>
            </summary>
            <ul className="mt-2 divide-y divide-slate-100">
              {readiness.results.map(({ criterion: c, state }) => (
                <li key={c.code} className="flex flex-wrap justify-between gap-2 py-1" data-criterion={c.code} data-state={state}>
                  <span>{c.code} · {c.label}{c.critical && <span className="ml-1 rounded bg-slate-900 px-1 text-[10px] text-white">critic</span>}</span>
                  <span className={STATE_TONE[state]}>{STATE_LABEL[state]}{state !== "indeplinit" && state !== "neaplicabil" ? ` → ${c.fix}` : ""}</span>
                </li>
              ))}
            </ul>
            <Link href={`/admin/gospodarii/${farm.slug}`} className="mt-2 inline-block underline">Fișa gospodăriei</Link>
          </details>
        ))}
        {!rows.length && <p className="text-sm text-slate-500">Nicio gospodărie în acest filtru.</p>}
      </section>
    </Container>
  );
}
