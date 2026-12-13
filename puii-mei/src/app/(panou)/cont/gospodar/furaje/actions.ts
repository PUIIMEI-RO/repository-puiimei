"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { requireRole } from "@/server/auth";
import { auditNote, auditedAction } from "@/server/audit";
import { canManageFarm } from "@/server/delivery";
import { lotRepository } from "@/server/repositories/catalog";
import { addMovement, addReception, declareStorage } from "@/server/feed-supply";
import { markPoPaid, movePoById, receivePo } from "@/server/procurement";
import type { PoMove } from "@/lib/procurement";
import type { FeedMovement } from "@/lib/feed-supply";
import { LOSS_KINDS } from "@/lib/procurement";
import { addSupplyOutflow } from "@/server/supplies";

const LOSS_KEYS = Object.keys(LOSS_KINDS);

const PAGE = "/cont/gospodar/furaje";
const kgToGrams = (v: FormDataEntryValue | null) => Math.round(Number(String(v ?? "").replace(",", ".")) * 1000);

async function lotFor(fd: FormData) {
  const user = await requireRole(["gospodar"], { admin: "admin.aprovizionare.scriere" });
  const lot = await lotRepository.byCode(String(fd.get("lotCode") ?? ""), { all: true });
  if (!lot || !canManageFarm(user, lot.farmSlug)) throw new Error("Neautorizat");
  return { user, lot };
}

async function done(fn: () => Promise<unknown>, ok: string) {
  try {
    await fn();
  } catch (e) {
    redirect(`${PAGE}?eroare=${encodeURIComponent(e instanceof Error ? e.message : "Nu s-a putut salva.")}`);
  }
  revalidatePath(PAGE);
  redirect(`${PAGE}?ok=${encodeURIComponent(ok)}`);
}

/** Recepția furajelor pe țarc și fază, cu lotul de furaj și furnizorul (trasabilitate). */
async function receptionAction__impl(fd: FormData) {
  const { user, lot } = await lotFor(fd);
  const pen = Number(fd.get("pen"));
  await done(async () => {
    await addReception(lot, { pen, phase: String(fd.get("phase") ?? ""), grams: kgToGrams(fd.get("kg")), feedLot: String(fd.get("feedLot") ?? ""), supplier: String(fd.get("supplier") ?? ""), by: `${user.name} (${user.role})`, ...(String(fd.get("viaDepot") ?? "").trim() ? { viaDepot: String(fd.get("viaDepot")).trim() } : {}) });
    auditNote({ resourceId: lot.code, changes: { tarc: String(pen), faza: String(fd.get("phase")), kg: String(fd.get("kg")) } });
  }, "Recepția a fost înregistrată.");
}

/** Consumul sau pierderea de furaj, separat de recepție. */
async function movementAction__impl(fd: FormData) {
  const { user, lot } = await lotFor(fd);
  await done(() => addMovement(lot, { pen: Number(fd.get("pen")), phase: String(fd.get("phase") ?? ""), kind: fd.get("kind") === "pierdere" ? "pierdere" : "consum", lossKind: (LOSS_KEYS.includes(String(fd.get("lossKind"))) ? String(fd.get("lossKind")) : undefined) as FeedMovement["lossKind"], grams: kgToGrams(fd.get("kg")), note: String(fd.get("note") ?? "").trim() || undefined, by: `${user.name} (${user.role})` }), "Mișcarea a fost înregistrată.");
}

/** Spațiul de depozitare declarat de gospodar (devine neverificat până la verificarea în teren). */
async function storageAction__impl(fd: FormData) {
  const user = await requireRole(["gospodar"]);
  const slug = user.farmSlug;
  if (!slug) throw new Error("Contul nu e legat de o gospodărie.");
  await done(() => declareStorage(slug, Number(String(fd.get("kg") ?? "").replace(",", ".")), fd.get("shared") === "on", String(fd.get("note") ?? "").trim() || undefined), "Spațiul a fost declarat; așteaptă verificarea.");
}

async function farmer() {
  const user = await requireRole(["gospodar"]);
  if (!user.farmSlug) throw new Error("Contul nu e legat de o gospodărie.");
  return { role: "gospodar" as const, name: user.name, farmSlug: user.farmSlug };
}
const f = (fd: FormData, k: string) => String(fd.get(k) ?? "").trim();

/** Gospodăria, cumpărătorul, aprobă (sau anulează) comanda pregătită de companie pe mandat. */
async function movePoAction__impl(fd: FormData) {
  const actor = await farmer();
  await done(() => movePoById(f(fd, "id"), f(fd, "move") as PoMove, f(fd, "note"), actor), "Comanda a fost actualizată.");
}

/** Recepția pe comandă: furajele intră direct în stocul țarcului, cu lotul furnizorului. */
async function receivePoAction__impl(fd: FormData) {
  const actor = await farmer();
  const pen = Number(f(fd, "pen"));
  await done(() => receivePo(f(fd, "id"), { lineId: f(fd, "lineId"), quantity: Number(f(fd, "quantity").replace(",", ".")), supplierLot: f(fd, "supplierLot") || undefined, pen: pen > 0 ? pen : undefined, nonconformity: f(fd, "nonconformity") || undefined }, actor), "Recepția a fost înregistrată.");
}

/** Plata gospodăriei către furnizor (din contul gospodăriei): se notează referința. */
async function paidPoAction__impl(fd: FormData) {
  const actor = await farmer();
  await done(() => markPoPaid(f(fd, "id"), { date: f(fd, "date"), reference: f(fd, "reference") }, actor), "Plata a fost notată.");
}

/** Folosirea sau pierderea de pui, așternut, materiale: declarația gospodarului (stocul nu poate deveni negativ). */
async function supplyOutflowAction__impl(fd: FormData) {
  const actor = await farmer();
  const pen = Number(f(fd, "pen"));
  await done(() => addSupplyOutflow(actor.farmSlug, { item: f(fd, "item"), kind: f(fd, "kind"), quantity: Number(f(fd, "quantity").replace(",", ".")), lossKind: f(fd, "lossKind") || undefined, note: f(fd, "note") || undefined, lotCode: f(fd, "lotCode") || undefined, pen: pen > 0 ? pen : undefined }, `${actor.name} (gospodar)`), "Mișcarea a fost înregistrată.");
}

const meta = (action: string) => ({ action, workspace: "household" as const, resourceType: "furaje", fields: ["pen", "phase", "kg", "kind"] });
export const receptionAction = auditedAction(meta("household.furaje.reception"), receptionAction__impl);
export const movementAction = auditedAction(meta("household.furaje.movement"), movementAction__impl);
export const storageAction = auditedAction(meta("household.furaje.storage"), storageAction__impl);
export const movePoFarmerAction = auditedAction({ action: "household.aprovizionare.movePo", workspace: "household", resourceType: "aprovizionare", fields: ["id", "move", "note"] }, movePoAction__impl);
export const receivePoFarmerAction = auditedAction({ action: "household.aprovizionare.receivePo", workspace: "household", resourceType: "aprovizionare", fields: ["id", "lineId", "quantity", "supplierLot", "pen", "nonconformity"] }, receivePoAction__impl);
export const paidPoFarmerAction = auditedAction({ action: "household.aprovizionare.paidPo", workspace: "household", resourceType: "aprovizionare", fields: ["id", "date", "reference"] }, paidPoAction__impl);
export const supplyOutflowAction = auditedAction({ action: "household.stoc.outflow", workspace: "household", resourceType: "stoc", fields: ["item", "kind", "quantity", "lossKind", "lotCode", "pen"] }, supplyOutflowAction__impl);
