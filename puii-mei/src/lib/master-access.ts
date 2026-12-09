import type { User } from "@/lib/domain";

/**
 * MASTER vs Admin (CP-GC01 §2, GC-01). MASTER deține planul de control (reguli, formule, praguri, roluri,
 * permisiuni, cartonașe, module, DEMO); Admin gestionează business-ul existent. Dreptul MASTER se acordă
 * EXPLICIT, niciodată automat din rolul „admin”:
 *  - administratorul din variabilele de mediu (ADMIN_USER / ADMIN_PASSWORD, contul fondatorului);
 *  - conturile admin enumerate în MASTER_USERS (e-mail sau nume de utilizator, separate prin virgulă),
 *    configurate de fondator în Vercel — nu există cale din interfață prin care un admin să se promoveze.
 * Refuz implicit: orice altceva (inclusiv adminii obișnuiți și conturile DEMO) nu este MASTER.
 */
export function parseMasterUsers(raw: string | undefined | null): Set<string> {
  return new Set(
    (raw ?? "")
      .split(",")
      .map((s) => s.trim().toLowerCase())
      .filter(Boolean),
  );
}

export function isMasterUser(
  user: Pick<User, "id" | "role" | "email" | "username" | "status" | "demo"> | null | undefined,
  opts: { envAdminId: string; masterUsers: Set<string> },
): boolean {
  if (!user || user.role !== "admin" || user.status !== "activ") return false;
  if (user.id === opts.envAdminId) return true;
  if (user.demo) return false;
  const keys = [user.email, user.username].filter(Boolean).map((k) => String(k).trim().toLowerCase());
  return keys.some((k) => opts.masterUsers.has(k));
}
