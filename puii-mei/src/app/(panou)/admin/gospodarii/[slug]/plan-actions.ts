"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { requireAdminCap } from "@/server/auth";
import { auditedAction } from "@/server/audit";
import { decideMeasurement } from "@/server/measurements";
import { processWaitingPreorders } from "@/server/allocation";

/**
 * GIS-01: adminul aprobă sau respinge o versiune propusă a planului măsurat. Aprobarea mută poziția gospodăriei pe
 * centrul parcelei (sursa exactă GEO-80) și reia comenzile în așteptare, care pot deveni eligibile.
 */
async function decideMeasurementAction__impl(formData: FormData) {
  const admin = await requireAdminCap("admin.gospodarii.scriere");
  const slug = String(formData.get("farmSlug") ?? "");
  const version = Number(formData.get("version"));
  const approve = formData.get("decision") === "aproba";
  const note = String(formData.get("note") ?? "").trim().slice(0, 500) || undefined;
  const back = `/admin/gospodarii/${encodeURIComponent(slug)}`;
  try {
    await decideMeasurement({ farmSlug: slug, version, approve, by: `${admin.name} (admin)`, note });
  } catch (e) {
    redirect(`${back}?eroare=${encodeURIComponent(e instanceof Error ? e.message : "Decizia nu a putut fi salvată.")}#plan`);
  }
  if (approve) await processWaitingPreorders();
  revalidatePath("/admin", "layout");
  revalidatePath("/cont/manager", "layout");
  redirect(`${back}?salvat=1#plan`);
}

export const decideMeasurementAction = auditedAction(
  { action: "admin.gospodarii.plan-dxf.decide", workspace: "admin", resourceType: "teren", fields: ["farmSlug", "version", "decision", "note"] },
  decideMeasurementAction__impl,
);
