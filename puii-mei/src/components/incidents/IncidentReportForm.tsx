import { INCIDENT_CATEGORIES, SEVERITY_LABEL, defaultSeverity } from "@/lib/incidents";

const input = "mt-1 w-full rounded-lg border border-slate-300 bg-white px-2 py-1.5 text-sm font-normal";

/** Formularul de raportare a unui incident în gospodărie (gospodarul sau managerul local, din teren). */
export function IncidentReportForm({ action, lots, today, farmSlug, observedLabel = "Ce ați observat" }: {
  action: (fd: FormData) => Promise<void>;
  lots: { code: string }[];
  today: string;
  /** Doar pentru manager: gospodăria (scope-ul e verificat pe server). */
  farmSlug?: string;
  observedLabel?: string;
}) {
  return (
    <form action={action} className="mt-3 grid gap-3 sm:grid-cols-2" data-report-form>
      {farmSlug && <input type="hidden" name="farmSlug" value={farmSlug} />}
      <label className="text-sm font-medium">Categoria
        <select name="category" className={input} defaultValue="mortalitate">{Object.entries(INCIDENT_CATEGORIES).map(([k, l]) => <option key={k} value={k}>{l}</option>)}</select>
      </label>
      <label className="text-sm font-medium">Gravitatea
        <select name="severity" className={input} defaultValue={defaultSeverity("mortalitate")}>{Object.entries(SEVERITY_LABEL).map(([k, l]) => <option key={k} value={k}>{l}</option>)}</select>
      </label>
      <label className="text-sm font-medium">Lotul (opțional)
        <select name="lotCode" className={input} defaultValue="">
          <option value="">—</option>
          {lots.map((l) => <option key={l.code} value={l.code}>{l.code}</option>)}
        </select>
      </label>
      <label className="text-sm font-medium">Țarcul (opțional)<input name="pen" inputMode="numeric" className={input} /></label>
      <label className="text-sm font-medium">Data<input name="occurredOn" type="date" required defaultValue={today} className={input} /></label>
      <label className="text-sm font-medium">Pe scurt<input name="title" required maxLength={140} className={input} /></label>
      <label className="text-sm font-medium sm:col-span-2">{observedLabel}<textarea name="description" required rows={3} className={input} /></label>
      <div className="sm:col-span-2"><button className="rounded-lg bg-slate-900 px-4 py-2 text-white">Trimite</button></div>
    </form>
  );
}
