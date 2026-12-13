"use server";

import { freezeContract } from "@/server/contract";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import type { PreorderStatus } from "@/lib/domain";
import { requireAdminCap } from "@/server/auth";
import { preorderRepository } from "@/server/repositories/preorders";
import { lotRepository } from "@/server/repositories/catalog";
import { parcelRepository } from "@/server/repositories/delivery";
import { normalizeLotCode } from "@/lib/lots";
import { site } from "@/lib/site";
import { notifyFarm, notifyOrderEvent } from "@/server/notifications";
import { processWaitingPreorders } from "@/server/allocation";
import { geoForLot, geoRecord } from "@/server/geo-eligibility";
import { GEO_POLICY } from "@/lib/geo-eligibility";
import { releaseSeats, reserveSeats } from "@/server/seats";
import { confirmIbanByPhone, rejectIban } from "@/server/iban";
import { auditedAction } from "@/server/audit";

const allowed: PreorderStatus[] = ["noua", "confirmata", "alocata-lot", "in-livrare", "livrata", "anulata"];

async function updatePreorderStatus__impl(formData: FormData) {
  await requireAdminCap("admin.comenzi.scriere");
  const id = String(formData.get("id") ?? "");
  const status = String(formData.get("status") ?? "") as PreorderStatus;
  if (!id || !allowed.includes(status)) throw new Error("Date invalide");
  const before = await preorderRepository.byId(id);
  // Locurile din lot (CG-04): anularea le eliberează; reactivarea unei comenzi anulate le ocupă din nou, dacă mai sunt.
  if (before?.lotCode && before.status === "anulata" && status !== "anulata") {
    if (!(await reserveSeats(before.lotCode, before.id, before.birds))) throw new Error(`Lotul ${before.lotCode} nu mai are ${before.birds} locuri libere`);
  }
  const updated = await preorderRepository.updateStatus(id, status);
  if (before?.lotCode && status === "anulata" && before.status !== "anulata") await releaseSeats(before.lotCode, before.id);
  if (updated && before?.status !== status && (status === "confirmata" || status === "livrata" || status === "anulata")) {
    await notifyOrderEvent(updated, status);
  }
  if (status === "anulata") await processWaitingPreorders();
  revalidatePath("/", "layout");
}

/** Alocă lotul unei precomenzi (necesar ca gospodarul s-o vadă și să-i genereze eticheta). */
async function updatePreorderLot__impl(formData: FormData) {
  const admin = await requireAdminCap("admin.comenzi.scriere");
  const id = String(formData.get("id") ?? "");
  const raw = String(formData.get("lotCode") ?? "");
  const lot = raw ? await lotRepository.byCode(normalizeLotCode(raw)) : null;
  if (!id || (raw && !lot)) throw new Error("Lot invalid");
  const parcel = await parcelRepository.byId(id);
  if (parcel?.loaded) throw new Error("Coletul a fost deja încărcat; lotul nu se mai poate schimba");
  const before = await preorderRepository.byId(id);
  if (!before) throw new Error("Precomandă inexistentă");
  // GEO-80 (GC-09): nici alocarea manuală nu trece peste limită sau fără coordonate verificate (fail closed).
  const geo = lot ? await geoForLot(before, lot) : null;
  if (lot && geo && geo.status !== "eligibil" && before.status !== "anulata") {
    throw new Error(geo.status === "peste-limita" ? `Gospodăria lotului ${lot.code} e la ${geo.distanceKm} km (limita GEO-80 e ${GEO_POLICY.limitKm} km în linie dreaptă)` : `Eligibilitate GEO-80 nedeterminată: ${geo.reason}`);
  }
  // C02: schimbarea gospodăriei pe o comandă cu contract = substituire, doar cu motiv scris (fără substituire silențioasă).
  const note = String(formData.get("reason") ?? "").trim();
  const contractFarm = before.contractVersions?.at(-1)?.inputs.farm?.slug;
  const substitution = Boolean(lot && contractFarm && contractFarm !== lot.farmSlug);
  if (substitution && note.length < 10) throw new Error("Comanda are deja contract cu altă gospodărie: scrie motivul schimbării (minim 10 caractere). Clientul va fi anunțat.");
  // Alocarea manuală respectă și ea locurile lotului (CG-04).
  const active = before.status !== "anulata";
  if (lot && active && before.lotCode !== lot.code && !(await reserveSeats(lot.code, before.id, before.birds))) {
    throw new Error(`Lotul ${lot.code} nu mai are ${before.birds} locuri libere`);
  }
  if (before.lotCode && before.lotCode !== lot?.code) await releaseSeats(before.lotCode, before.id);
  const updated = await preorderRepository.update(id, { lotCode: lot?.code ?? null, ...(lot ? { status: "alocata-lot" as const } : {}), ...(lot && geo ? { geo: geoRecord(geo, lot.farmSlug) } : {}) });
  if (updated && lot && before?.lotCode !== lot.code) {
    await notifyOrderEvent(updated, "alocata");
    await notifyFarm(lot.farmSlug, `Comandă nouă pe lotul ${lot.code}`, `Precomanda ${updated.number} (${updated.birds} pui, ${updated.customer.name}) a fost alocată lotului ${lot.code}.\n${site.url}/cont/gospodar`);
  }
  if (parcel && lot) await parcelRepository.update(id, { lotCode: lot.code, farmSlug: lot.farmSlug });
  if (updated && lot && before.lotCode !== lot.code) {
    const frozen = await freezeContract(id, { by: admin.email, reason: substitution ? "realocare" : "alocare", note: note || undefined });
    if (frozen && before.contractVersions?.length) await notifyOrderEvent(updated, "contract-modificat", frozen.changes.join(", "));
  }
  revalidatePath("/", "layout");
}

