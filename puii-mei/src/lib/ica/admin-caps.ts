/**
 * VAMA pentru Admin Desktop (CP-ADMIN-DESKTOP-20261212, reconcilierea AD01–AD18, R1): fiecare pagină și acțiune Admin
 * cere o CAPABILITATE, nu doar rolul „admin”. Capabilitățile sunt grupate pe modulele validate AD01–AD18; profilurile
 * (seturi de capabilități) sunt definite aici, în cod, și se atribuie conturilor de admin numai din MASTER.
 *
 * Reguli:
 * - implicit refuz: o capabilitate care nu e în profil este refuzată (Librarian, `decideAdminCap`);
 * - MASTER are întotdeauna toate capabilitățile (configurează structura, AD-urile nu îl limitează);
 * - contul de admin fără profil atribuit primește profilul „complet” (compatibilitate: azi există un singur profil
 *   de admin; restrângerea se face explicit, din MASTER); un profil necunoscut = nicio capabilitate;
 * - „scriere” nu implică „citire”: profilul le enumeră pe amândouă.
 *
 * Fișier pur, fără importuri la rulare (folosit în teste, pe server și în MASTER).
 */

export type AdminModule = "AD01" | "AD02" | "AD03" | "AD04" | "AD05" | "AD06" | "AD07" | "AD08" | "AD09" | "AD10" | "AD11" | "AD12" | "AD13" | "AD14" | "AD15" | "AD16" | "AD17" | "AD18";

export const ADMIN_CAPS = {
  "admin.panou": { module: "AD01", label: "Intrarea în panoul Admin și notificările proprii", ops: "citire" },
  "admin.comanda.citire": { module: "AD01", label: "Centrul de comandă: Astăzi, cifrele zilei, cozile de atenție, harta operațională", ops: "citire" },
  "admin.gospodarii.citire": { module: "AD02", label: "Gospodării: registru, profil, jurnal, plan măsurat, regim", ops: "citire" },
  "admin.gospodarii.scriere": { module: "AD02", label: "Gospodării: editare, activare, regim, limite, teren verificat", ops: "scriere" },
  "admin.inrolare.citire": { module: "AD02", label: "Înrolare: cereri de parteneriat, cereri de cont, interes", ops: "citire" },
  "admin.inrolare.scriere": { module: "AD02", label: "Înrolare: decizii pe cereri, crearea gospodăriei din cerere", ops: "scriere" },
  "admin.utilizatori.citire": { module: "AD03", label: "Utilizatori și manageri: conturi, roluri, teritorii", ops: "citire" },
  "admin.utilizatori.scriere": { module: "AD03", label: "Utilizatori și manageri: creare, invitare, dezactivare, teritorii", ops: "scriere" },
  "admin.loturi.citire": { module: "AD04", label: "Loturi, cicluri, țarcuri, monitorizarea creșterii", ops: "citire" },
  "admin.loturi.scriere": { module: "AD04", label: "Loturi: aprobare, ciclu, mutări", ops: "scriere" },
  "admin.comenzi.citire": { module: "AD05", label: "Precomenzi, comenzi, contracte, clienți", ops: "citire" },
  "admin.comenzi.scriere": { module: "AD05", label: "Comenzi: stare, alocare pe lot, recepția furajului din avans", ops: "scriere" },
  "admin.financiar.citire": { module: "AD06", label: "Financiar: decont lot, prețuri, conturi bancare", ops: "citire" },
  "admin.financiar.scriere": { module: "AD06", label: "Financiar: decont, prețul sezonului, contul companiei", ops: "scriere" },
  "admin.financiar.iban": { module: "AD06", label: "Confirmarea sau respingerea schimbării IBAN (cu MFA)", ops: "aprobare" },
  "admin.investitii.citire": { module: "AD07", label: "Investiții și investitori", ops: "citire" },
  "admin.investitii.scriere": { module: "AD07", label: "Investiții: creare, deviz, contribuție, activarea finanțării", ops: "scriere" },
  "admin.livrari.citire": { module: "AD08", label: "Livrări live, ture, etichete, zone", ops: "citire" },
  "admin.livrari.scriere": { module: "AD08", label: "Livrări: prelungiri, ture, zone de livrare", ops: "scriere" },
  "admin.aprovizionare.citire": { module: "AD09", label: "Aprovizionare: furnizori, comenzile gospodăriilor, stocul de furaje, necesar, spații", ops: "citire" },
  "admin.aprovizionare.scriere": { module: "AD09", label: "Aprovizionare: furnizori, comenzi pe mandat, recepție, spații de depozitare", ops: "scriere" },
  "admin.sanitar.citire": { module: "AD10", label: "Sanitar-veterinar: restricțiile active și istoricul lor", ops: "citire" },
  "admin.sanitar.scriere": { module: "AD10", label: "Sanitar-veterinar: impunerea și ridicarea restricțiilor (cu actul veterinar)", ops: "scriere" },
  "admin.sarcini.citire": { module: "AD11", label: "Sarcini și aprobări: panoul sarcinilor, coada unificată de aprobări", ops: "citire" },
  "admin.sarcini.scriere": { module: "AD11", label: "Sarcini: creare, atribuire, verificare, anulare", ops: "scriere" },
  "admin.incidente.citire": { module: "AD12", label: "Sesizări, reclamații, calitate", ops: "citire" },
  "admin.incidente.scriere": { module: "AD12", label: "Sesizări: răspuns, prioritate, pași", ops: "scriere" },
  "admin.documente.citire": { module: "AD13", label: "Documente, legislație, documentele gospodăriilor", ops: "citire" },
  "admin.documente.scriere": { module: "AD13", label: "Documente: aprobare, încărcare, memento-uri, legislație", ops: "scriere" },
  "admin.comunicare.citire": { module: "AD14", label: "Comunicări, mesaje netrimise", ops: "citire" },
  "admin.comunicare.scriere": { module: "AD14", label: "Comunicări: trimitere, retrimiterea mesajelor", ops: "scriere" },
  "admin.analize.citire": { module: "AD15", label: "Analize din date reale: indicatorii rețelei, comparații pe județe și gospodării, raportul CSV", ops: "citire" },
  "admin.securitate.citire": { module: "AD16", label: "Harta accesului (doar citire)", ops: "citire" },
  "admin.infrastructura.scriere": { module: "AD17", label: "Echipamentele gospodăriilor și incidentele lor", ops: "scriere" },
  "admin.pregatire.citire": { module: "AD18", label: "Pregătirea operațională: criteriile pe gospodărie, blocajele critice, intervențiile prioritare", ops: "citire" },
  "admin.sistem.citire": { module: "AD18", label: "Diagnosticul sistemului", ops: "citire" },
} as const satisfies Record<string, { module: AdminModule; label: string; ops: "citire" | "scriere" | "aprobare" }>;

