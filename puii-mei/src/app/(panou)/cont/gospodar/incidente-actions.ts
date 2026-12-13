"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { requireUser } from "@/server/session";
import { auditedAction } from "@/server/audit";
import { lotRepository } from "@/server/repositories/catalog";
import { reportIncident } from "@/server/incidents";

const PAGE = "/cont/gospodar/incidente";

/** Gospodarul raportează un incident în gospodăria LUI (lotul, dacă e dat, trebuie să fie al gospodăriei). */
async function reportIncidentFarmerAction__impl(fd: FormData) {
  const user = await requireUser(["gospodar"]);
  const s = (k: string) => String(fd.get(k) ?? "").trim();
  try {
    if (!user.farmSlug) throw new Error("Contul nu e legat de o gospodărie.");
    const lotCode = s("lotCode");
    if (lotCode) {
      const lot = await lotRepository.byCode(lotCode, { all: true });
      if (!lot || lot.farmSlug !== user.farmSlug) throw new Error("Lotul nu e al gospodăriei tale.");
    }
    const pen = Number(s("pen"));
    await reportIncident({ farmSlug: user.farmSlug, lotCode: lotCode || undefined, pen: Number.isInteger(pen) && pen > 0 ? pen : undefined, category: s("category"), severity: s("severity"), title: s("title"), description: s("description"), occurredOn: s("occurredOn") }, { name: user.name, role: user.role });
  } catch (e) {
    redirect(`${PAGE}?eroare=${encodeURIComponent(e instanceof Error ? e.message : "Nu s-a putut raporta.")}`);
  }
  revalidatePath(PAGE);
  revalidatePath("/cont/gospodar");
  redirect(`${PAGE}?ok=${encodeURIComponent("Incidentul a fost raportat. Compania a fost anunțată.")}`);
}

export const reportIncidentFarmerAction = auditedAction({ action: "gospodar.incidente.report", workspace: "household", resourceType: "incidente", fields: ["lotCode", "pen", "category", "severity", "title", "occurredOn"] }, reportIncidentFarmerAction__impl);
