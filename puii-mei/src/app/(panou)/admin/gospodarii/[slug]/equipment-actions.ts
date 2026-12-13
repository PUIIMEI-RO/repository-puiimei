"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { requireAdminCap } from "@/server/auth";
import { auditedAction } from "@/server/audit";
import { addEquipmentFromForm, advanceIncidentFromForm } from "@/server/equipment";
import { processWaitingPreorders } from "@/server/allocation";

/** G06: adminul gestionează inventarul și închide incidentele după verificare (reactivează capacitatea). */
async function addEquipmentAdminAction__impl(formData: FormData) {
  const admin = await requireAdminCap("admin.infrastructura.scriere");
  const slug = String(formData.get("farmSlug") ?? "");
  const err = await addEquipmentFromForm(formData, slug, `${admin.name} (admin)`);
  revalidatePath("/admin", "layout");
  redirect(`/admin/gospodarii/${encodeURIComponent(slug)}?${err ? `eroare=${encodeURIComponent(err)}` : "salvat=1"}#echipamente`);
}

async function advanceIncidentAdminAction__impl(formData: FormData) {
  const admin = await requireAdminCap("admin.infrastructura.scriere");
  const slug = String(formData.get("farmSlug") ?? "");
  const r = await advanceIncidentFromForm(formData, slug, "admin", `${admin.name} (admin)`);
  // Capacitatea reactivată poate primi comenzile din așteptare.
  if (r.ok && r.incident.status === "inchis") await processWaitingPreorders();
  revalidatePath("/admin", "layout");
  revalidatePath("/cont/manager", "layout");
  redirect(`/admin/gospodarii/${encodeURIComponent(slug)}?${r.ok ? "salvat=1" : `eroare=${encodeURIComponent(r.error)}`}#echipamente`);
}

export const addEquipmentAdminAction = auditedAction({ action: "admin.gospodarii.echipamente.add", workspace: "admin", resourceType: "echipament", fields: ["category", "name", "pen", "serial", "owner", "financer"] }, addEquipmentAdminAction__impl);
export const advanceIncidentAdminAction = auditedAction({ action: "admin.gospodarii.echipamente.incident-pas", workspace: "admin", resourceType: "incident", fields: ["incidentId", "to", "note"] }, advanceIncidentAdminAction__impl);
