#!/usr/bin/env node
/**
 * Reconcilierea tuturor inventarelor validate cu codul (14.12.2026; înlocuiește `reconciliere-ad.mjs` din 13.12.2026).
 *
 * Inventare (text original, ID-uri originale, nemodificate):
 *   - Admin Desktop AD02–AD18      docs/architecture/admin-inventory/ADnn.md      (AD01: matrice manuală separată)
 *   - Manager local ML01–ML12      docs/architecture/role-inventory/MLnn.md
 *   - Manager zonal MZ01–MZ12      docs/architecture/role-inventory/MZnn.md
 *   - Gospodar G01–G09, Client C01–C08  docs/architecture/role-inventory/{G,C}nn.md (fără ID-uri: ordinal din listă)
 *   - Dashboard Master M01–M03     docs/architecture/master-inventory/M0n.md      (M04 e doar propus: exclus)
 *
 * Fiecare funcționalitate e legată de componentele din cod care o ating (CATALOG, mai jos), DAR doar de cele disponibile
 * pe suprafața rolului: o funcție a managerului zonal nu e „atinsă” de o pagină care există doar în Admin.
 *
 * Statusuri (pre-clasificare reproductibilă; IMPLEMENTED se acordă doar la verificarea manuală):
 *   PARTIAL-AUTO   – cel puțin o componentă funcțională de pe suprafața rolului atinge funcționalitatea (nu înseamnă acoperire integrală);
 *   MISSING-AUTO   – nicio componentă funcțională de pe suprafața rolului nu o atinge (componentele „context” nu sunt suficiente);
 *   MISSING        – absență confirmată manual (asistent AI, traduceri, Admin Mobile);
 *   RETRAS         – retras de fondator (AD08: carnea nu trece prin depozit);
 *   FARA-LISTA     – cartonaș aprobat ca text consolidat, fără listă literală pe puncte (G01, C01): nu se inventează puncte.
 *
 * Rulare: node scripts/docs/reconciliere.mjs  → docs/architecture/reconciliere/*.md + sumar.json
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ROOT = new URL("../../", import.meta.url).pathname;
const ARCH = join(ROOT, "docs/architecture");
const OUT = join(ARCH, "reconciliere");
const DATE = "14.12.2026";

const norm = (s) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");

/** Suprafețe (unde există o componentă): A = Admin, ML/MZ = panoul managerului, G = gospodar, C = client, M = MASTER. */
const ALL = ["A", "ML", "MZ", "G", "C", "M"];

const ABSENT = [
  { re: /\b(asistent(ul|i)? ai|inteligenta artificiala|agent(i|ii)? ai|\bai\b)/, why: "Nu există asistent / agent AI în cod." },
  { re: /(traducer|multilingv|limba engleza|\bro\/en\b|bilingv)/, why: "Platforma e doar în română." },
  { re: /(admin mobile|interfata mobila a adminului)/, why: "Admin Mobile nu e proiectat (etapa următoare)." },
];

/**
 * Catalogul componentelor existente pe `main` la 14.12.2026 (fișierele există; verificate manual).
 * `on`: suprafețele pe care componenta e disponibilă rolului. `weak`: componentă de context (nu e suficientă singură).
 */
