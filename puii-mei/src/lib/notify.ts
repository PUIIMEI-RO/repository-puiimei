/**
 * C07 · Notificări (GC08-15, GC08-16). Modelul pur: catalogul evenimentelor, rutarea pe canale după importanță și
 * preferințe, consimțământul comercial, cheia de deduplicare, rezumatul săptămânal și escaladarea. Fără I/O; serverul
 * (src/server/notify.ts) aplică deciziile peste outbox (e-mail / SMS) și cutia din aplicație (UI06).
 *
 * Reguli (CP-GC08, C07):
 * - importante → imediat: în aplicație + e-mail + SMS (dacă există telefon și SMS-ul nu e oprit); rezumatul nu le amână;
 * - informative → în aplicație imediat; pe e-mail doar în rezumatul săptămânal (dacă e activ în preferințe), care pleacă
 *   automat după ultima îngrijire a puilor din săptămână (lib/weekly-summary; decizia fondatorului, 10.12.2026);
 * - comerciale (preanunț / deschiderea precomenzilor) → doar cu consimțământ valid pe versiunea curentă, verificat și la
 *   expediere; un consimțământ revocat oprește trimiterea; mesajul NU creează comandă sau rezervare;
 * - esențialele nu se pot opri pe e-mail (doar SMS-ul și rezumatul sunt opționale);
 * - mesajele externe sunt minimaliste: fără coordonate, date bancare sau secrete, doar link la pagina autentificată.
 */
export type NotifyCategory =
  | "siguranta-alimentara"
  | "securitate"
  | "productie"
  | "mortalitate"
  | "financiar"
  | "livrare"
  | "reclamatii"
  | "loturi-viitoare";
export type Importance = "importanta" | "informativa";
export type Channel = "in-app" | "email" | "sms";
export type Lang = "ro" | "en";

export type NotifyEvent =
  | "comanda-confirmata"
  | "comanda-alocata"
  | "comanda-alegere"
  | "avans-primit"
  | "livrare-programata"
  | "comanda-livrata"
  | "comanda-anulata"
  | "contract-modificat"
  | "sesizare-actualizata"
  | "mortalitate-lot"
  | "siguranta-alimentara"
  | "securitate-cont"
  | "productie-actualizare"
  | "rezumat-saptamanal"
  | "preanunt-precomenzi"
  | "deschidere-precomenzi";

export interface EventSpec {
  category: NotifyCategory;
  importance: Importance;
  /** Esențial (operațional / contractual) sau comercial (doar cu consimțământ). */
  essential: boolean;
  /** Necesită o acțiune a destinatarului (altfel e doar informativ). */
  action: boolean;
  /** Critic: siguranță alimentară, securitate. Necititul poate escalada (după politica aprobată). */
  critical?: boolean;
}

export const CATALOG: Record<NotifyEvent, EventSpec> = {
  "comanda-confirmata": { category: "financiar", importance: "importanta", essential: true, action: false },
  "comanda-alocata": { category: "financiar", importance: "importanta", essential: true, action: true },
  "comanda-alegere": { category: "financiar", importance: "importanta", essential: true, action: true },
  "avans-primit": { category: "financiar", importance: "informativa", essential: true, action: false },
  "livrare-programata": { category: "livrare", importance: "importanta", essential: true, action: false },
  "comanda-livrata": { category: "livrare", importance: "importanta", essential: true, action: true },
  "comanda-anulata": { category: "financiar", importance: "importanta", essential: true, action: false },
  "contract-modificat": { category: "financiar", importance: "importanta", essential: true, action: true },
  "sesizare-actualizata": { category: "reclamatii", importance: "importanta", essential: true, action: true },
  "mortalitate-lot": { category: "mortalitate", importance: "importanta", essential: true, action: false },
  "siguranta-alimentara": { category: "siguranta-alimentara", importance: "importanta", essential: true, action: true, critical: true },
  "securitate-cont": { category: "securitate", importance: "importanta", essential: true, action: true, critical: true },
  "productie-actualizare": { category: "productie", importance: "informativa", essential: true, action: false },
  /** Rezumatul lotului: pleacă după ultima îngrijire a săptămânii (lib/weekly-summary), pe e-mail dacă e activ. */
  "rezumat-saptamanal": { category: "productie", importance: "informativa", essential: true, action: false },
  "preanunt-precomenzi": { category: "loturi-viitoare", importance: "informativa", essential: false, action: false },
  "deschidere-precomenzi": { category: "loturi-viitoare", importance: "informativa", essential: false, action: false },
};

