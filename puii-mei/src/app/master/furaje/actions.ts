"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { requireMaster } from "@/server/auth";
import { auditNote, auditedAction } from "@/server/audit";
import { approveSchema, currentSchema, saveSchema } from "@/server/feed-supply";
import { WINDOW_PHASE, withWindow } from "@/lib/feed-supply";

const PAGE = "/master/furaje";

/** MASTER: versiune nouă a schemei (cantități pe pui și fază, în kg); rămâne „propusă” până la aprobare. */
async function saveSchemaAction__impl(fd: FormData) {
  const master = await requireMaster();
  const cur = await currentSchema();
  const version = String(fd.get("version") ?? "").trim();
  try {
    if (!version || version === cur.version) throw new Error("Dă o versiune nouă schemei (ex. 2026-12-12-v2).");
    const grams = (key: string) => Math.round(Number(String(fd.get(`kg-${key}`) ?? "").replace(",", ".")) * 1000);
    const phases = cur.phases.filter((p) => p.key !== WINDOW_PHASE).map((p) => ({ ...p, gramsPerBird: grams(p.key) }));
    // Fereastra de sacrificare: câte zile după ciclul planificat și furajul pe pui pentru ele (intră în necesar și în avans).
    const windowDays = Number.parseInt(String(fd.get("windowDays") ?? "0"), 10);
    if (!Number.isInteger(windowDays) || windowDays < 0 || windowDays > 30) throw new Error("Fereastra de sacrificare are între 0 și 30 de zile.");
    const next = withWindow({ ...cur, phases }, windowDays, windowDays > 0 ? grams(WINDOW_PHASE) : 0);
    await saveSchema({ id: cur.id, version, plannedDays: cur.plannedDays, windowDays: next.windowDays, phases: next.phases, source: String(fd.get("source") ?? "").trim() || "Calibrare MASTER" }, master);
    auditNote({ resourceId: cur.id, changes: { versiune: version, fereastra: windowDays } });
  } catch (e) {
    redirect(`${PAGE}?eroare=${encodeURIComponent(e instanceof Error ? e.message : "Nu s-a putut salva.")}`);
  }
  revalidatePath(PAGE);
  redirect(`${PAGE}?ok=${encodeURIComponent(`Versiunea ${version} a fost salvată (propusă).`)}`);
}

/** MASTER: aprobarea schemei după validarea de specialitate; de acum gărzile pornirii țarcului se aplică. */
async function approveSchemaAction__impl(fd: FormData) {
  const master = await requireMaster();
  const note = String(fd.get("note") ?? "").trim();
  try {
    if (note.length < 5) throw new Error("Scrie cine a validat schema (specialist, document).");
    await approveSchema(master, note);
    auditNote({ resourceId: "FURAJ-60", changes: { status: "aprobată" } });
  } catch (e) {
    redirect(`${PAGE}?eroare=${encodeURIComponent(e instanceof Error ? e.message : "Nu s-a putut aproba.")}`);
  }
  revalidatePath(PAGE);
  redirect(`${PAGE}?ok=${encodeURIComponent("Schema a fost aprobată; gărzile pornirii țarcurilor se aplică.")}`);
}

export const saveSchemaAction = auditedAction({ action: "master.furaje.saveSchema", workspace: "master", resourceType: "schema-furaje", fields: ["version", "windowDays"] }, saveSchemaAction__impl);
export const approveSchemaAction = auditedAction({ action: "master.furaje.approveSchema", workspace: "master", resourceType: "schema-furaje", fields: [] }, approveSchemaAction__impl);
