"use server";

import { revalidatePath } from "next/cache";
import { requireAdminCap } from "@/server/auth";
import { auditedAction } from "@/server/audit";
import { requestPosition, resolveParcelIncident } from "@/server/delivery";
import { tourRepository } from "@/server/repositories/delivery";

/** GPS-LOG: cerere autorizată de poziție către curier, doar în tura activă (o singură poziție, nu urmărire). */
async function requestPositionAction__impl(tourId: string) {
  const admin = await requireAdminCap("admin.livrari.scriere");
  const tour = await tourRepository.byId(tourId);
  if (!tour) throw new Error("Tura nu există");
  await requestPosition(tour, admin);
  revalidatePath(`/admin/livrari/${tourId}`);
  revalidatePath(`/livrare/${tour.token}`);
}

export const requestPositionAction = auditedAction({ action: "admin.livrari.cerere-pozitie", workspace: "admin", resourceType: "livrare", fields: [] }, requestPositionAction__impl);

/** C05 (GC08-11): închide un incident de colet doar prin decizie autorizată, cu notă de evaluare. */
async function resolveIncidentAction__impl(tourId: string, parcelId: string, incidentId: string, fd: FormData) {
  const admin = await requireAdminCap("admin.livrari.scriere");
  const decision = String(fd.get("decision") ?? "");
  if (decision !== "conform-dupa-evaluare" && decision !== "retras") throw new Error("Decizie invalidă");
  await resolveParcelIncident(parcelId, incidentId, decision, String(fd.get("note") ?? ""), admin);
  revalidatePath(`/admin/livrari/${tourId}`);
}

export const resolveIncidentAction = auditedAction({ action: "admin.livrari.incident-inchis", workspace: "admin", resourceType: "livrare", fields: ["decision", "note"] }, resolveIncidentAction__impl);
