import { MODULES, PAGES, type ModuleId } from "@/lib/ica/vama/pages";
import { SOCKETS } from "@/lib/ica/vama/sockets";
import { requireMasterUser, isMaster } from "@/server/session";
import { userRepository } from "@/server/repositories/users";
import { ADMIN_CAPS, ADMIN_PROFILES, ALL_ADMIN_CAPS, DEFAULT_ADMIN_PROFILE, isAdminProfile, type AdminProfileId } from "@/lib/ica/admin-caps";
import { setAdminProfileAction } from "./actions";

export const metadata = { title: "VAMA" };

/** VAMA: matricea pagini × mufe (read-only). Mufele sunt șabloane de rol, nu permisiuni; serverul refuză implicit. */
export default async function VamaPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  await requireMasterUser("/master/vama");
  const sp = await searchParams;
  const admins = (await userRepository.list()).filter((u) => u.role === "admin" && !u._temp);
  const profiles = Object.keys(ADMIN_PROFILES) as AdminProfileId[];
  const by = (s: string) => PAGES.filter((p) => p.status === s).length;
  const noSource = SOCKETS.filter((s) => !s.source).length;
  return (
    <div className="space-y-3" data-master-page="VAMA">
      <h1 className="font-display text-xl font-bold text-white">VAMA — matricea de conexiuni</h1>
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-5">
        {([["Pagini", PAGES.length], ["As-built", by("as-built")], ["Parțial", by("parțial")], ["Lipsă", by("lipsă")], ["Prize fără sursă", `${noSource}/${SOCKETS.length}`]] as const).map(([l, v]) => (
          <div key={l} className="m-panel px-3 py-2"><div className="m-muted text-[11px] uppercase">{l}</div><div className="font-display text-2xl font-bold text-white">{v}</div></div>
        ))}
      </div>
      <section className="m-panel overflow-x-auto p-3">
        <table className="w-full text-left text-sm">
          <thead className="m-muted text-xs"><tr><th className="py-1 pr-3">Modul</th><th className="pr-3">Pagini</th><th className="pr-3">As-built</th><th className="pr-3">Parțial</th><th>Lipsă</th></tr></thead>
          <tbody>{(Object.keys(MODULES) as ModuleId[]).map((m) => { const ps = PAGES.filter((p) => p.module === m); return (
            <tr key={m} className="border-t border-[var(--m-border)]"><td className="py-1 pr-3">{m} {MODULES[m].name}</td><td className="pr-3">{ps.length}</td>
              <td className="pr-3">{ps.filter((p) => p.status === "as-built").length}</td><td className="pr-3">{ps.filter((p) => p.status === "parțial").length}</td><td>{ps.filter((p) => p.status === "lipsă").length}</td></tr>); })}</tbody>
        </table>
      </section>
      <section id="profiluri-admin" className="m-panel scroll-mt-6 p-3" data-profiluri-admin>
        <h2 className="font-display text-lg font-bold text-white">Profiluri Admin (capabilități VAMA)</h2>
        <p className="m-muted mt-1 text-xs">
          Fiecare pagină și acțiune Admin cere o capabilitate ({ALL_ADMIN_CAPS.length}, grupate pe AD01–AD18). Profilul se atribuie doar de aici;
          fără profil, contul are „{ADMIN_PROFILES[DEFAULT_ADMIN_PROFILE].label}”. MASTER are toate capabilitățile.
        </p>
        {typeof sp.ok === "string" && <p className="mt-2 rounded bg-emerald-900/40 px-2 py-1 text-sm text-emerald-200" role="status">{sp.ok}</p>}
        {typeof sp.eroare === "string" && <p className="mt-2 rounded bg-red-900/40 px-2 py-1 text-sm text-red-200" role="alert">{sp.eroare}</p>}
        <table className="mt-3 w-full text-left text-sm">
          <thead className="m-muted text-xs"><tr><th className="py-1 pr-3">Cont de admin</th><th className="pr-3">Profil</th><th>Schimbă</th></tr></thead>
          <tbody>{admins.map((u) => {
            const current = u.adminProfile == null ? DEFAULT_ADMIN_PROFILE : u.adminProfile;
            return (
              <tr key={u.id} className="border-t border-[var(--m-border)]" data-admin-profil={u.email}>
                <td className="py-1 pr-3">{u.name} <span className="m-muted">· {u.email}</span>{isMaster(u) && <span className="m-muted"> · MASTER (toate)</span>}</td>
                <td className="pr-3">{isAdminProfile(current) ? ADMIN_PROFILES[current].label : `necunoscut („${current}”) — nicio capabilitate`}{u.adminProfile == null && <span className="m-muted"> (implicit)</span>}</td>
                <td>
                  <form action={setAdminProfileAction} className="flex gap-2">
                    <input type="hidden" name="userId" value={u.id} />
                    <select name="profile" defaultValue={isAdminProfile(current) ? current : DEFAULT_ADMIN_PROFILE} aria-label={`Profilul lui ${u.name}`} className="rounded bg-black/30 px-2 py-1">
                      {profiles.map((p) => <option key={p} value={p}>{ADMIN_PROFILES[p].label}</option>)}
                    </select>
                    <button className="rounded bg-white/10 px-3 py-1 font-semibold">Atribuie profilul</button>
                  </form>
                </td>
              </tr>
            );
          })}</tbody>
        </table>
        <details className="mt-3">
          <summary className="cursor-pointer text-sm font-semibold">Capabilitățile fiecărui profil</summary>
          <div className="overflow-x-auto">
            <table className="mt-2 w-full text-left text-xs">
              <thead className="m-muted"><tr><th className="py-1 pr-3">Capabilitate</th><th className="pr-3">Modul</th>{profiles.map((p) => <th key={p} className="pr-3">{p}</th>)}</tr></thead>
              <tbody>{ALL_ADMIN_CAPS.map((c) => (
                <tr key={c} className="border-t border-[var(--m-border)]"><td className="py-1 pr-3"><code>{c}</code> <span className="m-muted">{ADMIN_CAPS[c].label}</span></td><td className="pr-3">{ADMIN_CAPS[c].module}</td>
                  {profiles.map((p) => <td key={p} className="pr-3">{(ADMIN_PROFILES[p].caps as readonly string[]).includes(c) ? "✓" : "—"}</td>)}</tr>
              ))}</tbody>
            </table>
          </div>
        </details>
      </section>
    </div>
  );
}
