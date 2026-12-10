"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { z } from "zod";
import { roleHome } from "@/lib/roles";
import { verifyPassword, hashPassword } from "@/server/password";
import { setupLinkValid, userRepository } from "@/server/repositories/users";
import { envAdmin, startSession } from "@/server/session";
import { safeEqual, sessionSecretReady, signPayload, verifyPayload } from "@/server/session-token";
import { newChallenge, verifyChallenge } from "@/server/auth-sessions";
import { sendEmail } from "@/server/email";
import { deliverInApp } from "@/server/inbox";
import { OTP_POLICY, type AuthSession } from "@/lib/account-security";
import type { User } from "@/lib/domain";
import { safeInternalPath } from "@/lib/safe-return";
import { auditNote, auditedAction } from "@/server/audit";

export type AuthFormState = { status: "idle" } | { status: "error"; message: string; email?: string } | { status: "otp"; to: string; message?: string };

/** C08: cookie scurt cu id-ul provocării OTP (semnat, 10 minute); codul în sine nu stă în cookie. */
const OTP_COOKIE = "puii_otp";

const maskEmail = (e: string) => e.replace(/^(.)(.*)(@.*)$/, (_m, a: string, b: string, c: string) => `${a}${"•".repeat(Math.min(b.length, 6))}${c}`);

/** Sesiunea pornește + alertă de securitate în aplicație (C08: conectare nouă, cu dispozitivul). */
async function openSession(user: User, method: AuthSession["method"]) {
  const s = await startSession(user, method);
  if (user.id !== "env-admin") {
    await deliverInApp([user.id], { title: `Conectare nouă în cont: ${s.device}`, body: "Dacă nu ai fost tu, închide sesiunea din „Securitate” și schimbă parola.", priority: "normala" }).catch(() => undefined);
  }
}

/** Protecție simplă la încercări repetate (per instanță de server). */
const attempts = new Map<string, { count: number; until: number }>();
const MAX_ATTEMPTS = 5;
const LOCK_MINUTES = 15;

function isLocked(key: string) {
  const a = attempts.get(key);
  return Boolean(a && a.count >= MAX_ATTEMPTS && a.until > Date.now());
}
function fail(key: string) {
  const a = attempts.get(key);
  const fresh = !a || a.until < Date.now();
  attempts.set(key, { count: fresh ? 1 : a!.count + 1, until: Date.now() + LOCK_MINUTES * 60_000 });
}

/** Acceptă doar adrese interne, ca redirecționarea să nu poată duce în afara site-ului. */
/** NAV-09: doar rute interne (refuză `//gazda`, `/\\gazda`, scheme, `..`). */
const safeReturn = (value: FormDataEntryValue | null) => safeInternalPath(value);

async function login__impl(_prev: AuthFormState, formData: FormData): Promise<AuthFormState> {
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const password = String(formData.get("password") ?? "");
  if (!email || !password) return { status: "error", message: "Completează emailul (sau numele de utilizator) și parola.", email };
  if (!sessionSecretReady()) {
    console.error("[puii-mei] Autentificare oprită: SESSION_SECRET lipsește sau e prea scurt.");
    return { status: "error", message: "Autentificarea e oprită temporar: platforma nu e configurată complet (SESSION_SECRET). Anunță administratorul.", email };
  }
  if (isLocked(email)) {
    return { status: "error", message: `Prea multe încercări. Încearcă din nou peste ${LOCK_MINUTES} minute.`, email };
  }

  const admin = envAdmin();
  let user = null;
  if (admin && email === admin.email && safeEqual(password, process.env.ADMIN_PASSWORD ?? "")) {
    user = admin;
  } else {
    // Fără „@”: nume de utilizator (ex. „ionut”); altfel adresa de e-mail.
    const found = email.includes("@") ? await userRepository.byEmail(email) : await userRepository.byUsername(email);
    if (found && found.status === "activ" && (await verifyPassword(password, found.passwordHash))) user = found;
  }
  if (!user) {
    fail(email);
    return { status: "error", message: "Date de autentificare greșite.", email };
  }

  attempts.delete(email);
  // C08: profilul complet al clientului cere, la fiecare sesiune, și un cod unic trimis pe e-mail.
  if (user.role === "client") {
    const ret = safeReturn(formData.get("inapoi")) ?? undefined;
    const { id, code } = await newChallenge(user.id, ret);
    await sendEmail({
      to: user.email,
      subject: "Codul tău de intrare în contul Puii mei",
      text: `Codul pentru intrarea în cont este ${code}. E valabil ${OTP_POLICY.minutes} minute. Dacă nu ai cerut tu, ignoră mesajul.`,
      html: `<p>Codul pentru intrarea în cont este <strong>${code}</strong>.</p><p>E valabil ${OTP_POLICY.minutes} minute. Dacă nu ai cerut tu, ignoră mesajul.</p>`,
    });
    const jar = await cookies();
    jar.set(OTP_COOKIE, signPayload({ cid: id, exp: Math.floor(Date.now() / 1000) + OTP_POLICY.minutes * 60 }), {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/cont",
      maxAge: OTP_POLICY.minutes * 60,
    });
    auditNote({ resourceId: user.id, changes: { pas: "parolă corectă, cod trimis pe e-mail" } });
    return { status: "otp", to: maskEmail(user.email) };
  }
  if (user.id !== "env-admin") await userRepository.update(user.id, { lastLoginAt: new Date().toISOString() });
  await openSession(user, "parola");
  redirect(safeReturn(formData.get("inapoi")) ?? roleHome[user.role]);
}

