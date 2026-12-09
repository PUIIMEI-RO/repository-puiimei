import "server-only";
import { randomUUID } from "node:crypto";
import type { Preorder, User } from "@/lib/domain";
import { site } from "@/lib/site";
import {
  SUPPORT_POLICY,
  affectedByLot,
  canTransition,
  categoryLabels,
  defaultPriority,
  routeCase,
  statusLabels,
  type CaseCategory,
  type CaseEvent,
  type CaseSource,
  type CaseStatus,
  type Priority,
  type SupportCase,
} from "@/lib/support";
import type { ParcelIncident } from "@/lib/stop-evidence";
import { store } from "./db/store";
import { notifyAdmins, notifyOrderEvent } from "./notifications";
import { parcelRepository } from "./repositories/delivery";
import { lotRepository } from "./repositories/catalog";

/**
 * C06: sesizările clientului și ale sistemului (ex. problemă la confirmarea primirii). Evenimentele cazului se adaugă
 * doar (mesaje publice, note interne, schimbări de stare); ce vede clientul e filtrat pe server (`publicThread`).
 */
const CASES = "support-cases";
const EVENTS = "case-events";

const caseNumber = (now: Date) => `S${String(now.getFullYear()).slice(2)}${String(now.getMonth() + 1).padStart(2, "0")}-${randomUUID().replace(/-/g, "").slice(0, 5).toUpperCase()}`;

export const supportRepository = {
  byId: (id: string) => store.get<SupportCase>(CASES, id),
  byOrder: async (preorderId: string) => (await store.findBy<SupportCase>(CASES, "preorderId", preorderId)).sort((a, b) => b.openedAt.localeCompare(a.openedAt)),
  byFarm: async (farmSlug: string | string[]) => (await store.findBy<SupportCase>(CASES, "farmSlug", farmSlug)).sort((a, b) => b.openedAt.localeCompare(a.openedAt)),
  open: async () => (await store.findBy<SupportCase>(CASES, "status", ["deschisa", "in-analiza", "solutie-propusa", "contestata", "in-executie"])).sort((a, b) => a.priority.localeCompare(b.priority) || a.openedAt.localeCompare(b.openedAt)),
  events: async (caseId: string) => (await store.findBy<CaseEvent>(EVENTS, "caseId", caseId)).sort((a, b) => a.at.localeCompare(b.at)),
};

async function addEvent(e: Omit<CaseEvent, "id" | "at">) {
  return store.append<CaseEvent>(EVENTS, { ...e, id: randomUUID(), at: new Date().toISOString() });
}

/**
 * Deschide un caz pe comandă, cu prioritate și responsabil automate. P1 (siguranță alimentară): coletele nepredate din
 * același lot primesc un incident deschis → predarea lor se blochează imediat, fără să aștepte confirmarea clientului.
 */
export async function openCase(input: { order: Preorder; category: CaseCategory; body: string; source: CaseSource; actor: string; actorType: "client" | "staff" | "system"; parcelId?: string }) {
  const body = input.body.trim();
  if (body.length < 10) throw new Error("Descrie pe scurt problema (minim 10 caractere).");
  const now = new Date();
  const lot = input.order.lotCode ? await lotRepository.byCode(input.order.lotCode, { all: true }) : null;
  const priority: Priority = defaultPriority(input.category);
  const c: SupportCase = {
    id: randomUUID(),
    number: caseNumber(now),
    preorderId: input.order.id,
    orderNumber: input.order.number,
    ...(input.order.customerUserId ? { customerUserId: input.order.customerUserId } : {}),
    lotCode: lot?.code ?? null,
    farmSlug: lot?.farmSlug ?? null,
    ...(input.parcelId ? { parcelId: input.parcelId } : {}),
    category: input.category,
    priority,
    status: "deschisa",
    title: categoryLabels[input.category].split(" (")[0],
    source: input.source,
    route: routeCase(input.category),
    openedAt: now.toISOString(),
    updatedAt: now.toISOString(),
    policy: `${SUPPORT_POLICY.id}@${SUPPORT_POLICY.version}`,
  };
  const created = await store.atomic(async () => {
    await store.append<SupportCase>(CASES, c);
    await addEvent({ caseId: c.id, kind: "mesaj", visibility: "public", body: body.slice(0, 2000), actor: input.actor, actorType: input.actorType });
    if (priority === "P1" && lot) {
      const parcels = (await parcelRepository.byFarm(lot.farmSlug)).filter((p) => p.lotCode === lot.code);
      const affected = affectedByLot(parcels, lot.code);
      for (const p of parcels.filter((x) => affected.toBlock.includes(x.id))) {
        if ((p.incidents ?? []).some((i) => i.kind === "siguranta-alimentara" && i.status === "deschis")) continue;
        const inc: ParcelIncident = { id: randomUUID(), kind: "siguranta-alimentara", stage: "predare", note: `Sesizarea ${c.number}`, at: now.toISOString(), status: "deschis", actor: "sistem (C06)" };
        await parcelRepository.update(p.id, { incidents: [...(p.incidents ?? []), inc] });
      }
      c.p1 = { blocked: affected.toBlock, alreadyDelivered: affected.alreadyDelivered };
      await store.update<SupportCase>(CASES, c.id, { p1: c.p1 });
      await addEvent({ caseId: c.id, kind: "nota", visibility: "intern", body: `P1: ${affected.toBlock.length} colete nepredate din lotul ${lot.code} blocate; ${affected.alreadyDelivered.length} deja predate (de contactat).`, actor: "sistem", actorType: "system" });
    }
    return c;
  });
  const who = c.route.specialist ? ` · necesită ${c.route.specialist === "medic-veterinar" ? "medicul veterinar" : "financiarul"}` : "";
  await notifyAdmins(`Sesizare ${c.priority} ${c.number}: ${c.title}`, `Comanda ${c.orderNumber}${c.lotCode ? `, lotul ${c.lotCode}` : ""}${who}.\n${site.url}/admin/sesizari/${c.id}`);
  return created;
}