export const categoryLabels: Record<NotifyCategory, string> = {
  "siguranta-alimentara": "Siguranță alimentară",
  securitate: "Securitate",
  productie: "Producție",
  mortalitate: "Mortalitate și compensare",
  financiar: "Financiar și contractual",
  livrare: "Livrare",
  reclamatii: "Reclamații",
  "loturi-viitoare": "Loturi viitoare",
};

/* ------------------------------------------------------------------ */
/* Preferințe și consimțământ                                          */
/* ------------------------------------------------------------------ */

/** Versiunea textului de consimțământ comercial. Un consimțământ pe altă versiune nu mai e valid (se cere din nou). */
export const CONSENT_VERSION = "C07-COM-2026-12-v1";
export const CONSENT_TEXT =
  "Sunt de acord să primesc de la Puii mei un preanunț înainte de deschiderea precomenzilor și un anunț la deschidere. Nu se face nicio comandă sau rezervare automată. Pot retrage acordul oricând.";

export interface Consent {
  version: string;
  at: string;
  revokedAt?: string;
}

export interface NotifyPrefs {
  /** Cheia destinatarului (`recipientKey`). */
  id: string;
  lang: Lang;
  /** SMS pentru notificările importante (implicit da). */
  sms: boolean;
  /** Rezumatul săptămânal pe e-mail pentru cele informative (implicit da). */
  digest: boolean;
  /** Preanunț + anunț la deschiderea precomenzilor: doar cu consimțământ comercial valid. */
  preannounce: boolean;
  consent?: Consent;
  /** Ultima comandă cunoscută (de aici se iau datele de contact la expediere; nu se copiază în preferințe). */
  preorderId?: string;
  updatedAt: string;
}

export const defaultPrefs = (id: string, at: string): NotifyPrefs => ({ id, lang: "ro", sms: true, digest: true, preannounce: false, updatedAt: at });

export const consentValid = (c: Consent | undefined, version = CONSENT_VERSION): boolean => Boolean(c && !c.revokedAt && c.version === version);

/** Schimbarea opțiunii de preanunț: acordul se dă pe versiunea curentă; retragerea îl închide (istoricul rămâne). */
export function setPreannounce(prefs: NotifyPrefs, on: boolean, at: string): NotifyPrefs {
  if (on) return { ...prefs, preannounce: true, consent: consentValid(prefs.consent) ? prefs.consent : { version: CONSENT_VERSION, at }, updatedAt: at };
  return { ...prefs, preannounce: false, consent: prefs.consent && !prefs.consent.revokedAt ? { ...prefs.consent, revokedAt: at } : prefs.consent, updatedAt: at };
}

/* ------------------------------------------------------------------ */
/* Rutare                                                               */
/* ------------------------------------------------------------------ */

export interface Contact {
  /** Are cont (cutia din aplicație). */
  account: boolean;
  email: boolean;
  phone: boolean;
}

export interface Plan {
  /** Canalele imediate. */
  now: Channel[];
  /** Intră în rezumatul săptămânal pe e-mail. */
  digest: boolean;
  /** De ce nu pleacă nimic (ex. fără consimțământ). */
  blocked?: string;
}

export function plan(event: NotifyEvent, prefs: NotifyPrefs, contact: Contact): Plan {
  const spec = CATALOG[event];
  if (!spec.essential && !(prefs.preannounce && consentValid(prefs.consent))) return { now: [], digest: false, blocked: "fără consimțământ comercial valid" };
  const now: Channel[] = [];
  if (contact.account) now.push("in-app");
  if (event === "rezumat-saptamanal") {
    if (prefs.digest && contact.email) now.push("email");
    return { now, digest: false };
  }
  if (spec.importance === "importanta") {
    if (contact.email) now.push("email");
    if (contact.phone && prefs.sms) now.push("sms");
    return { now, digest: false };
  }
  // Informative: comercialele (cu acord) pleacă imediat pe e-mail; celelalte așteaptă rezumatul.
  if (!spec.essential) {
    if (contact.email) now.push("email");
    return { now, digest: false };
  }
  return { now, digest: prefs.digest && contact.email };
}