export type AdminCap = keyof typeof ADMIN_CAPS;
export const ALL_ADMIN_CAPS = Object.keys(ADMIN_CAPS) as AdminCap[];

const reads = ALL_ADMIN_CAPS.filter((c) => ADMIN_CAPS[c].ops === "citire");

/** Profilurile de admin. Se atribuie din MASTER; conținutul lor se schimbă doar prin cod (versionat, revizuit). */
export const ADMIN_PROFILES = {
  complet: { label: "Admin complet", caps: ALL_ADMIN_CAPS },
  operational: {
    label: "Admin operațional (fără financiar, investiții și utilizatori)",
    caps: ALL_ADMIN_CAPS.filter((c) => !/^admin\.(financiar|investitii|utilizatori)\./.test(c)),
  },
  financiar: {
    label: "Admin financiar",
    caps: [...reads, "admin.financiar.scriere", "admin.financiar.iban", "admin.investitii.scriere"] as AdminCap[],
  },
  citire: { label: "Doar citire (audit, consultanți)", caps: reads },
} as const satisfies Record<string, { label: string; caps: readonly AdminCap[] }>;

export type AdminProfileId = keyof typeof ADMIN_PROFILES;
export const DEFAULT_ADMIN_PROFILE: AdminProfileId = "complet";

export const isAdminProfile = (x: unknown): x is AdminProfileId => typeof x === "string" && Object.hasOwn(ADMIN_PROFILES, x);

/** Capabilitățile efective ale unui actor. */
export function adminCapsOf(actor: { role: string; adminProfile?: string | null; master?: boolean }): ReadonlySet<AdminCap> {
  if (actor.master) return new Set(ALL_ADMIN_CAPS);
  if (actor.role !== "admin") return new Set();
  if (actor.adminProfile == null) return new Set(ADMIN_PROFILES[DEFAULT_ADMIN_PROFILE].caps);
  // Profil necunoscut (șters din cod, valoare coruptă): implicit refuz, nu „complet”.
  return isAdminProfile(actor.adminProfile) ? new Set(ADMIN_PROFILES[actor.adminProfile].caps) : new Set();
}

/**
 * Capabilitatea cerută de fiecare intrare din meniul Admin (aceeași ca garda paginii). Meniul ascunde intrările fără
 * capabilitate; garda paginii rămâne verificarea reală (testul `admin-caps.test.ts` le compară).
 */
export const ADMIN_NAV_CAPS: Record<string, AdminCap> = {
  "/admin/azi": "admin.comanda.citire",
  "/admin/harta": "admin.comanda.citire",
  "/admin/analize": "admin.analize.citire",
  "/admin/pregatire": "admin.pregatire.citire",
  "/admin": "admin.comenzi.citire",
  "/admin/loturi": "admin.loturi.citire",
  "/admin/livrari": "admin.livrari.citire",
  "/admin/monitorizare": "admin.loturi.citire",
  "/admin/calitate": "admin.incidente.citire",
  "/admin/sesizari": "admin.incidente.citire",
  "/admin/comunicari": "admin.comunicare.citire",
  "/admin/cereri-cont": "admin.inrolare.citire",
  "/admin/furaje": "admin.aprovizionare.citire",
  "/admin/aprovizionare": "admin.aprovizionare.citire",
  "/admin/documente": "admin.documente.citire",
  "/admin/investitii": "admin.investitii.citire",
  "/admin/parteneri": "admin.inrolare.citire",
  "/admin/gospodarii": "admin.gospodarii.citire",
  "/admin/preturi": "admin.financiar.citire",
  "/admin/onorarii": "admin.financiar.citire",
  "/admin/sarcini": "admin.sarcini.citire",
  "/admin/incidente": "admin.incidente.citire",
  "/admin/aprobari": "admin.sarcini.citire",
  "/admin/zone": "admin.livrari.citire",
  "/admin/interes": "admin.inrolare.citire",
  "/admin/utilizatori": "admin.utilizatori.citire",
  "/admin/setari/acces": "admin.securitate.citire",
  "/admin/legislatie": "admin.documente.citire",
  "/admin/mesaje": "admin.comunicare.citire",
  "/admin/diagnostic": "admin.sistem.citire",
  "/cont/gospodar": "admin.gospodarii.citire",
};
