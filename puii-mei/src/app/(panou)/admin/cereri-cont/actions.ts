"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { requireAdminCap } from "@/server/auth";
import { auditNote, auditedAction } from "@/server/audit";
import { processDeactivation } from "@/server/account";

/** C08: Adminul procesează cererea de dezactivare; obligațiile se reverifică; contul nu se șterge. */
async function processAction__impl(fd: FormData) {
  const admin = await requireAdminCap("admin.inrolare.scriere");
  const decision = fd.get("decision") === "respinge" ? "respinge" : "dezactiveaza";
  const r = await processDeactivation(String(fd.get("id") ?? ""), admin, decision, String(fd.get("note") ?? "").trim() || undefined);
  auditNote({ resourceId: String(fd.get("id") ?? ""), changes: { decizie: decision, rezultat: r.status } });
  revalidatePath("/admin/cereri-cont");
  redirect(`/admin/cereri-cont?rezultat=${r.status}`);
}

export const processAction = auditedAction({ action: "admin.cereri-cont.process", workspace: "admin", resourceType: "cerere-cont", fields: ["decision"] }, processAction__impl);
