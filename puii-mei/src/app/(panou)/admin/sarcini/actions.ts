"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { requireAdminCap } from "@/server/auth";
import { auditedAction } from "@/server/audit";
import { actOnTask, createTask } from "@/server/tasks";
import { runTaskRules } from "@/server/task-rules";
import { userRepository } from "@/server/repositories/users";
import { roLocalToIso, type TaskAction } from "@/lib/tasks";

const PAGE = "/admin/sarcini";
const s = (fd: FormData, k: string) => String(fd.get(k) ?? "").trim();

/** Adminul creează și atribuie o sarcină (rol, persoană sau gospodărie), cu termen și verificare. */
async function createTaskAction__impl(fd: FormData) {
  const admin = await requireAdminCap("admin.sarcini.scriere");
  let id = "";
  try {
    const role = s(fd, "assigneeRole");
    const userId = s(fd, "assigneeUserId");
    const person = userId ? await userRepository.byId(userId) : null;
    if (userId && (!person || person.status !== "activ" || person.role !== role)) throw new Error("Persoana aleasă nu are rolul ales sau nu e activă.");
    const pen = Number(s(fd, "pen"));
    const task = await createTask(
      {
        title: s(fd, "title"),
        description: s(fd, "description"),
        category: s(fd, "category"),
        priority: s(fd, "priority"),
        dueAt: roLocalToIso(s(fd, "dueAt")),
        plannedStart: s(fd, "plannedStart") || undefined,
        assigneeRole: role,
        assigneeUserId: person?.id,
        assigneeName: person?.name,
        requiresVerification: fd.get("requiresVerification") === "on",
        farmSlug: s(fd, "farmSlug") || person?.farmSlug || undefined,
        lotCode: s(fd, "lotCode") || undefined,
        pen: Number.isInteger(pen) && pen > 0 ? pen : undefined,
        objectHref: s(fd, "objectHref") || undefined,
      },
      admin,
    );
    id = task.id;
  } catch (e) {
    redirect(`${PAGE}?eroare=${encodeURIComponent(e instanceof Error ? e.message : "Nu s-a putut crea sarcina.")}#noua`);
  }
  revalidatePath(PAGE);
  redirect(`${PAGE}/${id}?ok=${encodeURIComponent("Sarcina a fost creată și atribuită.")}`);
}

/** Supervizorul: acceptă / respinge verificarea, anulează, redeschide (și orice acțiune a responsabilului). */
async function taskActionBySupervisor__impl(fd: FormData) {
  const admin = await requireAdminCap("admin.sarcini.scriere");
  const id = s(fd, "id");
  const back = s(fd, "back") === "lista" ? PAGE : `${PAGE}/${encodeURIComponent(id)}`;
  try {
    await actOnTask(id, s(fd, "action") as TaskAction, s(fd, "note"), { id: admin.id, name: admin.name, role: admin.role, supervisor: true });
  } catch (e) {
    redirect(`${back}?eroare=${encodeURIComponent(e instanceof Error ? e.message : "Nu s-a putut salva.")}`);
  }
  revalidatePath(PAGE);
  revalidatePath("/admin/aprobari");
  redirect(`${back}?ok=${encodeURIComponent("Sarcina a fost actualizată.")}`);
}

/** Rularea manuală a regulilor (aceeași ca jobul zilnic): sarcini noi pentru situațiile noi, închiderea celor rezolvate. */
async function runRulesAction__impl() {
  await requireAdminCap("admin.sarcini.scriere");
  const r = await runTaskRules();
  revalidatePath(PAGE);
  redirect(`${PAGE}?reguli=${r.created}-${r.closed}&ok=${encodeURIComponent(`Regulile au rulat: ${r.created} sarcini noi, ${r.closed} închise automat.`)}`);
}

export const runRulesAction = auditedAction({ action: "admin.sarcini.reguli", workspace: "admin", resourceType: "sarcini", fields: [] }, runRulesAction__impl);
export const createTaskAction = auditedAction({ action: "admin.sarcini.create", workspace: "admin", resourceType: "sarcini", fields: ["title", "category", "priority", "dueAt", "assigneeRole", "assigneeUserId", "farmSlug", "lotCode"] }, createTaskAction__impl);
export const taskActionBySupervisor = auditedAction({ action: "admin.sarcini.act", workspace: "admin", resourceType: "sarcini", fields: ["id", "action", "note"] }, taskActionBySupervisor__impl);
