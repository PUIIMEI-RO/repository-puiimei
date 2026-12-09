/**
 * G06 (CP-GC01 §5): echipamente și mentenanță corectivă, pur. Identitate permanentă, proprietar ≠ finanțator ≠
 * utilizator, istoric păstrat. Incidentul corectiv: raport (gospodar, cu dovezi) → evaluare (manager) → soluție
 * temporară / reparație → verificare funcțională → închidere autorizată (admin). Un incident critic (sau urgent pe un
 * echipament critic) BLOCHEAZĂ capacitatea afectată pentru vânzări noi (GC-07): nu anulează comenzi confirmate; blocarea
 * se ridică doar la închiderea după verificare. Categoriile (MASTER le va configura) și pragurile sunt politică versionată.
 */
export const EQUIPMENT_POLICY = { id: "G06-ECHIPAMENTE", version: "2026-12-09" } as const;

export type EquipmentScope = "tarc" | "gospodarie";
export const EQUIPMENT_CATEGORIES = {
  "tarc-mobil": { label: "Țarc mobil", critical: true, scope: "tarc" },
  adapost: { label: "Adăpost / încălzire", critical: true, scope: "gospodarie" },
  adapatoare: { label: "Adăpătoare", critical: true, scope: "tarc" },
  hranitor: { label: "Hrănitor", critical: false, scope: "tarc" },
  cantar: { label: "Cântar", critical: false, scope: "gospodarie" },
  frigider: { label: "Frigider / răcire", critical: true, scope: "gospodarie" },
  generator: { label: "Generator / energie", critical: false, scope: "gospodarie" },
  altele: { label: "Altele", critical: false, scope: "gospodarie" },
} as const satisfies Record<string, { label: string; critical: boolean; scope: EquipmentScope }>;
export type EquipmentCategory = keyof typeof EQUIPMENT_CATEGORIES;
export const isEquipmentCategory = (k: string): k is EquipmentCategory => Object.hasOwn(EQUIPMENT_CATEGORIES, k);

export type EquipmentStatus = "in-functiune" | "defect" | "in-reparatie" | "retras";
export interface Equipment {
  id: string;
  farmSlug: string;
  /** Țarcul pe care e montat (pentru echipamentele de țarc). */
  pen?: number;
  category: EquipmentCategory;
  name: string;
  maker?: string;
  model?: string;
  serial?: string;
  /** Proprietarul, finanțatorul și utilizatorul sunt distincte (G06). */
  owner: string;
  financer?: string;
  user?: string;
  status: EquipmentStatus;
  createdAt: string;
  createdBy: string;
}

export type IncidentSeverity = "normala" | "urgenta" | "critica";
export type IncidentStatus = "raportat" | "evaluat" | "solutie-temporara" | "in-reparatie" | "verificare" | "inchis";
export type IncidentActor = "gospodar" | "manager" | "admin";

export interface IncidentEvent { at: string; by: string; from: IncidentStatus | null; to: IncidentStatus; note?: string }
export interface Incident {
  id: string;
  equipmentId: string;
  farmSlug: string;
  pen?: number;
  severity: IncidentSeverity;
  status: IncidentStatus;
  description: string;
  photoId?: string;
  reportedBy: string;
  at: string;
  events: IncidentEvent[];
  /** Blocările de capacitate aplicate pe loturile deschise ale gospodăriei: cât s-a cerut, cât s-a luat (restul = deficit). */
  holds?: { lotCode: string; requested: number; taken: number; at: string; releasedAt?: string }[];
}

export const incidentStatusLabels: Record<IncidentStatus, string> = {
  raportat: "Raportat",
  evaluat: "Evaluat",
  "solutie-temporara": "Soluție temporară",
  "in-reparatie": "În reparație",
  verificare: "Verificare funcțională",
  inchis: "Închis",
};
export const severityLabels: Record<IncidentSeverity, string> = { normala: "Normală", urgenta: "Urgentă", critica: "Critică" };

/** Tranzițiile permise și cine le poate face. Închiderea e doar după verificare și doar a adminului. */
const FLOW: Record<IncidentStatus, Partial<Record<IncidentStatus, IncidentActor[]>>> = {
  raportat: { evaluat: ["manager", "admin"] },
  evaluat: { "solutie-temporara": ["manager", "admin"], "in-reparatie": ["manager", "admin"], verificare: ["manager", "admin"] },
  "solutie-temporara": { "in-reparatie": ["manager", "admin"], verificare: ["manager", "admin"] },
  "in-reparatie": { verificare: ["manager", "admin"] },
  verificare: { inchis: ["admin"], "in-reparatie": ["manager", "admin"] },
  inchis: {},
};

export function nextStatuses(from: IncidentStatus, actor: IncidentActor): IncidentStatus[] {
  return (Object.entries(FLOW[from]) as [IncidentStatus, IncidentActor[]][]).filter(([, who]) => who.includes(actor)).map(([to]) => to);
}

export function transition(inc: Incident, to: IncidentStatus, actor: IncidentActor, by: string, note: string | undefined, now: Date): { ok: true; incident: Incident } | { ok: false; error: string } {
  const allowed = FLOW[inc.status][to];
  if (!allowed) return { ok: false, error: `Din „${incidentStatusLabels[inc.status]}” nu se poate trece în „${incidentStatusLabels[to]}”.` };
  if (!allowed.includes(actor)) return { ok: false, error: to === "inchis" ? "Doar adminul închide incidentul, după verificare." : "Nu ai dreptul la acest pas." };
  if ((to === "inchis" || to === "verificare") && !(note && note.trim().length >= 3)) return { ok: false, error: "Scrie ce s-a verificat / rezolvat." };
  const event: IncidentEvent = { at: now.toISOString(), by, from: inc.status, to, note: note?.trim() || undefined };
  return { ok: true, incident: { ...inc, status: to, events: [...inc.events, event] } };
}

/** Incidentul blochează capacitate? Critic oricând; urgent doar pe echipament critic; normal niciodată. */
export function blocksCapacity(severity: IncidentSeverity, category: EquipmentCategory): boolean {
  return severity === "critica" || (severity === "urgenta" && EQUIPMENT_CATEGORIES[category].critical);
}

/** Câți pui blochează: un țarc (40) pentru echipamentele de țarc, toată capacitatea liberă pentru cele de gospodărie. */
export function holdSize(category: EquipmentCategory, birdsPerPen: number, lotTotal: number): number {
  return EQUIPMENT_CATEGORIES[category].scope === "tarc" ? Math.min(birdsPerPen, lotTotal) : lotTotal;
}
