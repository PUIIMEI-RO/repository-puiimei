import "server-only";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import type { User, UserRole } from "@/lib/domain";
import { cache } from "react";
import { policyFor, type AuthSession } from "@/lib/account-security";
import { SESSION_COOKIE, decodeSession, encodeSession } from "./session-token";
import { checkSession, createSession, revokeSession } from "./auth-sessions";
import { userRepository } from "./repositories/users";
import { isMasterUser, parseMasterUsers } from "@/lib/master-access";
import { adminCapsOf, type AdminCap } from "@/lib/ica/admin-caps";
import { decideAdminCap } from "@/lib/ica/librarian";

/** Administratorul definit prin variabilele de mediu (ADMIN_USER / ADMIN_PASSWORD). */
export const ENV_ADMIN_ID = "env-admin";

export function envAdmin(): User | null {
  if (!process.env.ADMIN_USER || !process.env.ADMIN_PASSWORD) return null;
  return {
    id: ENV_ADMIN_ID,
    email: process.env.ADMIN_USER.trim().toLowerCase(),
    name: "Administrator",
    phone: "",
    role: "admin",
    status: "activ",
    sessionVersion: 1,
    createdAt: "",
  };
}

/** Sesiunea curentă (C08): semnătura cookie-ului + înregistrarea de pe server, validă și nerevocată. O dată pe cerere. */
export const currentSession = cache(async (): Promise<{ user: User; session: AuthSession } | null> => {
  const jar = await cookies();
  const payload = decodeSession(jar.get(SESSION_COOKIE)?.value);
  if (!payload) return null;
  const user = payload.uid === ENV_ADMIN_ID ? envAdmin() : await userRepository.byId(payload.uid);
  if (!user || user.status !== "activ" || user.sessionVersion !== payload.v || user.role !== payload.role) return null;
  const session = await checkSession(payload.sid, user.id);
  return session ? { user, session } : null;
});

/** Utilizatorul autentificat (semnătură, sesiune pe server, versiunea sesiunii și statusul contului). */
export async function getCurrentUser(): Promise<User | null> {
  return (await currentSession())?.user ?? null;
}

/**
 * Pornește o sesiune nouă (C08): înregistrare pe server + cookie. Pentru client, cookie de sesiune al browserului, FĂRĂ
 * durată persistentă („ține-mă minte” nu există): o sesiune nouă de browser cere din nou autentificarea. Celelalte
 * roluri păstrează durata de până acum (policyFor).
 */
export async function startSession(user: User, method: AuthSession["method"] = "parola") {
  const jar = await cookies();
  const s = await createSession(user, method);
  const exp = Math.floor(Date.parse(s.expiresAt) / 1000);
  jar.set(SESSION_COOKIE, encodeSession({ uid: user.id, role: user.role, v: user.sessionVersion, exp, sid: s.id }), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    ...(policyFor(user.role).persistent ? { maxAge: exp - Math.floor(Date.now() / 1000) } : {}),
  });
  return s;
}

export async function endSession() {
  const jar = await cookies();
  const payload = decodeSession(jar.get(SESSION_COOKIE)?.value);
  if (payload?.sid) await revokeSession(payload.uid, payload.sid, "ieșire din cont").catch(() => undefined);
  jar.delete(SESSION_COOKIE);
}

/**
 * Cere un utilizator cu unul dintre roluri. Adminul are acces peste tot.
 * Fără sesiune validă → pagina de autentificare.
 */
export async function requireUser(roles: UserRole[], returnTo?: string): Promise<User> {
  const user = await getCurrentUser();
  if (!user) redirect(`/cont/autentificare${returnTo ? `?inapoi=${encodeURIComponent(returnTo)}` : ""}`);
  if (user.role !== "admin" && !roles.includes(user.role)) redirect("/cont");
  return user;
}

/** Capabilitățile VAMA efective ale contului (admin cu profil; MASTER = toate; restul = niciuna). */
export function adminCapsFor(user: User) {
  return adminCapsOf({ role: user.role, adminProfile: user.adminProfile, master: isMaster(user) });
}

/**
 * Pagini Admin: rolul „admin” + capabilitatea VAMA. Fără sesiune → autentificare; alt rol → /cont; admin fără
 * capabilitate → pagina „Acces refuzat” din Admin (cere doar „admin.panou”, deci fără buclă de redirecționare).
 */
export async function requireAdminPage(cap: AdminCap, returnTo?: string): Promise<User> {
  const user = await getCurrentUser();
  if (!user) redirect(`/cont/autentificare${returnTo ? `?inapoi=${encodeURIComponent(returnTo)}` : ""}`);
  if (user.role !== "admin") redirect("/cont");
  if (!decideAdminCap(adminCapsFor(user), cap).allow) {
    if (cap === "admin.panou") redirect("/cont");
    redirect(`/admin/acces-refuzat?cap=${encodeURIComponent(cap)}`);
  }
  return user;
}

/** Dreptul MASTER: explicit (adminul din mediu sau MASTER_USERS), niciodată implicit din rolul „admin”. */
export function isMaster(user: User | null | undefined): boolean {
  return isMasterUser(user, { envAdminId: ENV_ADMIN_ID, masterUsers: parseMasterUsers(process.env.MASTER_USERS) });
}

/** Pagini MASTER: fără sesiune → autentificare; admin fără drept MASTER → panoul Admin; restul → /cont. */
export async function requireMasterUser(returnTo?: string): Promise<User> {
  const user = await getCurrentUser();
  if (!user) redirect(`/cont/autentificare${returnTo ? `?inapoi=${encodeURIComponent(returnTo)}` : ""}`);
  if (!isMaster(user)) redirect(user.role === "admin" ? "/admin?master=refuzat" : "/cont");
  return user;
}
