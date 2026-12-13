import "server-only";
import { randomUUID } from "node:crypto";
import { store } from "@/server/db/store";
import { auditNote } from "@/server/audit";
import { notifyAdmins } from "@/server/notifications";
import { createTask } from "@/server/tasks";
import { site } from "@/lib/site";
import { todayRo } from "@/lib/today-ro";
import {
  INCIDENT_CATEGORIES,
  RESTRICTIONS,
  blockMessage,
  blocking,
  incidentNumber,
  liftRestriction,
  moveIncident,
  validateRestriction,
  type Incident,
  type IncidentCategory,
  type IncidentMove,
  type IncidentSeverity,
  type RestrictionEffect,
  type RestrictionKind,
  type VetRestriction,
} from "@/lib/incidents";
import type { SupportCase } from "@/lib/support";
import type { Incident as EquipmentIncident } from "@/lib/equipment";
import type { Parcel } from "@/lib/domain";
import { incidentKindLabels } from "@/lib/stop-evidence";

/**
 * Pasul 4: registrul de incidente al gospodăriilor (AD12) și restricțiile sanitar-veterinare (AD10). Regulile sunt în
 * src/lib/incidents.ts; aici: scrierea (atomică), numerotarea, restricția preventivă la suspiciune de boală, măsurile ca
 * sarcini și gărzile folosite de livrare, pornirea țarcurilor și rezervări.
 */
const INCIDENTS = "farm-incidents";
const RESTR = "vet-restrictions";

export const incidentById = (id: string) => store.get<Incident>(INCIDENTS, id);
export const restrictionById = (id: string) => store.get<VetRestriction>(RESTR, id);
export const incidentsOfFarm = async (farmSlug: string) => (await store.findBy<Incident>(INCIDENTS, "farmSlug", farmSlug)).sort((a, b) => b.reportedAt.localeCompare(a.reportedAt));
export const allIncidents = async () => (await store.list<Incident>(INCIDENTS)).sort((a, b) => b.reportedAt.localeCompare(a.reportedAt));
export const restrictionsOfFarm = async (farmSlug: string | string[]) => (await store.findBy<VetRestriction>(RESTR, "farmSlug", farmSlug)).sort((a, b) => b.imposedAt.localeCompare(a.imposedAt));
export const allRestrictions = async () => (await store.list<VetRestriction>(RESTR)).sort((a, b) => b.imposedAt.localeCompare(a.imposedAt));

/** Garda: aruncă mesajul clar dacă o restricție activă oprește efectul pe gospodărie / lot / țarc. */
export async function assertNotRestricted(where: { farmSlug: string; lotCode?: string; pen?: number }, effect: RestrictionEffect) {
  const hit = blocking(await restrictionsOfFarm(where.farmSlug), where, effect, todayRo());
  if (hit.length) throw new Error(blockMessage(hit, effect));
}

/** Pentru rezervări: verificare fără excepție (lotul se găsește după cod). */
export async function lotRestricted(lotCode: string, effect: RestrictionEffect) {
  const lot = await store.get<{ id: string; farmSlug: string }>("lots", lotCode);
  if (!lot) return false;
  return blocking(await restrictionsOfFarm(lot.farmSlug), { farmSlug: lot.farmSlug, lotCode }, effect, todayRo()).length > 0;
}

export async function imposeRestriction(
  input: { kind: string; farmSlug: string; lotCode?: string; pens?: number[]; reason: string; validUntil?: string; incidentId?: string },
  by: { name: string },
): Promise<VetRestriction> {
  validateRestriction(input, todayRo());
  const r: VetRestriction = JSON.parse(
    JSON.stringify({
      id: randomUUID(),
      kind: input.kind as RestrictionKind,
      farmSlug: input.farmSlug,
      lotCode: input.lotCode || undefined,
      pens: input.pens?.length ? input.pens : undefined,
      reason: input.reason.trim().slice(0, 1000),
      incidentId: input.incidentId,
      imposedAt: new Date().toISOString(),
      imposedBy: by.name,
      validUntil: input.validUntil || undefined,
    }),
  );
  await store.atomic(async () => {
    await store.append(RESTR, r);
    if (r.incidentId) {
      const i = await incidentById(r.incidentId);
      if (i) await store.update<Incident>(INCIDENTS, i.id, { restrictionIds: [...i.restrictionIds, r.id] });
    }
  });
  auditNote({ householdId: r.farmSlug, resourceId: r.id, changes: { restrictie: r.kind, lot: r.lotCode ?? "toată gospodăria", motiv: r.reason } });
  await notifyAdmins(`Restricție sanitar-veterinară: ${RESTRICTIONS[r.kind].label}`, `${r.farmSlug}${r.lotCode ? `, lotul ${r.lotCode}` : ""}: ${r.reason}\n${site.url}/admin/incidente/restrictii`);
  return r;
}

