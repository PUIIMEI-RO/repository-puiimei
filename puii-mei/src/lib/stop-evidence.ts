import { DELIVERY } from "./delivery.ts";
import { validFix } from "./gps-log.ts";

/**
 * C05 (CP-GC08, GC08-09 / GC08-11): dovezile obligatorii la fiecare oprire — ridicare și predare. Pur.
 *
 * - Fotografie(i), temperatură și poziție GPS reală la fiecare oprire; ora și actorul le pune serverul.
 * - Fără GPS: oprirea se acceptă DOAR ca excepție explicită (motiv scris), auditată și escaladată — nu ca oprire normală,
 *   și nicio poziție nu se inventează.
 * - Temperatura în afara lanțului de frig (0–4 °C pentru carne proaspătă de pasăre, limita legală) → INCIDENT: predarea
 *   normală se blochează până la evaluarea autorizată (procedura veterinară nu e încă aprobată → fail closed).
 */
export const STOP_POLICY = { id: "C05-STOP", version: "2026-12-09", tempMinC: DELIVERY.tempMin, tempMaxC: DELIVERY.tempMax, minExceptionChars: 10 } as const;

export type StopKind = "ridicare" | "predare";
export type StopEvidence = {
  gps: "valid" | "exceptie";
  gpsException?: string;
  temperature: "conforma" | "neconforma";
};
export type StopDecision =
  | { ok: false; errors: Record<string, string> }
  | { ok: true; evidence: StopEvidence; outcome: "normal" | "exceptie-gps" | "incident-temperatura"; policy: string };

export function evaluateStop(input: {
  kind: StopKind;
  temp: number | null;
  photos: number;
  requiredPhotos: number;
  fix: { lat?: number; lng?: number } | null;
  gpsException?: string | null;
}): StopDecision {
  const errors: Record<string, string> = {};
  if (input.temp === null || !Number.isFinite(input.temp)) errors.temp = "Temperatura e obligatorie.";
  if (input.photos < input.requiredPhotos) errors.photo = input.requiredPhotos > 1 ? `Sunt necesare ${input.requiredPhotos} fotografii.` : "Fotografia e obligatorie.";
  const hasFix = Boolean(input.fix && validFix(input.fix));
  const reason = (input.gpsException ?? "").trim();
  if (!hasFix && reason.length < STOP_POLICY.minExceptionChars) {
    errors.gpsException = "Poziția GPS lipsește. Permite localizarea sau explică de ce nu e disponibilă (minim 10 caractere).";
  }
  if (Object.keys(errors).length) return { ok: false, errors };
  const temperature = input.temp! >= STOP_POLICY.tempMinC && input.temp! <= STOP_POLICY.tempMaxC ? "conforma" : "neconforma";
  const evidence: StopEvidence = { gps: hasFix ? "valid" : "exceptie", ...(hasFix ? {} : { gpsException: reason }), temperature };
  const outcome = temperature === "neconforma" ? "incident-temperatura" : hasFix ? "normal" : "exceptie-gps";
  return { ok: true, evidence, outcome, policy: `${STOP_POLICY.id}@${STOP_POLICY.version}` };
}

/** Incidentul unui colet. Se închide doar printr-o decizie autorizată, cu notă. */
export type IncidentDecision = "conform-dupa-evaluare" | "retras";
/**
 * „temperatura” = deschis automat de server; celelalte le raportează curierul la predare (GC08-11):
 * clientul absent, refuzul, lipsa coletului, deteriorarea.
 */
export type IncidentKind = "temperatura" | "client-absent" | "refuz" | "lipsa" | "deteriorat" | "siguranta-alimentara";
export const incidentKindLabels: Record<IncidentKind, string> = {
  temperatura: "Temperatură neconformă",
  "client-absent": "Client absent",
  refuz: "Clientul refuză coletul",
  lipsa: "Colet lipsă",
  deteriorat: "Colet deteriorat",
  "siguranta-alimentara": "Sesizare de siguranță alimentară pe lot (C06)",
};
export const REPORTABLE_KINDS = ["client-absent", "refuz", "lipsa", "deteriorat"] as const satisfies readonly IncidentKind[];
export type ReportableKind = (typeof REPORTABLE_KINDS)[number];
/** Ce înseamnă „conform după evaluare” pentru fiecare tip: predarea se poate relua. */
export const resumeLabels: Record<IncidentKind, string> = {
  temperatura: "Conform după evaluare",
  "client-absent": "Reîncearcă predarea",
  refuz: "Reîncearcă predarea",
  lipsa: "Coletul a fost găsit",
  deteriorat: "Conform după evaluare",
  "siguranta-alimentara": "Lot conform după evaluarea veterinară",
};

