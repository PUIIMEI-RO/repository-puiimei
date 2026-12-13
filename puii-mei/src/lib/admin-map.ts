/**
 * Pasul 6 (AD01.A, AD15 geografic): harta operațională a Adminului, din datele reale ale gospodăriilor (nu din demo).
 * Model pur: din ce se întâmplă într-o gospodărie (loturi, incidente, restricții, comenzi, sarcini, ture) rezultă
 * culoarea punctului, motivele și cifra de pe punct. Fără date personale: doar gospodăria și localitatea.
 */

export type MapTone = "critic" | "atentie" | "productie" | "activa" | "inactiva";

export const TONE_COLOR: Record<MapTone, string> = {
  critic: "#b91c1c",
  atentie: "#d97706",
  productie: "#2c4a30",
  activa: "#64748b",
  inactiva: "#8a6240",
};

export const TONE_LABEL: Record<MapTone, string> = {
  critic: "Critic (restricție sau incident critic)",
  atentie: "Atenție (incident, comandă restantă, sarcină restantă)",
  productie: "În producție",
  activa: "Activă, fără lot în creștere",
  inactiva: "Inactivă / în integrare",
};

/** Straturile hărții: starea generală sau un singur domeniu. */
export const LAYERS = { stare: "Starea gospodăriilor", productie: "Producție", incidente: "Incidente și restricții", aprovizionare: "Aprovizionare", livrari: "Livrări" } as const;
export type MapLayer = keyof typeof LAYERS;

export interface FarmSignals {
  active: boolean;
  lotsGrowing: number;
  birdsGrowing: number;
  lotsPlanned: number;
  restrictions: number;
  incidentsOpen: number;
  incidentsCritical: number;
  posOpen: number;
  posOverdue: number;
  tasksOverdue: number;
  toursActive: number;
  parcelsActive: number;
}

export const NO_SIGNALS: FarmSignals = { active: true, lotsGrowing: 0, birdsGrowing: 0, lotsPlanned: 0, restrictions: 0, incidentsOpen: 0, incidentsCritical: 0, posOpen: 0, posOverdue: 0, tasksOverdue: 0, toursActive: 0, parcelsActive: 0 };

export interface FarmMapState {
  tone: MapTone;
  reasons: string[];
  /** Cifra de pe punct pentru stratul ales (gol = nimic de arătat). */
  badge?: string;
  /** Gospodăria apare pe stratul ales. */
  visible: boolean;
}

const plural = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`;

export function farmMapState(s: FarmSignals, layer: MapLayer = "stare"): FarmMapState {
  const reasons: string[] = [];
  if (s.restrictions) reasons.push(plural(s.restrictions, "restricție sanitar-veterinară activă", "restricții sanitar-veterinare active"));
  if (s.incidentsCritical) reasons.push(plural(s.incidentsCritical, "incident critic deschis", "incidente critice deschise"));
  const otherIncidents = s.incidentsOpen - s.incidentsCritical;
  if (otherIncidents > 0) reasons.push(plural(otherIncidents, "incident deschis", "incidente deschise"));
  if (s.posOverdue) reasons.push(plural(s.posOverdue, "comandă de aprovizionare restantă", "comenzi de aprovizionare restante"));
  if (s.tasksOverdue) reasons.push(plural(s.tasksOverdue, "sarcină restantă", "sarcini restante"));
  if (s.lotsGrowing) reasons.push(`${plural(s.lotsGrowing, "lot", "loturi")} în creștere (${s.birdsGrowing} pui)`);
  if (s.lotsPlanned) reasons.push(plural(s.lotsPlanned, "lot în pregătire", "loturi în pregătire"));
  if (s.toursActive) reasons.push(`${plural(s.toursActive, "tură", "ture")} de livrare (${s.parcelsActive} colete)`);
  const tone: MapTone = !s.active
    ? "inactiva"
    : s.restrictions || s.incidentsCritical
      ? "critic"
      : s.incidentsOpen || s.posOverdue || s.tasksOverdue
        ? "atentie"
        : s.lotsGrowing
          ? "productie"
          : "activa";
  const issues = s.restrictions + s.incidentsOpen + s.posOverdue + s.tasksOverdue;
  switch (layer) {
    case "productie":
      return { tone, reasons, visible: s.lotsGrowing + s.lotsPlanned > 0, badge: s.birdsGrowing ? String(s.birdsGrowing) : undefined };
    case "incidente":
      return { tone, reasons, visible: s.restrictions + s.incidentsOpen > 0, badge: String(s.restrictions + s.incidentsOpen) };
    case "aprovizionare":
      return { tone: s.posOverdue ? "atentie" : tone, reasons, visible: s.posOpen > 0, badge: String(s.posOpen) };
    case "livrari":
      return { tone, reasons, visible: s.toursActive > 0, badge: String(s.parcelsActive) };
    default:
      return { tone, reasons, visible: true, badge: issues ? String(issues) : undefined };
  }
}

/** Calitatea poziției (AD15): coordonate exacte, localitate găsită, doar județul, sau deloc. */
export type PositionQuality = "exacta" | "localitate" | "judet" | "lipsa";
export const POSITION_LABEL: Record<PositionQuality, string> = { exacta: "coordonate exacte", localitate: "după localitate", judet: "aproximativ (reședința județului)", lipsa: "fără poziție" };

export function positionQuality(hasCoordinates: boolean, point: { approx: boolean } | null): PositionQuality {
  if (!point) return "lipsa";
  if (hasCoordinates && !point.approx) return "exacta";
  return point.approx ? "judet" : "localitate";
}

/** Ordinea listei de sub hartă: întâi ce cere atenție. */
export const TONE_ORDER: MapTone[] = ["critic", "atentie", "productie", "activa", "inactiva"];