/** Confirmarea telefonică a unei schimbări de IBAN (altă persoană decât cea care a cerut-o, la un număr cunoscut). */
async function confirmIbanAction__impl(formData: FormData) {
  const admin = await requireAdminCap("admin.financiar.iban");
  const farmSlug = String(formData.get("farmSlug") ?? "");
  const r = await confirmIbanByPhone(admin, farmSlug, String(formData.get("changeId") ?? ""), String(formData.get("phone") ?? ""), String(formData.get("note") ?? "").trim() || undefined);
  revalidatePath("/", "layout");
  redirect(`/admin?${r.ok ? `ibanConfirmat=${encodeURIComponent(farmSlug)}` : `eroareIban=${encodeURIComponent(r.error)}`}#iban`);
}

async function rejectIbanAction__impl(formData: FormData) {
  const admin = await requireAdminCap("admin.financiar.iban");
  const farmSlug = String(formData.get("farmSlug") ?? "");
  const r = await rejectIban(admin, farmSlug, String(formData.get("changeId") ?? ""), String(formData.get("reason") ?? ""));
  revalidatePath("/", "layout");
  redirect(`/admin?${r.ok ? `ibanRespins=${encodeURIComponent(farmSlug)}` : `eroareIban=${encodeURIComponent(r.error)}`}#iban`);
}

/* AUD-001: fiecare acțiune lasă un eveniment de audit, în aceeași tranzacție cu modificarea. */
export const updatePreorderStatus = auditedAction({ action: "admin.comenzi.updatePreorderStatus", workspace: "admin", resourceType: "comenzi", fields: ["status", "lotCode", "reason", "decision", "category", "title", "amount", "date", "mode", "received", "choice", "declaredM2", "totalBirds", "startDate", "role", "standing", "kind", "pen", "type", "hours", "how"] }, updatePreorderStatus__impl);
export const updatePreorderLot = auditedAction({ action: "admin.comenzi.updatePreorderLot", workspace: "admin", resourceType: "comenzi", fields: ["status", "lotCode", "reason", "decision", "category", "title", "amount", "date", "mode", "received", "choice", "declaredM2", "totalBirds", "startDate", "role", "standing", "kind", "pen", "type", "hours", "how"] }, updatePreorderLot__impl);
export const confirmIbanAction = auditedAction({ action: "admin.comenzi.confirmIban", workspace: "admin", resourceType: "comenzi", fields: ["status", "lotCode", "reason", "decision", "category", "title", "amount", "date", "mode", "received", "choice", "declaredM2", "totalBirds", "startDate", "role", "standing", "kind", "pen", "type", "hours", "how"] }, confirmIbanAction__impl);
export const rejectIbanAction = auditedAction({ action: "admin.comenzi.rejectIban", workspace: "admin", resourceType: "comenzi", fields: ["status", "lotCode", "reason", "decision", "category", "title", "amount", "date", "mode", "received", "choice", "declaredM2", "totalBirds", "startDate", "role", "standing", "kind", "pen", "type", "hours", "how"] }, rejectIbanAction__impl);
