#!/usr/bin/env node
/**
 * Reconcilierea AD02–AD18: fiecare ID din inventarele validate (docs/architecture/admin-inventory/ADnn.md) este legat de
 * componentele din cod care îl ating, pe baza unui catalog de componente verificate manual (CATALOG, mai jos).
 *
 * Statusuri (pre-clasificare; IMPLEMENTED se acordă numai la verificarea manuală, ca în AD01-MATRICE.md):
 *   PARTIAL-AUTO   – există cel puțin o componentă în cod legată de funcționalitate (de verificat dacă o acoperă integral);
 *   MISSING-AUTO   – nicio componentă din catalog nu atinge funcționalitatea;
 *   RETRAS         – ID retras de fondator (AD08: carnea nu trece prin depozit);
 *   MISSING        – funcționalitate explicit absentă din cod (regulă manuală, ex. asistent AI, traduceri).
 *
 * Rulare: node scripts/docs/reconciliere-ad.mjs   (scrie docs/architecture/admin-inventory/reconciliere/ADnn-MATRICE.md + SUMAR)
 */
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const ROOT = new URL("../../", import.meta.url).pathname;
const INV = join(ROOT, "docs/architecture/admin-inventory");
const OUT = join(INV, "reconciliere");

const norm = (s) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");

/** Funcționalități confirmate ca absente din cod (verificat manual 13.12.2026). */
const ABSENT = [
  { re: /\b(asistent(ul|i)? ai|inteligenta artificiala|\bai\b)/, why: "Nu există asistent AI în cod." },
  { re: /(traducer|traduceri|multilingv|limba engleza|\bro\/en\b|bilingv)/, why: "Site-ul și panourile sunt doar în română." },
  { re: /(telecomanda mobil|admin mobile|interfata mobila a adminului)/, why: "Admin Mobile nu e proiectat (etapa următoare)." },
];

/**
 * Catalogul componentelor existente. Fiecare intrare a fost verificată în cod (fișierele există pe main la 13.12.2026).
 * `re` se aplică pe titlul normalizat (fără diacritice, litere mici).
 */
