import "server-only";
import { randomBytes, randomInt } from "node:crypto";
import { headers } from "next/headers";
import { OTP_POLICY, deviceLabel, needsTouch, policyFor, sessionAlive, sessionExpiry, type AuthSession } from "@/lib/account-security";
import type { User } from "@/lib/domain";
import { store } from "./db/store";
import { hitRateLimit } from "./rate-limit";
import { keyedHash, safeEqual } from "./session-token";

/**
 * C08 · sesiunile verificate pe server (GC08-17). Fiecare autentificare creează o înregistrare; cookie-ul poartă doar
 * id-ul ei, semnat. Validarea la fiecare cerere: nerevocată, în durata maximă, fără inactivitate peste prag. Titularul
 * își vede sesiunile și le poate închide individual; schimbarea parolei / dezactivarea închid tot (sessionVersion).
 */
const SESSIONS = "auth-sessions";
const CHALLENGES = "auth-challenges";

export async function createSession(user: Pick<User, "id" | "role">, method: AuthSession["method"], now = new Date()): Promise<AuthSession> {
  const ua = (await headers()).get("user-agent");
  const s: AuthSession = {
    id: randomBytes(24).toString("base64url"),
    userId: user.id,
    role: user.role,
    createdAt: now.toISOString(),
    lastSeenAt: now.toISOString(),
    expiresAt: sessionExpiry(now, policyFor(user.role)).toISOString(),
    device: deviceLabel(ua),
    method,
  };
  await store.append(SESSIONS, s);
  return s;
}

/** Validează sesiunea din cookie; actualizează „văzut ultima dată” cel mult o dată la 5 minute. */
export async function checkSession(sid: string | undefined, userId: string, now = new Date()): Promise<AuthSession | null> {
  if (!sid) return null;
  const s = await store.get<AuthSession>(SESSIONS, sid);
  if (!s || s.userId !== userId || !sessionAlive(s, now, policyFor(s.role))) return null;
  if (needsTouch(s, now)) await store.update<AuthSession>(SESSIONS, sid, { lastSeenAt: now.toISOString() }).catch(() => undefined);
  return s;
}

export const sessionsOf = async (userId: string) => (await store.findBy<AuthSession>(SESSIONS, "userId", userId)).sort((a, b) => b.lastSeenAt.localeCompare(a.lastSeenAt));

/** Sesiunile încă active ale titularului (pentru pagina „Securitate”). */
export async function activeSessions(userId: string, now = new Date()) {
  return (await sessionsOf(userId)).filter((s) => sessionAlive(s, now, policyFor(s.role)));
}

/** Închide o sesiune a titularului (doar a lui). */
export async function revokeSession(userId: string, sid: string, reason: string) {
  return store.transact<AuthSession, boolean>(SESSIONS, sid, (cur) => {
    if (!cur || cur.userId !== userId || cur.revokedAt) return { result: false };
    return { patch: { revokedAt: new Date().toISOString(), revokedReason: reason }, result: true };
  });
}

/** Închide toate sesiunile titularului, eventual în afară de cea curentă. */
export async function revokeAllSessions(userId: string, reason: string, keep?: string) {
  let n = 0;
  for (const s of await activeSessions(userId)) if (s.id !== keep && (await revokeSession(userId, s.id, reason))) n++;
  return n;
}

/* ------------------------------------------------------------------ */
/* Cod unic pe e-mail (OTP) pentru profilul complet al clientului        */
/* ------------------------------------------------------------------ */

interface Challenge {
  id: string;
  userId: string;
  codeHash: string;
  createdAt: string;
  expiresAt: string;
  tries: number;
  usedAt?: string;
  returnTo?: string;
}

/** Creează o provocare nouă: codul de 6 cifre se întoarce o singură dată (pentru e-mail); se păstrează doar amprenta. */
export async function newChallenge(userId: string, returnTo?: string, now = new Date()) {
  const id = randomBytes(18).toString("base64url");
  const code = String(randomInt(0, 1_000_000)).padStart(6, "0");
  await store.append<Challenge>(CHALLENGES, {
    id,
    userId,
    codeHash: keyedHash("otp", `${id}:${code}`),
    createdAt: now.toISOString(),
    expiresAt: new Date(now.getTime() + OTP_POLICY.minutes * 60_000).toISOString(),
    tries: 0,
    ...(returnTo ? { returnTo } : {}),
  });
  return { id, code };
}

export type ChallengeResult = { ok: true; userId: string; returnTo?: string } | { ok: false; error: string };

/** Verifică codul: o singură folosire, expirare, maximum N încercări pe provocare și limită pe cont. */
export async function verifyChallenge(id: string, code: string, now = new Date()): Promise<ChallengeResult> {
  const c0 = await store.get<Challenge>(CHALLENGES, id);
  if (!c0) return { ok: false, error: "Codul a expirat. Autentifică-te din nou." };
  if (!(await hitRateLimit(`otp:${c0.userId}`, 10, 15 * 60)).allowed) return { ok: false, error: "Prea multe încercări. Încearcă din nou peste 15 minute." };
  return store.transact<Challenge, ChallengeResult>(CHALLENGES, id, (c) => {
    if (!c || c.usedAt || now.getTime() >= Date.parse(c.expiresAt)) return { result: { ok: false, error: "Codul a expirat. Autentifică-te din nou." } };
    if (c.tries >= OTP_POLICY.maxTries) return { result: { ok: false, error: "Prea multe coduri greșite. Autentifică-te din nou." } };
    if (!/^\d{6}$/.test(code) || !safeEqual(keyedHash("otp", `${id}:${code}`), c.codeHash)) {
      return { patch: { tries: c.tries + 1 }, result: { ok: false, error: "Cod greșit." } };
    }
    return { patch: { usedAt: now.toISOString() }, result: { ok: true, userId: c.userId, returnTo: c.returnTo } };
  });
}