const CATALOG = [
  // — Gospodării, manageri, teritoriu
  { id: "GOSP", weak: true, on: ALL, re: /gospodari|gospodar|producator/, ev: "Gospodăriile: Admin › Gospodării (fișă, regim, documente, jurnal, plan), fișa din panoul managerului, panoul gospodarului" },
  { id: "ENROL", on: ["A", "ML", "MZ"], re: /(inrolar|cerer(e|i|ile) de (cont|inrolare|parteneriat|gospodari)|partener|activare(a)? (comerciala|gospodari)|evaluare(a)? (initiala|candidat))/, ev: "`/admin/cereri-cont`, `/admin/parteneri`, „Devino partener”, cererile din comuna managerului (`/cont/manager/cereri`, recomandare către Admin)" },
  { id: "MGR", weak: true, on: ["A", "ML", "MZ", "M"], re: /manager/, ev: "Rolurile `manager-local` / `manager-zonal`, teritoriu pe comune (`server/territory.ts`), panoul `/cont/manager`" },
  { id: "TERR", weak: true, on: ["A", "ML", "MZ"], re: /teritori|zona atribuit|\bcomun(a|e|ei|elor)\b|\bzon(a|e|ei|elor)\b/, ev: "Teritoriul pe comune (`server/territory.ts`, `farmsInScope`); zone de livrare (`/admin/zone`)" },
  { id: "LAND", on: ["A", "ML", "MZ", "G"], re: /suprafat|\bdxf\b|plan(ul)? (masurat|cadastral)|cadastr|amplasament|\bteren(ul)? (gospodari|de crestere|masurat|disponibil)/, ev: "Suprafața declarată / măsurată în teren / confirmată (`repositories/land.ts`), plan DXF versionat (`server/measurements.ts`); e2e `plan-dxf`" },
  // — Producție
  { id: "LOT", weak: true, on: ALL, re: /\blot(ul|uri|urile|urilor|ului)?\b|ciclu|cicluri|countdown|zile(le)? de crestere|efectiv/, ev: "Loturi cu aprobare, ciclu 60 de zile (`lib/lots.ts`, `lib/lot-day.ts`); e2e `ciclu-60`" },
  { id: "LOTAPR", on: ["A", "G"], re: /(aprobar|propuner)(ea)? (lot|ciclu)|lot(uri)? (propus|aprobat)|deschider(ea)? (lot|ciclu)/, ev: "Gospodarul propune lotul, Adminul aprobă / respinge cu motiv (`/admin/loturi`, `/admin/aprobari`)" },
  { id: "TARC", on: ["A", "ML", "MZ", "G", "C"], re: /tarc|rotati|pozitii|pasune|densitat|circuit/, ev: "Țarcuri pe comandă, rotația pe 14 poziții doar afară după ziua 21 + vremea (`lib/rotation.ts`, `lib/order-pens.ts`); verificarea traseului de manager; e2e `traseu-tarc`" },
  { id: "CAP", on: ["A", "ML", "MZ", "G", "C", "M"], re: /capacit|\blocuri(le|lor)?\b/, ev: "Locuri pe lot, fără supra-ocupare (`server/seats.ts`, `lib/capacity.ts`); e2e `overbooking`, `cos-checkout`" },
  { id: "LOG", on: ["A", "ML", "MZ", "G", "C"], re: /jurnal(ul)? (de crestere|zilnic|gospodar)|jurnal|fotograf|\bpoz(a|e|ele)\b|ingrijir|evolutia (cresterii|puilor|lotului)/, ev: "Jurnalul de creștere cu poze (`lib/growth-log.ts`), îngrijirea zilnică (`lib/care-program.ts`), `/admin/monitorizare`, vederea clientului (`lib/production-view.ts`)" },
  { id: "WEATHER", on: ["A", "ML", "MZ", "G"], re: /vreme|meteo|conditii (climatice|meteo)|intemperii/, ev: "Notarea „rămâne la interior (vremea)” pe țarc și zi (`interior-vreme`)" },
  { id: "MORT", on: ["A", "ML", "MZ", "G", "C"], re: /mortalit|pierderi|decese|completar/, ev: "Mortalitatea în jurnal, rezerva 11% în avans, completarea după mortalitate (`lib/mortality-reserve.ts`, `server/compensation.ts`); e2e `compensare`" },
  { id: "WEIGH", on: ["A", "G", "C"], re: /cantar|greutat|biomas|kg real/, ev: "Cântărirea după sacrificare, kg reale în decont (`/admin/loturi/[cod]/decont`)" },
  { id: "SLAUGHTER", on: ["A", "ML", "MZ", "G", "C", "M"], re: /sacrific|abator|carcas|ambalar|produs finit|fereastr/, ev: "Sacrificarea în gospodărie; fereastra de sacrificare din MASTER (`server/formulas.ts`); kg carcasă în decont; calendarul, efectivul estimat și verificările premergătoare pentru manageri (`lib/slaughter-plan.ts`, `/cont/manager/sacrificare`); e2e `manager-sacrificare`" },
  { id: "PUI", on: ["A", "G", "C"], re: /pui de o zi|incubat|eclozi|provenient/, ev: "Puii de o zi: în avans, în stocul gospodăriei, scoși automat la pornirea țarcului (`lib/supplies.ts`)" },
  // — Furaje, aprovizionare, stocuri
  { id: "FEED", on: ["A", "ML", "MZ", "G", "M"], re: /furaj|hrani|nutriti/, ev: "Schema FURAJ-60 versionată în MASTER (cu fereastra), necesarul pe țarc, recepția pe fază, consum / pierderi (`lib/feed-supply.ts`); e2e `furaje`" },
  { id: "DEPOT", on: ["A", "ML", "MZ", "G"], re: /depozit|spatiu(l)? de (depozitare|stocare)/, ev: "Spațiul de depozitare declarat de gospodar, verificat de manager / Admin" },
  { id: "SUPPLY", on: ["A", "ML", "MZ", "G"], re: /aprovizion|achizit|furnizor|receptie|receptionar/, ev: "Furnizori, comenzi pe mandat aprobate de gospodărie, recepție (`lib/procurement.ts`, `/admin/aprovizionare`); e2e `aprovizionare`" },
  { id: "STOCK", on: ["A", "ML", "MZ", "G"], re: /\bstoc|inventar(ul)? (de )?materiale|asternut|consumabil/, ev: "Stocul de pui, așternut și materiale pe gospodărie, fără stoc negativ (`lib/supplies.ts`)" },
  // — Comenzi și clienți
  { id: "ORD", weak: true, on: ["A", "ML", "MZ", "G", "C", "M"], re: /precomand|comand|client|cerere|cereri/, ev: "Precomenzi și comenzi (`/admin`, `/admin/comenzi/[n]`, `/cont/manager/comenzi`, `/comanda/[token]`)" },
  { id: "CART", on: ["A", "C"], re: /\bcos\b|checkout|rezervar|hold/, ev: "Coș cu locuri ținute temporar, pe mai multe gospodării (`lib/cart.ts`); e2e `cos-checkout`" },
  { id: "ALLOC", on: ["A", "C"], re: /aloca|repartiz|imparti(rea)? (comenzi|pe gospodarii)|lista de asteptare/, ev: "Alocarea automată / la alegere și lista de așteptare (`server/allocation.ts`)" },
  { id: "CANCEL", on: ["A", "C", "G"], re: /anular|preluar(ea)? (comenzi|locuri)|renunt/, ev: "Anularea ANULARE-01: gratuită până pornește țarcul, apoi prin preluare (`lib/cancellation.ts`); e2e `anulare`" },
  { id: "ADDR", on: ["A", "C"], re: /adres/, ev: "Adresa de livrare unică a comenzii, schimbabilă până la sacrificare în limita GEO-80 (`lib/delivery-address.ts`); e2e `c08-adrese-email`" },
  { id: "CONTR", on: ["A", "G", "C", "M"], re: /contract|\bmandat|act(e)? aditional|semnar|clauz/, ev: "Contractul versionat al comenzii, înghețat (`lib/contract-snapshot.ts`, `ContractDocument`); e2e `contract-versiuni`" },
  { id: "TRACE", on: ["A", "G", "C", "M"], re: /trasabil|pasaport|provenient|cod(ul)? lot/, ev: "Pașaportul comenzii, trasabilitatea publică pe lot (`lib/passport.ts`, `/trasabilitate/[cod]`); e2e `passport`" },
  // — Bani
  { id: "PAY", on: ["A", "G", "C"], re: /avans|sold|plat(a|i|ilor|ile)|incasar|decont|regulariz|compensa/, ev: "Avans (din schema MASTER), sold pe livrare, decont lot (`lib/delivery-settlement.ts`, `server/settlement.ts`); e2e `decont`, `decont-livrare`" },
  { id: "IBAN", on: ["A", "G"], re: /iban|cont(ul|uri)? bancar|date(le)? bancare/, ev: "IBAN-ul gospodăriei cu confirmare + MFA (`server/iban.ts`); e2e `iban`, `mfa`" },
  { id: "PRICE", on: ["A", "C", "M"], re: /\bpret|tarif|lei\/kg|per kilogram|pe kilogram/, ev: "Prețul pe kg setat direct (`/admin/preturi`, `lib/pricing.ts`); MASTER A07" },
  { id: "FEE", on: ["A", "G", "M"], re: /onorari|factur|comision|remunerat(ia)? ecorate|servicii de consultanta/, ev: "Facturarea onorariului ECORATE către gospodărie (`lib/fee-invoice.ts`, `/admin/onorarii`, `/master/facturare`); e2e `onorarii`" },
  { id: "ECON", weak: true, on: ["A", "M"], re: /cost|economic|profit|venit|rentabil|marj|financiar|buget|cash|cheltuiel/, ev: "Decont lot în lei/kg, registrul fiscal al gospodarului; MASTER economie E01–E10 (simulare)" },
  { id: "EXPENSE", on: ["A", "G"], re: /cheltuiel|registru(l)? fiscal|bon(uri)?|chitant/, ev: "Registrul de cheltuieli și venituri al gospodăriei (`/cont/gospodar/documente`)" },
  { id: "INV", on: ["A", "G", "ML", "MZ", "M"], re: /investi|rambursar|finantar|investitor|moderniz/, ev: "Investiții și finanțarea modernizării (`server/funding-state.ts`, `/admin/investitii`, panoul investitorului, pasul de teren al managerului)" },
  // — Livrare
  { id: "DELIV", on: ["A", "ML", "MZ", "G", "C"], re: /livrar|curier|transport|tur(a|e|ei|elor)\b|traseu(l)? de livrare|colet|predar|distributi/, ev: "Ture, colete, etichete, livrări live (`server/delivery.ts`, `/admin/livrari`, `/cont/gospodar/ture`, `/livrare/[token]`, stadiul coletelor pe lot la manager în `/cont/manager/sacrificare`); e2e `courier`, `livrare-dovezi`" },
  { id: "QR", on: ["A", "G", "C"], re: /\bqr\b|\bpin\b|cod(uri)? de (confirmare|verificare)/, ev: "Cele 3 coduri QR + PIN pe tură (`server/courier-session.ts`); e2e `triple-qr`" },
  { id: "COLD", on: ["A", "G", "C"], re: /frig|temperatur|gps|localiz|pozitia curier/, ev: "GPS și temperatură la fiecare oprire, poziția curierului la cerere (`lib/gps-log.ts`, `lib/stop-evidence.ts`); e2e `gps-curier`" },
  // — Sanitar, incidente, sarcini
  { id: "VET", on: ["A", "ML", "MZ", "G"], re: /veterinar|sanitar|biosecurit|bunastar|boal|tratament|vaccin|carantin|suspiciun/, ev: "Vizitele veterinare în jurnal; restricții sanitar-veterinare care blochează rezervări / pornire / livrare (`lib/incidents.ts`, `/admin/incidente/restrictii`); e2e `incidente`" },
  { id: "INC", on: ["A", "ML", "MZ", "G", "C"], re: /incident|sesiz|reclamat|neconform|abater|interventi|escalad/, ev: "Registrul central de incidente (Admin, manager, gospodar), sesizările clienților cu SLA (`server/incidents.ts`, `server/support.ts`); e2e `incidente`, `incidente-manager`, `sesizari`" },
  { id: "EQUIP", on: ["A", "ML", "MZ", "G"], re: /echipament|infrastructur|adapost|instalat|mentenant|reparat|bunuri/, ev: "Echipamente și incidentele lor (`lib/equipment.ts`, `/cont/gospodar/echipamente`, fișa managerului); e2e `echipamente`" },
  { id: "TASK", on: ["A", "ML", "MZ", "G"], re: /sarcin|\baprobar|automatiz/, ev: "Sarcini și aprobări unificate, sarcini generate din reguli (documente care expiră, jurnal întârziat) pentru gospodar / manager / Admin (`lib/tasks.ts`, `lib/task-rules.ts`); e2e `sarcini`, `sarcini-reguli`" },
  // — Documente, comunicare, acces
  { id: "DOC", on: ["A", "ML", "MZ", "G", "C", "M"], re: /document|dosar|arhiv|expir|\bacte(le|lor)?\b|\baviz|autorizat/, ev: "Documente cu expirare și alerte, fișiere protejate, documente publice; Documentation Center (`lib/document-expiry.ts`, `/admin/documente`, `/master/docs`); e2e `expiry`, `files`" },
  { id: "NOTIF", on: ALL, re: /notific|mesaj|e-mail|email|sms|alert|comunicar|whatsapp|digest|rezumat|anunt/, ev: "Notificări cu outbox și inbox, rezumat săptămânal, escaladarea criticelor la 4 h (`server/notify.ts`, `server/outbox.ts`, `lib/inbox.ts`); e2e `notificari`, `c07-notificari`" },
  { id: "AUDIT", on: ["A", "M"], re: /audit|istoric(ul)? (modificar|actiun|operatiun)|jurnal(ul)? de audit/, ev: "Audit cu lanț de amprente pe fiecare acțiune (`server/audit-core.ts`), MASTER Audit; e2e `audit`" },
  { id: "USER", on: ALL, re: /utilizator|\bcont(ul|uri|urile|urilor)?\b|\brol(ul|uri|urile|urilor)?\b|autentific|sesiun|parol|\bmfa\b|identitat|suspend|profil(ul)? (propriu|personal)/, ev: "Conturi, sesiuni 12 h / 2 h, OTP, MFA, schimbarea e-mailului cu cod + link (`server/auth.ts`, `server/account.ts`); e2e `c08-securitate`, `mfa`" },
  { id: "VAMA", on: ["A", "M"], re: /\bvama\b|permisiun|capabilit|drepturi(le)? de acces|\bica\b|cartonas/, ev: "VAMA: capabilități pe funcție pentru Admin (30), profiluri din MASTER, refuz implicit (`lib/ica/vama`); e2e `vama-admin`, `centrala-acces`" },
  { id: "GDPR", on: ["A", "C", "M"], re: /date(lor)? personal|gdpr|confidential|consimtam|export(ul)? datelor/, ev: "Minimizarea datelor pe rol, export și rectificare pentru client, consimțăminte (`lib/production-view.ts`, `server/account.ts`)" },
  // — Hărți, analize, pregătire
  { id: "MAP", on: ["A", "M"], re: /hart(a|i|ii)|geograf|geolocaliz|coordonat/, ev: "Harta operațională din date reale cu straturi (`/admin/harta`, `lib/admin-map.ts`), MASTER A01, fișa managerului (LocalityPreview); e2e `harta-admin`, `master-a01`" },
  { id: "GEO", on: ["A", "C", "M"], re: /\braz(a|ei)\b|80 km|distant|eligibil/, ev: "GEO-80 geodezic (`lib/geo-eligibility.ts`); e2e `geo80`" },
  { id: "ANALYT", on: ["A", "M"], re: /indicator|statistic|raport|analiz|\bkpi\b|grafic/, ev: "Analize din date reale cu filtre, comparație și CSV (`/admin/analize`, `lib/analytics.ts`), `/cifre`; e2e `analize-pregatire`, `cifre`" },
  { id: "READY", on: ["A", "M"], re: /pregatir(ea)? (operational|gospodari|pentru)|criterii(le)? de (activare|pregatire)|blocaj/, ev: "Pregătirea operațională pe 11 criterii, blocaje critice (`/admin/pregatire`, `lib/readiness.ts`)" },
  { id: "DASH", weak: true, on: ALL, re: /panou|dashboard|imagine(a)? (operational|de ansamblu)|vedere|sinteza/, ev: "Panourile pe rol (Admin › Astăzi, `/cont/manager`, „De făcut azi”, „Comanda mea”, MASTER Control)" },
  { id: "FILTER", on: ["A", "ML", "MZ", "M"], re: /filtr|cautar|segment|sortar/, ev: "Căutarea precomenzilor, filtre și paginare în Admin; filtre în analize (e2e `paginare`)" },
  { id: "SIM", on: ["M"], re: /simular|scenari|prognoz|proiecti|planificar(ea)? strategic/, ev: "MASTER Simulation Center E01–E10 (`/master/simulare`); e2e `economie-simulare`" },
  { id: "CONFIG", weak: true, on: ["M"], re: /configur|parametr|regul(i|ile) master|politic|versiun/, ev: "Configurația versionată din MASTER: schema de furaje, profiluri VAMA, facturare, builder (ciornă)" },
  { id: "BACKUP", on: ["A", "M"], re: /backup|copi(e|i) de siguranta|restaur|continuitat|recuperar/, ev: "Plan de restaurare testat local (`scripts/backup/restore-check.mjs`); copia externă nu e configurată" },
  { id: "TECH", weak: true, on: ["A", "M"], re: /integrar|\bapi\b|sistem(e|ul)? informatic|aplicati|pwa|server|baza de date/, ev: "Next.js + PostgreSQL (Neon), PWA, `/admin/diagnostic`" },
  { id: "LEGAL", on: ["A", "G", "M"], re: /legislat|fiscal|contabil|\btaxe\b|juridic/, ev: "Legislația (publică și în panouri), registrul fiscal al gospodarului; contabilitatea e externalizată" },
  { id: "HELP", on: ALL, re: /ajutor|manual(ul)?\b|\bghid/, ev: "„Ajutor” pe fiecare profil cu manualul rolului (D05), Documentation Center în MASTER" },
];

