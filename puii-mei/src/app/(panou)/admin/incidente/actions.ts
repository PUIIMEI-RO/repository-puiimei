"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { requireAdminCap } from "@/server/auth";
import { auditedAction } from "@/server/audit";
import { addMeasure, imposeRestriction, liftRestrictionById, moveIncidentById, reportIncident, setCause } from "@/server/incidents";
import { roLocalToIso } from "@/lib/tasks";
import type { IncidentMove } from "@/lib/incidents";

const PAGE = "/admin/incidente";
const s = (fd: FormData, k: string) => String(fd.get(k) ?? "").trim();
const pensOf = (raw: string) => raw.split(/[\s,;]+/).filter(Boolean).map(Number);
async function run(target: string, fn: () => Promise<unknown>, ok: string) {
  try {
    await fn();
  } catch (e) {
    redirect(`${target}${target.includes("?") ? "&" : "?"}eroare=${encodeURIComponent(e instanceof Error ? e.message : "Nu s-a putut salva.")}`);
  }
  revalidatePath(PAGE);
  redirect(`${target}${target.includes("?") ? "&" : "?"}ok=${encodeURIComponent(ok)}`);
}

async function reportAction__impl(fd: FormData) {
  const admin = await requireAdminCap("admin.incidente.scriere");
  let id = "";
  try {
    const pen = Number(s(fd, "pen"));
    id = (await reportIncident({ farmSlug: s(fd, "farmSlug"), lotCode: s(fd, "lotCode") || undefined, pen: Number.isInteger(pen) && pen > 0 ? pen : undefined, category: s(fd, "category"), severity: s(fd, "severity"), title: s(fd, "title"), description: s(fd, "description"), occurredOn: s(fd, "occurredOn") }, { name: admin.name, role: admin.role })).id;
  } catch (e) {
    redirect(`${PAGE}?eroare=${encodeURIComponent(e instanceof Error ? e.message : "Nu s-a putut raporta.")}#nou`);
  }
  revalidatePath(PAGE);
  redirect(`${PAGE}/${id}?ok=${encodeURIComponent("Incidentul a fost înregistrat.")}`);
}

async function moveAction__impl(fd: FormData) {
  const admin = await requireAdminCap("admin.incidente.scriere");
  const id = s(fd, "id");
  await run(`${PAGE}/${encodeURIComponent(id)}`, () => moveIncidentById(id, s(fd, "move") as IncidentMove, s(fd, "note"), admin), "Starea incidentului a fost actualizată.");
}

async function causeAction__impl(fd: FormData) {
  const admin = await requireAdminCap("admin.incidente.scriere");
  const id = s(fd, "id");
  await run(`${PAGE}/${encodeURIComponent(id)}`, () => setCause(id, s(fd, "cause"), admin), "Cauza a fost salvată.");
}

async function measureAction__impl(fd: FormData) {
  const admin = await requireAdminCap("admin.incidente.scriere");
  const id = s(fd, "id");
  await run(`${PAGE}/${encodeURIComponent(id)}`, () => addMeasure(id, { text: s(fd, "text"), assigneeRole: s(fd, "assigneeRole"), dueAt: roLocalToIso(s(fd, "dueAt")) }, admin), "Măsura a fost adăugată și a devenit sarcină.");
}

async function imposeAction__impl(fd: FormData) {
  const admin = await requireAdminCap("admin.sanitar.scriere");
  const incidentId = s(fd, "incidentId");
  const target = incidentId ? `${PAGE}/${encodeURIComponent(incidentId)}` : `${PAGE}/restrictii`;
  await run(target, () => imposeRestriction({ kind: s(fd, "kind"), farmSlug: s(fd, "farmSlug"), lotCode: s(fd, "lotCode") || undefined, pens: pensOf(s(fd, "pens")), reason: s(fd, "reason"), validUntil: s(fd, "validUntil") || undefined, incidentId: incidentId || undefined }, admin), "Restricția a fost impusă.");
}

async function liftAction__impl(fd: FormData) {
  const admin = await requireAdminCap("admin.sanitar.scriere");
  const back = s(fd, "back") || `${PAGE}/restrictii`;
  await run(back.startsWith("/admin/incidente") ? back : `${PAGE}/restrictii`, () => liftRestrictionById(s(fd, "id"), admin, s(fd, "reason"), s(fd, "document")), "Restricția a fost ridicată.");
}

export const reportIncidentAdminAction = auditedAction({ action: "admin.incidente.report", workspace: "admin", resourceType: "incidente", fields: ["farmSlug", "lotCode", "pen", "category", "severity", "title", "occurredOn"] }, reportAction__impl);
export const moveIncidentAction = auditedAction({ action: "admin.incidente.move", workspace: "admin", resourceType: "incidente", fields: ["id", "move", "note"] }, moveAction__impl);
export const setCauseAction = auditedAction({ action: "admin.incidente.cause", workspace: "admin", resourceType: "incidente", fields: ["id", "cause"] }, causeAction__impl);
export const addMeasureAction = auditedAction({ action: "admin.incidente.measure", workspace: "admin", resourceType: "incidente", fields: ["id", "text", "assigneeRole", "dueAt"] }, measureAction__impl);
export const imposeRestrictionAction = auditedAction({ action: "admin.sanitar.impose", workspace: "admin", resourceType: "restrictii", fields: ["kind", "farmSlug", "lotCode", "pens", "reason", "validUntil", "incidentId"] }, imposeAction__impl);
export const liftRestrictionAction = auditedAction({ action: "admin.sanitar.lift", workspace: "admin", resourceType: "restrictii", fields: ["id", "reason", "document"] }, liftAction__impl);
