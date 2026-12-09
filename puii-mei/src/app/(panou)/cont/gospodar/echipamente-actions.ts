"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { requireRole } from "@/server/auth";
import { auditedAction } from "@/server/audit";
import { reportIncidentFromForm } from "@/server/equipment";
import { notifyAdmins } from "@/server/notifications";
import { severityLabels } from "@/lib/equipment";
import { site } from "@/lib/site";

/** G06: gospodarul raportează o problemă la un echipament al gospodăriei lui (managerul o evaluează, adminul o închide). */
async function reportIncidentFarmerAction__impl(formData: FormData) {
  const user = await requireRole(["gospodar"]);
  if (!user.farmSlug) throw new Error("Neautorizat");
  const r = await reportIncidentFromForm(formData, user.farmSlug, `${user.name} (gospodar)`);
  if (!r.ok) redirect(`/cont/gospodar/echipamente?eroare=${encodeURIComponent(r.error)}`);
  await notifyAdmins(`Incident ${severityLabels[r.incident.severity].toLowerCase()} raportat de gospodar: ${user.farmSlug}`, `${r.incident.description}\n${site.url}/admin/gospodarii/${user.farmSlug}#echipamente`);
  revalidatePath("/cont/gospodar", "layout");
  revalidatePath("/cont/manager", "layout");
  revalidatePath("/admin", "layout");
  redirect("/cont/gospodar/echipamente?salvat=1");
}

export const reportIncidentFarmerAction = auditedAction({ action: "household.echipamente.incident", workspace: "household", resourceType: "incident", fields: ["equipmentId", "severity"] }, reportIncidentFarmerAction__impl);