/** Cheia de deduplicare: eveniment / destinatar / canal / șablon. Același eveniment nu pleacă de două ori pe același canal. */
export const dedupKey = (eventKey: string, recipient: string, channel: Channel | "rezumat", template: NotifyEvent) => `${eventKey}|${recipient}|${channel}|${template}`;

/* ------------------------------------------------------------------ */
/* Șabloane RO / EN (minimaliste: fără coordonate, IBAN sau secrete)   */
/* ------------------------------------------------------------------ */

export interface TemplateParams {
  number?: string;
  lotCode?: string;
  extra?: string;
  season?: string;
}

type T = (p: TemplateParams) => { subject: string; body: string };

const ro: Record<NotifyEvent, T> = {
  "comanda-confirmata": (p) => ({ subject: `Precomanda ${p.number} a fost confirmată`, body: "Precomanda ta a fost confirmată. Pe pagina comenzii vezi pasul următor." }),
  "comanda-alocata": (p) => ({ subject: `Precomanda ${p.number}: plata avansului`, body: `Comanda ta a fost alocată lotului ${p.lotCode ?? ""}. Pe pagina comenzii găsești suma avansului și datele de plată.` }),
  "comanda-alegere": (p) => ({ subject: `Precomanda ${p.number}: alege cum continuăm`, body: "Acum nu există o gospodărie cu loc pentru toată comanda. Pe pagina comenzii alegi: o împărțim în mai multe gospodării sau aștepți." }),
  "avans-primit": (p) => ({ subject: `Avansul pentru ${p.number} a fost primit`, body: "Gospodăria a confirmat primirea avansului. Mulțumim!" }),
  "livrare-programata": (p) => ({ subject: `Livrarea comenzii ${p.number} e programată`, body: `Livrarea e programată pe ${p.extra ?? "data comunicată"}. Pe pagina comenzii poți urmări livrarea.` }),
  "comanda-livrata": (p) => ({ subject: `Comanda ${p.number} a fost livrată`, body: "Confirmă primirea pe pagina comenzii și spune-ne cum a fost." }),
  "comanda-anulata": (p) => ({ subject: `Precomanda ${p.number} a fost anulată`, body: "Precomanda a fost anulată. Dacă e o greșeală, scrie-ne." }),
  "contract-modificat": (p) => ({ subject: `Contractul comenzii ${p.number} s-a modificat`, body: `S-a modificat ${p.extra ?? "contractul"}. Vezi noua versiune și istoricul pe pagina comenzii. Dacă nu ești de acord, scrie-ne.` }),
  "sesizare-actualizata": (p) => ({ subject: `Sesizarea ta pentru comanda ${p.number}`, body: `Sesizarea ${p.extra ?? ""} a avansat. Vezi detaliile și răspunde pe pagina comenzii, la „Ajutor și reclamații”.` }),
  "mortalitate-lot": (p) => ({ subject: `Comanda ${p.number}: actualizare despre lot`, body: "A apărut o pierdere în lotul tău. Pe pagina comenzii vezi efectul asupra comenzii tale și compensarea." }),
  "siguranta-alimentara": (p) => ({ subject: `Important: comanda ${p.number}`, body: "Avem o informare de siguranță alimentară pentru comanda ta. Deschide pagina comenzii acum." }),
  "securitate-cont": () => ({ subject: "Alertă de securitate pentru contul tău", body: "Am observat o acțiune sensibilă în contul tău. Dacă nu ai fost tu, schimbă accesul și scrie-ne." }),
  "productie-actualizare": (p) => ({ subject: `Noutăți despre lotul ${p.lotCode ?? ""}`, body: p.extra ?? "Am adăugat noutăți despre creșterea lotului tău." }),
  "rezumat-saptamanal": (p) => ({ subject: `Rezumatul săptămânii pentru lotul ${p.lotCode ?? ""}`, body: p.extra ?? "Rezumatul săptămânii e pe pagina comenzii." }),
  "preanunt-precomenzi": (p) => ({ subject: "În curând: precomenzile pentru sezonul nou", body: `Precomenzile pentru ${p.season ?? "sezonul următor"} se deschid curând. Nu s-a făcut nicio comandă sau rezervare pentru tine.` }),
  "deschidere-precomenzi": (p) => ({ subject: "Precomenzile s-au deschis", body: `Precomenzile pentru ${p.season ?? "sezonul nou"} sunt deschise. Nu s-a făcut nicio comandă sau rezervare pentru tine: dacă vrei, precomanzi pe site.` }),
};

