import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { SESSION_POLICY } from "@/lib/account-security";
import { currentSession } from "@/server/session";
import { activeSessions } from "@/server/auth-sessions";
import { addressReviews, obligationsOf, requestsOf } from "@/server/account";
import { activeAddresses, currentVersion } from "@/lib/address-book";
import { AddressForm } from "@/components/account/AddressForm";
import { archiveAddressAction, confirmEmailAction, deactivateAction, rectifyAction, revokeOthersAction, revokeSessionAction, saveAddressAction, startEmailAction } from "./actions";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Setări și securitate", robots: { index: false, follow: false } };

const when = (iso: string) => new Date(iso).toLocaleString("ro-RO", { timeZone: "Europe/Bucharest", dateStyle: "short", timeStyle: "short" });
const box = "rounded-2xl bg-white p-4 ring-1 ring-slate-200";
const input = "w-full rounded-lg border border-slate-300 px-3 py-2";
const btn = "rounded-lg bg-slate-900 px-3 py-2 text-sm font-semibold text-white";

const messages: Record<string, string> = {
  "sesiune=inchisa": "Sesiunea a fost închisă.",
  "date=salvate": "Datele au fost salvate.",
  "eroare=parola": "Parola nu e corectă.",
  "eroare=sesiune": "Sesiunea nu mai era activă.",
  "dezactivare=in-asteptare": "Cererea a fost înregistrată. Ai obligații în curs: contul se poate dezactiva după ce se încheie.",
  "dezactivare=de-procesat": "Cererea a fost înregistrată. O procesăm și te anunțăm.",
  "adresa=salvata": "Adresa a fost salvată.",
  "adresa=arhivata": "Adresa a fost arhivată (nu ștearsă).",
  "email=cod": "Ți-am trimis un cod pe adresa de acum. Scrie-l mai jos ca să continui.",
  "email=link": "Ți-am trimis un link de activare pe adresa nouă. Deschide-l ca să termini schimbarea.",
  "email=schimbat": "E-mailul contului a fost schimbat. Celelalte sesiuni au fost închise.",
  "email=anulat": "Schimbarea e-mailului a fost anulată.",
};