/** Răspuns public (vizibil clientului) sau notă internă (doar personalului). */
export async function replyCase(caseId: string, input: { body: string; visibility: "public" | "intern"; actor: string; actorType: "client" | "staff" }) {
  const c = await supportRepository.byId(caseId);
  if (!c) throw new Error("Cazul nu există");
  if (input.actorType === "client" && input.visibility !== "public") throw new Error("Neautorizat");
  const body = input.body.trim();
  if (body.length < 2) throw new Error("Scrie mesajul.");
  await addEvent({ caseId, kind: input.visibility === "public" ? "mesaj" : "nota", visibility: input.visibility, body: body.slice(0, 2000), actor: input.actor, actorType: input.actorType });
  await store.update<SupportCase>(CASES, caseId, { updatedAt: new Date().toISOString() });
}

/** Schimbarea stării, după fluxul permis; motivul / soluția se scrie public. Clientul e anunțat. */
export async function transitionCase(caseId: string, to: CaseStatus, input: { note: string; actor: string; actorType: "client" | "staff"; order?: Preorder | null }) {
  const c = await supportRepository.byId(caseId);
  if (!c) throw new Error("Cazul nu există");
  if (!canTransition(c.status, to, input.actorType)) throw new Error("Pasul nu e permis în starea curentă.");
  const note = input.note.trim();
  if ((to === "solutie-propusa" || to === "contestata" || to === "inchisa") && note.length < 5) throw new Error("Scrie soluția / motivul.");
  const now = new Date().toISOString();
  await store.atomic(async () => {
    await store.update<SupportCase>(CASES, caseId, { status: to, updatedAt: now, ...(to === "inchisa" ? { closedAt: now } : {}) });
    await addEvent({ caseId, kind: "stare", visibility: "public", body: note || statusLabels[to], actor: input.actor, actorType: input.actorType, from: c.status, to });
  });
  if (input.actorType === "staff" && input.order) await notifyOrderEvent(input.order, "sesizare", `${c.number}: ${statusLabels[to]}`);
  if (input.actorType === "client") await notifyAdmins(`Sesizarea ${c.number}: ${statusLabels[to]} (client)`, `${note}\n${site.url}/admin/sesizari/${c.id}`);
}

export async function changePriority(caseId: string, priority: Priority, reason: string, user: User) {
  const c = await supportRepository.byId(caseId);
  if (!c) throw new Error("Cazul nu există");
  if (reason.trim().length < 5) throw new Error("Scrie motivul schimbării priorității.");
  await store.update<SupportCase>(CASES, caseId, { priority, updatedAt: new Date().toISOString() });
  await addEvent({ caseId, kind: "prioritate", visibility: "intern", body: reason.trim(), actor: user.email, actorType: "staff", from: c.priority, to: priority });
}

/** Evaluarea clientului după închiderea cazului (o singură dată). */
export async function rateCase(caseId: string, score: number, comment: string, actor: string) {
  const c = await supportRepository.byId(caseId);
  if (!c || c.status !== "inchisa") throw new Error("Cazul nu e închis.");
  if (c.rating) throw new Error("Ai evaluat deja.");
  if (!Number.isInteger(score) || score < 1 || score > 5) throw new Error("Alege o notă de la 1 la 5.");
  await store.update<SupportCase>(CASES, caseId, { rating: { score, ...(comment.trim() ? { comment: comment.trim().slice(0, 500) } : {}), at: new Date().toISOString() } });
  await addEvent({ caseId, kind: "evaluare", visibility: "public", body: `Evaluare: ${score}/5${comment.trim() ? ` · ${comment.trim().slice(0, 500)}` : ""}`, actor, actorType: "client" });
}