const CATALOG = [
  { id: "GOSP", weak: true, re: /gospodari|gospodar/, ev: "Admin › Gospodării (`/admin/gospodarii`, editare, regim, documente, jurnal, plan măsurat); `server/repositories/catalog.ts`; e2e `admin-command-center`" },
  { id: "ENROL", re: /(inrolar|cerer(e|i) de (cont|inrolare|parteneriat)|partener)/, ev: "`/admin/cereri-cont`, `/admin/parteneri`, „Devino partener” (`server/repositories/applications.ts`)" },
  { id: "MGR", weak: true, re: /manager/, ev: "Rolurile `manager-local` / `manager-zonal` (`/admin/utilizatori`), teritoriu pe comune (`server/territory.ts`), panoul `/cont/manager`" },
  { id: "LOT", weak: true, re: /\blot(ul|uri|urile|urilor|ului)?\b|ciclu|cicluri|countdown|zilele de crestere/, ev: "`/admin/loturi` (aprobare, decont), `lib/lots.ts`, `lib/lot-day.ts`; e2e `ciclu-60`, `overbooking`" },
  { id: "TARC", re: /tarc|rotati|pozitii|pasune|suprafat|densitat/, ev: "Țarcuri și rotația pe 14 poziții (`lib/rotation.ts`, `lib/order-pens.ts`), plan de teren măsurat (`repositories/land.ts`)" },
  { id: "CAP", re: /capacit|\blocuri(le|lor)?\b|locuri disponibile/, ev: "Locuri pe lot și supra-ocupare (`server/seats.ts`, `lib/capacity.ts`); e2e `overbooking`" },
  { id: "ORD", weak: true, re: /precomand|comand|client/, ev: "Precomenzi și comenzi (`/admin`, `/admin/comenzi/[n]`, `server/orders.ts`), panoul clientului; e2e `paginare`, `smoke`, `circuit-gc08`" },
  { id: "CART", re: /\bcos\b|rezervar|hold/, ev: "Coș cu locuri ținute temporar (`lib/cart.ts`)" },
  { id: "CONTR", re: /contract|\bmandat|act(e)? aditional|semnar|accept/, ev: "Contractul versionat al comenzii (`ContractDocument`, `lib/contract-snapshot.ts`); e2e `contract-versiuni`" },
  { id: "PAY", re: /avans|sold|plat(a|i|ilor)|incasar|decont|regulariz|restitu|compensa/, ev: "Avans, sold per livrare, decont lot (`avans-actions.ts`, `lib/delivery-settlement.ts`, `server/settlement.ts`); e2e `decont`, `decont-livrare`, `compensare`" },
  { id: "IBAN", re: /iban|cont(ul|uri)? bancar/, ev: "Schimbare IBAN cu confirmare telefonică + MFA (`server/iban.ts`); e2e `iban`, `mfa`" },
  { id: "PRICE", re: /\bpret|tarif|lei\/kg|per kilogram|pe kilogram/, ev: "`/admin/preturi`, `lib/pricing.ts`; MASTER A07 (lei/kg, demo)" },
  { id: "ECON", weak: true, re: /cost|economic|profit|venit|rentabil|marj|remunerat|onorari|financiar|bugete?|cash/, ev: "Decont lot în lei/kg; MASTER economie E01–E10 și A07 (simulare/demo, `lib/economy-v2.ts`)" },
  { id: "INV", re: /investi|rambursar|finantar|investitor/, ev: "`/admin/investitii`, panoul investitorului, `server/funding-state.ts`" },
  { id: "DELIV", re: /livrar|curier|transport|tur(a|e|ei|elor)\b|traseu|colet|predar|preluar|distributi/, ev: "Livrări live, ture, etichete colete (`/admin/livrari`, `server/delivery.ts`, `/curier`); e2e `courier`, `livrare-dovezi`" },
  { id: "QR", re: /\bqr\b|\bpin\b|cod(uri)? de (confirmare|verificare)/, ev: "Cele 3 coduri QR + PIN pe tură (`lib/delivery-qr`, `server/courier-session.ts`); e2e `courier`" },
  { id: "COLD", re: /frig|temperatur|gps|localiz/, ev: "GPS și temperatură la fiecare oprire (`lib/gps-log.ts`, `lib/stop-evidence.ts`); e2e `gps-curier`" },
  { id: "FEED", re: /furaj|hrani|aprovizion|stoc|achizit|furnizor/, ev: "`/admin/furaje` (necesar pe lot, spații de depozitare), `lib/feed-supply.ts`; MASTER furaje; e2e `furaje`" },
  { id: "DEPOT", re: /depozit/, ev: "Spațiile de depozitare a furajelor (`/admin/furaje`, `server/feed-supply.ts`)" },
  { id: "PUI", re: /pui de o zi|incubat|eclozi/, ev: "Puii de o zi în avans și decont (`lib/pricing.ts`, decont lot)" },
  { id: "LOG", re: /jurnal|zilnic|fotograf|poz(a|e)|dovez|monitoriz|ingrijir|sarcini(le)? (zilnice|gospodar)/, ev: "Jurnalul de creștere cu poze (`repositories/growth-log.ts`, `lib/growth-log.ts`), `/admin/monitorizare`, îngrijire zilnică (`lib/care-program.ts`)" },
  { id: "MORT", re: /mortalit|pierderi|decese/, ev: "Mortalitate în jurnal, rezerva de mortalitate 11% (`lib/mortality-reserve.ts`)" },
  { id: "WEIGH", re: /cantar|greutat|biomas|masurator/, ev: "Măsurători și cântăriri (`server/measurements.ts`), kg reale în decont" },
  { id: "EQUIP", re: /echipament|infrastructur|adapost|instalat|mentenant|reparat|bunuri|inventar(ul)? (fizic|tehnic)/, ev: "Echipamente și incidente de echipament la gospodar (`lib/equipment.ts`, `repositories/equipment.ts`)" },
  { id: "VET", re: /veterinar|sanitar|biosecurit|bunastar|boal|tratament|vaccin/, ev: "Vizite veterinare în jurnal și în monitorizare (`/admin/monitorizare`, fișa gospodăriei)" },
  { id: "SLAUGHTER", re: /sacrific|abator|carcas|ambalar|produs finit/, ev: "Sacrificare în gospodărie la final de lot; kg carcasă în decont; etichete colete" },
  { id: "DOC", re: /document|dosar|arhiv|expir|\bacte(le|lor)?\b|\baviz/, ev: "Documente gospodărie + expirare (`/admin/documente`, `lib/document-expiry.ts`, `repositories/documents.ts`); e2e `expiry`, `files`, `documente-publice`" },
  { id: "INC", re: /incident|sesiz|reclamat|neconform|interventi/, ev: "Sesizări (`/admin/sesizari`, `server/support.ts`), incidente la predare și de echipament; e2e `sesizari`" },
  { id: "NOTIF", re: /notific|mesaj|e-mail|email|sms|alert|comunicar|convers|whatsapp|digest/, ev: "Notificări cu outbox (`server/notify.ts`, `server/outbox.ts`), `/admin/mesaje`, `/admin/notificari`, `/admin/comunicari`, digest; e2e `notificari`, `outbox`, `c07-notificari`" },
  { id: "AUDIT", re: /audit|trasabil/, ev: "Audit cu lanț de amprente (`server/audit-core.ts`), pașaportul comenzii, MASTER Audit; e2e `audit`, `passport`" },
  { id: "USER", re: /utilizator|cont(ul|uri)?\b|rol(ul|uri)?\b|autentific|sesiun|parol|mfa|dispozitiv|identitat|suspend/, ev: "`/admin/utilizatori`, autentificare + sesiuni (`server/auth.ts`, `auth-sessions.ts`), MFA (`server/mfa.ts`), limită de încercări; e2e `mfa`, `c08-securitate`, `roluri-noi`" },
  { id: "VAMA", re: /\bvama\b|permisiun|capabilit|\bica\b|cartonas/, ev: "VAMA + Librarian (`lib/ica/vama`, `lib/ica/librarian.ts`), MASTER VAMA; e2e `centrala-acces`, `ica-pas1`" },
  { id: "GDPR", re: /date(lor)? personal|gdpr|confidential|consimtam/, ev: "Date minimizate pentru curier/client, fără coordonate la client (`lib/production-view.ts`)" },
  { id: "GEO", re: /\bzon(a|e|ei|elor)\b|teritori|geograf|harta|judet|\bcomun(a|e|ei|elor)\b|\braz(a|ei)\b|80 km|distant/, ev: "Zone de livrare (`/admin/zone`), GEO-80 (`lib/geo-eligibility.ts`), hărți (`FarmsMap`; MASTER A01 demo); e2e `geo80`" },
  { id: "KPI", weak: true, re: /indicator|statistic|raport|analiz|panou|dashboard|cifre|kpi|grafic/, ev: "Admin › Astăzi (`server/admin-today.ts`), `/cifre` read-model (`server/metrics-read-model.ts`), MASTER Project Control; e2e `admin-azi`, `cifre`" },
  { id: "FILTER", re: /filtr|cautar|segment|sortar/, ev: "Filtre locale pe paginile Admin (`searchParams`), paginare (e2e `paginare`)" },
  { id: "SIM", re: /simular|scenari|prognoz|proiecti|planific/, ev: "MASTER Simulation Center E01–E10 (`/master/simulare`); e2e `economie-simulare`" },
  { id: "BACKUP", re: /backup|copi(e|i) de siguranta|restaur|continuitat|recuperar/, ev: "Plan de restaurare testat local (`scripts/backup/restore-check.mjs`, D10); copia externă nu e configurată" },
  { id: "TECH", weak: true, re: /integrar|api\b|sistem(e|ul)? informatic|aplicati|pwa|server|baza de date/, ev: "Next.js + PostgreSQL (Neon), PWA (e2e `pwa`), diagnostic (`/admin/diagnostic`)" },
  { id: "TASK", weak: true, re: /sarcin|termen|calendar|programar|automatiz/, ev: "Sarcinile zilnice ale gospodarului (`lib/farmer-today.ts`), coada „Necesită atenția ta” din Admin › Astăzi; fără sarcini pentru manageri" },
  { id: "LEGAL", re: /legislat|fiscal|factur|contabil|taxe|obligatii(le)? (catre|fata de) stat/, ev: "Pagina de legislație, documente fiscale încărcate de gospodar; contabilitatea e externalizată (SC-042)" },
];

