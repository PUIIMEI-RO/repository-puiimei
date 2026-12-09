"use server";

import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/server/auth";
import { auditedAction } from "@/server/audit";
import { requestPosition } from "@/server/delivery";
import { tourRepository } from "@/server/repositories/delivery";

/** GPS-LOG: cerere autorizată de poziție către curier, doar în tura activă (o singură poziție, nu urmărire). */
async function requestPositionAction__impl(tourId: string) {
  const admin = await requireAdmin();
  const tour = await tourRepository.byId(tourId);
  if (!tour) throw new Error("Tura nu există");
  await requestPosition(tour, admin);
  revalidatePath(`/admin/livrari/${tourId}`);
  revalidatePath(`/livrare/${tour.token}`);
}

export const requestPositionAction = auditedAction({ action: "admin.livrari.cerere-pozitie", workspace: "admin", resourceType: "livrare", fields: [] }, requestPositionAction__impl);
