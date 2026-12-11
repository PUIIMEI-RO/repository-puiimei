"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { requireMaster } from "@/server/auth";
import { auditNote, auditedAction } from "@/server/audit";
import { approveSchema, currentSchema, saveSchema } from "@/server/feed-supply";

const PAGE = "/master/furaje";

/** MASTER: versiune nouă a schemei (cantități pe pui și fază, în kg); rămâne „propusă” până la aprobare. */
async function saveSchemaAction__impl(fd: FormData) {
  const master = await requireMaster();
  const cur = await currentSchema();
  const version = String(fd.get("version") ?? "").trim();
  try {
    if (!version || version === cur.version) throw new Error("Dă o versiune nouă schemei (ex. 2026-12-12-v2).");
    const phases = cur.phases.map((p) => ({ ...p, gramsPerBird: Math.round(Number(String(fd.get(`kg-${p.key}`) ?? "").replace(",", ".")) * 1000) }));
    await saveSchema({ id: cur.id, version, plannedDays: cur.plannedDays, phases, source: String(fd.get("source") ?? "").trim() || "Calibrare MASTER" }, master);
    auditNote({ resourceId: cur.id, changes: { versiune: version } });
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

export const saveSchemaAction = auditedAction({ action: "master.furaje.saveSchema", workspace: "master", resourceType: "schema-furaje", fields: ["version"] }, saveSchemaAction__impl);
export const approveSchemaAction = auditedAction({ action: "master.furaje.approveSchema", workspace: "master", resourceType: "schema-furaje", fields: [] }, approveSchemaAction__impl);
