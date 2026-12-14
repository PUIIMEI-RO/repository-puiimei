/**
 * C08 · setări și securitate (GC08-17, GC08-18). Model pur: politica sesiunilor, viața unei sesiuni, eticheta
 * dispozitivului, verificarea obligațiilor active înainte de dezactivare și exportul datelor proprii. Fără I/O.
 *
 * Reguli (CP-GC08, C08):
 * - autentificare la fiecare sesiune: cookie de sesiune al browserului (fără „ține-mă minte”), cu expirare și revocare
 *   pe server; un dispozitiv cunoscut NU scutește de autentificare;
 * - clientul intră în profilul complet doar cu cod unic (OTP) pe e-mail, la fiecare sesiune; cheia comenzii rămâne
 *   acces limitat la o singură comandă;
 * - acțiunile sensibile (export, dezactivare) cer reverificarea parolei;
 * - dezactivarea se cere din cont; cu obligații active rămâne în așteptare; nimic nu se șterge automat.
 */

export interface SessionPolicy {
  /** Durata maximă a unei sesiuni, în ore. */
  absoluteHours: number;
  /** Inactivitate după care sesiunea expiră, în minute. */
  idleMinutes: number;
  /** Cookie păstrat după închiderea browserului (false = sesiune de browser: autentificare la fiecare sesiune). */
  persistent: boolean;
  /** Stare: valorile sunt propuse până la validarea fondatorului (configurabile structural de MASTER). */
  status: "propusă" | "aprobată" | "existentă";
}

/** C08 (client): autentificare la fiecare sesiune de browser, cu durată și inactivitate limitate. Aprobat de fondator (13.12.2026). */
export const SESSION_POLICY: SessionPolicy = { absoluteHours: 12, idleMinutes: 120, persistent: false, status: "aprobată" };
/**
 * Celelalte roluri (gospodar, manager, investitor, admin): comportamentul de până acum (14 zile), dar acum cu sesiune pe
 * server, revocabilă individual. Regula C08 se aplică doar clienților; pentru restul, decizia rămâne a fondatorului.
 */
export const STAFF_SESSION_POLICY: SessionPolicy = { absoluteHours: 14 * 24, idleMinutes: 14 * 24 * 60, persistent: true, status: "existentă" };
export const policyFor = (role: string): SessionPolicy => (role === "client" ? SESSION_POLICY : STAFF_SESSION_POLICY);

/** Codul unic (OTP) pentru profilul complet al clientului. */
export const OTP_POLICY = { minutes: 10, maxTries: 5 };

export interface AuthSession {
  id: string;
  userId: string;
  role: string;
  createdAt: string;
  lastSeenAt: string;
  expiresAt: string;
  /** Eticheta grosieră a dispozitivului (browser · sistem), doar pentru recunoaștere; nu scutește de autentificare. */
  device: string;
  /** Cum s-a intrat: parolă, parolă + cod e-mail, comutator DEMO. */
  method: "parola" | "parola+otp" | "activare" | "demo";
  revokedAt?: string;
  revokedReason?: string;
}

export const sessionExpiry = (createdAt: Date, p: SessionPolicy = SESSION_POLICY) => new Date(createdAt.getTime() + p.absoluteHours * 3_600_000);

/** Sesiunea e validă: nerevocată, în durata maximă și fără inactivitate peste prag. */
export function sessionAlive(s: Pick<AuthSession, "revokedAt" | "expiresAt" | "lastSeenAt">, now: Date, p: SessionPolicy = SESSION_POLICY): boolean {
  if (s.revokedAt) return false;
  if (now.getTime() >= Date.parse(s.expiresAt)) return false;
  return now.getTime() - Date.parse(s.lastSeenAt) < p.idleMinutes * 60_000;
}

/** Actualizarea „văzut ultima dată” se face cel mult o dată la 5 minute (fără scriere la fiecare cerere). */
export const needsTouch = (s: Pick<AuthSession, "lastSeenAt">, now: Date) => now.getTime() - Date.parse(s.lastSeenAt) >= 5 * 60_000;