export async function liftRestrictionById(id: string, by: { name: string }, reason: string, document: string) {
  const r = await store.transact<VetRestriction, VetRestriction>(RESTR, id, (cur) => {
    if (!cur) throw new Error("Restricția nu există.");
    const next = liftRestriction(cur, by.name, reason, document, new Date());
    return { patch: { lifted: next.lifted }, result: next };
  });
  auditNote({ householdId: r.farmSlug, resourceId: id, changes: { ridicata: r.lifted!.reason, act: r.lifted!.document } });
  return r;
}

/**
 * Raportarea unui incident (gospodar pentru gospodăria lui, manager, admin). Suspiciunea de boală pune preventiv
 * restricția „suspiciune de boală” pe lot (sau pe gospodărie, fără lot), în aceeași tranzacție.
 */
export async function reportIncident(
  input: { farmSlug: string; lotCode?: string; pen?: number; category: string; severity: string; title: string; description: string; occurredOn: string },
  reporter: { name: string; role: string },
): Promise<Incident> {
  if (!(input.category in INCIDENT_CATEGORIES)) throw new Error("Alege categoria.");
  if (!["critica", "majora", "minora"].includes(input.severity)) throw new Error("Alege gravitatea.");
  const title = input.title.trim();
  if (title.length < 3 || title.length > 140) throw new Error("Titlul: între 3 și 140 de caractere.");
  if (input.description.trim().length < 10) throw new Error("Descrie ce s-a întâmplat (cel puțin 10 caractere).");
  const today = todayRo();
  if (!/^\d{4}-\d{2}-\d{2}$/.test(input.occurredOn) || input.occurredOn > today) throw new Error("Data incidentului nu poate fi în viitor.");
  const now = new Date();
  const year = Number(today.slice(0, 4));
  const created = await store.atomic(async () => {
    const seq = await store.transact<{ id: string; last: number }, number>("settings", `incidente-contor-${year}`, (cur) => {
      const next = (cur?.last ?? 0) + 1;
      return { patch: { last: next }, result: next };
    }, { id: `incidente-contor-${year}`, last: 0 });
    const inc: Incident = JSON.parse(
      JSON.stringify({
        id: randomUUID(),
        number: incidentNumber(year, seq),
        farmSlug: input.farmSlug,
        lotCode: input.lotCode || undefined,
        pen: input.pen,
        category: input.category as IncidentCategory,
        severity: input.severity as IncidentSeverity,
        title,
        description: input.description.trim().slice(0, 4000),
        occurredOn: input.occurredOn,
        reportedAt: now.toISOString(),
        reportedBy: reporter.name,
        reporterRole: reporter.role,
        status: "raportat",
        measures: [],
        restrictionIds: [],
        history: [{ at: now.toISOString(), by: reporter.name, from: null, to: "raportat" }],
      }),
    );
    await store.append(INCIDENTS, inc);
    if (inc.category === "boala-suspiciune") {
      const r: VetRestriction = JSON.parse(
        JSON.stringify({ id: randomUUID(), kind: "suspiciune-boala", farmSlug: inc.farmSlug, lotCode: inc.lotCode, reason: `Preventiv, incidentul ${inc.number}: ${inc.title}`, incidentId: inc.id, imposedAt: now.toISOString(), imposedBy: "sistem (pasul 4)" }),
      );
      await store.append(RESTR, r);
      inc.restrictionIds = [r.id];
      await store.update<Incident>(INCIDENTS, inc.id, { restrictionIds: inc.restrictionIds });
    }
    return inc;
  });
  auditNote({ householdId: created.farmSlug, resourceId: created.id, changes: { numar: created.number, categorie: created.category, gravitate: created.severity, restrictiePreventiva: created.restrictionIds.length > 0 } });
  await notifyAdmins(
    `Incident ${created.severity === "critica" ? "CRITIC " : ""}${created.number}: ${created.title}`,
    `${INCIDENT_CATEGORIES[created.category]} · ${created.farmSlug}${created.lotCode ? `, lotul ${created.lotCode}` : ""}${created.restrictionIds.length ? "\nRestricție preventivă pusă automat (suspiciune de boală)." : ""}\n${site.url}/admin/incidente/${created.id}`,
  );
  return created;
}

export async function moveIncidentById(id: string, move: IncidentMove, note: string, by: { name: string }) {
  const i = await store.transact<Incident, Incident>(INCIDENTS, id, (cur) => {
    if (!cur) throw new Error("Incidentul nu există.");
    const next = moveIncident(cur, move, by.name, note, new Date());
    return { patch: JSON.parse(JSON.stringify({ status: next.status, history: next.history, closedAt: next.closedAt ?? null })), result: next };
  });
  auditNote({ householdId: i.farmSlug, resourceId: id, changes: { stare: i.status } });
  return i;
}

