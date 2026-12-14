"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { auditNote, auditedAction } from "@/server/audit";
import { takeOver } from "@/server/cancellation";
import { preorderRepository } from "@/server/repositories/preorders";
import { requireAdminCap } from "@/server/auth";

/** Anularea prin preluare (fondator, 13.12.2026): altă precomandă ia locurile comenzii cu cerere de anulare. */
async function takeOverAction__impl(fd: FormData) {
  const admin = await requireAdminCap("admin.comenzi.scriere");
  const id = String(fd.get("id") ?? "");
  const order = await preorderRepository.byId(id);
  if (!order) redirect("/admin/comenzi");
  const page = `/admin/comenzi/${encodeURIComponent(order.number)}`;
  let taker = "";
  try {
    const r = await takeOver(id, String(fd.get("taker") ?? ""), admin.email);
    taker = r.taker.number;
    auditNote({ resourceId: id, changes: { preluare: `${order.number} → ${taker}` } });
  } catch (e) {
    redirect(`${page}?preluare-eroare=${encodeURIComponent(e instanceof Error ? e.message : "preluare")}#anulare`);
  }
  revalidatePath("/", "layout");
  redirect(`${page}?preluata=${encodeURIComponent(taker)}#anulare`);
}

export const takeOverAction = auditedAction({ action: "admin.comenzi.preluare", workspace: "admin", resourceType: "comenzi", fields: ["taker"] }, takeOverAction__impl);
