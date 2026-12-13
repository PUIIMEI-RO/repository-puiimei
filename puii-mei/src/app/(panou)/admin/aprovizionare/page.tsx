import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { fmtKg } from "@/lib/feed-supply";
import { LINE_KINDS, LOSS_KINDS, PAYMENT_RULE, PO_STATUS_LABEL, fmtLei, isOverduePo, nonconformities, summarizePos, type PurchaseOrder } from "@/lib/procurement";
import { todayRo } from "@/lib/today-ro";
import { farmRepository, lotRepository } from "@/server/repositories/catalog";
import { currentSchema } from "@/server/feed-supply";
import { allPos, allSuppliers, feedStock } from "@/server/procurement";
import { adminCapsFor, requireAdminPage } from "@/server/session";
import { createPoAction } from "./actions";
import { allSupplyMoves } from "@/server/supplies";
import { SUPPLY_ITEMS, SUPPLY_LOSS_KINDS, supplyStock } from "@/lib/supplies";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Aprovizionare", robots: { index: false, follow: false } };

const input = "mt-1 w-full rounded-lg border border-slate-300 bg-white px-2 py-1.5 text-sm font-normal";

const FILTERS: Record<string, { label: string; match: (p: PurchaseOrder, today: string) => boolean }> = {
  planificate: { label: "Planificate", match: (p) => p.status === "ciorna" || p.status === "aprobata" },
  confirmate: { label: "Confirmate", match: (p) => p.status === "confirmata" },
  transport: { label: "În transport", match: (p) => p.status === "in-transport" },
  receptionate: { label: "Recepționate", match: (p) => p.status === "receptionata" },
  restante: { label: "Restante", match: (p, t) => isOverduePo(p, t) },
  neconforme: { label: "Cu neconformități", match: (p) => nonconformities(p).length > 0 },
};

/**
 * AD09 + ML08: situația centralizată a aprovizionării — comenzile gospodăriilor (cumpărătorul e mereu gospodăria),
 * stocul live de furaje pe lot și pierderile pe motiv. Compania administrează comenzile pe mandat.
 */
