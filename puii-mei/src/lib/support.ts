/**
 * C06 (CP-GC08, GC08-11 / P6): sesizări, incidente și reclamații. Pur.
 *
 * Fluxul: sesizare → clasificare → responsabil → analiză → soluție propusă → acceptare / contestație → execuție
 * autorizată → verificare / închidere. Prioritate P1 (siguranță alimentară) … P4 (informativ), termene și escaladare
 * dintr-o politică versionată (valorile sunt PROPUNERI, de validat). Notele interne nu ajung la client. P1 blochează
 * coletele afectate fără să aștepte confirmarea clientului.
 */
export const SUPPORT_POLICY = {
  id: "C06-SESIZARI",
  version: "2026-12-13",
  status: "aprobata" as "propusa" | "aprobata",
  /** Termenul de rezolvare, în ore, pe prioritate (aprobat de fondator, 13.12.2026). */
  slaHours: { P1: 4, P2: 24, P3: 72, P4: 168 } as Record<Priority, number>,
} as const;

export type Priority = "P1" | "P2" | "P3" | "P4";
export const priorityLabels: Record<Priority, string> = { P1: "P1 · critic (siguranță)", P2: "P2 · urgent", P3: "P3 · normal", P4: "P4 · informativ" };

export const CASE_CATEGORIES = ["siguranta-alimentara", "calitate-produs", "livrare", "comanda", "plata-documente", "crestere", "altele"] as const;
export type CaseCategory = (typeof CASE_CATEGORIES)[number];
export const categoryLabels: Record<CaseCategory, string> = {
  "siguranta-alimentara": "Siguranță alimentară (miros, culoare, ambalaj desfăcut, rece insuficient)",
  "calitate-produs": "Calitatea produsului",
  livrare: "Livrarea",
  comanda: "Comanda (cantitate, date, anulare)",
  "plata-documente": "Plăți și documente",
  crestere: "Creșterea puilor / jurnalul",
  altele: "Altceva",
};

/** Prioritatea implicită pe categorie (adminul o poate schimba cu motiv). */
export const defaultPriority = (c: CaseCategory): Priority =>
  c === "siguranta-alimentara" ? "P1" : c === "calitate-produs" || c === "livrare" ? "P2" : c === "altele" ? "P4" : "P3";

/**
 * Responsabilul automat, după categorie și gospodărie. Rolurile existente: Admin (fallback) și Managerul local al
 * gospodăriei. Unde e nevoie de un specialist (medic veterinar, financiar) — roluri încă fără cont —, cazul ajunge la
 * Admin cu specialistul cerut marcat.
 */
export function routeCase(category: CaseCategory): { role: "admin" | "manager-local"; specialist?: "medic-veterinar" | "financiar" } {
  switch (category) {
    case "siguranta-alimentara":
      return { role: "admin", specialist: "medic-veterinar" };
    case "crestere":
    case "calitate-produs":
      return { role: "manager-local" };
    case "plata-documente":
      return { role: "admin", specialist: "financiar" };
    default:
      return { role: "admin" };
  }
}

export type CaseStatus = "deschisa" | "in-analiza" | "solutie-propusa" | "contestata" | "in-executie" | "inchisa";
export const statusLabels: Record<CaseStatus, string> = {
  deschisa: "Deschisă",
  "in-analiza": "În analiză",
  "solutie-propusa": "Soluție propusă",
  contestata: "Contestată",
  "in-executie": "În execuție",
  inchisa: "Închisă",
};

/** Tranzițiile permise și cine le poate face (clientul doar acceptă / contestă soluția și redeschide un caz închis). */
const TRANSITIONS: Record<CaseStatus, Partial<Record<CaseStatus, "staff" | "client">>> = {
  deschisa: { "in-analiza": "staff" },
  "in-analiza": { "solutie-propusa": "staff" },
  "solutie-propusa": { "in-executie": "client", contestata: "client" },
  contestata: { "in-analiza": "staff" },
  "in-executie": { inchisa: "staff" },
  inchisa: { "in-analiza": "client" },
};

export function canTransition(from: CaseStatus, to: CaseStatus, actor: "staff" | "client"): boolean {
  return TRANSITIONS[from]?.[to] === actor;
}

/** Termenul și starea lui: în termen / depășit (escaladare). Un caz închis nu mai escaladează. */
export function slaState(c: { priority: Priority; openedAt: string; status: CaseStatus }, now: Date, policy = SUPPORT_POLICY) {
  const due = new Date(Date.parse(c.openedAt) + policy.slaHours[c.priority] * 3600_000);
  if (c.status === "inchisa") return { due: due.toISOString(), overdue: false, escalate: false };
  const overdue = now.getTime() > due.getTime();
  return { due: due.toISOString(), overdue, escalate: overdue };
}

/** Ce vede clientul din conversație: doar mesajele publice (notele interne niciodată). */
export function publicThread<E extends { visibility: "public" | "intern" }>(events: E[]): E[] {
  return events.filter((e) => e.visibility === "public");
}

/**
 * P1 (siguranță alimentară): comenzile / coletele afectate = toate cele din ACELAȘI lot care nu au fost încă predate.
 * Se blochează predarea lor până la decizia autorizată; cele deja predate se listează pentru informare.
 */
export function affectedByLot<P extends { id: string; lotCode: string | null; delivered?: unknown }>(parcels: P[], lotCode: string) {
  const same = parcels.filter((p) => p.lotCode === lotCode);
  return { toBlock: same.filter((p) => !p.delivered).map((p) => p.id), alreadyDelivered: same.filter((p) => p.delivered).map((p) => p.id) };
}

export type CaseSource = "client" | "confirmare" | "admin";
export interface SupportCase {
  id: string;
  number: string;
  preorderId: string | null;
  orderNumber?: string;
  customerUserId?: string;
  lotCode: string | null;
  farmSlug: string | null;
  parcelId?: string;
  category: CaseCategory;
  priority: Priority;
  status: CaseStatus;
  title: string;
  source: CaseSource;
  route: ReturnType<typeof routeCase>;
  openedAt: string;
  updatedAt: string;
  closedAt?: string;
  /** P1: coletele blocate (nepredate, același lot) și cele deja predate, pentru informare. */
  p1?: { blocked: string[]; alreadyDelivered: string[] };
  rating?: { score: number; comment?: string; at: string };
  policy: string;
}

export interface CaseEvent {
  id: string;
  caseId: string;
  kind: "mesaj" | "nota" | "stare" | "prioritate" | "evaluare";
  visibility: "public" | "intern";
  body: string;
  actor: string;
  actorType: "client" | "staff" | "system";
  at: string;
  from?: string;
  to?: string;
}
