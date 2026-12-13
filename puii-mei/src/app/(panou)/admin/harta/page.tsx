import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { RealMap, type MapMarker } from "@/components/maps/RealMap";
import { LAYERS, POSITION_LABEL, TONE_COLOR, TONE_LABEL, TONE_ORDER, farmMapState, type MapLayer } from "@/lib/admin-map";
import { adminMapFarms } from "@/server/admin-map";
import { requireAdminPage } from "@/server/session";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Harta operațională", robots: { index: false, follow: false } };

/**
 * AD01.A + AD15 (pasul 6): harta reală a rețelei, din datele gospodăriilor — starea fiecăreia (restricții, incidente,
 * restanțe, producție), pe straturi și pe județe. Sub hartă, aceeași listă (accesibilă, cu motivele și calitatea
 * poziției), ca nimic să nu depindă doar de culoare.
 */
export default async function AdminMapPage({ searchParams }: PageProps<"/admin/harta">) {
  await requireAdminPage("admin.comanda.citire", "/admin/harta");
  const sp = await searchParams;
  const layer: MapLayer = typeof sp.strat === "string" && sp.strat in LAYERS ? (sp.strat as MapLayer) : "stare";
  const all = await adminMapFarms();
  const counties = [...new Set(all.map((f) => f.county).filter((c): c is string => Boolean(c)))].sort((a, b) => a.localeCompare(b, "ro"));
  const county = typeof sp.judet === "string" && counties.includes(sp.judet) ? sp.judet : "";
  const rows = all
    .filter((f) => !county || f.county === county)
    .map((f) => ({ ...f, state: farmMapState(f.signals, layer) }))
    .filter((f) => f.state.visible)
    .sort((a, b) => TONE_ORDER.indexOf(a.state.tone) - TONE_ORDER.indexOf(b.state.tone) || a.name.localeCompare(b.name, "ro"));
  const markers: MapMarker[] = rows
    .filter((f) => f.point)
    .map((f) => ({ lat: f.point!.lat, lng: f.point!.lng, color: TONE_COLOR[f.state.tone], badge: f.state.badge, label: `${f.name} · ${f.place}${f.state.reasons.length ? ` — ${f.state.reasons.join("; ")}` : ""}`, href: `/admin/gospodarii/${f.slug}` }));
  const count = (t: string) => rows.filter((r) => r.state.tone === t).length;
  const noPosition = rows.filter((r) => r.position === "lipsa" || r.position === "judet");
  return (
    <Container className="space-y-5 py-8">
      <h1 className="text-2xl font-semibold">Harta operațională</h1>
      <p className="text-sm text-slate-600">Din datele reale ale gospodăriilor. Punctul arată gospodăria, nu adresa clienților; cifra de pe punct depinde de strat.</p>
      <nav className="flex flex-wrap gap-2 text-sm" aria-label="Straturi">
        {Object.entries(LAYERS).map(([k, l]) => (
          <Link key={k} href={`?${new URLSearchParams({ ...(k !== "stare" ? { strat: k } : {}), ...(county ? { judet: county } : {}) })}`} className={`rounded-full px-3 py-1 ring-1 ${k === layer ? "bg-slate-900 text-white ring-slate-900" : "bg-white ring-slate-300"}`} data-layer={k} aria-current={k === layer ? "page" : undefined}>{l}</Link>
        ))}
      </nav>
      <form className="flex flex-wrap items-end gap-2 text-sm" data-county-filter>
        {layer !== "stare" && <input type="hidden" name="strat" value={layer} />}
        <label>Județul
          <select name="judet" defaultValue={county} className="ml-1 rounded-lg border border-slate-300 bg-white px-2 py-1">
            <option value="">Toate</option>
            {counties.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
        </label>
        <button className="rounded-lg bg-slate-900 px-3 py-1 text-white">Arată</button>
      </form>

      <RealMap markers={markers} height="h-[28rem]" label={`Harta operațională: ${LAYERS[layer]}`} />

      <ul className="flex flex-wrap gap-3 text-xs" aria-label="Legenda" data-legend>
        {TONE_ORDER.map((t) => (
          <li key={t} className="flex items-center gap-1" data-legend-tone={t}>
            <span className="inline-block h-3 w-3 rounded-full" style={{ background: TONE_COLOR[t] }} />
            {TONE_LABEL[t]} ({count(t)})
          </li>
        ))}
      </ul>

      <section>
        <h2 className="font-semibold">{LAYERS[layer]}: {rows.length} gospodării{county ? ` în ${county}` : ""}</h2>
        <ul className="mt-2 space-y-2">
          {rows.map((f) => (
            <li key={f.slug} className="flex flex-wrap items-start justify-between gap-2 rounded-xl bg-white p-3 text-sm ring-1 ring-slate-200" data-map-farm={f.slug} data-tone={f.state.tone} data-position={f.position}>
              <div className="min-w-0">
                <p className="flex items-center gap-2 font-medium">
                  <span className="inline-block h-3 w-3 shrink-0 rounded-full" style={{ background: TONE_COLOR[f.state.tone] }} aria-hidden />
                  {f.name}
                  {f.state.badge && <span className="rounded-full bg-slate-100 px-2 text-xs" data-badge>{f.state.badge}</span>}
                </p>
                <p className="text-xs text-slate-500">{f.place || "—"} · {POSITION_LABEL[f.position]}</p>
                {f.state.reasons.length > 0 && <p className="text-slate-700" data-reasons>{f.state.reasons.join(" · ")}</p>}
              </div>
              <Link href={`/admin/gospodarii/${f.slug}`} className="rounded-lg bg-slate-900 px-3 py-1 text-white">Fișa</Link>
            </li>
          ))}
          {!rows.length && <li className="text-sm text-slate-500" data-map-empty>Nicio gospodărie pe acest strat{county ? ` în ${county}` : ""}.</li>}
        </ul>
      </section>

      {noPosition.length > 0 && (
        <section className="rounded-xl bg-amber-50 p-3 text-sm text-amber-950" data-no-position>
          <h2 className="font-semibold">Poziții de completat ({noPosition.length})</h2>
          <p>Aceste gospodării apar doar aproximativ (reședința județului) sau deloc. Poziția exactă vine din planul măsurat aprobat (fișa gospodăriei); până atunci, localitatea trebuie scrisă corect.</p>
          <p className="mt-1">{noPosition.map((f) => <Link key={f.slug} href={`/admin/gospodarii/${f.slug}`} className="mr-2 underline">{f.name}</Link>)}</p>
        </section>
      )}
    </Container>
  );
}