const en: Record<NotifyEvent, T> = {
  "comanda-confirmata": (p) => ({ subject: `Pre-order ${p.number} confirmed`, body: "Your pre-order has been confirmed. The order page shows the next step." }),
  "comanda-alocata": (p) => ({ subject: `Pre-order ${p.number}: advance payment`, body: `Your order was allocated to batch ${p.lotCode ?? ""}. The order page shows the advance amount and payment details.` }),
  "comanda-alegere": (p) => ({ subject: `Pre-order ${p.number}: choose how we continue`, body: "No household has room for the whole order right now. On the order page you choose: split it across households or wait." }),
  "avans-primit": (p) => ({ subject: `Advance for ${p.number} received`, body: "The household confirmed the advance payment. Thank you!" }),
  "livrare-programata": (p) => ({ subject: `Delivery of order ${p.number} scheduled`, body: `Delivery is scheduled for ${p.extra ?? "the announced date"}. You can follow it on the order page.` }),
  "comanda-livrata": (p) => ({ subject: `Order ${p.number} delivered`, body: "Please confirm receipt on the order page and tell us how it went." }),
  "comanda-anulata": (p) => ({ subject: `Pre-order ${p.number} cancelled`, body: "The pre-order was cancelled. If this is a mistake, write to us." }),
  "contract-modificat": (p) => ({ subject: `The contract for order ${p.number} changed`, body: `Changed: ${p.extra ?? "the contract"}. See the new version and the history on the order page. If you disagree, write to us.` }),
  "sesizare-actualizata": (p) => ({ subject: `Your request for order ${p.number}`, body: `Request ${p.extra ?? ""} has progressed. See the details and reply on the order page, under "Help and complaints".` }),
  "mortalitate-lot": (p) => ({ subject: `Order ${p.number}: batch update`, body: "There was a loss in your batch. The order page shows the effect on your order and the compensation." }),
  "siguranta-alimentara": (p) => ({ subject: `Important: order ${p.number}`, body: "We have a food-safety notice for your order. Please open the order page now." }),
  "securitate-cont": () => ({ subject: "Security alert for your account", body: "We noticed a sensitive action on your account. If it wasn't you, change your access and write to us." }),
  "productie-actualizare": (p) => ({ subject: `News about batch ${p.lotCode ?? ""}`, body: p.extra ?? "We added news about your batch." }),
  "rezumat-saptamanal": (p) => ({ subject: `Weekly summary for batch ${p.lotCode ?? ""}`, body: p.extra ?? "The weekly summary is on the order page." }),
  "preanunt-precomenzi": (p) => ({ subject: "Coming soon: pre-orders for the new season", body: `Pre-orders for ${p.season ?? "the next season"} open soon. No order or reservation has been made for you.` }),
  "deschidere-precomenzi": (p) => ({ subject: "Pre-orders are open", body: `Pre-orders for ${p.season ?? "the new season"} are open. No order or reservation has been made for you: pre-order on the site if you wish.` }),
};

export const TEMPLATES: Record<Lang, Record<NotifyEvent, T>> = { ro, en };

const FORBIDDEN = [/\bRO\d{2}[A-Z]{4}[0-9A-Z]{16}\b/i, /-?\d{1,2}\.\d{4,},\s*-?\d{1,3}\.\d{4,}/];
/** Garda pentru mesajele externe: fără IBAN și fără coordonate în text (verificată și în teste pe toate șabloanele). */
export const externalSafe = (text: string) => !FORBIDDEN.some((re) => re.test(text));

export function render(event: NotifyEvent, lang: Lang, params: TemplateParams) {
  const out = TEMPLATES[lang][event](params);
  if (!externalSafe(out.subject) || !externalSafe(out.body)) throw new Error("Mesajul extern conține date private (IBAN / coordonate).");
  return out;
}

/** SMS-ul: scurt, doar subiectul + link. */
export const smsText = (subject: string, link: string) => `Puii mei: ${subject}. ${link}`.slice(0, 300);

/* ------------------------------------------------------------------ */
/* Rezumatul săptămânal                                                 */
/* ------------------------------------------------------------------ */