const INVENTORIES = [
  ...Array.from({ length: 17 }, (_, i) => `AD${String(i + 2).padStart(2, "0")}`).map((c) => ({ code: c, group: "Admin", file: `admin-inventory/${c}.md`, on: "A", kind: "id" })),
  ...Array.from({ length: 12 }, (_, i) => `ML${String(i + 1).padStart(2, "0")}`).map((c) => ({ code: c, group: "Manager local", file: `role-inventory/${c}.md`, on: "ML", kind: "id" })),
  ...Array.from({ length: 12 }, (_, i) => `MZ${String(i + 1).padStart(2, "0")}`).map((c) => ({ code: c, group: "Manager zonal", file: `role-inventory/${c}.md`, on: "MZ", kind: "id" })),
  ...Array.from({ length: 9 }, (_, i) => `G0${i + 1}`).map((c) => ({ code: c, group: "Gospodar", file: `role-inventory/${c}.md`, on: "G", kind: "ordinal" })),
  ...Array.from({ length: 8 }, (_, i) => `C0${i + 1}`).map((c) => ({ code: c, group: "Client", file: `role-inventory/${c}.md`, on: "C", kind: "ordinal" })),
  ...["M01", "M02", "M03"].map((c) => ({ code: c, group: "MASTER", file: `master-inventory/${c}.md`, on: "M", kind: "id" })),
];

