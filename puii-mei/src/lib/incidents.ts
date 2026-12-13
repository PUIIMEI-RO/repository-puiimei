/**
 * Pasul 4 din ordinea aprobată: registrul central de incidente (AD12) și restricțiile sanitar-veterinare (AD10),
 * legate de gospodării, loturi și țarcuri.
 *
 * - Incidentul are clasificare (categorie, gravitate), cauză și măsuri corective; nu se închide fără cauză și fără
 *   cel puțin o măsură. Măsurile devin sarcini (motorul de sarcini, pasul 3).
 * - Restricția are efecte verificate pe server: livrare (ture, ridicare), populare (pornirea țarcurilor) și rezervări
 *   (precomenzi noi pe lot). Se ridică doar cu motiv și cu referința actului veterinar; perioada de așteptare după
 *   tratament expiră singură la data ei.
 * - Suspiciunea de boală pune automat, preventiv, restricția „suspiciune de boală” (siguranța întâi; adminul o ridică
 *   cu actul medicului veterinar).
 *
 * Funcții pure, testate în incidents.test.ts.
 */

export const INCIDENT_CATEGORIES = {
  mortalitate: "Mortalitate anormală",
  "boala-suspiciune": "Suspiciune de boală",
  biosecuritate: "Biosecuritate (acces, dezinfecție, animale străine)",
  furaje: "Furaje (calitate, contaminare, lipsă)",
  apa: "Apă",
  echipament: "Echipament",
  "siguranta-alimentara": "Siguranța alimentară",
  livrare: "Livrare",
  mediu: "Mediu și vreme",
  altele: "Altele",
} as const;
export type IncidentCategory = keyof typeof INCIDENT_CATEGORIES;

export type IncidentSeverity = "critica" | "majora" | "minora";
export const SEVERITY_LABEL: Record<IncidentSeverity, string> = { critica: "critică", majora: "majoră", minora: "minoră" };

export type IncidentStatus = "raportat" | "in-analiza" | "masuri" | "inchis";
export const INCIDENT_STATUS_LABEL: Record<IncidentStatus, string> = { raportat: "raportat", "in-analiza": "în analiză", masuri: "măsuri în curs", inchis: "închis" };

export interface IncidentMeasure {
  id: string;
  text: string;
  /** Sarcina creată pentru măsură (motorul de sarcini). */
  taskId?: string;
  at: string;
  by: string;
}

export interface IncidentEvent {
  at: string;
  by: string;
  from: IncidentStatus | null;
  to: IncidentStatus;
  note?: string;
}

export interface Incident {
  id: string;
  number: string;
  farmSlug: string;
  lotCode?: string;
  pen?: number;
  category: IncidentCategory;
  severity: IncidentSeverity;
  title: string;
  description: string;
  /** Când s-a întâmplat (YYYY-MM-DD). */
  occurredOn: string;
  reportedAt: string;
  reportedBy: string;
  reporterRole: string;
  status: IncidentStatus;
  cause?: string;
  measures: IncidentMeasure[];
  restrictionIds: string[];
  closedAt?: string;
  history: IncidentEvent[];
}

/** Gravitatea implicită pe categorie (propunere; o schimbă cine raportează sau adminul). */
export const defaultSeverity = (c: IncidentCategory): IncidentSeverity =>
  c === "boala-suspiciune" || c === "siguranta-alimentara" ? "critica" : c === "mortalitate" || c === "biosecuritate" || c === "furaje" || c === "apa" ? "majora" : "minora";

export type IncidentMove = "analizeaza" | "masuri" | "inchide" | "redeschide";
export const MOVE_LABEL: Record<IncidentMove, string> = { analizeaza: "Preia în analiză", masuri: "Trece la măsuri", inchide: "Închide", redeschide: "Redeschide" };

/** Tranziția cerută, cu condițiile ei: cauza înainte de măsuri; cel puțin o măsură și o notă la închidere. */
export function moveIncident(i: Incident, move: IncidentMove, by: string, note: string, now: Date): Incident {
  const at = now.toISOString();
  const clean = note.trim().slice(0, 1000);
  const go = (to: IncidentStatus, extra: Partial<Incident> = {}): Incident => ({ ...i, ...extra, status: to, history: [...i.history, { at, by, from: i.status, to, ...(clean ? { note: clean } : {}) }] });
  switch (move) {
    case "analizeaza":
      if (i.status !== "raportat") break;
      return go("in-analiza");
    case "masuri":
      if (i.status !== "in-analiza") break;
      if (!i.cause || i.cause.trim().length < 5) throw new Error("Scrie întâi cauza (cel puțin 5 caractere).");
      return go("masuri");
    case "inchide":
      if (i.status !== "masuri") break;
      if (!i.measures.length) throw new Error("Adaugă cel puțin o măsură corectivă înainte de închidere.");
      if (clean.length < 5) throw new Error("Scrie rezultatul (cel puțin 5 caractere).");
      return go("inchis", { closedAt: at });
    case "redeschide":
      if (i.status !== "inchis") break;
      if (clean.length < 5) throw new Error("Scrie motivul redeschiderii.");
      return go("in-analiza", { closedAt: undefined });
  }
  throw new Error(`„${MOVE_LABEL[move]}” nu se poate aplica unui incident ${INCIDENT_STATUS_LABEL[i.status]}.`);
}