/** „Chrome · Android”: suficient ca titularul să-și recunoască sesiunile, fără amprentare. */
export function deviceLabel(ua: string | null | undefined): string {
  const u = ua ?? "";
  const browser = /Edg\//.test(u) ? "Edge" : /OPR\//.test(u) ? "Opera" : /Firefox\//.test(u) ? "Firefox" : /Chrome\//.test(u) ? "Chrome" : /Safari\//.test(u) ? "Safari" : "Browser";
  const os = /Android/.test(u) ? "Android" : /iPhone|iPad|iOS/.test(u) ? "iOS" : /Windows/.test(u) ? "Windows" : /Mac OS X|Macintosh/.test(u) ? "macOS" : /Linux/.test(u) ? "Linux" : "necunoscut";
  return `${browser} · ${os}`;
}

/* ------------------------------------------------------------------ */
/* Dezactivare: obligații active                                        */
/* ------------------------------------------------------------------ */

export interface ObligationInput {
  orders: { number: string; status: string }[];
  cases: { number: string; status: string }[];
}

const ORDER_DONE = new Set(["livrata", "anulata"]);
const CASE_DONE = new Set(["inchisa"]);

/** Obligațiile care împiedică dezactivarea imediată: comenzi în curs, sesizări deschise. */
export function activeObligations({ orders, cases }: ObligationInput): string[] {
  return [
    ...orders.filter((o) => !ORDER_DONE.has(o.status)).map((o) => `Comanda ${o.number} e în curs`),
    ...cases.filter((c) => !CASE_DONE.has(c.status)).map((c) => `Sesizarea ${c.number} e deschisă`),
  ];
}

export interface AccountRequest {
  id: string;
  userId: string;
  kind: "dezactivare";
  at: string;
  /** „in-asteptare” = are obligații active; „de-procesat” = fără obligații, așteaptă Adminul; „procesata” / „respinsa”. */
  status: "in-asteptare" | "de-procesat" | "procesata" | "respinsa";
  obligations: string[];
  reason?: string;
  processedAt?: string;
  processedBy?: string;
  note?: string;
}

/* ------------------------------------------------------------------ */
/* Rectificare și export                                                */
/* ------------------------------------------------------------------ */

export interface ContactChange {
  at: string;
  field: "name" | "phone" | "email";
  from: string;
  to: string;
}

/** Normalizarea telefonului românesc (doar cifre, cu 0 în față); null dacă nu e valid. */
export function normalizePhone(raw: string): string | null {
  const d = raw.replace(/[^\d+]/g, "").replace(/^\+40/, "0").replace(/^0040/, "0");
  return /^0\d{9}$/.test(d) ? d : null;
}

/** Exportul datelor proprii: doar ce ține de titular, fără secrete (parolă, chei MFA, tokenuri, sesiuni brute). */
export function exportBundle(input: {
  user: { id: string; email: string; name: string; phone: string; role: string; createdAt: string; lastLoginAt?: string; contactHistory?: ContactChange[]; addresses?: unknown[] };
  orders: unknown[];
  prefs: unknown;
  sessions: Pick<AuthSession, "createdAt" | "lastSeenAt" | "device" | "method" | "revokedAt">[];
  cases: unknown[];
  requests: unknown[];
  at: string;
}) {
  const { user } = input;
  return {
    generat: input.at,
    format: "puii-mei/export-date-personale/v1",
    cont: { id: user.id, email: user.email, nume: user.name, telefon: user.phone, rol: user.role, creat: user.createdAt, ultimaAutentificare: user.lastLoginAt ?? null, istoricDateContact: user.contactHistory ?? [], adrese: user.addresses ?? [] },
    comenzi: input.orders,
    preferinteNotificari: input.prefs,
    sesiuni: input.sessions.map((s) => ({ creata: s.createdAt, vazutaUltimaData: s.lastSeenAt, dispozitiv: s.device, metoda: s.method, revocata: s.revokedAt ?? null })),
    sesizari: input.cases,
    cereri: input.requests,
  };
}