/** Numărul aprobat pentru cartonașele fără listă literală (README role-inventory). */
const NO_LIST = { G01: null, C01: 31 };

function parse(inv) {
  const lines = readFileSync(join(ARCH, inv.file), "utf8").split("\n");
  const items = [];
  let section = "—";
  let inList = false;
  const idRe = new RegExp(`^(${inv.code}(?:\\.\\d+)+)\\s*[—–-]\\s*(.+)$`);
  for (const l of lines) {
    if (/^##+ /.test(l)) {
      section = l.replace(/^##+ /, "").trim();
      inList = /^funcționalități/i.test(section);
    }
    if (inv.kind === "id") {
      const m = l.match(idRe);
      if (m) items.push({ id: m[1], title: m[2].replace(/~~/g, "").replace(/\s*\*\(retras\)\*/, "").trim(), section, retired: /\(retras\)/.test(m[2]) });
    } else if (inList) {
      const m = l.match(/^(\d+)\.\s+(.+)$/);
      if (m) items.push({ id: `${inv.code}·${m[1]}`, title: m[2].trim(), section: inv.code, retired: false });
    }
  }
  return items;
}

function classify(item, surface) {
  const t = norm(item.title);
  for (const a of ABSENT) if (a.re.test(t)) return { status: "MISSING", ev: a.why, ids: [] };
  if (item.retired) return { status: "RETRAS", ev: "Retras la 13.12.2026 (carnea nu trece prin depozit)", ids: [] };
  const hits = CATALOG.filter((c) => c.re.test(t));
  const here = hits.filter((h) => h.on.includes(surface));
  const strong = here.filter((h) => !h.weak);
  if (!strong.length) {
    const elsewhere = hits.filter((h) => !h.weak && !h.on.includes(surface)).map((h) => h.id);
    const note = [here.length ? `doar context: ${here.map((h) => h.id).join(", ")}` : "", elsewhere.length ? `există în alt panou: ${elsewhere.join(", ")}` : ""].filter(Boolean).join("; ");
    return { status: "MISSING-AUTO", ev: note || "–", ids: [] };
  }
  return { status: "PARTIAL-AUTO", ev: here.map((h) => h.id).join(", "), ids: here.map((h) => h.id) };
}

const esc = (s) => s.replace(/\|/g, "\\|");
const pct = (a, b) => (b ? `${Math.round((100 * a) / b)}%` : "–");
mkdirSync(OUT, { recursive: true });

const summary = [];
for (const inv of INVENTORIES) {
  if (!existsSync(join(ARCH, inv.file))) continue;
  const items = parse(inv);
  if (!items.length) {
    summary.push({ code: inv.code, group: inv.group, total: NO_LIST[inv.code] ?? 0, partial: 0, missingAuto: 0, missing: 0, retras: 0, noList: true });
    writeFileSync(
      join(OUT, `${inv.code}-MATRICE.md`),
      `# ${inv.code} — matricea de reconciliere\n\nCartonaș aprobat ca text consolidat, fără listă literală pe puncte în sursa recuperată (\`../${inv.file}\`). Statusul: **FARA-LISTA**. Nu se inventează puncte; acoperirea lui reiese din cartonașele detaliate ale aceluiași rol și din matricea GC08 (\`../P8-ACCEPTANTA-CP-GC08-2026-12-10.md\`).\n`,
    );
    continue;
  }
  const rows = items.map((it) => ({ ...it, ...classify(it, inv.on) }));
  const count = (s) => rows.filter((r) => r.status === s).length;
  const live = rows.length - count("RETRAS");
  summary.push({ code: inv.code, group: inv.group, total: rows.length, partial: count("PARTIAL-AUTO"), missingAuto: count("MISSING-AUTO"), missing: count("MISSING"), retras: count("RETRAS") });
  const bySection = new Map();
  for (const r of rows) {
    const s = bySection.get(r.section) ?? { total: 0, partial: 0 };
    s.total++;
    if (r.status === "PARTIAL-AUTO") s.partial++;
    bySection.set(r.section, s);
  }
  const out = [
    `# ${inv.code} — matricea de reconciliere (${inv.group}, pre-clasificare ${DATE})`,
    "",
    `Generat de \`scripts/docs/reconciliere.mjs\` din \`../${inv.file}\` (${rows.length} funcționalități, text original). Suprafața evaluată: **${inv.group}** — contează doar componentele disponibile acestui rol. Codurile din coloana „Componente” sunt în \`CATALOG.md\`. \`PARTIAL-AUTO\` = o componentă atinge funcționalitatea, nu că o acoperă integral.`,
    "",
    "| Status | Număr |",
    "|---|---:|",
    `| PARTIAL-AUTO (atinsă în cod) | ${count("PARTIAL-AUTO")} (${pct(count("PARTIAL-AUTO"), live)}) |`,
    `| MISSING-AUTO | ${count("MISSING-AUTO")} |`,
    `| MISSING (confirmat) | ${count("MISSING")} |`,
    ...(count("RETRAS") ? [`| RETRAS | ${count("RETRAS")} |`] : []),
    `| **Total** | **${rows.length}** |`,
    "",
  ];
  if (bySection.size > 1) {
    out.push("## Pe secțiuni", "", "| Secțiune | Funcționalități | Atinse în cod |", "|---|---:|---:|");
    for (const [s, v] of bySection) out.push(`| ${esc(s)} | ${v.total} | ${v.partial} (${pct(v.partial, v.total)}) |`);
    out.push("");
  }
  out.push("## Funcționalități", "", "| ID | Funcționalitate | Status | Componente / motiv |", "|---|---|---|---|");
  for (const r of rows) out.push(`| ${r.id} | ${esc(r.title)} | ${r.status} | ${esc(r.ev)} |`);
  writeFileSync(join(OUT, `${inv.code}-MATRICE.md`), out.join("\n") + "\n");
}

const SURF = { A: "Admin", ML: "Manager local", MZ: "Manager zonal", G: "Gospodar", C: "Client", M: "MASTER" };
const cat = [
  `# Catalogul componentelor (${DATE})`,
  "",
  "Fiecare cod e o componentă existentă pe `main`, verificată manual. „Panouri” = rolurile pentru care componenta e disponibilă. Componentele „context” nu sunt suficiente singure.",
  "",
  "| Cod | Tip | Panouri | Ce există în cod (dovezi) |",
  "|---|---|---|---|",
  ...CATALOG.map((c) => `| ${c.id} | ${c.weak ? "context" : "funcțională"} | ${c.on.map((s) => SURF[s]).join(", ")} | ${esc(c.ev)} |`),
  "",
  "## Absențe confirmate",
  "",
  ...ABSENT.map((a) => `- ${a.why}`),
];
writeFileSync(join(OUT, "CATALOG.md"), cat.join("\n") + "\n");

const groups = [...new Set(summary.map((s) => s.group))].map((g) => {
  const rows = summary.filter((s) => s.group === g);
  const sum = (k) => rows.reduce((t, s) => t + (s[k] ?? 0), 0);
  return { group: g, cards: rows.length, total: sum("total"), partial: sum("partial"), missingAuto: sum("missingAuto"), missing: sum("missing"), retras: sum("retras"), noList: rows.filter((r) => r.noList).map((r) => r.code) };
});
writeFileSync(join(OUT, "sumar.json"), JSON.stringify({ generat: "scripts/docs/reconciliere.mjs", data: DATE, grupuri: groups, cartonase: summary }, null, 2) + "\n");
for (const g of groups) console.log(`${g.group}: ${g.total} | atinse ${g.partial} (${pct(g.partial, g.total - g.retras)}) | lipsă ${g.missingAuto} | absente ${g.missing} | retrase ${g.retras}${g.noList.length ? ` | fără listă: ${g.noList.join(", ")}` : ""}`);
for (const s of summary) console.log(`  ${s.code}: ${s.total} | ${s.partial} (${pct(s.partial, s.total - s.retras)})`);