/** C08: setări și securitate pentru client — sesiuni, date de contact, export, dezactivare. */
export default async function ClientSettingsPage({ searchParams }: PageProps<"/cont/client/setari">) {
  const cur = await currentSession();
  if (!cur || cur.user.role !== "client") redirect("/cont/autentificare?inapoi=/cont/client/setari");
  const { user, session } = cur;
  const sp = await searchParams;
  const key = Object.entries(sp).map(([k, v]) => `${k}=${v}`).find((k) => messages[k] || k.startsWith("eroare=") || k.startsWith("sesiuni="));
  const note = key ? messages[key] ?? (key.startsWith("sesiuni=") ? `Am închis ${key.split("=")[1]} sesiuni.` : decodeURIComponent(key.split("=")[1])) : null;
  const [sessions, obligations, requests, reviews] = await Promise.all([activeSessions(user.id), obligationsOf(user), requestsOf(user.id), addressReviews(user)]);
  const addresses = activeAddresses(user.addresses ?? []);
  const openRequest = requests.find((r) => r.status === "in-asteptare" || r.status === "de-procesat");
  return (
    <div className="mx-auto max-w-2xl space-y-6 p-4">
      <h1 className="text-2xl font-semibold">Setări și securitate</h1>
      {note && <p role="status" className="rounded-xl bg-slate-50 p-3 text-sm">{note}</p>}

      <section className={box} data-sessions>
        <h2 className="font-semibold">Sesiuni active</h2>
        <p className="mt-1 text-sm text-slate-500">
          La fiecare intrare în cont ceri un cod pe e-mail; nu există „ține-mă minte”. O sesiune se închide singură după{" "}
          {SESSION_POLICY.idleMinutes / 60} ore fără activitate sau după {SESSION_POLICY.absoluteHours} ore.
        </p>
        <ul className="mt-3 divide-y divide-slate-100">
          {sessions.map((s) => (
            <li key={s.id} className="flex items-center justify-between gap-3 py-2 text-sm" data-session={s.id === session.id ? "curenta" : "alta"}>
              <span>
                <strong>{s.device}</strong> · intrare {when(s.createdAt)} · activ {when(s.lastSeenAt)}
                {s.id === session.id && <em className="ml-1 text-slate-500">(aceasta)</em>}
              </span>
              {s.id !== session.id && (
                <form action={revokeSessionAction}>
                  <input type="hidden" name="sid" value={s.id} />
                  <button className="text-sm underline">Închide</button>
                </form>
              )}
            </li>
          ))}
        </ul>
        {sessions.length > 1 && (
          <form action={revokeOthersAction} className="mt-2">
            <button className={btn}>Închide toate celelalte sesiuni</button>
          </form>
        )}
      </section>

      <section className={box}>
        <h2 className="font-semibold">Datele mele</h2>
        <p className="mt-1 text-sm text-slate-500">E-mail: {user.email}.</p>
        <form action={rectifyAction} className="mt-3 space-y-2" data-rectify>
          <label className="block text-sm">Nume<input name="name" defaultValue={user.name} className={input} /></label>
          <label className="block text-sm">Telefon<input name="phone" defaultValue={user.phone} className={input} /></label>
          <label className="block text-sm">Parola, pentru confirmare<input name="password" type="password" autoComplete="current-password" required className={input} /></label>
          <button className={btn}>Salvează</button>
        </form>
        {(user.contactHistory?.length ?? 0) > 0 && (
          <p className="mt-2 text-xs text-slate-500">Ultima modificare: {when(user.contactHistory!.at(-1)!.at)}. Istoricul se păstrează.</p>
        )}
      </section>

      <section className={box} data-email-change>
        <h2 className="font-semibold">Schimbă e-mailul</h2>
        {user.pendingEmail?.stage === "link" ? (
          <form action={confirmEmailAction} className="mt-3 space-y-2" data-email-stage="link">
            <p className="text-sm">
              Am trimis un link de activare pe <strong>{user.pendingEmail.email}</strong>. Deschide-l din căsuța nouă de e-mail ca să termini schimbarea.
              Până atunci, contul folosește adresa de acum.
            </p>
            <button name="cancel" value="1" className="rounded-lg px-3 py-2 text-sm ring-1 ring-slate-300">Anulează schimbarea</button>
          </form>
        ) : user.pendingEmail ? (
          <form action={confirmEmailAction} className="mt-3 space-y-2" data-email-stage="cod">
            <p className="text-sm">
              Am trimis un cod pe adresa de acum, <strong>{user.email}</strong>. După cod, pe <strong>{user.pendingEmail.email}</strong> primești un link de activare.
            </p>
            <label className="block text-sm">Codul de pe adresa de acum<input name="code" inputMode="numeric" autoComplete="one-time-code" className={input} /></label>
            <div className="flex gap-2">
              <button className={btn}>Confirmă codul</button>
              <button name="cancel" value="1" className="rounded-lg px-3 py-2 text-sm ring-1 ring-slate-300">Anulează</button>
            </div>
          </form>
        ) : (
          <form action={startEmailAction} className="mt-3 space-y-2">
            <p className="text-sm text-slate-500">Pașii: cod pe adresa de acum, apoi link de activare pe adresa nouă.</p>
            <label className="block text-sm">Adresa nouă<input name="email" type="email" required className={input} /></label>
            <label className="block text-sm">Parola, pentru confirmare<input name="password" type="password" autoComplete="current-password" required className={input} /></label>
            <button className={btn}>Trimite codul pe adresa de acum</button>
          </form>
        )}
      </section>

      <section className={box} data-addresses>
        <h2 className="font-semibold">Adrese de livrare</h2>
        <p className="mt-1 text-sm text-slate-500">
          O modificare păstrează versiunea veche. Comenzile în curs își păstrează adresa din contract; verificăm doar dacă adresa nouă ar fi în cei 80 km de
          gospodăria fiecărei comenzi.
        </p>
        <ul className="mt-3 space-y-4">
          {addresses.map((a) => {
            const cur = currentVersion(a);
            const review = reviews.get(a.id) ?? [];
            return (
              <li key={a.id} className="rounded-xl bg-slate-50 p-3 text-sm" data-address={a.label}>
                <p className="font-semibold">{a.label}{a.isDefault ? " · implicită" : ""} <span className="font-normal text-slate-500">· versiunea {cur.v}</span></p>
                <p>{cur.text}{cur.note ? ` · ${cur.note}` : ""}</p>
                {review.length > 0 && (
                  <ul className="mt-1 text-xs" data-geo-review>
                    {review.map((r) => (
                      <li key={r.number} data-geo-status={r.decision.status}>
                        Comanda {r.number} ({r.farmName}): {r.decision.status === "eligibil" ? `în limită (${r.decision.reason})` : r.decision.status === "peste-limita" ? `peste limită (${r.decision.reason})` : `nu se poate verifica (${r.decision.reason})`}
                      </li>
                    ))}
                  </ul>
                )}
                <details className="mt-2">
                  <summary className="cursor-pointer underline">Modifică</summary>
                  <div className="mt-2"><AddressForm action={saveAddressAction} initial={{ id: a.id, label: a.label, text: cur.text, note: cur.note, location: cur.location, isDefault: a.isDefault }} /></div>
                </details>
                <form action={archiveAddressAction} className="mt-1">
                  <input type="hidden" name="id" value={a.id} />
                  <button className="text-xs underline">Arhivează</button>
                </form>
              </li>
            );
          })}
        </ul>
        <details className="mt-3" open={addresses.length === 0}>
          <summary className="cursor-pointer text-sm font-semibold">Adaugă o adresă</summary>
          <div className="mt-2"><AddressForm action={saveAddressAction} /></div>
        </details>
      </section>

      <section className={box}>
        <h2 className="font-semibold">Exportul datelor</h2>
        <p className="mt-1 text-sm text-slate-500">Descarci, într-un fișier, datele tale: contul, comenzile, preferințele, comunicările, sesiunile și sesizările.</p>
        <form action="/cont/client/setari/export" method="post" className="mt-3 space-y-2" data-export>
          <label className="block text-sm">Parola, pentru confirmare<input name="password" type="password" autoComplete="current-password" required className={input} /></label>
          <button className={btn}>Descarcă datele mele</button>
        </form>
      </section>

      <section className={box} data-deactivation>
        <h2 className="font-semibold">Dezactivarea contului</h2>
        {openRequest ? (
          <p className="mt-1 text-sm" data-request-status={openRequest.status}>
            Ai o cerere din {when(openRequest.at)}: {openRequest.status === "in-asteptare" ? "în așteptare, până se încheie obligațiile de mai jos." : "o procesăm."}
          </p>
        ) : (
          <p className="mt-1 text-sm text-slate-500">
            Contul nu se șterge automat: comenzile, contractele și actele se păstrează cât cere legea. După dezactivare nu mai poți intra în cont.
          </p>
        )}
        {obligations.length > 0 && (
          <ul className="mt-2 list-disc pl-5 text-sm" data-obligations>
            {obligations.map((o) => <li key={o}>{o}</li>)}
          </ul>
        )}
        {!openRequest && (
          <form action={deactivateAction} className="mt-3 space-y-2">
            <label className="block text-sm">Motiv (opțional)<input name="reason" className={input} /></label>
            <label className="block text-sm">Parola, pentru confirmare<input name="password" type="password" autoComplete="current-password" required className={input} /></label>
            <button className="rounded-lg bg-red-700 px-3 py-2 text-sm font-semibold text-white">Cer dezactivarea contului</button>
          </form>
        )}
      </section>
    </div>
  );
}
