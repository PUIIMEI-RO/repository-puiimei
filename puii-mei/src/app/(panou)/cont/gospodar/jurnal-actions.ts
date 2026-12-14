"use server";

import { todayRo } from "@/lib/today-ro";
import { revalidatePath } from "next/cache";
import { dailyPenWork, growthEntryLabels, type GrowthEntryType } from "@/lib/growth-log";
import { nextPosition } from "@/lib/rotation";
import { lotPens } from "@/lib/growth";
import { requireRole } from "@/server/auth";
import { canManageFarm } from "@/server/delivery";
import { lotRepository } from "@/server/repositories/catalog";
import { photoRepository } from "@/server/repositories/delivery";
import { growthLogRepository } from "@/server/repositories/growth-log";
import { auditedAction } from "@/server/audit";
import { scheduleWeekDigestCheck } from "@/server/weekly-digest";

export type GrowthFormState = { status: "idle" } | { status: "ok"; message: string } | { status: "error"; error: string };

const num = (v: FormDataEntryValue | null) => {
  const n = Number(String(v ?? "").replace(",", "."));
  return Number.isFinite(n) && String(v ?? "").trim() !== "" ? n : undefined;
};

/**
 * O înregistrare în jurnalul de creștere: mutarea țarcului (pe amplasamentul zilei din circuitul de 14, cu fotografie,
 * fără GPS — CP-GC01 G05), hrănire, apă, tratament,
 * curățenie, pierderi, poza săptămânii, verificare veterinară. Jurnalul nu se modifică ulterior.
 */
async function addGrowthEntryAction__impl(_p: GrowthFormState, formData: FormData): Promise<GrowthFormState> {
  const user = await requireRole(["gospodar"]);
  const lot = await lotRepository.byCode(String(formData.get("lotCode") ?? ""), { all: true });
  if (!lot || !canManageFarm(user, lot.farmSlug)) return { status: "error", error: "Neautorizat." };
  const type = String(formData.get("type") ?? "") as GrowthEntryType;
  if (!Object.hasOwn(growthEntryLabels, type)) return { status: "error", error: "Alege ce ai făcut." };
  const penRaw = num(formData.get("pen"));
  const pen = penRaw !== undefined && Number.isInteger(penRaw) && penRaw >= 1 && penRaw <= lotPens(lot) ? penRaw : undefined;
  const date = String(formData.get("date") ?? "").trim() || todayRo();
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return { status: "error", error: "Data nu e validă." };
  let position: number | undefined;
  if (type === "mutare" || type === "asternut" || type === "interior-vreme") {
    const when = new Date(`${date}T12:00:00Z`);
    const start = lot.penStarts?.find((p) => p.n === pen);
    if (!start) return { status: "error", error: "Alege un țarc pornit." };
    if (!Number.isFinite(when.getTime()) || when.toISOString().slice(0, 10) !== date || date > todayRo() || dailyPenWork(lot, start.date, when) !== (type === "interior-vreme" ? "mutare" : type)) {
      return { status: "error", error: "Lucrarea nu se aplică acestui țarc la data aleasă." };
    }
    // G05 (fondator, 09.12.2026): amplasamentul se calculează pe server (nu din formular) — URMĂTORUL amplasament
    // simulat după ultima mutare confirmată a țarcului; o singură mutare pe țarc și zi.
    // Fondator (13.12.2026): când vremea nu permite, țarcul rămâne la interior — ziua ține locul mutării, circuitul nu avansează.
    if (type === "mutare" || type === "interior-vreme") {
      const sameDay = (await growthLogRepository.byLot(lot.code)).some((e) => (e.type === "mutare" || e.type === "interior-vreme") && e.pen === pen && e.date === date);
      if (sameDay) return { status: "error", error: "Pentru acest țarc ziua aleasă e deja notată (mutare sau interior)." };
    }
    if (type === "mutare") {
      const moves = (await growthLogRepository.byLot(lot.code)).filter((e) => e.type === "mutare" && e.pen === pen).sort((a, b) => a.at.localeCompare(b.at));
      if (moves.some((e) => e.date === date)) return { status: "error", error: "Mutarea acestui țarc e deja notată pentru ziua aleasă." };
      position = nextPosition(moves.at(-1)?.position ?? null);
    }
  }
  const photo = formData.get("photo") as File | null;
  if (type === "poza" && !(photo && photo.size > 0)) return { status: "error", error: "Fă poza (puii și țarcul)." };
  if (type === "mutare" && !(photo && photo.size > 0)) return { status: "error", error: "Fă o poză cu țarcul pe noul amplasament." };
  if (photo && photo.size > 3.5 * 1024 * 1024) return { status: "error", error: "Poza e prea mare." };
  const vetName = String(formData.get("vetName") ?? "").trim();
  if (type === "veterinar" && vetName.length < 3) return { status: "error", error: "Scrie numele medicului veterinar." };
  const count = num(formData.get("count"));
  if (type === "mortalitate" && !(count && count > 0)) return { status: "error", error: "Scrie câți pui." };

  const photoId = photo && photo.size > 0 ? await photoRepository.save(photo, `lot:${lot.code}`) : undefined;
  await growthLogRepository.create({
    lotCode: lot.code,
    farmSlug: lot.farmSlug,
    pen,
    type,
    date,
    note: String(formData.get("note") ?? "").trim().slice(0, 500),
    count: type === "mortalitate" ? Math.round(count!) : undefined,
    position,
    // Mutarea și așternutul nu folosesc GPS (G05); poziția GPS rămâne doar la celelalte notări, dacă vine.
    lat: type === "asternut" || type === "mutare" || type === "interior-vreme" ? undefined : num(formData.get("lat")),
    lng: type === "asternut" || type === "mutare" || type === "interior-vreme" ? undefined : num(formData.get("lng")),
    photoId,
    vetName: type === "veterinar" ? vetName : undefined,
    by: `${user.name} (${user.role})`,
  });
  // C07: o notare din jurnal (mutare, poză) poate fi ultimul pas al săptămânii ⇒ rezumatul pleacă automat.
  await scheduleWeekDigestCheck(lot.code);
  revalidatePath("/cont/gospodar", "layout");
  revalidatePath("/cont/manager", "layout");
  revalidatePath("/admin", "layout");
  revalidatePath("/comanda", "layout");
  return { status: "ok", message: `${growthEntryLabels[type]}${pen ? ` · țarcul ${pen}` : ""}${position ? ` · poziția ${position}` : ""}: notat.` };
}

/* AUD-001: fiecare acțiune lasă un eveniment de audit, în aceeași tranzacție cu modificarea. */
export const addGrowthEntryAction = auditedAction({ action: "household.jurnal.addGrowthEntry", workspace: "household", resourceType: "jurnal", fields: ["status", "lotCode", "reason", "decision", "category", "title", "amount", "date", "mode", "received", "choice", "declaredM2", "totalBirds", "startDate", "role", "standing", "kind", "pen", "type", "hours", "how"] }, addGrowthEntryAction__impl);