/** Săptămâna ISO (AAAA-Wss) în fusul României: rezumatul unei săptămâni e o singură trimitere pe destinatar. */
export function isoWeek(at: Date, timeZone = "Europe/Bucharest"): string {
  const [y, m, d] = new Intl.DateTimeFormat("en-CA", { timeZone, year: "numeric", month: "2-digit", day: "2-digit" }).format(at).split("-").map(Number);
  const date = new Date(Date.UTC(y, m - 1, d));
  const day = date.getUTCDay() || 7;
  date.setUTCDate(date.getUTCDate() + 4 - day);
  const year = date.getUTCFullYear();
  const week = Math.ceil(((date.getTime() - Date.UTC(year, 0, 1)) / 86_400_000 + 1) / 7);
  return `${year}-W${String(week).padStart(2, "0")}`;
}

export interface DigestLine {
  at: string;
  title: string;
}

export function weeklyDigest(lines: DigestLine[], week: string, lang: Lang, link: string) {
  const sorted = [...lines].sort((a, b) => a.at.localeCompare(b.at));
  const subject = lang === "en" ? `Your weekly summary (${week})` : `Rezumatul săptămânii (${week})`;
  const intro = lang === "en" ? "This week on your order:" : "Săptămâna aceasta, despre comanda ta:";
  const text = [intro, ...sorted.map((l) => `• ${l.title}`), "", link].join("\n");
  return { subject, text };
}

/* ------------------------------------------------------------------ */
/* Escaladarea criticelor necitite                                      */
/* ------------------------------------------------------------------ */

export interface NotifyPolicy {
  /** Escaladare la Admin dacă un mesaj critic rămâne necitit atâtea ore. `null` = nedecis ⇒ nu se escaladează automat. */
  criticalUnreadHours: number | null;
}
/** Valorile nu se setează fără decizie (mandat CP-GC08: SLA, momentul preanunțului rămân de validat). */
export const NOTIFY_POLICY: NotifyPolicy = { criticalUnreadHours: null };

export function escalationDue(item: { event: NotifyEvent; at: string; readAt?: string; escalatedAt?: string }, now: Date, policy: NotifyPolicy = NOTIFY_POLICY): boolean {
  if (!CATALOG[item.event].critical || item.readAt || item.escalatedAt || policy.criticalUnreadHours == null) return false;
  return now.getTime() - Date.parse(item.at) >= policy.criticalUnreadHours * 3_600_000;
}

/* ------------------------------------------------------------------ */
/* Evidența comunicărilor                                               */
/* ------------------------------------------------------------------ */

/** Starea pe canal: „expediat” (outbox trimis) ≠ „citit” (cutia din aplicație); fiecare se arată separat. */
export type ChannelState = "pus-in-coada" | "livrat-in-aplicatie" | "in-rezumat" | "rezumat-trimis" | "sarit";

export interface ChannelRecord {
  channel: Channel | "rezumat";
  key: string;
  state: ChannelState;
  outboxId?: string;
  inboxId?: string;
  reason?: string;
}

export interface NotifyRecord {
  id: string;
  event: NotifyEvent;
  category: NotifyCategory;
  importance: Importance;
  recipient: string;
  preorderId?: string;
  at: string;
  title: string;
  href?: string;
  lang: Lang;
  channels: ChannelRecord[];
  blocked?: string;
  /** Pentru cele informative: săptămâna rezumatului în care intră. */
  digestWeek?: string;
  escalatedAt?: string;
}

export const stateLabels: Record<ChannelState, string> = {
  "pus-in-coada": "în curs de expediere",
  "livrat-in-aplicatie": "în aplicație",
  "in-rezumat": "în rezumatul săptămânal",
  "rezumat-trimis": "trimis în rezumat",
  sarit: "nu s-a trimis",
};

/** Pentru Admin / client: starea reală a expedierii din outbox (trimis ≠ citit). */
export function deliveryLabel(c: ChannelRecord, outboxStatus?: string, readAt?: string): string {
  if (c.channel === "in-app") return readAt ? "citit" : "necitit";
  if (c.outboxId) {
    if (outboxStatus === "sent") return "expediat (necitirea nu se poate ști)";
    if (outboxStatus === "dead") return "eșuat după reîncercări";
    if (outboxStatus === "skipped") return "canal neconfigurat";
    if (outboxStatus === "pending" || outboxStatus === "sending") return "în curs de expediere";
  }
  return stateLabels[c.state];
}
