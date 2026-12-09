import "server-only";
import { randomUUID } from "node:crypto";
import type { StoredFile } from "@/lib/domain";
import type { LandMeasurement } from "@/lib/governance";
import { importMeasurement } from "@/lib/gis/measurement";
import { FILE_LIMITS } from "@/lib/documents";
import { store } from "@/server/db/store";
import { sha256, storeContent } from "@/server/files/content";
import { landRepository } from "./repositories/land";
import { farmRepository } from "./repositories/catalog";

/**
 * GIS-01 pe server: managerul local încarcă planul DXF al unei gospodării → versiune nouă „propusă” (sursa păstrată
 * privat, cu amprentă SHA-256); adminul o aprobă sau o respinge. Aprobarea face din centrul parcelei coordonatele
 * exacte ale gospodăriei (sursa GEO-80) și înlocuiește versiunea aprobată anterior. Versiunile nu se șterg.
 */
export async function submitMeasurement(input: { farmSlug: string; file: File; crs: string; by: string }): Promise<{ ok: true; version: number } | { ok: false; errors: string[] }> {
  const { file } = input;
  if (!file || file.size === 0) return { ok: false, errors: ["Alege fișierul DXF."] };
  if (!/\.dxf$/i.test(file.name)) return { ok: false, errors: ["Fișierul trebuie să fie .dxf (export din programul de măsurare)."] };
  if (file.size > FILE_LIMITS.maxBytes) return { ok: false, errors: ["Fișierul e prea mare (maximum 3,5 MB)."] };
  const buf = Buffer.from(await file.arrayBuffer());
  const land = (await landRepository.bySlug(input.farmSlug)) ?? { id: input.farmSlug };
  const res = importMeasurement({ dxf: buf.toString("latin1"), crs: input.crs, sourceSha256: sha256(buf), declaredM2: land.verifiedM2 ?? land.declaredM2 ?? null });
  if (!res.ok) return res;
  const id = randomUUID();
  const mime = "image/vnd.dxf";
  const stored: StoredFile = {
    id,
    name: file.name.replace(/[^\p{L}\p{N}._ -]/gu, "_").slice(0, 120) || "plan.dxf",
    mime,
    size: buf.length,
    sha256: res.version.sourceSha256,
    ...(await storeContent("files", id, buf, mime)),
    uploadedAt: new Date().toISOString(),
    uploadedBy: input.by,
  };
  await store.append("files", stored);
  const list = land.measurements ?? [];
  const version = list.reduce((m, x) => Math.max(m, x.version), 0) + 1;
  const record: LandMeasurement = { ...res.version, version, fileId: id, fileName: stored.name, submittedBy: input.by, submittedAt: stored.uploadedAt, status: "propusa" };
  await landRepository.save({ ...land, id: input.farmSlug, measurements: [...list, record] });
  return { ok: true, version };
}

export async function decideMeasurement(input: { farmSlug: string; version: number; approve: boolean; by: string; note?: string }): Promise<LandMeasurement> {
  const land = await landRepository.bySlug(input.farmSlug);
  const target = land?.measurements?.find((m) => m.version === input.version);
  if (!land || !target) throw new Error("Versiunea măsurătorii nu există.");
  if (target.status !== "propusa") throw new Error("Versiunea a fost deja decisă.");
  const at = new Date().toISOString();
  const measurements = land.measurements!.map((m): LandMeasurement => {
    if (m.version === input.version) return { ...m, status: input.approve ? "aprobata" : "respinsa", decidedBy: input.by, decidedAt: at, decisionNote: input.note };
    if (input.approve && m.status === "aprobata") return { ...m, status: "inlocuita" };
    return m;
  });
  await landRepository.save({ ...land, measurements });
  if (input.approve) {
    await farmRepository.update(input.farmSlug, { coordinates: target.centroid, coordinatesSource: { kind: "dxf", version: input.version, at, by: input.by } });
  }
  return measurements.find((m) => m.version === input.version)!;
}

export const activeMeasurement = (m?: LandMeasurement[]) => m?.find((x) => x.status === "aprobata") ?? null;
