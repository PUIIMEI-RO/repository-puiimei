import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { LotFeedPanel, StorageLine } from "@/components/feed/LotFeedPanel";
import { fmtKg, startCheck } from "@/lib/feed-supply";
import { LOSS_KINDS } from "@/lib/procurement";
import { lotStatus } from "@/lib/lots";
import { farmRepository, lotRepository } from "@/server/repositories/catalog";
import { lotFeedView, storageOf } from "@/server/feed-supply";
import { requireUser } from "@/server/session";
import { PoView } from "@/components/procurement/PoView";
import { lotPens } from "@/lib/growth";
import { posOfFarm } from "@/server/procurement";
import { movePoFarmerAction, movementAction, paidPoFarmerAction, receivePoFarmerAction, receptionAction, storageAction, supplyOutflowAction } from "./actions";
import { farmSupplyStock, supplyMovesOf } from "@/server/supplies";
import { SUPPLY_ITEMS, SUPPLY_LOSS_KINDS, SUPPLY_MOVE_LABEL } from "@/lib/supplies";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Furaje", robots: { index: false, follow: false } };

const input = "rounded-lg border border-slate-300 px-2 py-1";

/** CP-PROD-APR · GL-APR-001: furajele pe țarc — necesar, recepție integrală, consum / pierderi, spațiul de depozitare. */
export default async function FeedPage({ searchParams }: PageProps<"/cont/gospodar/furaje">) {
  const user = await requireUser(["gospodar"], "/cont/gospodar/furaje");
  const sp = await searchParams;
  const farm = user.farmSlug ? await farmRepository.bySlug(user.farmSlug, { includeInactive: true }) : null;
  if (!farm) return <Container className="py-8"><p>Contul nu e legat de o gospodărie.</p></Container>;
  const lots = (await lotRepository.byFarm(farm.slug, { all: true })).filter((l) => ["precomenzi-deschise", "in-crestere"].includes(lotStatus(l)) || (l.closed && lotStatus(l) !== "livrat"));
  const views = await Promise.all(lots.map(async (l) => ({ lot: l, view: await lotFeedView(l) })));
  const [storage, pos, supplies, supplyMoves] = await Promise.all([storageOf(farm.slug), posOfFarm(farm.slug), farmSupplyStock(farm.slug), supplyMovesOf(farm.slug)]);
  const openPos = pos.filter((p) => p.status !== "anulata" && (p.status !== "receptionata" || !p.paidByFarm));
  const pensOf = new Map(lots.map((l) => [l.code, Array.from({ length: lotPens(l) }, (_, i) => i + 1)]));
  return (
    <Container className="space-y-6 py-8">
      <h1 className="text-2xl font-semibold">Furaje</h1>
      <p className="text-sm text-slate-600">
        Furajele pentru tot ciclul se aduc integral, pe fiecare țarc, înainte ca țarcul să pornească. Cantitatea = puii confirmați × necesarul pe pui din
        schemă, fără rezervă în plus. Consumul și pierderile se notează separat. Depozitele temporare sunt doar pentru furaje.
      </p>
      {typeof sp.eroare === "string" && <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm font-medium text-red-800">{sp.eroare}</p>}
      {typeof sp.ok === "string" && <p role="status" className="rounded-lg bg-green-50 p-3 text-sm font-medium text-green-900">{sp.ok}</p>}

      <section id="comenzi" className="scroll-mt-6 space-y-3" data-farm-pos>
        <h2 className="font-semibold">Comenzile de aprovizionare ale gospodăriei</h2>
        <p className="text-sm text-slate-600">
          Compania vă pregătește comenzile pe baza mandatului; dumneavoastră le aprobați, fiindcă gospodăria cumpără. Furnizorul facturează
          gospodăriei, iar plata se face din contul gospodăriei, direct furnizorului. La sosire, recepționați pe comandă: furajele intră direct în
          stocul țarcului.
        </p>
        {openPos.map((p) => <PoView key={p.id} po={p} role="gospodar" pens={p.lotCode ? (pensOf.get(p.lotCode) ?? []) : []} actions={{ move: movePoFarmerAction, receive: receivePoFarmerAction, paid: paidPoFarmerAction }} />)}
        {!openPos.length && <p className="text-sm text-slate-500" data-no-pos>Nicio comandă în curs.</p>}
      </section>

      <section id="stoc" className="scroll-mt-6 rounded-xl bg-white p-4 ring-1 ring-slate-200" data-supply-stock>
        <h2 className="font-semibold">Pui, așternut și materiale</h2>
        <p className="text-sm text-slate-600">Intră în stoc la recepția comenzii. Când le folosiți (sau se pierd), notați aici; stocul nu poate scădea sub zero.</p>
        <table className="mt-2 w-full text-sm">
          <thead><tr className="text-left text-xs text-slate-500"><th>Articol</th><th>Intrat</th><th>Folosit</th><th>Pierdut</th><th>În stoc</th></tr></thead>
          <tbody>
            {supplies.map((s) => (
              <tr key={s.item} data-supply={s.item} data-stock={s.stock}>
                <td>{SUPPLY_ITEMS[s.item].label}</td><td>{s.received} {SUPPLY_ITEMS[s.item].unit}</td><td>{s.used}</td><td>{s.lost}</td><td className="font-semibold">{s.stock} {SUPPLY_ITEMS[s.item].unit}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <form action={supplyOutflowAction} className="mt-3 flex flex-wrap items-end gap-2 text-sm" data-supply-form>
          <label>Articol<select name="item" className={`${input} ml-1`}>{Object.entries(SUPPLY_ITEMS).map(([k, v]) => <option key={k} value={k}>{v.label}</option>)}</select></label>
          <label>Ce<select name="kind" className={`${input} ml-1`}><option value="folosire">Folosire</option><option value="pierdere">Pierdere</option></select></label>
          <label>Cantitate<input name="quantity" inputMode="decimal" required className={`${input} ml-1 w-20`} /></label>
          <label>Motivul pierderii<select name="lossKind" className={`${input} ml-1`} defaultValue=""><option value="">—</option>{Object.entries(SUPPLY_LOSS_KINDS).map(([k, l]) => <option key={k} value={k}>{l}</option>)}</select></label>
          <label>Lotul<select name="lotCode" className={`${input} ml-1`} defaultValue=""><option value="">—</option>{lots.map((l) => <option key={l.code} value={l.code}>{l.code}</option>)}</select></label>
          <input name="note" placeholder="Observații (opțional)" className={input} />
          <button className="rounded-lg bg-slate-900 px-3 py-1.5 text-white">Notează</button>
        </form>
        {supplyMoves.length > 0 && (
          <details className="mt-3 text-sm">
            <summary className="cursor-pointer text-slate-600">Ultimele mișcări</summary>
            <ul className="mt-1 space-y-1">
              {supplyMoves.slice(0, 20).map((m) => (
                <li key={m.id} data-supply-move={m.kind}>{new Date(m.at).toLocaleDateString("ro-RO", { timeZone: "Europe/Bucharest" })} · {SUPPLY_ITEMS[m.item].label}: {SUPPLY_MOVE_LABEL[m.kind].toLowerCase()} {m.quantity} {SUPPLY_ITEMS[m.item].unit}{m.poNumber ? ` · ${m.poNumber}` : ""}{m.lossKind ? ` · ${SUPPLY_LOSS_KINDS[m.lossKind]}` : ""}{m.note ? ` · ${m.note}` : ""}</li>
              ))}
            </ul>
          </details>
        )}
      </section>

      <section className="rounded-xl bg-white p-4 ring-1 ring-slate-200" data-feed-storage>
        <h2 className="font-semibold">Spațiul de depozitare</h2>
        <form action={storageAction} className="mt-2 flex flex-wrap items-end gap-2 text-sm">
          <label>Capacitate (kg)<input name="kg" inputMode="decimal" defaultValue={storage?.declaredKg ?? ""} required className={`${input} ml-1 w-28`} /></label>
          <label className="flex items-center gap-1"><input type="checkbox" name="shared" defaultChecked={storage?.shared} /> Spațiu comun cu alte loturi</label>
          <input name="note" placeholder="Observații (opțional)" defaultValue={storage?.note ?? ""} className={input} />
          <button className="rounded-lg bg-slate-900 px-3 py-1.5 text-white">Declară</button>
        </form>
        <p className="mt-1 text-xs text-slate-500">După declarare, managerul sau Adminul verifică spațiul în teren.</p>
      </section>

      {views.length === 0 && <p className="text-sm text-slate-500">Niciun lot în pregătire sau în creștere.</p>}
      {views.map(({ lot, view }) => {
        const checks = new Map(view.pens.map((p) => [p.pen, startCheck({ schema: view.schema, pen: p, lotRequirementGrams: view.lotRequirementGrams, storage: view.storage ?? null, exception: view.exceptions.filter((e) => e.pen === p.pen).at(-1) })]));
        return (
          <section key={lot.code} className="space-y-3 rounded-xl bg-white p-4 ring-1 ring-slate-200" data-feed-lot={lot.code}>
            <h2 className="font-semibold">Lotul {lot.code} · necesar integral {fmtKg(view.lotRequirementGrams)}</h2>
            <p className="text-xs text-slate-500">Schema {view.schema.id} · {view.schema.version} · {view.schema.status}{view.schema.status !== "aprobată" ? " — până la aprobare, pornirea doar avertizează" : ""}</p>
            <StorageLine storage={view.storage ?? null} requirementGrams={view.lotRequirementGrams} />
            <LotFeedPanel schema={view.schema} pens={view.pens} checks={checks} />
            <details>
              <summary className="cursor-pointer text-sm font-semibold underline">Recepție furaje</summary>
              <form action={receptionAction} className="mt-2 grid gap-2 text-sm sm:grid-cols-3" data-reception-form>
                <input type="hidden" name="lotCode" value={lot.code} />
                <label>Țarc<select name="pen" className={`${input} ml-1`}>{view.pens.map((p) => <option key={p.pen} value={p.pen}>{p.pen}</option>)}</select></label>
                <label>Faza<select name="phase" className={`${input} ml-1`}>{view.schema.phases.map((p) => <option key={p.key} value={p.key}>{p.label}</option>)}</select></label>
                <label>Kg<input name="kg" inputMode="decimal" required className={`${input} ml-1 w-24`} /></label>
                <input name="feedLot" placeholder="Lotul de furaj (de pe sac / aviz)" required className={input} />
                <input name="supplier" placeholder="Furnizor" required className={input} />
                <input name="viaDepot" placeholder="Prin depozit temporar (opțional)" className={input} />
                <button className="rounded-lg bg-slate-900 px-3 py-1.5 text-white sm:col-span-3">Înregistrează recepția</button>
              </form>
            </details>
            <details>
              <summary className="cursor-pointer text-sm font-semibold underline">Consum sau pierdere</summary>
              <form action={movementAction} className="mt-2 grid gap-2 text-sm sm:grid-cols-3" data-movement-form>
                <input type="hidden" name="lotCode" value={lot.code} />
                <label>Țarc<select name="pen" className={`${input} ml-1`}>{view.pens.map((p) => <option key={p.pen} value={p.pen}>{p.pen}</option>)}</select></label>
                <label>Faza<select name="phase" className={`${input} ml-1`}>{view.schema.phases.map((p) => <option key={p.key} value={p.key}>{p.label}</option>)}</select></label>
                <label>Tip<select name="kind" className={`${input} ml-1`}><option value="consum">Consum (cântărit)</option><option value="pierdere">Pierdere</option></select></label>
                <label>Motivul pierderii<select name="lossKind" className={`${input} ml-1`} defaultValue=""><option value="">— (doar la pierdere)</option>{Object.entries(LOSS_KINDS).map(([k, l]) => <option key={k} value={k}>{l}</option>)}</select></label>
                <label>Kg<input name="kg" inputMode="decimal" required className={`${input} ml-1 w-24`} /></label>
                <input name="note" placeholder="Observații (opțional)" className={`${input} sm:col-span-2`} />
                <button className="rounded-lg bg-slate-900 px-3 py-1.5 text-white sm:col-span-3">Înregistrează</button>
              </form>
            </details>
          </section>
        );
      })}
    </Container>
  );
}
