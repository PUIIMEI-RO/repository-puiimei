/**
 * Pasul 7 (AD18): pregătirea operațională a gospodăriilor — criterii versionate, cu dovada din datele ICA.
 * Model pur. Reguli din inventarul validat:
 * - un criteriu e „îndeplinit”, „neîndeplinit”, „neverificat” (declarat, dar nevalidat) sau „neaplicabil” (AD18.041);
 * - gradul de pregătire = îndeplinite / aplicabile, limitat la 0–100% (AD18.042–044);
 * - o condiție critică neîndeplinită sau neverificată blochează, oricât de mare ar fi procentul (AD18.045);
 * - metodologia (lista, criticitatea) e în cod, versionată; Adminul nu o poate modifica (AD18.046). Versiunea e
 *   PROPUSĂ până la aprobarea MASTER.
 */

export const READINESS_VERSION = "R-2026-12-13 (propusă, de aprobat de MASTER)";

export type CriterionState = "indeplinit" | "neindeplinit" | "neverificat" | "neaplicabil";
export const STATE_LABEL: Record<CriterionState, string> = { indeplinit: "îndeplinit", neindeplinit: "neîndeplinit", neverificat: "neverificat", neaplicabil: "neaplicabil" };

export interface FarmFacts {
  active: boolean;
  farmerActive: boolean;
  fiscalEntity: boolean;
  paymentAccount: boolean;
  landDeclared: boolean;
  landVerified: boolean;
  storageDeclared: boolean;
  storageVerified: boolean;
  exactPosition: boolean;
  vetRegistration: boolean;
  activeRestrictions: number;
  expiredDocuments: number;
  overdueTasks: number;
  openCriticalIncidents: number;
}

export interface Criterion {
  code: string;
  category: "juridic-fiscal" | "infrastructura" | "sanitar" | "operational";
  label: string;
  critical: boolean;
  /** Unde se rezolvă (sursa ICA a dovezii, AD18.032 / AD18.023). */
  fix: string;
  evaluate: (f: FarmFacts) => CriterionState;
}

const yesNo = (ok: boolean): CriterionState => (ok ? "indeplinit" : "neindeplinit");
const declared = (decl: boolean, ver: boolean): CriterionState => (ver ? "indeplinit" : decl ? "neverificat" : "neindeplinit");

export const CRITERIA: Criterion[] = [
  { code: "PR-01", category: "operational", label: "Contul gospodarului e activ", critical: true, fix: "Admin › Utilizatori", evaluate: (f) => yesNo(f.farmerActive) },
  { code: "PR-02", category: "juridic-fiscal", label: "Entitatea juridică a gospodăriei (denumire, CUI, adresă)", critical: true, fix: "Fișa gospodăriei › Date fiscale", evaluate: (f) => yesNo(f.fiscalEntity) },
  { code: "PR-03", category: "juridic-fiscal", label: "Contul bancar al gospodăriei (încasări de la clienți)", critical: true, fix: "Gospodar › Date de plată", evaluate: (f) => yesNo(f.paymentAccount) },
  { code: "PR-04", category: "sanitar", label: "Înregistrarea sanitar-veterinară", critical: true, fix: "Fișa gospodăriei", evaluate: (f) => yesNo(f.vetRegistration) },
  { code: "PR-05", category: "sanitar", label: "Fără restricții sanitar-veterinare active", critical: true, fix: "Incidente și restricții", evaluate: (f) => yesNo(f.activeRestrictions === 0) },
  { code: "PR-06", category: "infrastructura", label: "Terenul declarat și verificat", critical: true, fix: "Fișa gospodăriei › Teren", evaluate: (f) => declared(f.landDeclared, f.landVerified) },
  { code: "PR-07", category: "infrastructura", label: "Spațiul de depozitare a furajelor declarat și verificat", critical: true, fix: "Furaje › Spațiile de depozitare", evaluate: (f) => declared(f.storageDeclared, f.storageVerified) },
  { code: "PR-08", category: "infrastructura", label: "Poziția exactă (din planul măsurat aprobat)", critical: false, fix: "Fișa gospodăriei › Plan măsurat", evaluate: (f) => yesNo(f.exactPosition) },
  { code: "PR-09", category: "juridic-fiscal", label: "Documente fără expirări", critical: false, fix: "Documente", evaluate: (f) => yesNo(f.expiredDocuments === 0) },
  { code: "PR-10", category: "operational", label: "Fără sarcini restante", critical: false, fix: "Sarcini", evaluate: (f) => yesNo(f.overdueTasks === 0) },
  { code: "PR-11", category: "sanitar", label: "Fără incidente critice deschise", critical: false, fix: "Incidente și restricții", evaluate: (f) => yesNo(f.openCriticalIncidents === 0) },
];

export type ReadinessStatus = "pregatita" | "blocata" | "in-pregatire" | "inactiva";
export const STATUS_LABEL: Record<ReadinessStatus, string> = { pregatita: "pregătită", blocata: "blocată", "in-pregatire": "în pregătire", inactiva: "inactivă" };

export interface Readiness {
  status: ReadinessStatus;
  /** 0–100, din criteriile aplicabile. */
  percent: number;
  results: { criterion: Criterion; state: CriterionState }[];
  blockers: Criterion[];
}

export function evaluateFarm(f: FarmFacts): Readiness {
  const results = CRITERIA.map((criterion) => ({ criterion, state: f.active ? criterion.evaluate(f) : ("neaplicabil" as const) }));
  const applicable = results.filter((r) => r.state !== "neaplicabil");
  const met = applicable.filter((r) => r.state === "indeplinit").length;
  const percent = applicable.length ? Math.max(0, Math.min(100, Math.round((met / applicable.length) * 100))) : 0;
  const blockers = results.filter((r) => r.criterion.critical && (r.state === "neindeplinit" || r.state === "neverificat")).map((r) => r.criterion);
  const status: ReadinessStatus = !f.active ? "inactiva" : blockers.length ? "blocata" : met === applicable.length ? "pregatita" : "in-pregatire";
  return { status, percent, results, blockers };
}

/** Situația consolidată (AD18.001, AD18.010–016): numărul pe stări și gradul general (media celor active). */
export function summarizeReadiness(rs: Readiness[]) {
  const active = rs.filter((r) => r.status !== "inactiva");
  const count = (s: CriterionState) => active.reduce((t, r) => t + r.results.filter((x) => x.state === s).length, 0);
  return {
    pregatite: rs.filter((r) => r.status === "pregatita").length,
    blocate: rs.filter((r) => r.status === "blocata").length,
    inPregatire: rs.filter((r) => r.status === "in-pregatire").length,
    inactive: rs.filter((r) => r.status === "inactiva").length,
    indeplinite: count("indeplinit"),
    neindeplinite: count("neindeplinit"),
    neverificate: count("neverificat"),
    blocajeCritice: active.reduce((t, r) => t + r.blockers.length, 0),
    grad: active.length ? Math.round(active.reduce((t, r) => t + r.percent, 0) / active.length) : 0,
  };
}
