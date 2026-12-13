"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { requireMaster } from "@/server/auth";
import { auditNote, auditedAction } from "@/server/audit";
import { userRepository } from "@/server/repositories/users";
import { ADMIN_PROFILES, isAdminProfile } from "@/lib/ica/admin-caps";

const PAGE = "/master/vama";

/**
 * MASTER: atribuie profilul VAMA unui cont de admin (CP-ADMIN-DESKTOP, R1). Doar MASTER; adminul nu își poate schimba
 * singur drepturile. Efect imediat: capabilitățile se recalculează la fiecare cerere, din cont.
 */
async function setAdminProfileAction__impl(fd: FormData) {
  await requireMaster();
  const userId = String(fd.get("userId") ?? "");
  const profile = String(fd.get("profile") ?? "");
  try {
    const target = await userRepository.byId(userId);
    if (!target || target.role !== "admin") throw new Error("Contul nu există sau nu este de admin.");
    if (!isAdminProfile(profile)) throw new Error("Profil necunoscut.");
    await userRepository.update(userId, { adminProfile: profile });
    auditNote({ resourceId: userId, changes: { adminProfile: { from: target.adminProfile ?? "complet (implicit)", to: profile } } });
  } catch (e) {
    redirect(`${PAGE}?eroare=${encodeURIComponent(e instanceof Error ? e.message : "Nu s-a putut salva.")}#profiluri-admin`);
  }
  revalidatePath(PAGE);
  redirect(`${PAGE}?ok=${encodeURIComponent(`Profilul „${ADMIN_PROFILES[profile as keyof typeof ADMIN_PROFILES].label}” a fost atribuit.`)}#profiluri-admin`);
}

export const setAdminProfileAction = auditedAction({ action: "master.vama.setAdminProfile", workspace: "master", resourceType: "utilizator", fields: ["userId", "profile"] }, setAdminProfileAction__impl);
