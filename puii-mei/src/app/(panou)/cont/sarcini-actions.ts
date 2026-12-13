"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { requireUser } from "@/server/session";
import { auditedAction } from "@/server/audit";
import { actOnTask, taskHomeFor } from "@/server/tasks";
import type { TaskAction } from "@/lib/tasks";

/** Responsabilul (gospodar, manager) lucrează pe sarcinile LUI: începe, blochează cu motiv, finalizează. */
async function taskActionByAssignee__impl(fd: FormData) {
  const user = await requireUser(["gospodar", "manager-local", "manager-zonal"]);
  const page = taskHomeFor(user.role);
  try {
    await actOnTask(String(fd.get("id") ?? ""), String(fd.get("action") ?? "") as TaskAction, String(fd.get("note") ?? ""), { id: user.id, name: user.name, role: user.role, farmSlug: user.farmSlug, supervisor: false });
  } catch (e) {
    redirect(`${page}?eroare=${encodeURIComponent(e instanceof Error ? e.message : "Nu s-a putut salva.")}`);
  }
  revalidatePath(page);
  redirect(`${page}?ok=${encodeURIComponent("Sarcina a fost actualizată.")}`);
}

export const taskActionByFarmer = auditedAction({ action: "gospodar.sarcini.act", workspace: "household", resourceType: "sarcini", fields: ["id", "action", "note"] }, taskActionByAssignee__impl);
export const taskActionByManager = auditedAction({ action: "manager.sarcini.act", workspace: "manager", resourceType: "sarcini", fields: ["id", "action", "note"] }, taskActionByAssignee__impl);
