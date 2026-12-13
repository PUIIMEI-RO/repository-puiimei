import "server-only";
import type { User, UserRole } from "@/lib/domain";
import { getCurrentUser, isMaster } from "./session";
import { adminCapsOf, type AdminCap } from "@/lib/ica/admin-caps";
import { decideAdminCap } from "@/lib/ica/librarian";

/**
 * Verificări de acces pentru server actions și route handlers (pe lângă proxy,
 * care redirecționează paginile protejate spre autentificare).
 */
export async function requireRole(roles: UserRole[], opts: { admin?: AdminCap } = {}): Promise<User> {
  const user = await getCurrentUser();
  if (!user) throw new Error("Neautorizat");
  if (roles.includes(user.role)) return user;
  // VAMA: adminul nu mai trece automat prin gărzile altor roluri. Intră doar unde acțiunea declară
  // capabilitatea de admin cerută și profilul lui o are (MASTER are tot). Implicit refuz.
  if (user.role === "admin" && opts.admin) {
    const d = decideAdminCap(adminCapsOf({ role: user.role, adminProfile: user.adminProfile, master: isMaster(user) }), opts.admin);
    if (d.allow) return user;
    throw new Error(`Neautorizat: profilul tău de admin nu include „${opts.admin}”.`);
  }
  throw new Error("Neautorizat");
}

/** Doar administratorii. */
export async function requireAdmin(): Promise<User> {
  return requireRole(["admin"]);
}

/**
 * Server actions Admin: rolul „admin” + capabilitatea VAMA cerută (profilul atribuit din MASTER). Implicit refuz.
 * MASTER are toate capabilitățile.
 */
export async function requireAdminCap(cap: AdminCap): Promise<User> {
  const user = await getCurrentUser();
  if (!user || user.role !== "admin") throw new Error("Neautorizat");
  const d = decideAdminCap(adminCapsOf({ role: user.role, adminProfile: user.adminProfile, master: isMaster(user) }), cap);
  if (!d.allow) throw new Error(`Neautorizat: profilul tău de admin nu include „${cap}”.`);
  return user;
}

/** Doar MASTER (planul de control, CP-GC01 §2 / GC-01). Un admin obișnuit este refuzat. */
export async function requireMaster(): Promise<User> {
  const user = await getCurrentUser();
  if (!user || !isMaster(user)) throw new Error("Neautorizat: doar MASTER.");
  return user;
}
