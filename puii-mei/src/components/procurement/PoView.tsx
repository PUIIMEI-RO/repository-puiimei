import { LINE_KINDS, LINE_UNIT, PAYMENT_RULE, PO_MOVE_LABEL, PO_STATUS_LABEL, allowedMoves, estimatedBani, fmtLei, lineReceived, lineRemaining, type PurchaseOrder } from "@/lib/procurement";

type Action = (fd: FormData) => Promise<void>;
const input = "rounded-lg border border-slate-300 bg-white px-2 py-1 text-sm";

/**
 * O comandă de aprovizionare, aceeași pentru Admin și gospodar. Spune clar cine cumpără și cine plătește (gospodăria),
 * arată liniile cu ce s-a primit, recepția pe linie, plata și istoricul.
 */
export function PoView({ po, role, pens, actions, back }: { po: PurchaseOrder; role: "admin" | "gospodar"; pens: number[]; actions: { move?: Action; receive?: Action; paid?: Action }; back?: string }) {
  const moves = actions.move ? allowedMoves(po, role) : [];
  const canReceive = actions.receive && (po.status === "confirmata" || po.status === "in-transport");
  const value = estimatedBani(po);
  return (
    <article className="space-y-3 rounded-xl bg-white p-4 text-sm ring-1 ring-slate-200" data-po={po.number} data-po-status={po.status}>
      <header className="flex flex-wrap items-baseline justify-between gap-2">
        <h3 className="font-semibold">{po.number} · {po.supplierName}</h3>
        <span className="rounded-full bg-slate-100 px-2 py-0.5 text-xs" data-po-status-label>{PO_STATUS_LABEL[po.status]}</span>
      </header>
      <p className="text-slate-600">
        Livrare estimată {po.expectedOn}{po.lotCode ? ` · lotul ${po.lotCode}` : ""}{value ? ` · valoare estimată ${fmtLei(value)}` : ""}
      </p>
      <p className="rounded-lg bg-amber-50 p-2 text-amber-950" data-payment-rule>
        <strong>Cumpărător:</strong> {po.buyer ? `${po.buyer.legalName} (CUI ${po.buyer.cui})` : "gospodăria (entitatea ei juridică)"}. {PAYMENT_RULE}
      </p>
      <table className="w-full text-left">
        <thead className="text-xs text-slate-500"><tr><th>Linie</th><th>Comandat</th><th>Primit</th><th>Rest</th></tr></thead>
        <tbody>
          {po.lines.map((l) => (
            <tr key={l.id} data-po-line={l.id}>
              <td>{LINE_KINDS[l.kind]}: {l.description}</td>
              <td>{l.quantity} {LINE_UNIT[l.kind]}</td>
              <td data-received>{lineReceived(po, l.id)} {LINE_UNIT[l.kind]}</td>
              <td>{lineRemaining(po, l)} {LINE_UNIT[l.kind]}</td>
            </tr>
          ))}
        </tbody>
      </table>
      {canReceive && (
        <details open={role === "gospodar"}>
          <summary className="cursor-pointer font-semibold underline">Recepție</summary>
          <form action={actions.receive} className="mt-2 grid gap-2 sm:grid-cols-3" data-po-receive>
            <input type="hidden" name="id" value={po.id} />
            {back && <input type="hidden" name="back" value={back} />}
            <label>Linia<select name="lineId" className={`${input} ml-1`}>{po.lines.filter((l) => lineRemaining(po, l) > 0).map((l) => <option key={l.id} value={l.id}>{l.description} (rest {lineRemaining(po, l)} {LINE_UNIT[l.kind]})</option>)}</select></label>
            <label>Cantitatea<input name="quantity" inputMode="decimal" required className={`${input} ml-1 w-24`} /></label>
            <label>Țarcul (furaje)<select name="pen" className={`${input} ml-1`} defaultValue=""><option value="">—</option>{pens.map((p) => <option key={p} value={p}>{p}</option>)}</select></label>
            <input name="supplierLot" placeholder="Lotul furnizorului (sac / aviz)" className={input} />
            <input name="nonconformity" placeholder="Neconformitate (dacă e cazul)" className={`${input} sm:col-span-2`} />
            <button className="rounded-lg bg-slate-900 px-3 py-1.5 text-white sm:col-span-3">Înregistrează recepția</button>
          </form>
        </details>
      )}
      {po.receptions.length > 0 && (
        <ul className="space-y-1 text-xs text-slate-600" data-po-receptions>
          {po.receptions.map((r) => {
            const l = po.lines.find((x) => x.id === r.lineId);
            return <li key={r.id}>{new Date(r.at).toLocaleString("ro-RO", { timeZone: "Europe/Bucharest" })} · {l?.description}: {r.quantity} {l ? LINE_UNIT[l.kind] : ""}{r.supplierLot ? ` · lot ${r.supplierLot}` : ""}{r.pen ? ` · țarcul ${r.pen}` : ""} · {r.by}{r.nonconformity ? <strong className="text-red-700" data-nonconformity> · neconform: {r.nonconformity}</strong> : null}</li>;
          })}
        </ul>
      )}
      {po.paidByFarm ? (
        <p className="text-green-800" data-po-paid>Plătită de gospodărie pe {po.paidByFarm.date} · {po.paidByFarm.reference}</p>
      ) : actions.paid && po.status !== "ciorna" && po.status !== "anulata" ? (
        <form action={actions.paid} className="flex flex-wrap items-end gap-2" data-po-paid-form>
          <input type="hidden" name="id" value={po.id} />
          <label>Data plății<input name="date" type="date" required className={`${input} ml-1`} /></label>
          <input name="reference" required placeholder="Ordinul de plată al gospodăriei" className={input} />
          <button className="rounded-lg bg-slate-700 px-3 py-1 text-white">Notează plata gospodăriei</button>
        </form>
      ) : null}
      {moves.length > 0 && (
        <form action={actions.move} className="flex flex-wrap items-center gap-2" data-po-move>
          <input type="hidden" name="id" value={po.id} />
          <input name="note" placeholder="Notă (obligatorie la anulare)" className={`${input} min-w-0 flex-1`} />
          {moves.map((m) => <button key={m} name="move" value={m} className={`rounded-lg px-3 py-1.5 text-white ${m === "anuleaza" ? "bg-red-700" : "bg-slate-900"}`}>{PO_MOVE_LABEL[m]}</button>)}
        </form>
      )}
      {po.history.length > 0 && (
        <ul className="text-xs text-slate-500" data-po-history>
          {po.history.map((h, i) => <li key={i}>{new Date(h.at).toLocaleString("ro-RO", { timeZone: "Europe/Bucharest" })} · {h.by}: {PO_STATUS_LABEL[h.from]} → {PO_STATUS_LABEL[h.to]}{h.note ? ` — ${h.note}` : ""}</li>)}
        </ul>
      )}
    </article>
  );
}
