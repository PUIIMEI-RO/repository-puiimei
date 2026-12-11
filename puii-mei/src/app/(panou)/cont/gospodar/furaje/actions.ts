"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { requireRole } from "@/server/auth";
import { auditNote, auditedAction } from "@/server/audit";
import { canManageFarm } from "@/server/delivery";
import { lotRepository } from "@/server/repositories/catalog";
import { addMovement, addReception, declareStorage } from "@/server/feed-supply";

const PAGE = "/cont/gospodar/furaje";
const kgToGrams = (v: FormDataEntryValue | null) => Math.round(Number(String(v ?? "").replace(",", ".")) * 1000);

async function lotFor(fd: FormData) {
  const user = await requireRole(["gospodar"]);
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
  await done(() => addMovement(lot, { pen: Number(fd.get("pen")), phase: String(fd.get("phase") ?? ""), kind: fd.get("kind") === "pierdere" ? "pierdere" : "consum", grams: kgToGrams(fd.get("kg")), note: String(fd.get("note") ?? "").trim() || undefined, by: `${user.name} (${user.role})` }), "Mișcarea a fost înregistrată.");
}

/** Spațiul de depozitare declarat de gospodar (devine neverificat până la verificarea în teren). */
async function storageAction__impl(fd: FormData) {
  const user = await requireRole(["gospodar"]);
  const slug = user.farmSlug;
  if (!slug) throw new Error("Contul nu e legat de o gospodărie.");
  await done(() => declareStorage(slug, Number(String(fd.get("kg") ?? "").replace(",", ".")), fd.get("shared") === "on", String(fd.get("note") ?? "").trim() || undefined), "Spațiul a fost declarat; așteaptă verificarea.");
}

const meta = (action: string) => ({ action, workspace: "household" as const, resourceType: "furaje", fields: ["pen", "phase", "kg", "kind"] });
export const receptionAction = auditedAction(meta("household.furaje.reception"), receptionAction__impl);
export const movementAction = auditedAction(meta("household.furaje.movement"), movementAction__impl);
export const storageAction = auditedAction(meta("household.furaje.storage"), storageAction__impl);