/** C08: al doilea pas pentru client — codul din e-mail; o singură folosire, expirare, încercări limitate. */
async function verifyOtp__impl(_prev: AuthFormState, formData: FormData): Promise<AuthFormState> {
  const jar = await cookies();
  const p = verifyPayload<{ cid: string; exp: number }>(jar.get(OTP_COOKIE)?.value);
  if (!p) return { status: "error", message: "Codul a expirat. Autentifică-te din nou." };
  const code = String(formData.get("code") ?? "").replace(/\s/g, "");
  const r = await verifyChallenge(p.cid, code);
  if (!r.ok) {
    if (r.error === "Cod greșit.") return { status: "otp", to: "adresa ta de e-mail", message: "Cod greșit. Verifică e-mailul și încearcă din nou." };
    jar.delete(OTP_COOKIE);
    return { status: "error", message: r.error };
  }
  const user = await userRepository.byId(r.userId);
  if (!user || user.status !== "activ" || user.role !== "client") {
    jar.delete(OTP_COOKIE);
    return { status: "error", message: "Contul nu e activ." };
  }
  jar.delete(OTP_COOKIE);
  await userRepository.update(user.id, { lastLoginAt: new Date().toISOString() });
  await openSession(user, "parola+otp");
  redirect(r.returnTo ?? roleHome[user.role]);
}

const passwordSchema = z
  .object({
    password: z
      .string()
      .min(10, "Parola trebuie să aibă cel puțin 10 caractere.")
      .max(200, "Parola este prea lungă.")
      .regex(/[A-Za-zĂÂÎȘȚăâîșț]/, "Parola trebuie să conțină cel puțin o literă.")
      .regex(/\d/, "Parola trebuie să conțină cel puțin o cifră."),
    confirm: z.string(),
  })
  .refine((d) => d.password === d.confirm, { message: "Parolele nu coincid.", path: ["confirm"] });

/** Setarea parolei din linkul de invitație / resetare. */
async function activateAccount__impl(token: string, _prev: AuthFormState, formData: FormData): Promise<AuthFormState> {
  const user = await userRepository.bySetupToken(token);
  if (!user || !setupLinkValid(user)) {
    return { status: "error", message: "Linkul nu mai este valid. Cere unul nou administratorului." };
  }
  const parsed = passwordSchema.safeParse({ password: formData.get("password"), confirm: formData.get("confirm") });
  if (!parsed.success) return { status: "error", message: parsed.error.issues[0].message };

  const updated = await userRepository.update(user.id, {
    passwordHash: await hashPassword(parsed.data.password),
    status: "activ",
    sessionVersion: user.sessionVersion + 1,
    // Linkul se folosește o singură dată (valorile goale îl invalidează).
    setupToken: "",
    setupExpiresAt: "",
    lastLoginAt: new Date().toISOString(),
  });
  auditNote({ resourceId: user.id, householdId: user.farmSlug ?? null, changes: { canal: "link de activare (o singură dată)", rol: user.role, activat: "parolă aleasă de titular" } });
  await openSession(updated ?? user, "activare");
  redirect(roleHome[user.role]);
}

/* AUD-001: fiecare acțiune lasă un eveniment de audit, în aceeași tranzacție cu modificarea. */
export const login = auditedAction({ action: "public.cont.login", workspace: "public", resourceType: "cont", fields: ["status", "lotCode", "reason", "decision", "category", "title", "amount", "date", "mode", "received", "choice", "declaredM2", "totalBirds", "startDate", "role", "standing", "kind", "pen", "type", "hours", "how"] }, login__impl);
export const activateAccount = auditedAction({ action: "public.cont.activateAccount", workspace: "public", resourceType: "cont", fields: ["status", "lotCode", "reason", "decision", "category", "title", "amount", "date", "mode", "received", "choice", "declaredM2", "totalBirds", "startDate", "role", "standing", "kind", "pen", "type", "hours", "how"] }, activateAccount__impl);
export const verifyOtp = auditedAction({ action: "public.cont.verifyOtp", workspace: "public", resourceType: "cont", fields: [] }, verifyOtp__impl);
