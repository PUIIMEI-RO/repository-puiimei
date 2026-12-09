import { EQUIPMENT_CATEGORIES, incidentStatusLabels, nextStatuses, severityLabels, type Equipment, type Incident, type IncidentActor } from "@/lib/equipment";

const field = "mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-normal";
const statusLabel: Record<Equipment["status"], string> = { "in-functiune": "În funcțiune", defect: "Defect", "in-reparatie": "În reparație", retras: "Retras" };

/**
 * G06: inventarul de echipamente al unei gospodării, incidentele și pașii permiși rolului. Aceeași componentă în
 * paginile managerului local, adminului și gospodarului; serverul verifică din nou fiecare acțiune.
 */
export function EquipmentPanel({
  farmSlug,
  equipment,
  incidents,
  actor,
  addAction,
  reportAction,
  advanceAction,
}: {
  farmSlug: string;
  equipment: Equipment[];
  incidents: Incident[];
  actor: IncidentActor;
  addAction?: (f: FormData) => Promise<void>;
  reportAction?: (f: FormData) => Promise<void>;
  advanceAction?: (f: FormData) => Promise<void>;
}) {
  const byId = new Map(equipment.map((e) => [e.id, e]));
  const open = incidents.filter((i) => i.status !== "inchis");
  return (
    <div className="space-y-4" data-equipment-panel={farmSlug}>
      {equipment.length === 0 ? (
        <p className="text-sm text-slate-600">Niciun echipament inventariat încă.</p>
      ) : (
        <ul className="divide-y divide-slate-200 text-sm">
          {equipment.map((e) => (
            <li key={e.id} data-equipment={e.id} data-equipment-status={e.status} className="flex flex-wrap items-center justify-between gap-2 py-2">
              <span><strong>{e.name}</strong> · {EQUIPMENT_CATEGORIES[e.category].label}{e.pen ? ` · țarcul ${e.pen}` : ""}{e.serial ? ` · seria ${e.serial}` : ""}</span>
              <span className={e.status === "in-functiune" ? "text-green-800" : "font-semibold text-red-800"}>{statusLabel[e.status]}</span>
            </li>
          ))}
        </ul>
      )}

      {open.length > 0 && (
        <div>
          <h3 className="text-sm font-semibold">Incidente deschise</h3>
          <ul className="mt-2 space-y-3">
            {open.map((i) => {
              const eq = byId.get(i.equipmentId);
              const held = (i.holds ?? []).filter((h) => !h.releasedAt);
              const steps = nextStatuses(i.status, actor);
              return (
                <li key={i.id} data-incident={i.id} data-incident-status={i.status} className="rounded-xl bg-white/80 p-3 text-sm ring-1 ring-slate-200">
                  <p><strong>{eq?.name ?? "Echipament"}</strong> · {severityLabels[i.severity]} · {incidentStatusLabels[i.status]}</p>
                  <p className="mt-1 text-slate-700">{i.description}</p>
                  {held.length > 0 && (
                    <p className="mt-1 text-xs font-semibold text-amber-800" data-incident-hold>
                      Capacitate blocată pentru vânzări noi: {held.map((h) => `${h.taken} locuri pe ${h.lotCode}${h.requested > h.taken ? ` (deficit ${h.requested - h.taken}: comenzile confirmate rămân)` : ""}`).join("; ")}.
                    </p>
                  )}
                  {advanceAction && steps.length > 0 && (
                    <form action={advanceAction} className="mt-2 flex flex-wrap items-end gap-2">
                      <input type="hidden" name="incidentId" value={i.id} />
                      <input type="hidden" name="farmSlug" value={farmSlug} />
                      <label className="min-w-0 flex-1 text-xs font-semibold">Notă<input name="note" className={field} placeholder="Ce s-a constatat / făcut" /></label>
                      {steps.map((s) => (
                        <button key={s} name="to" value={s} className={s === "inchis" ? "rounded-lg bg-green-700 px-3 py-2 text-xs font-semibold text-white" : "rounded-lg px-3 py-2 text-xs font-semibold ring-1 ring-slate-300"}>
                          {s === "inchis" ? "Închide și reactivează" : incidentStatusLabels[s]}
                        </button>
                      ))}
                    </form>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      )}

      {reportAction && equipment.length > 0 && (
        <form action={reportAction} className="grid gap-2 sm:grid-cols-[1fr_160px]" data-incident-report>
          <input type="hidden" name="farmSlug" value={farmSlug} />
          <label className="text-sm font-semibold">Echipamentul cu problema
            <select name="equipmentId" required className={field}>{equipment.filter((e) => e.status !== "retras").map((e) => <option key={e.id} value={e.id}>{e.name}{e.pen ? ` (țarcul ${e.pen})` : ""}</option>)}</select>
          </label>
          <label className="text-sm font-semibold">Gravitate
            <select name="severity" defaultValue="normala" className={field}>{Object.entries(severityLabels).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select>
          </label>
          <label className="text-sm font-semibold sm:col-span-2">Ce s-a întâmplat<textarea name="description" required minLength={5} rows={2} className={field} placeholder="Ex. adăpătoarea țarcului 2 curge, puii au apă din găleată" /></label>
          <div className="sm:col-span-2"><button className="rounded-lg bg-red-700 px-4 py-2 text-sm font-semibold text-white">Raportează problema</button></div>
        </form>
      )}

      {addAction && (
        <details className="rounded-xl bg-white/70 p-3 ring-1 ring-slate-200">
          <summary className="cursor-pointer text-sm font-semibold">Adaugă un echipament în inventar</summary>
          <form action={addAction} className="mt-2 grid gap-2 sm:grid-cols-2" data-equipment-add>
            <input type="hidden" name="farmSlug" value={farmSlug} />
            <label className="text-sm font-semibold">Categoria
              <select name="category" className={field}>{Object.entries(EQUIPMENT_CATEGORIES).map(([k, v]) => <option key={k} value={k}>{v.label}{v.critical ? " (critic)" : ""}</option>)}</select>
            </label>
            <label className="text-sm font-semibold">Denumire<input name="name" required minLength={2} className={field} /></label>
            <label className="text-sm font-semibold">Țarcul (opțional)<input name="pen" type="number" min={1} max={50} className={field} /></label>
            <label className="text-sm font-semibold">Seria (opțional)<input name="serial" className={field} /></label>
            <label className="text-sm font-semibold">Proprietar<input name="owner" required defaultValue="Gospodăria" className={field} /></label>
            <label className="text-sm font-semibold">Finanțator (opțional)<input name="financer" className={field} placeholder="Ex. investitorul X" /></label>
            <div className="sm:col-span-2"><button className="rounded-lg bg-forest-700 px-4 py-2 text-sm font-semibold text-white">Adaugă</button></div>
          </form>
        </details>
      )}
    </div>
  );
}