function parse(file, ad) {
  const lines = readFileSync(join(INV, file), "utf8").split("\n");
  let section = "—";
  const items = [];
  const idRe = new RegExp(`^(${ad}\\.\\d+)\\s*[—–-]\\s*(.+)$`);
  for (const l of lines) {
    if (/^##+ /.test(l)) section = l.replace(/^##+ /, "").trim();
    const m = l.match(idRe);
    if (m) items.push({ id: m[1], title: m[2].replace(/~~/g, "").replace(/\s*\*\(retras\)\*/, "").trim(), section, retired: /\(retras\)/.test(m[2]) });
  }
  return items;
}

function classify(item) {
  const t = norm(item.title);
  for (const a of ABSENT) if (a.re.test(t)) return { status: "MISSING", ev: a.why, ids: [] };
  if (item.retired) return { status: "RETRAS", ev: "Retras la 13.12.2026 (carnea nu trece prin depozit)", ids: [] };
  const hits = CATALOG.filter((c) => c.re.test(t));
  const strong = hits.filter((h) => !h.weak);
  if (!strong.length) return { status: "MISSING-AUTO", ev: hits.length ? `doar context: ${hits.map((h) => h.id).join(", ")}` : "–", ids: [] };
  return { status: "PARTIAL-AUTO", ev: hits.map((h) => h.id).join(", "), ids: hits.map((h) => h.id) };
}

const esc = (s) => s.replace(/\|/g, "\\|");
mkdirSync(OUT, { recursive: true });
const summary = [];
const usedCaps = new Set();
for (let n = 2; n <= 18; n++) {
  const ad = `AD${String(n).padStart(2, "0")}`;
  const items = parse(`${ad}.md`, ad);
  const rows = items.map((it) => ({ ...it, ...classify(it) }));
  rows.forEach((r) => r.ids.forEach((i) => usedCaps.add(i)));
  const count = (s) => rows.filter((r) => r.status === s).length;
  const bySection = new Map();
  for (const r of rows) {
    const s = bySection.get(r.section) ?? { total: 0, partial: 0 };
    s.total++;
    if (r.status === "PARTIAL-AUTO") s.partial++;
    bySection.set(r.section, s);
  }
  summary.push({ ad, total: rows.length, partial: count("PARTIAL-AUTO"), missingAuto: count("MISSING-AUTO"), missing: count("MISSING"), retras: count("RETRAS") });
  const out = [
    `# ${ad} — matricea de reconciliere (pre-clasificare)`,
    "",
    `Generat de \`scripts/docs/reconciliere-ad.mjs\` din \`../${ad}.md\` (${rows.length} ID-uri, text original). Codurile din coloana „Componente” sunt definite în \`CATALOG.md\`. **Pre-clasificare**: \`PARTIAL-AUTO\` înseamnă că o componentă din cod atinge funcționalitatea, nu că o acoperă; \`IMPLEMENTED\` se acordă doar la verificarea manuală. Permisiunea pentru toate rândurile: rol \`admin\` (\`requireUser\`), fără capabilitate VAMA per funcție.`,
    "",
    `| Status | Număr |`,
    `|---|---:|`,
    `| PARTIAL-AUTO | ${count("PARTIAL-AUTO")} |`,
    `| MISSING-AUTO | ${count("MISSING-AUTO")} |`,
    `| MISSING (confirmat) | ${count("MISSING")} |`,
    ...(count("RETRAS") ? [`| RETRAS (nu se implementează) | ${count("RETRAS")} |`] : []),
    `| **Total** | **${rows.length}** |`,
    "",
  ];
  if (bySection.size > 1) {
    out.push("## Acoperire pe secțiuni", "", "| Secțiune | ID-uri | Atinse în cod |", "|---|---:|---:|");
    for (const [s, v] of bySection) out.push(`| ${esc(s)} | ${v.total} | ${v.partial} (${Math.round((100 * v.partial) / v.total)}%) |`);
    out.push("");
  }
  out.push("## ID-uri", "", "| ID | Funcționalitate | Status | Componente / motiv |", "|---|---|---|---|");
  for (const r of rows) out.push(`| ${r.id} | ${esc(r.title)} | ${r.status} | ${esc(r.ev)} |`);
  writeFileSync(join(OUT, `${ad}-MATRICE.md`), out.join("\n") + "\n");
}

const cat = ["# Catalogul componentelor folosit la reconcilierea AD02–AD18", "", "Fiecare cod e o componentă existentă pe `main`, verificată manual la 13.12.2026. Componentele „context” (gospodării, loturi, comenzi, manageri, panouri, economie simulată, platformă) nu sunt suficiente singure: un ID atins doar de ele rămâne `MISSING-AUTO`.", "", "| Cod | Tip | Ce există în cod (dovezi) |", "|---|---|---|"];
for (const c of CATALOG) cat.push(`| ${c.id} | ${c.weak ? "context" : "funcțională"} | ${esc(c.ev)} |`);
cat.push("", "## Absențe confirmate", "", ...ABSENT.map((a) => `- ${a.why}`));
writeFileSync(join(OUT, "CATALOG.md"), cat.join("\n") + "\n");

const tot = summary.reduce((a, s) => ({ total: a.total + s.total, partial: a.partial + s.partial, missingAuto: a.missingAuto + s.missingAuto, missing: a.missing + s.missing, retras: a.retras + s.retras }), { total: 0, partial: 0, missingAuto: 0, missing: 0, retras: 0 });
writeFileSync(join(OUT, "sumar.json"), JSON.stringify({ generat: "scripts/docs/reconciliere-ad.mjs", module: summary, total: tot }, null, 2) + "\n");
console.log(summary.map((s) => `${s.ad}: ${s.total} | partial ${s.partial} | missing-auto ${s.missingAuto} | missing ${s.missing} | retras ${s.retras}`).join("\n"));
console.log("TOTAL", tot);
