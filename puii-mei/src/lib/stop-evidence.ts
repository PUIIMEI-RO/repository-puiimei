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

/** Incidentul unui colet (temperatură neconformă etc.). Se închide doar printr-o decizie autorizată, cu notă. */
export type IncidentDecision = "conform-dupa-evaluare" | "retras";
export interface ParcelIncident {
  id: string;
  kind: "temperatura";
  stage: StopKind;
  temp: number;
  at: string;
  status: "deschis" | "inchis";
  resolution?: { decision: IncidentDecision; note: string; by: string; at: string };
}

/** Predarea normală e permisă doar fără incident deschis și fără colet retras. */
export function handoverBlocked(incidents: ParcelIncident[] | undefined): string | null {
  const list = incidents ?? [];
  if (list.some((i) => i.status === "deschis")) return "Coletul are un incident deschis (temperatură). Predarea normală e blocată până la evaluarea autorizată.";
  if (list.some((i) => i.resolution?.decision === "retras")) return "Coletul a fost retras după evaluare și nu se mai predă.";
  return null;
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
