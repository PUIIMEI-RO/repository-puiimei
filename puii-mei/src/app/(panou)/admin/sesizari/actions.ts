"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import type { CaseStatus, Priority } from "@/lib/support";
import { requireAdminCap } from "@/server/auth";
import { auditedAction } from "@/server/audit";
import { preorderRepository } from "@/server/repositories/preorders";
import { changePriority, replyCase, supportRepository, transitionCase } from "@/server/support";

const back = (id: string, q = "") => `/admin/sesizari/${id}${q}`;
const msg = (e: unknown) => encodeURIComponent((e as Error).message);

/** Răspuns către client (public) sau notă internă. */
async function adminReplyAction__impl(id: string, fd: FormData) {
  const admin = await requireAdminCap("admin.incidente.scriere");
  try {
    await replyCase(id, { body: String(fd.get("body") ?? ""), visibility: fd.get("visibility") === "intern" ? "intern" : "public", actor: admin.email, actorType: "staff" });
  } catch (e) {
    redirect(back(id, `?eroare=${msg(e)}`));
  }
  revalidatePath(back(id));
  redirect(back(id));
}

async function adminStepAction__impl(id: string, fd: FormData) {
  const admin = await requireAdminCap("admin.incidente.scriere");
  const to = String(fd.get("to") ?? "") as CaseStatus;
  const c = await supportRepository.byId(id);
  const order = c?.preorderId ? await preorderRepository.byId(c.preorderId) : null;
  try {
    await transitionCase(id, to, { note: String(fd.get("note") ?? ""), actor: admin.email, actorType: "staff", order });
  } catch (e) {
    redirect(back(id, `?eroare=${msg(e)}`));
  }
  revalidatePath("/admin/sesizari");
  redirect(back(id));
}

async function adminPriorityAction__impl(id: string, fd: FormData) {
  const admin = await requireAdminCap("admin.incidente.scriere");
  const p = String(fd.get("priority") ?? "") as Priority;
  if (!["P1", "P2", "P3", "P4"].includes(p)) redirect(back(id));
  try {
    await changePriority(id, p, String(fd.get("reason") ?? ""), admin);
  } catch (e) {
    redirect(back(id, `?eroare=${msg(e)}`));
  }
  redirect(back(id));
}

export const adminReplyAction = auditedAction({ action: "admin.sesizari.reply", workspace: "admin", resourceType: "sesizare", fields: ["visibility"] }, adminReplyAction__impl);
export const adminStepAction = auditedAction({ action: "admin.sesizari.step", workspace: "admin", resourceType: "sesizare", fields: ["to"] }, adminStepAction__impl);
export const adminPriorityAction = auditedAction({ action: "admin.sesizari.priority", workspace: "admin", resourceType: "sesizare", fields: ["priority", "reason"] }, adminPriorityAction__impl);
