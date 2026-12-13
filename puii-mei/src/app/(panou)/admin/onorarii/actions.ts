"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { requireAdminCap } from "@/server/auth";
import { auditedAction } from "@/server/audit";
import { cancelDraft, createDraft, issueInvoice, markPaid } from "@/server/fee-invoices";

const back = (id?: string) => (id ? `/admin/onorarii/${encodeURIComponent(id)}` : "/admin/onorarii");
async function run(target: string, fn: () => Promise<unknown>, ok: string) {
  try {
    await fn();
  } catch (e) {
    redirect(`${target}?eroare=${encodeURIComponent(e instanceof Error ? e.message : "Nu s-a putut salva.")}`);
  }
  revalidatePath("/admin/onorarii");
  redirect(`${target}?ok=${encodeURIComponent(ok)}`);
}

/** Ciorna facturii de onorariu pentru un lot decontat (SC-041). */
async function createDraftAction__impl(fd: FormData) {
  const admin = await requireAdminCap("admin.financiar.scriere");
  let id = "";
  try {
    id = (await createDraft(String(fd.get("lotCode") ?? ""), admin)).id;
  } catch (e) {
    redirect(`${back()}?eroare=${encodeURIComponent(e instanceof Error ? e.message : "Nu s-a putut crea ciorna.")}`);
  }
  revalidatePath("/admin/onorarii");
  redirect(`${back(id)}?ok=${encodeURIComponent("Ciorna a fost creată.")}`);
}

async function issueAction__impl(fd: FormData) {
  const admin = await requireAdminCap("admin.financiar.scriere");
  const id = String(fd.get("id") ?? "");
  await run(back(id), () => issueInvoice(id, admin), "Factura a fost emisă.");
}

async function markPaidAction__impl(fd: FormData) {
  const admin = await requireAdminCap("admin.financiar.scriere");
  const id = String(fd.get("id") ?? "");
  await run(back(id), () => markPaid(id, { date: String(fd.get("date") ?? ""), reference: String(fd.get("reference") ?? "") }, admin), "Plata a fost înregistrată.");
}

async function cancelDraftAction__impl(fd: FormData) {
  const admin = await requireAdminCap("admin.financiar.scriere");
  const id = String(fd.get("id") ?? "");
  await run(back(id), () => cancelDraft(id, String(fd.get("reason") ?? ""), admin), "Ciorna a fost anulată.");
}

export const createDraftAction = auditedAction({ action: "admin.onorarii.createDraft", workspace: "admin", resourceType: "onorarii", fields: ["lotCode"] }, createDraftAction__impl);
export const issueAction = auditedAction({ action: "admin.onorarii.issue", workspace: "admin", resourceType: "onorarii", fields: ["id"] }, issueAction__impl);
export const markPaidAction = auditedAction({ action: "admin.onorarii.markPaid", workspace: "admin", resourceType: "onorarii", fields: ["id", "date", "reference"] }, markPaidAction__impl);
export const cancelDraftAction = auditedAction({ action: "admin.onorarii.cancelDraft", workspace: "admin", resourceType: "onorarii", fields: ["id", "reason"] }, cancelDraftAction__impl);
