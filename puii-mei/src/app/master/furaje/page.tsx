import { requireMasterUser } from "@/server/session";
import { currentSchema } from "@/server/feed-supply";
import { fmtKg, totalGramsPerBird } from "@/lib/feed-supply";
import { approveSchemaAction, saveSchemaAction } from "./actions";

export const dynamic = "force-dynamic";
export const metadata = { title: "Schema de furaje" };

/** MASTER · CP-PROD-APR: schema de furaje pe 60 de zile — calibrare versionată și aprobare după validare. */
export default async function FeedSchemaPage({ searchParams }: PageProps<"/master/furaje">) {
  await requireMasterUser("/master/furaje");
  const sp = await searchParams;
  const s = await currentSchema();
  return (
    <div className="mx-auto max-w-3xl space-y-5 p-6">
      <h1 className="text-2xl font-semibold">Schema de furaje · {s.id}</h1>
      <p className="text-sm" data-schema-status={s.status}>
        Versiunea {s.version} · <strong>{s.status}</strong>{s.approvedAt ? ` · aprobată ${new Date(s.approvedAt).toLocaleString("ro-RO")} de ${s.approvedBy}` : ""} · total {fmtKg(totalGramsPerBird(s))} / pui în {s.plannedDays} de zile.
      </p>
      <p className="text-xs opacity-70">{s.source}</p>
      {typeof sp.eroare === "string" && <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm font-medium text-red-800">{sp.eroare}</p>}
      {typeof sp.ok === "string" && <p role="status" className="rounded-lg bg-green-50 p-3 text-sm font-medium text-green-900">{sp.ok}</p>}
      <form action={saveSchemaAction} className="space-y-3" data-schema-form>
        <table className="w-full text-sm">
          <thead><tr className="text-left opacity-70"><th>Faza</th><th>Zilele</th><th>Furaj</th><th>kg / pui</th></tr></thead>
          <tbody>
            {s.phases.map((p) => (
              <tr key={p.key}>
                <td className="py-1">{p.label}</td>
                <td>{p.fromDay}–{p.toDay}</td>
                <td>{p.feedType}</td>
                <td><input name={`kg-${p.key}`} defaultValue={(p.gramsPerBird / 1000).toString()} inputMode="decimal" className="w-20 rounded border px-2 py-1 text-slate-900" /></td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="flex flex-wrap gap-2">
          <input name="version" placeholder="Versiune nouă (ex. 2026-12-12-v2)" className="rounded border px-2 py-1 text-slate-900" />
          <input name="source" placeholder="Sursa calibrării" className="grow rounded border px-2 py-1 text-slate-900" />
          <button className="rounded-lg bg-violet-700 px-3 py-1.5 text-white">Salvează versiunea (propusă)</button>
        </div>
      </form>
      {s.status !== "aprobată" && (
        <form action={approveSchemaAction} className="space-y-2 rounded-xl p-4 ring-1 ring-violet-300" data-approve-form>
          <p className="text-sm">Aprobă doar după validarea unui specialist în nutriție aviară. După aprobare, un țarc nu mai pornește fără furajele recepționate integral și fără spațiul verificat.</p>
          <input name="note" placeholder="Validat de (nume, document)" className="w-full rounded border px-2 py-1 text-slate-900" />
          <button className="rounded-lg bg-violet-700 px-3 py-1.5 text-white">Aprobă schema</button>
        </form>
      )}
    </div>
  );
}
