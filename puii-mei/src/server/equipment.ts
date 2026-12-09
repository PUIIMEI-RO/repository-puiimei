import "server-only";
import { blocksCapacity, holdSize, transition, type Equipment, type Incident, type IncidentActor, type IncidentSeverity, type IncidentStatus } from "@/lib/equipment";
import { GROWTH } from "@/lib/growth";
import { equipmentRepository, incidentRepository } from "./repositories/equipment";
import { lotRepository } from "./repositories/catalog";
import { holdSeats, releaseSeatHold } from "./seats";

/**
 * G06 / G07 pe server. Raportul unui incident care blochează capacitate (critic, sau urgent pe echipament critic) ia
 * imediat locurile LIBERE de pe loturile gospodăriei deschise pentru precomenzi (fail safe: nu se mai vinde ce s-ar
 * putea să nu poată fi crescut); comenzile confirmate nu se anulează, deficitul rămâne vizibil pe incident.
 * Închiderea (doar admin, după verificare) ridică blocarea și pune echipamentul înapoi în funcțiune.
 */
const holdId = (incidentId: string) => `incident:${incidentId}`;

export async function reportIncident(input: { equipment: Equipment; severity: IncidentSeverity; description: string; photoId?: string; by: string }, now = new Date()): Promise<Incident> {
  const { equipment } = input;
  let incident = await incidentRepository.create({
    equipmentId: equipment.id,
    farmSlug: equipment.farmSlug,
    pen: equipment.pen,
    severity: input.severity,
    status: "raportat",
    description: input.description,
    photoId: input.photoId,
    reportedBy: input.by,
    at: now.toISOString(),
    events: [{ at: now.toISOString(), by: input.by, from: null, to: "raportat" }],
  });
  await equipmentRepository.setStatus(equipment.id, "defect");
  if (blocksCapacity(input.severity, equipment.category)) {
    const lots = (await lotRepository.byFarm(equipment.farmSlug, { all: true })).filter((l) => !l.closed);
    const holds: NonNullable<Incident["holds"]> = [];
    for (const lot of lots) {
      const requested = holdSize(equipment.category, GROWTH.birdsPerPen, lot.totalBirds);
      const r = await holdSeats(lot.code, holdId(incident.id), requested);
      holds.push({ lotCode: lot.code, requested, taken: r.taken, at: now.toISOString() });
    }
    incident = (await incidentRepository.save({ ...incident, holds })) ?? { ...incident, holds };
  }
  return incident;
}

export async function advanceIncident(incident: Incident, to: IncidentStatus, actor: IncidentActor, by: string, note?: string, now = new Date()) {
  const r = transition(incident, to, actor, by, note, now);
  if (!r.ok) return r;
  let next = r.incident;
  if (to === "in-reparatie") await equipmentRepository.setStatus(incident.equipmentId, "in-reparatie");
  if (to === "inchis") {
    for (const h of next.holds ?? []) if (!h.releasedAt) await releaseSeatHold(h.lotCode, holdId(incident.id));
    next = { ...next, holds: next.holds?.map((h) => ({ ...h, releasedAt: h.releasedAt ?? now.toISOString() })) };
    await equipmentRepository.setStatus(incident.equipmentId, "in-functiune");
  }
  await incidentRepository.save(next);
  return { ok: true as const, incident: next };
}

const txt = (f: FormData, k: string, max = 200) => String(f.get(k) ?? "").trim().slice(0, max);

/** Echipament nou din formular (manager / admin); validări comune. */
export async function addEquipmentFromForm(f: FormData, farmSlug: string, by: string, now = new Date()): Promise<string | null> {
  const { isEquipmentCategory } = await import("@/lib/equipment");
  const category = txt(f, "category");
  const name = txt(f, "name", 120);
  const owner = txt(f, "owner", 120);
  if (!isEquipmentCategory(category)) return "Alege categoria.";
  if (name.length < 2) return "Scrie denumirea echipamentului.";
  if (owner.length < 2) return "Scrie proprietarul.";
  const penN = Number(txt(f, "pen"));
  await equipmentRepository.create({
    farmSlug,
    category,
    name,
    pen: Number.isInteger(penN) && penN >= 1 && penN <= 50 ? penN : undefined,
    serial: txt(f, "serial", 80) || undefined,
    owner,
    financer: txt(f, "financer", 120) || undefined,
    status: "in-functiune",
    createdAt: now.toISOString(),
    createdBy: by,
  });
  return null;
}

/** Raport de incident din formular, pentru un echipament al gospodăriei date. */
export async function reportIncidentFromForm(f: FormData, farmSlug: string, by: string): Promise<{ ok: true; incident: Incident } | { ok: false; error: string }> {
  const eq = await equipmentRepository.get(txt(f, "equipmentId", 80));
  if (!eq || eq.farmSlug !== farmSlug) return { ok: false, error: "Echipamentul nu e al acestei gospodării." };
  const severity = txt(f, "severity") as IncidentSeverity;
  if (!["normala", "urgenta", "critica"].includes(severity)) return { ok: false, error: "Alege gravitatea." };
  const description = txt(f, "description", 1000);
  if (description.length < 5) return { ok: false, error: "Descrie problema." };
  return { ok: true, incident: await reportIncident({ equipment: eq, severity, description, by }) };
}

export async function advanceIncidentFromForm(f: FormData, farmSlug: string, actor: IncidentActor, by: string) {
  const inc = await incidentRepository.get(txt(f, "incidentId", 80));
  if (!inc || inc.farmSlug !== farmSlug) return { ok: false as const, error: "Incidentul nu există." };
  return advanceIncident(inc, txt(f, "to") as IncidentStatus, actor, by, txt(f, "note", 500) || undefined);
}