export async function setCause(id: string, cause: string, by: { name: string }) {
  const clean = cause.trim().slice(0, 2000);
  if (clean.length < 5) throw new Error("Cauza: cel puțin 5 caractere.");
  const i = await incidentById(id);
  if (!i) throw new Error("Incidentul nu există.");
  if (i.status === "inchis") throw new Error("Incidentul e închis; redeschide-l întâi.");
  await store.update<Incident>(INCIDENTS, id, { cause: clean });
  auditNote({ householdId: i.farmSlug, resourceId: id, changes: { cauza: clean, de: by.name } });
}

/** Măsura corectivă devine sarcină (pasul 3): responsabil, termen, verificare de către admin. */
export async function addMeasure(id: string, input: { text: string; assigneeRole: string; dueAt: string }, by: { name: string }) {
  const i = await incidentById(id);
  if (!i) throw new Error("Incidentul nu există.");
  if (i.status === "inchis" || i.status === "raportat") throw new Error("Măsurile se adaugă în analiză sau în faza de măsuri.");
  const text = input.text.trim();
  if (text.length < 5) throw new Error("Măsura: cel puțin 5 caractere.");
  const task = await createTask(
    {
      title: `Măsură ${i.number}: ${text.slice(0, 100)}`,
      description: `${text}\n\nIncidentul ${i.number}: ${i.title}`,
      category: i.category === "boala-suspiciune" || i.category === "biosecuritate" || i.category === "mortalitate" ? "sanitar" : i.category === "furaje" ? "furaje" : i.category === "echipament" ? "echipamente" : "altele",
      priority: i.severity === "critica" ? "urgenta" : i.severity === "majora" ? "ridicata" : "normala",
      dueAt: input.dueAt,
      assigneeRole: input.assigneeRole,
      requiresVerification: true,
      farmSlug: i.farmSlug,
      lotCode: i.lotCode,
      objectHref: `/admin/incidente/${i.id}`,
    },
    by,
    `regula:incident:${i.number}`,
  );
  await store.update<Incident>(INCIDENTS, id, { measures: [...i.measures, { id: randomUUID(), text, taskId: task.id, at: new Date().toISOString(), by: by.name }] });
  auditNote({ householdId: i.farmSlug, resourceId: id, changes: { masura: text, sarcina: task.id } });
  return task;
}

/** O intrare în registrul central (toate sursele), cu legătura spre locul în care se tratează. */
export interface RegisterRow {
  id: string;
  source: "gospodarie" | "sesizare" | "echipament" | "livrare";
  title: string;
  farmSlug: string | null;
  lotCode: string | null;
  severity: "critica" | "majora" | "minora";
  open: boolean;
  status: string;
  at: string;
  href: string;
}

export const SOURCE_LABEL: Record<RegisterRow["source"], string> = { gospodarie: "Gospodărie", sesizare: "Sesizare client", echipament: "Echipament", livrare: "Livrare" };

/** AD12: registrul central — incidentele gospodăriilor, sesizările, incidentele de echipament și cele de livrare. */
export async function incidentRegister(): Promise<RegisterRow[]> {
  const [own, cases, equip, parcels] = await Promise.all([
    allIncidents(),
    store.list<SupportCase>("support-cases"),
    store.list<EquipmentIncident>("equipment-incidents"),
    store.list<Parcel>("parcels"),
  ]);
  const rows: RegisterRow[] = [];
  for (const i of own) rows.push({ id: i.id, source: "gospodarie", title: `${i.number} · ${i.title}`, farmSlug: i.farmSlug, lotCode: i.lotCode ?? null, severity: i.severity, open: i.status !== "inchis", status: i.status, at: i.reportedAt, href: `/admin/incidente/${i.id}` });
  for (const c of cases) rows.push({ id: c.id, source: "sesizare", title: `${c.number} · ${c.title}`, farmSlug: c.farmSlug, lotCode: c.lotCode, severity: c.priority === "P1" ? "critica" : c.priority === "P2" ? "majora" : "minora", open: c.status !== "inchisa", status: c.status, at: c.openedAt, href: `/admin/sesizari/${c.id}` });
  for (const e of equip) rows.push({ id: e.id, source: "echipament", title: e.description.slice(0, 120), farmSlug: e.farmSlug, lotCode: null, severity: e.severity === "critica" ? "critica" : e.severity === "urgenta" ? "majora" : "minora", open: e.status !== "inchis", status: e.status, at: e.at, href: `/admin/gospodarii/${e.farmSlug}#echipamente` });
  for (const p of parcels) {
    for (const x of p.incidents ?? []) {
      rows.push({ id: x.id, source: "livrare", title: `Colet ${p.preorderNumber}: ${incidentKindLabels[x.kind]}${x.note ? ` — ${x.note.slice(0, 80)}` : ""}`, farmSlug: p.farmSlug, lotCode: p.lotCode ?? null, severity: x.kind === "siguranta-alimentara" || x.kind === "temperatura" ? "critica" : "majora", open: x.status === "deschis", status: x.status, at: x.at, href: p.tourId ? `/admin/livrari/${p.tourId}` : "/admin/livrari" });
    }
  }
  return rows.sort((a, b) => Number(b.open) - Number(a.open) || b.at.localeCompare(a.at));
}