export const incidentNumber = (year: number, seq: number) => `INC-${year}-${String(seq).padStart(5, "0")}`;

/* ------------------------------------------------------------------ */
/* Restricții sanitar-veterinare                                       */
/* ------------------------------------------------------------------ */

export type RestrictionKind = "carantina" | "suspiciune-boala" | "perioada-asteptare" | "interdictie-livrare" | "interdictie-populare";
export type RestrictionEffect = "livrare" | "populare" | "rezervari";

export const RESTRICTIONS: Record<RestrictionKind, { label: string; effects: readonly RestrictionEffect[]; needsUntil?: true }> = {
  carantina: { label: "Carantină", effects: ["livrare", "populare", "rezervari"] },
  "suspiciune-boala": { label: "Suspiciune de boală (preventiv)", effects: ["livrare", "populare", "rezervari"] },
  "perioada-asteptare": { label: "Perioadă de așteptare după tratament", effects: ["livrare"], needsUntil: true },
  "interdictie-livrare": { label: "Interdicție de livrare", effects: ["livrare"] },
  "interdictie-populare": { label: "Interdicție de populare", effects: ["populare"] },
};
export const EFFECT_LABEL: Record<RestrictionEffect, string> = { livrare: "livrarea", populare: "pornirea țarcurilor", rezervari: "precomenzile noi" };

export interface VetRestriction {
  id: string;
  kind: RestrictionKind;
  farmSlug: string;
  /** Fără lot: toată gospodăria. */
  lotCode?: string;
  /** Doar pentru populare: țarcurile vizate (fără ele: tot lotul). */
  pens?: number[];
  reason: string;
  incidentId?: string;
  imposedAt: string;
  imposedBy: string;
  /** Sfârșitul automat (YYYY-MM-DD, inclusiv), obligatoriu pentru perioada de așteptare. */
  validUntil?: string;
  lifted?: { at: string; by: string; reason: string; document: string };
}

export function isActive(r: VetRestriction, today: string) {
  return !r.lifted && (!r.validUntil || today <= r.validUntil);
}

/** Restricțiile active care blochează efectul pe gospodărie / lot / țarc. */
export function blocking(rs: VetRestriction[], where: { farmSlug: string; lotCode?: string; pen?: number }, effect: RestrictionEffect, today: string) {
  return rs.filter(
    (r) =>
      isActive(r, today) &&
      RESTRICTIONS[r.kind].effects.includes(effect) &&
      r.farmSlug === where.farmSlug &&
      (!r.lotCode || r.lotCode === where.lotCode) &&
      (effect !== "populare" || !r.pens?.length || where.pen === undefined || r.pens.includes(where.pen)),
  );
}

/** Mesajul pentru utilizator când o restricție blochează o acțiune. */
export function blockMessage(rs: VetRestriction[], effect: RestrictionEffect) {
  const r = rs[0];
  const where = r.lotCode ? `lotul ${r.lotCode}` : "gospodăria";
  return `Restricție sanitar-veterinară activă (${RESTRICTIONS[r.kind].label}) pe ${where}: ${EFFECT_LABEL[effect]} este oprită. Motiv: ${r.reason}`;
}

export function validateRestriction(n: { kind: string; reason: string; validUntil?: string; pens?: number[]; lotCode?: string }, today: string) {
  if (!(n.kind in RESTRICTIONS)) throw new Error("Alege tipul restricției.");
  if (n.reason.trim().length < 5) throw new Error("Scrie motivul restricției (cel puțin 5 caractere).");
  const spec = RESTRICTIONS[n.kind as RestrictionKind];
  if (spec.needsUntil && !n.validUntil) throw new Error("Perioada de așteptare cere data de sfârșit.");
  if (n.validUntil && (!/^\d{4}-\d{2}-\d{2}$/.test(n.validUntil) || n.validUntil < today)) throw new Error("Data de sfârșit nu poate fi în trecut.");
  if (n.pens?.length && !n.lotCode) throw new Error("Țarcurile se aleg doar pentru un lot.");
  if (n.pens?.some((p) => !Number.isInteger(p) || p < 1)) throw new Error("Țarcurile: numere întregi de la 1.");
}

export function liftRestriction(r: VetRestriction, by: string, reason: string, document: string, now: Date): VetRestriction {
  if (r.lifted) throw new Error("Restricția a fost deja ridicată.");
  if (reason.trim().length < 5) throw new Error("Scrie motivul ridicării (cel puțin 5 caractere).");
  if (document.trim().length < 3) throw new Error("Scrie referința actului veterinar (ex. nr. și data adeverinței DSV / a medicului).");
  return { ...r, lifted: { at: now.toISOString(), by, reason: reason.trim().slice(0, 1000), document: document.trim().slice(0, 300) } };
}
