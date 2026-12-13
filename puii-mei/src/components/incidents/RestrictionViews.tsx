import { EFFECT_LABEL, RESTRICTIONS, isActive, type VetRestriction } from "@/lib/incidents";

const input = "mt-1 w-full rounded-lg border border-slate-300 bg-white px-2 py-1.5 text-sm font-normal";
const when = (iso: string) => new Date(iso).toLocaleString("ro-RO", { timeZone: "Europe/Bucharest", day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" });

/** O restricție: tipul, unde, ce oprește, motivul; ridicarea (cu actul veterinar) pentru cine are dreptul. */
export function RestrictionRow({ r, today, farmName, lift, back }: { r: VetRestriction; today: string; farmName?: string; lift?: (fd: FormData) => Promise<void>; back?: string }) {
  const active = isActive(r, today);
  return (
    <li className={`rounded-xl p-3 text-sm ring-1 ${active ? "bg-red-50 text-red-950 ring-red-200" : "bg-white text-slate-700 ring-slate-200"}`} data-restriction={r.id} data-active={active ? "da" : "nu"}>
      <p className="font-semibold">
        {RESTRICTIONS[r.kind].label} · {farmName ?? r.farmSlug}
        {r.lotCode ? ` · lotul ${r.lotCode}` : " · toată gospodăria"}
        {r.pens?.length ? ` · țarcurile ${r.pens.join(", ")}` : ""}
      </p>
      <p>Oprește: {RESTRICTIONS[r.kind].effects.map((e) => EFFECT_LABEL[e]).join(", ")}{r.validUntil ? ` · până la ${r.validUntil} inclusiv` : ""}</p>
      <p>Motiv: {r.reason}</p>
      <p className="text-xs opacity-80">Impusă {when(r.imposedAt)} de {r.imposedBy}</p>
      {r.lifted && <p className="text-xs">Ridicată {when(r.lifted.at)} de {r.lifted.by}: {r.lifted.reason} · act: {r.lifted.document}</p>}
      {!r.lifted && !active && <p className="text-xs">Expirată la data de sfârșit.</p>}
      {lift && active && (
        <form action={lift} className="mt-2 grid gap-2 sm:grid-cols-[1fr_1fr_auto]" data-lift-form>
          <input type="hidden" name="id" value={r.id} />
          {back && <input type="hidden" name="back" value={back} />}
          <input name="reason" required placeholder="Motivul ridicării" className="rounded-lg border border-slate-300 bg-white px-2 py-1 text-slate-900" />
          <input name="document" required placeholder="Actul veterinar (nr., data, emitent)" className="rounded-lg border border-slate-300 bg-white px-2 py-1 text-slate-900" />
          <button className="rounded-lg bg-slate-900 px-3 py-1 text-white">Ridică restricția</button>
        </form>
      )}
    </li>
  );
}

/** Formularul de impunere: gospodăria (sau incidentul), lotul opțional, țarcurile opționale, tipul, motivul. */
export function ImposeForm({ action, farms, incident }: { action: (fd: FormData) => Promise<void>; farms: { slug: string; name: string }[]; incident?: { id: string; farmSlug: string; lotCode?: string } }) {
  return (
    <form action={action} className="grid gap-3 sm:grid-cols-2" data-impose-form>
      {incident ? (
        <>
          <input type="hidden" name="incidentId" value={incident.id} />
          <input type="hidden" name="farmSlug" value={incident.farmSlug} />
        </>
      ) : (
        <label className="text-sm font-medium">Gospodăria
          <select name="farmSlug" required className={input} defaultValue="">
            <option value="" disabled>—</option>
            {farms.map((f) => <option key={f.slug} value={f.slug}>{f.name}</option>)}
          </select>
        </label>
      )}
      <label className="text-sm font-medium">Tipul
        <select name="kind" className={input} defaultValue="carantina">
          {Object.entries(RESTRICTIONS).map(([k, v]) => <option key={k} value={k}>{v.label}</option>)}
        </select>
      </label>
      <label className="text-sm font-medium">Lotul (gol = toată gospodăria)<input name="lotCode" defaultValue={incident?.lotCode ?? ""} className={input} /></label>
      <label className="text-sm font-medium">Țarcurile (opțional, doar pentru populare)<input name="pens" placeholder="ex. 1, 3" className={input} /></label>
      <label className="text-sm font-medium">Până la (obligatoriu pentru perioada de așteptare)<input name="validUntil" type="date" className={input} /></label>
      <label className="text-sm font-medium sm:col-span-2">Motivul<textarea name="reason" required rows={2} className={input} /></label>
      <div className="sm:col-span-2"><button className="rounded-lg bg-red-700 px-4 py-2 text-white">Impune restricția</button></div>
    </form>
  );
}
