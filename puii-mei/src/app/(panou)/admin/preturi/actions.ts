"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { requireAdminCap } from "@/server/auth";
import { priceSettingsRepository } from "@/server/repositories/settings";
import { auditedAction } from "@/server/audit";

async function savePriceAction__impl(formData: FormData) {
  const admin = await requireAdminCap("admin.financiar.scriere");
  const price = Number(String(formData.get("pricePerKg") ?? "").replace(",", "."));
  const note = String(formData.get("note") ?? "").trim().slice(0, 300);
  const season = String(formData.get("season") ?? "").trim().slice(0, 60);
  if (!season) redirect("/admin/preturi?eroare=" + encodeURIComponent("Scrie sezonul pentru care fixezi prețul (ex. Iarna 2026–2027)."));
  if (!Number.isFinite(price) || price < 5 || price > 500) redirect("/admin/preturi?eroare=" + encodeURIComponent("Prețul pe kg trebuie să fie între 5 și 500 lei."));
  await priceSettingsRepository.save({
    at: new Date().toISOString(),
    by: `${admin.name} (admin)`,
    pricePerKg: Math.round(price * 100) / 100,
    season,
    note: note || undefined,
  });
  revalidatePath("/", "layout");
  redirect("/admin/preturi?salvat=1");
}

/* AUD-001: fiecare acțiune lasă un eveniment de audit, în aceeași tranzacție cu modificarea. */
export const savePriceAction = auditedAction({ action: "admin.preturi.savePrice", workspace: "admin", resourceType: "preturi", fields: ["pricePerKg", "season"] }, savePriceAction__impl);
