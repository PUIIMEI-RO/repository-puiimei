import { SERVICE_DESCRIPTION, STATUS_LABEL, baniLei, totals, type FeeInvoice } from "@/lib/fee-invoice";

const kg = (g: number) => `${(g / 1000).toLocaleString("ro-RO", { maximumFractionDigits: 3 })} kg`;

/**
 * Factura de onorariu ECORATE → gospodărie (SC-041), în forma tipăribilă. Ciorna nu are număr și nu e document fiscal;
 * după emitere, părțile și sumele vin din instantaneele salvate la emitere.
 */
export function FeeInvoiceView({ inv, farmName }: { inv: FeeInvoice; farmName: string }) {
  const t = inv.status === "ciorna" || inv.status === "anulata" ? { ...totals(inv.lines, 0), vatBani: undefined, totalBani: undefined } : { netBani: inv.netBani, vatBani: inv.vatBani, totalBani: inv.totalBani };
  return (
    <article className="space-y-4 rounded-xl bg-white p-5 text-slate-900 ring-1 ring-slate-200 print:ring-0" data-fee-invoice={inv.id} data-status={inv.status}>
      <header className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="text-xl font-semibold">{inv.number ? `Factura ${inv.number}` : "Ciornă de factură (fără număr, nu e document fiscal)"}</h2>
          <p className="text-sm text-slate-600">
            Lot {inv.lotCode} · {farmName} · <strong data-status-label>{STATUS_LABEL[inv.status]}</strong>
            {inv.issueDate && ` · emisă ${inv.issueDate} · scadentă ${inv.dueDate}`}
          </p>
        </div>
      </header>
      {inv.issuer && inv.recipient && (
        <div className="grid gap-3 text-sm sm:grid-cols-2">
          <div>
            <p className="font-semibold">Furnizor</p>
            <p>{inv.issuer.legalName}</p>
            <p>CUI {inv.issuer.cui} · {inv.issuer.regCom}</p>
            <p>{inv.issuer.address}</p>
            <p className="font-mono">{inv.issuer.iban}{inv.issuer.bank ? ` · ${inv.issuer.bank}` : ""}</p>
          </div>
          <div>
            <p className="font-semibold">Client (producătorul local)</p>
            <p>{inv.recipient.legalName}</p>
            <p>CUI {inv.recipient.cui}</p>
            <p>{inv.recipient.address}</p>
          </div>
        </div>
      )}
      <p className="text-sm">{SERVICE_DESCRIPTION}, pe baza livrărilor decontate din lotul {inv.lotCode}.</p>
      <table className="w-full text-sm">
        <thead>
          <tr className="text-left text-slate-600"><th>Comanda</th><th>Livrat</th><th>Tarif</th><th className="text-right">Valoare</th></tr>
        </thead>
        <tbody>
          {inv.lines.map((l) => (
            <tr key={l.settlementId} className="border-t border-slate-100" data-fee-line>
              <td className="py-1">{l.preorderNumber}</td>
              <td>{kg(l.deliveredGrams)}</td>
              <td>{baniLei(l.baniPerKg)} / kg ({l.tariffVersion})</td>
              <td className="text-right">{baniLei(l.bani)}</td>
            </tr>
          ))}
        </tbody>
        <tfoot className="font-medium">
          <tr className="border-t border-slate-300"><td colSpan={3}>Total fără TVA</td><td className="text-right" data-net>{baniLei(t.netBani)}</td></tr>
          {t.vatBani !== undefined && <tr><td colSpan={3}>TVA {inv.vatRatePct}%</td><td className="text-right">{baniLei(t.vatBani)}</td></tr>}
          {t.totalBani !== undefined && <tr className="text-base"><td colSpan={3}>Total de plată</td><td className="text-right" data-total>{baniLei(t.totalBani)}</td></tr>}
        </tfoot>
      </table>
      <p className="text-xs text-slate-600">
        ECORATE nu este intermediar: onorariul se plătește din contul gospodăriei în contul ECORATE; banii clienților și ai producției nu trec prin
        contul ECORATE.
      </p>
      {inv.paid && <p className="text-sm text-green-800" data-paid>Plătită {inv.paid.date} · {inv.paid.reference}</p>}
      {inv.cancelled && <p className="text-sm text-slate-600">Anulată: {inv.cancelled.reason}</p>}
    </article>
  );
}