export default async function ProcurementPage({ searchParams }: PageProps<"/admin/aprovizionare">) {
  const user = await requireAdminPage("admin.aprovizionare.citire", "/admin/aprovizionare");
  const caps = adminCapsFor(user);
  const sp = await searchParams;
  const today = todayRo();
  const [pos, suppliers, farms, lots, schema, stock] = await Promise.all([allPos(), allSuppliers(), farmRepository.listAll(), lotRepository.list({ all: true }), currentSchema(), feedStock()]);
  const supplyMoves = await allSupplyMoves();
  const supplyFarms = [...new Set(supplyMoves.map((m) => m.farmSlug))].map((slug) => ({ slug, rows: supplyStock(supplyMoves.filter((m) => m.farmSlug === slug)) }));
  const farmName = new Map(farms.map((f) => [f.slug, f.name]));
  const filter = typeof sp.stare === "string" && sp.stare in FILTERS ? sp.stare : "";
  const shown = pos.filter((p) => (filter ? FILTERS[filter].match(p, today) : p.status !== "anulata" && p.status !== "receptionata"));
  const sum = summarizePos(pos, today);
  const counts: Record<string, number> = { planificate: sum.planificate, confirmate: sum.confirmate, transport: sum.inTransport, receptionate: sum.receptionate, restante: sum.restante, neconforme: sum.neconforme };
  const openLots = lots.filter((l) => !l.closed || stock.some((s) => s.lotCode === l.code));
  const losses = stock.flatMap((s) => Object.entries(s.losses).map(([k, g]) => ({ ...s, kind: k, grams: g ?? 0 })));
  return (
    <Container className="space-y-6 py-8">
      <h1 className="text-2xl font-semibold">Aprovizionare</h1>
      <nav className="flex flex-wrap gap-4 text-sm" aria-label="Secțiuni">
        <span className="font-semibold underline">Comenzi și stoc</span>
        <Link href="/admin/aprovizionare/furnizori" className="underline">Furnizori ({suppliers.length})</Link>
        <Link href="/admin/furaje" className="underline">Furaje pe țarc și spații</Link>
      </nav>
      <p className="rounded-lg bg-amber-50 p-3 text-sm text-amber-950">{PAYMENT_RULE} Compania pregătește și urmărește comenzile pe bază de contract și mandat.</p>
      {typeof sp.eroare === "string" && <p role="status" className="rounded-lg bg-red-50 p-3 text-sm font-medium text-red-800" data-error>{sp.eroare}</p>}
      {typeof sp.ok === "string" && <p role="status" className="rounded-lg bg-green-50 p-3 text-sm font-medium text-green-900">{sp.ok}</p>}

      <section className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-7" data-po-summary>
        {Object.entries(FILTERS).map(([k, f]) => (
          <Link key={k} href={`?stare=${k}`} className={`rounded-xl bg-white p-3 ring-1 ${filter === k ? "ring-slate-900" : "ring-slate-200"}`} data-count={k}>
            <span className="block text-xs text-slate-500">{f.label}</span>
            <span className="text-xl font-semibold">{counts[k]}</span>
          </Link>
        ))}
        <div className="rounded-xl bg-white p-3 ring-1 ring-slate-200"><span className="block text-xs text-slate-500">Valoare estimată</span><span className="text-sm font-semibold">{fmtLei(sum.estimatBani)}</span></div>
      </section>

      <section className="space-y-2">
        <h2 className="font-semibold">{filter ? FILTERS[filter].label : "Comenzi în curs"} {filter && <Link href="?" className="text-sm font-normal underline">toate în curs</Link>}</h2>
        <ul className="space-y-2">
          {shown.map((p) => (
            <li key={p.id} className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-white p-3 text-sm ring-1 ring-slate-200" data-po-row={p.number}>
              <span>
                <strong>{p.number}</strong> · {farmName.get(p.farmSlug) ?? p.farmSlug} · {p.supplierName} · livrare {p.expectedOn} · {PO_STATUS_LABEL[p.status]}
                {isOverduePo(p, today) && <span className="ml-1 rounded bg-red-600 px-1.5 text-xs text-white">restantă</span>}
                {nonconformities(p).length > 0 && <span className="ml-1 rounded bg-amber-200 px-1.5 text-xs">neconformitate</span>}
              </span>
              <Link href={`/admin/aprovizionare/${p.id}`} className="rounded-lg bg-slate-900 px-3 py-1 text-white">Deschide</Link>
            </li>
          ))}
          {!shown.length && <li className="text-sm text-slate-500">Nicio comandă în acest filtru.</li>}
        </ul>
      </section>

      <section className="rounded-xl bg-white p-4 ring-1 ring-slate-200" data-feed-stock>
        <h2 className="font-semibold">Stocul de furaje, pe lot</h2>
        <p className="text-xs text-slate-500">Stoc = primit − consumat − pierdut. Necesarul e integral, pentru tot ciclul.</p>
        <table className="mt-2 w-full text-left text-sm">
          <thead className="text-xs text-slate-500"><tr><th>Gospodăria · lotul</th><th>Necesar</th><th>Primit</th><th>Consumat</th><th>Pierdut</th><th>Stoc</th></tr></thead>
          <tbody>
            {stock.map((s) => (
              <tr key={s.lotCode} data-stock-lot={s.lotCode}>
                <td>{farmName.get(s.farmSlug) ?? s.farmSlug} · {s.lotCode}</td>
                <td>{fmtKg(s.requiredGrams)}</td>
                <td>{fmtKg(s.receivedGrams)}</td>
                <td>{fmtKg(s.consumedGrams)}</td>
                <td>{fmtKg(s.lostGrams)}</td>
                <td className="font-semibold" data-stock>{fmtKg(s.stockGrams)}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {!stock.length && <p className="text-sm text-slate-500">Niciun lot în pregătire sau în creștere.</p>}
      </section>

      <section className="rounded-xl bg-white p-4 ring-1 ring-slate-200" data-admin-supply-stock>
        <h2 className="font-semibold">Pui, așternut și materiale, pe gospodărie</h2>
        <table className="mt-2 w-full text-sm">
          <thead><tr className="text-left text-xs text-slate-500"><th>Gospodăria</th>{Object.values(SUPPLY_ITEMS).map((v) => <th key={v.label}>{v.label} (stoc / pierdut)</th>)}</tr></thead>
          <tbody>
            {supplyFarms.map((f) => (
              <tr key={f.slug} data-supply-farm={f.slug}>
                <td>{farmName.get(f.slug) ?? f.slug}</td>
                {f.rows.map((r) => <td key={r.item} data-supply={r.item} data-stock={r.stock} title={Object.entries(r.losses).map(([k, q]) => `${SUPPLY_LOSS_KINDS[k as keyof typeof SUPPLY_LOSS_KINDS]}: ${q}`).join("; ")}>{r.stock} / {r.lost} {SUPPLY_ITEMS[r.item].unit}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
        {!supplyFarms.length && <p className="text-sm text-slate-500">Nicio recepție de pui, așternut sau materiale încă.</p>}
      </section>

      <section className="rounded-xl bg-white p-4 ring-1 ring-slate-200" data-feed-losses>
        <h2 className="font-semibold">Pierderi de furaj (furaje aruncate)</h2>
        <ul className="mt-2 space-y-1 text-sm">
          {losses.map((l) => <li key={`${l.lotCode}-${l.kind}`} data-loss={l.kind}>{farmName.get(l.farmSlug) ?? l.farmSlug} · {l.lotCode}: {fmtKg(l.grams)} — {l.kind in LOSS_KINDS ? LOSS_KINDS[l.kind as keyof typeof LOSS_KINDS] : "motiv nespecificat"}</li>)}
          {!losses.length && <li className="text-slate-500">Nicio pierdere notată.</li>}
        </ul>
      </section>

      {caps.has("admin.aprovizionare.scriere") && (
        <section id="noua" className="scroll-mt-6 rounded-xl bg-white p-4 ring-1 ring-slate-200">
          <h2 className="font-semibold">Pregătește o comandă pentru o gospodărie</h2>
          <p className="text-xs text-slate-500">Comanda rămâne ciornă până o aprobă gospodăria; pleacă la furnizor pe numele entității gospodăriei.</p>
          <form action={createPoAction} className="mt-3 grid gap-3 sm:grid-cols-2" data-po-form>
            <label className="text-sm font-medium">Gospodăria
              <select name="farmSlug" required className={input} defaultValue="">
                <option value="" disabled>—</option>
                {farms.map((f) => <option key={f.slug} value={f.slug}>{f.name}</option>)}
              </select>
            </label>
            <label className="text-sm font-medium">Lotul (obligatoriu pentru furaje)
              <select name="lotCode" className={input} defaultValue="">
                <option value="">—</option>
                {openLots.map((l) => <option key={l.code} value={l.code}>{l.code} · {farmName.get(l.farmSlug) ?? l.farmSlug}</option>)}
              </select>
            </label>
            <label className="text-sm font-medium">Furnizorul
              <select name="supplierId" required className={input} defaultValue="">
                <option value="" disabled>—</option>
                {suppliers.filter((x) => x.active).map((x) => <option key={x.id} value={x.id}>{x.code} · {x.name}</option>)}
              </select>
            </label>
            <label className="text-sm font-medium">Livrare estimată<input name="expectedOn" type="date" required className={input} /></label>
            <fieldset className="space-y-2 sm:col-span-2">
              <legend className="text-sm font-medium">Liniile (completează doar ce comanzi)</legend>
              {[0, 1, 2, 3].map((i) => (
                <div key={i} className="grid gap-2 sm:grid-cols-[auto_auto_1fr_auto_auto]" data-po-line-input={i}>
                  <select name={`line-${i}-kind`} aria-label="Tipul" className={input} defaultValue="furaje">{Object.entries(LINE_KINDS).map(([k, l]) => <option key={k} value={k}>{l}</option>)}</select>
                  <select name={`line-${i}-phase`} aria-label="Faza" className={input} defaultValue={schema.phases[i % schema.phases.length]?.key}>{schema.phases.map((p) => <option key={p.key} value={p.key}>{p.label}</option>)}</select>
                  <input name={`line-${i}-desc`} aria-label="Descrierea" placeholder="Descriere (ex. furaj starter granulat)" className={input} />
                  <input name={`line-${i}-qty`} aria-label="Cantitatea" inputMode="decimal" placeholder="kg / buc" className={`${input} sm:w-24`} />
                  <input name={`line-${i}-price`} aria-label="Preț unitar estimat (lei)" inputMode="decimal" placeholder="lei / unit." className={`${input} sm:w-24`} />
                </div>
              ))}
            </fieldset>
            <label className="text-sm font-medium sm:col-span-2">Observații<textarea name="note" rows={2} className={input} /></label>
            <div className="sm:col-span-2"><button className="rounded-lg bg-slate-900 px-4 py-2 text-white">Pregătește comanda</button></div>
          </form>
        </section>
      )}
    </Container>
  );
}