export interface ParcelIncident {
  id: string;
  kind: IncidentKind;
  stage: StopKind;
  /** Temperatura (doar pentru „temperatura”). */
  temp?: number;
  /** Descrierea curierului, fotografia, poziția (GPS sau excepție). Pentru incidentele raportate. */
  note?: string;
  photoId?: string;
  lat?: number;
  lng?: number;
  accuracy?: number;
  gpsException?: string;
  actor?: string;
  at: string;
  status: "deschis" | "inchis";
  resolution?: { decision: IncidentDecision; note: string; by: string; at: string };
}

/** Predarea normală e permisă doar fără incident deschis și fără colet retras. */
export function handoverBlocked(incidents: ParcelIncident[] | undefined): string | null {
  const list = incidents ?? [];
  const open = list.find((i) => i.status === "deschis");
  if (open) return `Coletul are un incident deschis (${incidentKindLabels[open.kind].toLowerCase()}). Predarea normală e blocată până la decizia autorizată.`;
  if (list.some((i) => i.resolution?.decision === "retras")) return "Coletul a fost retras după evaluare și nu se mai predă.";
  return null;
}

/** Doar o evaluare „conform” a unui incident DE TEMPERATURĂ permite predarea cu temperatura neconformă. */
export const temperatureEvaluatedConform = (incidents: ParcelIncident[] | undefined) =>
  (incidents ?? []).some((i) => i.kind === "temperatura" && i.resolution?.decision === "conform-dupa-evaluare");

/**
 * Problema raportată de curier la predare (GC08-11): tip, descriere, fotografie și poziție (GPS sau excepție cu motiv),
 * ca nimic să nu se închidă fals. Pur.
 */
export function evaluateProblem(input: { kind: string; note: string; photos: number; fix: { lat?: number; lng?: number } | null; gpsException?: string | null }):
  | { ok: false; errors: Record<string, string> }
  | { ok: true; kind: ReportableKind; gps: "valid" | "exceptie"; gpsException?: string } {
  const errors: Record<string, string> = {};
  if (!(REPORTABLE_KINDS as readonly string[]).includes(input.kind)) errors.kind = "Alege ce s-a întâmplat.";
  if (input.note.trim().length < STOP_POLICY.minExceptionChars) errors.note = "Descrie pe scurt situația (minim 10 caractere).";
  if (input.photos < 1) errors.photo = "Fotografia e obligatorie (ușa / locul / coletul).";
  const hasFix = Boolean(input.fix && validFix(input.fix));
  const reason = (input.gpsException ?? "").trim();
  if (!hasFix && reason.length < STOP_POLICY.minExceptionChars) errors.gpsException = "Poziția GPS lipsește. Permite localizarea sau explică de ce nu e disponibilă (minim 10 caractere).";
  if (Object.keys(errors).length) return { ok: false, errors };
  return { ok: true, kind: input.kind as ReportableKind, gps: hasFix ? "valid" : "exceptie", ...(hasFix ? {} : { gpsException: reason }) };
}

export function resolveIncident(incident: ParcelIncident, decision: IncidentDecision, note: string, by: string, at: string): ParcelIncident {
  if (incident.status !== "deschis") throw new Error("Incidentul e deja închis.");
  if (note.trim().length < STOP_POLICY.minExceptionChars) throw new Error("Notează evaluarea (minim 10 caractere).");
  return { ...incident, status: "inchis", resolution: { decision, note: note.trim(), by, at } };
}

/**
 * C05 (cerința fondatorului, 09.12.2026): coroborarea excepției GPS a curierului la predare cu recepția clientului.
 * - Curierul a avut semnal (sau n-a declarat excepție) → „nu-e-cazul”.
 * - Curierul a declarat excepție GPS, iar clientul NU are nici el locație și își scrie motivul → „confirmata-de-client”:
 *   amândoi justifică, independent, aceeași situație.
 * - Curierul a declarat excepție, dar telefonul clientului a dat locația în același loc → „neconfirmata-client-cu-semnal”:
 *   excepția curierului nu e susținută; se escaladează.
 * - Clientul n-a confirmat încă → „in-asteptare”.
 */
export type GpsCorroboration = "nu-e-cazul" | "in-asteptare" | "confirmata-de-client" | "neconfirmata-client-cu-semnal";

export function corroborateGps(
  courier: StopEvidence | undefined,
  client: { lat: number; lng: number } | "indisponibila" | undefined,
  clientNoSignalReason?: string | null,
): GpsCorroboration {
  if (courier?.gps !== "exceptie") return "nu-e-cazul";
  if (client === undefined) return "in-asteptare";
  if (client !== "indisponibila") return "neconfirmata-client-cu-semnal";
  return (clientNoSignalReason ?? "").trim().length >= STOP_POLICY.minExceptionChars ? "confirmata-de-client" : "in-asteptare";
}
