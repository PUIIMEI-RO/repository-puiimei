"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { requireAdminCap } from "@/server/auth";
import { auditNote, auditedAction } from "@/server/audit";
import { lotRepository } from "@/server/repositories/catalog";
import { addException, verifyStorage } from "@/server/feed-supply";

const PAGE = "/admin/furaje";
async function done(fn: () => Promise<unknown>, ok: string) {
  try {
    await fn();
  } catch (e) {
    redirect(`${PAGE}?eroare=${encodeURIComponent(e instanceof Error ? e.message : "Nu s-a putut salva.")}`);
  }
  revalidatePath(PAGE);
  redirect(`${PAGE}?ok=${encodeURIComponent(ok)}`);
}

/** Verificarea în teren a spațiului de depozitare (capacitatea verificată contează la pornire). */
async function verifyStorageAction__impl(fd: FormData) {
  const admin = await requireAdminCap("admin.aprovizionare.scriere");
  const slug = String(fd.get("farmSlug") ?? "");
  const kg = Number(String(fd.get("kg") ?? "").replace(",", "."));
  await done(async () => {
    await verifyStorage(slug, kg, admin);
    auditNote({ resourceId: slug, changes: { verificatKg: String(kg) } });
  }, "Spațiul a fost verificat.");
}

/** Excepție documentată (motiv), care permite pornirea țarcului fără recepția integrală; rămâne în evidență. */
async function exceptionAction__impl(fd: FormData) {
  const admin = await requireAdminCap("admin.aprovizionare.scriere");
  const lot = await lotRepository.byCode(String(fd.get("lotCode") ?? ""), { all: true });
  if (!lot) redirect(`${PAGE}?eroare=${encodeURIComponent("Lotul nu există.")}`);
  const pen = Number(fd.get("pen"));
  await done(async () => {
    await addException(lot, pen, String(fd.get("reason") ?? ""), admin);
    auditNote({ resourceId: lot.code, changes: { tarc: String(pen), exceptie: "documentată" } });
  }, "Excepția a fost documentată.");
}

export const verifyStorageAction = auditedAction({ action: "admin.furaje.verifyStorage", workspace: "admin", resourceType: "furaje", fields: ["farmSlug", "kg"] }, verifyStorageAction__impl);
export const exceptionAction = auditedAction({ action: "admin.furaje.exception", workspace: "admin", resourceType: "furaje", fields: ["lotCode", "pen"] }, exceptionAction__impl);
