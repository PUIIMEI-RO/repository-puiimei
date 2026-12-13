import { requireMasterUser } from "@/server/session";
import { issuerFiscal } from "@/server/fee-invoices";
import { site } from "@/lib/site";
import { saveIssuerAction } from "./actions";

export const dynamic = "force-dynamic";
export const metadata = { title: "Facturare ECORATE" };

const input = "w-full rounded-lg border border-slate-300 bg-white px-2 py-1 text-slate-900";

/**
 * MASTER · SC-041: datele fiscale ECORATE pentru facturile de onorariu către gospodării. Nimic nu se completează
 * automat: până la datele reale ale firmei (CUI, Registrul Comerțului, cont, regim TVA), emiterea rămâne blocată.
 */
export default async function IssuerPage({ searchParams }: PageProps<"/master/facturare">) {
  await requireMasterUser("/master/facturare");
  const sp = await searchParams;
  const cur = await issuerFiscal();
  const v = (k: keyof NonNullable<typeof cur>) => (cur && cur[k] !== null && cur[k] !== undefined ? String(cur[k]) : "");
  const field = (name: keyof NonNullable<typeof cur>, label: string, hint?: string) => (
    <label className="block text-sm">
      <span className="font-medium">{label}</span>
      <input name={name} defaultValue={v(name)} className={input} />
      {hint && <span className="text-xs opacity-70">{hint}</span>}
    </label>
  );
  return (
    <div className="mx-auto max-w-3xl space-y-5 p-6">
      <h1 className="text-2xl font-semibold">Facturare ECORATE</h1>
      <p className="text-sm">
        ECORATE nu este intermediar: este plătită doar de gospodărie și îi facturează producătorului local servicii de consultanță și administrare, pe
        bază de contract și mandat (SC-041). Datele de mai jos apar pe facturile de onorariu. Câtă vreme lipsesc sau firma e „în curs de înființare”,
        emiterea e blocată (ciornele se pot pregăti). Transmiterea în e-Factura (ANAF) o face contabilitatea.
      </p>
      <p className="text-xs opacity-70" data-site-company>În site acum: {site.company.legalName} · CUI {site.company.cui} · Reg. Com. {site.company.regCom}</p>
      {typeof sp.eroare === "string" && <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm font-medium text-red-800">{sp.eroare}</p>}
      {typeof sp.ok === "string" && <p role="status" className="rounded-lg bg-green-50 p-3 text-sm font-medium text-green-900">{sp.ok}</p>}
      <form action={saveIssuerAction} className="grid gap-3 sm:grid-cols-2" data-issuer-form>
        {field("legalName", "Denumirea firmei")}
        {field("cui", "CUI / CIF", "Cu „RO” dacă e plătitoare de TVA.")}
        {field("regCom", "Nr. Registrul Comerțului")}
        {field("address", "Sediul social")}
        {field("iban", "IBAN ECORATE", "Contul în care gospodăria plătește onorariul.")}
        {field("bank", "Banca")}
        {field("vatRatePct", "Cota TVA (%)", "0 dacă firma nu e plătitoare de TVA; gol = neconfigurat.")}
        {field("series", "Seria facturilor", "1–8 litere mari, ex. ECR.")}
        {field("paymentTermDays", "Termen de plată (zile)")}
        <div className="sm:col-span-2">
          <button className="rounded-lg bg-slate-900 px-4 py-2 text-white">Salvează datele de facturare</button>
        </div>
      </form>
      {cur?.updatedAt && <p className="text-xs opacity-70">Ultima modificare: {new Date(cur.updatedAt).toLocaleString("ro-RO")} · {cur.updatedBy}</p>}
    </div>
  );
}
