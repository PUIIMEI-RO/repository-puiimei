"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { auditNote, auditedAction } from "@/server/audit";
import { currentSession } from "@/server/session";
import { revokeAllSessions, revokeSession } from "@/server/auth-sessions";
import { archiveAddressFor, cancelEmailChange, confirmOldEmailCode, rectifyContact, requestDeactivation, reverify, saveAddressFor, startEmailChange } from "@/server/account";

const PAGE = "/cont/client/setari";
const back = (q: string) => redirect(`${PAGE}?${q}`);

async function me() {
  const cur = await currentSession();
  if (!cur || cur.user.role !== "client") throw new Error("Neautorizat.");
  return cur;
}

/** C08: închide o sesiune a titularului (pe alt dispozitiv). */
async function revokeSessionAction__impl(fd: FormData) {
  const { user } = await me();
  const ok = await revokeSession(user.id, String(fd.get("sid") ?? ""), "închisă de titular");
  revalidatePath(PAGE);
  back(ok ? "sesiune=inchisa" : "eroare=sesiune");
}

/** C08: închide toate celelalte sesiuni (rămâne doar cea curentă). */
async function revokeOthersAction__impl() {
  const { user, session } = await me();
  const n = await revokeAllSessions(user.id, "închise de titular", session.id);
  auditNote({ resourceId: user.id, changes: { sesiuniInchise: String(n) } });
  revalidatePath(PAGE);
  back(`sesiuni=${n}`);
}

/** C08: rectificarea numelui și telefonului, cu reverificarea parolei; istoricul rămâne. */
async function rectifyAction__impl(fd: FormData) {
  const { user } = await me();
  if (!(await reverify(user, String(fd.get("password") ?? "")))) back("eroare=parola");
  try {
    const changes = await rectifyContact(user, { name: String(fd.get("name") ?? ""), phone: String(fd.get("phone") ?? "") });
    auditNote({ resourceId: user.id, changes: Object.fromEntries(changes.map((c) => [c.field, "modificat"])) });
  } catch (e) {
    back(`eroare=${encodeURIComponent(e instanceof Error ? e.message : "date")}`);
  }
  revalidatePath(PAGE);
  back("date=salvate");
}

/** C08: cererea de dezactivare, cu reverificarea parolei și verificarea obligațiilor active. Nu șterge nimic. */
async function deactivateAction__impl(fd: FormData) {
  const { user } = await me();
  if (!(await reverify(user, String(fd.get("password") ?? "")))) back("eroare=parola");
  const r = await requestDeactivation(user, String(fd.get("reason") ?? "").trim() || undefined);
  auditNote({ resourceId: user.id, changes: { cerere: r.status, obligatii: String(r.obligations.length) } });
  revalidatePath(PAGE);
  back(`dezactivare=${r.status}`);
}

/** C08: adresă nouă sau versiune nouă a uneia existente (versiunile vechi rămân). */
async function saveAddressAction__impl(fd: FormData) {
  const { user } = await me();
  try {
    const id = String(fd.get("id") ?? "") || null;
    await saveAddressFor(user, id, { label: String(fd.get("label") ?? ""), text: String(fd.get("text") ?? ""), note: String(fd.get("note") ?? ""), lat: String(fd.get("lat") ?? ""), lng: String(fd.get("lng") ?? "") }, fd.get("default") === "on");
    auditNote({ resourceId: user.id, changes: { adresa: id ? "versiune nouă" : "adăugată" } });
  } catch (e) {
    back(`eroare=${encodeURIComponent(e instanceof Error ? e.message : "adresa")}`);
  }
  revalidatePath(PAGE);
  back("adresa=salvata");
}

/** C08: arhivează o adresă (nu o șterge). */
async function archiveAddressAction__impl(fd: FormData) {
  const { user } = await me();
  try {
    await archiveAddressFor(user, String(fd.get("id") ?? ""));
  } catch (e) {
    back(`eroare=${encodeURIComponent(e instanceof Error ? e.message : "adresa")}`);
  }
  revalidatePath(PAGE);
  back("adresa=arhivata");
}

/** C08: schimbarea e-mailului, pasul 1 — parola + codul trimis pe adresa veche (decizia fondatorului, 13.12.2026). */
async function startEmailAction__impl(fd: FormData) {
  const { user } = await me();
  if (!(await reverify(user, String(fd.get("password") ?? "")))) back("eroare=parola");
  try {
    await startEmailChange(user, String(fd.get("email") ?? ""));
    auditNote({ resourceId: user.id, changes: { email: "cod trimis pe adresa veche" } });
  } catch (e) {
    back(`eroare=${encodeURIComponent(e instanceof Error ? e.message : "email")}`);
  }
  revalidatePath(PAGE);
  back("email=cod");
}

/** C08: schimbarea e-mailului, pasul 2 — codul de pe adresa veche; pe adresa nouă pleacă linkul de activare. */
async function confirmEmailAction__impl(fd: FormData) {
  const { user } = await me();
  if (fd.get("cancel")) {
    await cancelEmailChange(user);
    revalidatePath(PAGE);
    back("email=anulat");
  }
  try {
    await confirmOldEmailCode(user, String(fd.get("code") ?? ""));
    auditNote({ resourceId: user.id, changes: { email: "link de activare trimis pe adresa nouă" } });
  } catch (e) {
    back(`eroare=${encodeURIComponent(e instanceof Error ? e.message : "cod")}`);
  }
  revalidatePath(PAGE);
  back("email=link");
}

export const saveAddressAction = auditedAction({ action: "customer.adrese.save", workspace: "customer", resourceType: "adresa", fields: ["label"] }, saveAddressAction__impl);
export const archiveAddressAction = auditedAction({ action: "customer.adrese.archive", workspace: "customer", resourceType: "adresa", fields: [] }, archiveAddressAction__impl);
export const startEmailAction = auditedAction({ action: "customer.email.start", workspace: "customer", resourceType: "cont", fields: [] }, startEmailAction__impl);
export const confirmEmailAction = auditedAction({ action: "customer.email.confirm", workspace: "customer", resourceType: "cont", fields: [] }, confirmEmailAction__impl);
export const revokeSessionAction = auditedAction({ action: "customer.securitate.revokeSession", workspace: "customer", resourceType: "sesiune", fields: [] }, revokeSessionAction__impl);
export const revokeOthersAction = auditedAction({ action: "customer.securitate.revokeOthers", workspace: "customer", resourceType: "sesiune", fields: [] }, revokeOthersAction__impl);
export const rectifyAction = auditedAction({ action: "customer.date.rectify", workspace: "customer", resourceType: "cont", fields: [] }, rectifyAction__impl);
export const deactivateAction = auditedAction({ action: "customer.cont.requestDeactivation", workspace: "customer", resourceType: "cerere-cont", fields: [] }, deactivateAction__impl);
