import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { INCIDENT_CATEGORIES, SEVERITY_LABEL } from "@/lib/incidents";
import { todayRo } from "@/lib/today-ro";
import { farmRepository } from "@/server/repositories/catalog";
import { SOURCE_LABEL, incidentRegister } from "@/server/incidents";
import { adminCapsFor, requireAdminPage } from "@/server/session";
import { reportIncidentAdminAction } from "./actions";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Incidente și restricții", robots: { index: false, follow: false } };

const input = "mt-1 w-full rounded-lg border border-slate-300 bg-white px-2 py-1.5 text-sm font-normal";
const SEV_TONE = { critica: "bg-red-600 text-white", majora: "bg-amber-100 text-amber-900", minora: "bg-slate-100 text-slate-700" } as const;

/**
 * AD12 + AD10: registrul central (incidentele gospodăriilor, sesizările, echipamentele, livrările) și restricțiile
 * sanitar-veterinare. Fiecare rând duce în fluxul în care se tratează.
 */
export default async function IncidentsPage({ searchParams }: PageProps<"/admin/incidente">) {
  const user = await requireAdminPage("admin.incidente.citire", "/admin/incidente");
  const caps = adminCapsFor(user);
  const sp = await searchParams;
  const source = typeof sp.sursa === "string" && sp.sursa in SOURCE_LABEL ? sp.sursa : "";
  const all = typeof sp.toate === "string";
  const today = todayRo();
  const [rows, farms] = await Promise.all([incidentRegister(), farmRepository.listAll()]);
  const farmName = new Map(farms.map((f) => [f.slug, f.name]));
  const shown = rows.filter((r) => (all || r.open) && (!source || r.source === source));
  return (
    <Container className="space-y-6 py-8">
      <h1 className="text-2xl font-semibold">Incidente și restricții</h1>
      <nav className="flex gap-4 text-sm" aria-label="Secțiuni">
        <span className="font-semibold underline">Registrul central ({rows.filter((r) => r.open).length} deschise)</span>
        {caps.has("admin.sanitar.citire") && <Link href="/admin/incidente/restrictii" className="underline" data-tab-restrictii>Restricții sanitar-veterinare</Link>}
      </nav>
      {typeof sp.eroare === "string" && <p role="status" className="rounded-lg bg-red-50 p-3 text-sm font-medium text-red-800" data-error>{sp.eroare}</p>}
      {typeof sp.ok === "string" && <p role="status" className="rounded-lg bg-green-50 p-3 text-sm font-medium text-green-900">{sp.ok}</p>}

      <>
          <nav className="flex flex-wrap gap-3 text-sm" aria-label="Filtre">
            <a href={`?${all ? "toate=1" : ""}`} className={!source ? "font-semibold underline" : "underline"}>Toate sursele</a>
            {Object.entries(SOURCE_LABEL).map(([k, l]) => <a key={k} href={`?sursa=${k}${all ? "&toate=1" : ""}`} className={k === source ? "font-semibold underline" : "underline"}>{l}</a>)}
            <span className="text-slate-400">|</span>
            <a href={`?${source ? `sursa=${source}&` : ""}${all ? "" : "toate=1"}`} className="underline">{all ? "Doar deschise" : "Include închise"}</a>
          </nav>
          <ul className="space-y-2">
            {shown.map((r) => (
              <li key={`${r.source}-${r.id}`} className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-white p-3 ring-1 ring-slate-200" data-register-row={r.id} data-source={r.source}>
                <div className="min-w-0">
                  <p className="text-xs text-slate-500">{SOURCE_LABEL[r.source]} · {new Date(r.at).toLocaleDateString("ro-RO")} · {r.farmSlug ? (farmName.get(r.farmSlug) ?? r.farmSlug) : "—"}{r.lotCode ? ` · lotul ${r.lotCode}` : ""} · {r.status}</p>
                  <p className="font-medium">{r.title}</p>
                </div>
                <span className="flex items-center gap-2">
                  <span className={`rounded-full px-2 py-0.5 text-xs ${SEV_TONE[r.severity]}`}>{SEVERITY_LABEL[r.severity]}</span>
                  <a href={r.href} className="rounded-lg bg-slate-900 px-3 py-1 text-sm text-white">Deschide</a>
                </span>
              </li>
            ))}
            {!shown.length && <li className="text-sm text-slate-500">Niciun incident în acest filtru.</li>}
          </ul>
          {caps.has("admin.incidente.scriere") && (
            <section id="nou" className="scroll-mt-6 rounded-xl bg-white p-4 ring-1 ring-slate-200">
              <h2 className="font-semibold">Înregistrează un incident</h2>
              <form action={reportIncidentAdminAction} className="mt-3 grid gap-3 sm:grid-cols-2" data-report-form>
                <label className="text-sm font-medium">Gospodăria
                  <select name="farmSlug" required className={input} defaultValue="">
                    <option value="" disabled>—</option>
                    {farms.map((f) => <option key={f.slug} value={f.slug}>{f.name}</option>)}
                  </select>
                </label>
                <label className="text-sm font-medium">Lotul (opțional)<input name="lotCode" className={input} /></label>
                <label className="text-sm font-medium">Categoria
                  <select name="category" className={input} defaultValue="mortalitate">{Object.entries(INCIDENT_CATEGORIES).map(([k, l]) => <option key={k} value={k}>{l}</option>)}</select>
                </label>
                <label className="text-sm font-medium">Gravitatea
                  <select name="severity" className={input} defaultValue="majora">{Object.entries(SEVERITY_LABEL).map(([k, l]) => <option key={k} value={k}>{l}</option>)}</select>
                </label>
                <label className="text-sm font-medium">Țarcul (opțional)<input name="pen" inputMode="numeric" className={input} /></label>
                <label className="text-sm font-medium">Data<input name="occurredOn" type="date" required defaultValue={today} className={input} /></label>
                <label className="text-sm font-medium sm:col-span-2">Titlul<input name="title" required maxLength={140} className={input} /></label>
                <label className="text-sm font-medium sm:col-span-2">Ce s-a întâmplat<textarea name="description" required rows={3} className={input} /></label>
                <p className="text-xs text-slate-500 sm:col-span-2">Suspiciunea de boală pune automat, preventiv, restricția „suspiciune de boală” pe lot (sau pe gospodărie).</p>
                <div className="sm:col-span-2"><button className="rounded-lg bg-slate-900 px-4 py-2 text-white">Înregistrează</button></div>
              </form>
            </section>
          )}
      </>
    </Container>
  );
}
