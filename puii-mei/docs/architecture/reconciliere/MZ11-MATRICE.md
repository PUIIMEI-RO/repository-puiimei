# MZ11 — matricea de reconciliere (Manager zonal, pre-clasificare 14.12.2026)

Generat de `scripts/docs/reconciliere.mjs` din `../role-inventory/MZ11.md` (78 funcționalități, text original). Suprafața evaluată: **Manager zonal** — contează doar componentele disponibile acestui rol. Codurile din coloana „Componente” sunt în `CATALOG.md`. `PARTIAL-AUTO` = o componentă atinge funcționalitatea, nu că o acoperă integral.

| Status | Număr |
|---|---:|
| PARTIAL-AUTO (atinsă în cod) | 20 (26%) |
| MISSING-AUTO | 57 |
| MISSING (confirmat) | 1 |
| **Total** | **78** |

## Pe secțiuni

| Secțiune | Funcționalități | Atinse în cod |
|---|---:|---:|
| A. Identitate și dosar profesional | 10 | 4 (40%) |
| B. Contractarea colectivă a serviciilor manageriale | 12 | 2 (17%) |
| C. Evidența activității profesionale proprii | 12 | 3 (25%) |
| D. Evaluare și performanță profesională | 12 | 3 (25%) |
| E. Calculul remunerației proprii | 14 | 1 (7%) |
| F. Documente justificative și fiscalizare | 10 | 4 (40%) |
| G. Comunicare, integrare și control | 8 | 3 (38%) |

## Funcționalități

| ID | Funcționalitate | Status | Componente / motiv |
|---|---|---|---|
| MZ11.01 | Profilul profesional propriu al managerului zonal | MISSING-AUTO | doar context: MGR |
| MZ11.02 | Datele de identificare și contact proprii | MISSING-AUTO | – |
| MZ11.03 | Datele entității juridice sau fiscale prestatoare | MISSING-AUTO | există în alt panou: LEGAL |
| MZ11.04 | Asocierea identității utilizatorului cu entitatea prestatoare | PARTIAL-AUTO | USER |
| MZ11.05 | Acces la documentația proprie de înregistrare | PARTIAL-AUTO | DOC |
| MZ11.06 | Acces la datele bancare proprii autorizate | PARTIAL-AUTO | DOC |
| MZ11.07 | Monitorizarea valabilității documentelor proprii | PARTIAL-AUTO | DOC |
| MZ11.08 | Solicitarea actualizării datelor profesionale și contractuale | MISSING-AUTO | există în alt panou: CONTR |
| MZ11.09 | Acces la responsabilitățile și limitele autorității zonale | MISSING-AUTO | – |
| MZ11.10 | Acces la teritoriul atribuit și istoricul repartizărilor | MISSING-AUTO | doar context: TERR; există în alt panou: ALLOC |
| MZ11.11 | Acces la contractul colectiv propriu de servicii | MISSING-AUTO | există în alt panou: CONTR |
| MZ11.12 | Acces la anexele contractuale proprii autorizate | PARTIAL-AUTO | DOC |
| MZ11.13 | Identificarea gospodăriilor beneficiare ale serviciilor | MISSING-AUTO | doar context: GOSP |
| MZ11.14 | Monitorizarea statutului contractual individual al beneficiarilor | MISSING-AUTO | există în alt panou: CONTR |
| MZ11.15 | Acces la condițiile contractuale de prestare a serviciilor | MISSING-AUTO | există în alt panou: CONTR |
| MZ11.16 | Acces la obligațiile și responsabilitățile contractuale proprii | MISSING-AUTO | există în alt panou: CONTR |
| MZ11.17 | Monitorizarea aderării gospodăriilor noi la contractul aplicabil | MISSING-AUTO | doar context: GOSP; există în alt panou: CONTR |
| MZ11.18 | Monitorizarea încetării relațiilor contractuale individuale | MISSING-AUTO | există în alt panou: CONTR |
| MZ11.19 | Istoricul versiunilor contractuale proprii | MISSING-AUTO | există în alt panou: CONTR |
| MZ11.20 | Monitorizarea termenelor și valabilității contractelor | MISSING-AUTO | există în alt panou: CONTR |
| MZ11.21 | Solicitarea clarificărilor contractuale către nivelul autorizat | PARTIAL-AUTO | DOC |
| MZ11.22 | Separarea relației contractuale de repartizarea operațională | MISSING-AUTO | există în alt panou: ALLOC, CONTR |
| MZ11.23 | Calendarul activităților profesionale proprii | MISSING-AUTO | – |
| MZ11.24 | Centralizarea sarcinilor proprii atribuite | PARTIAL-AUTO | TASK |
| MZ11.25 | Evidența managerilor locali coordonați | MISSING-AUTO | doar context: MGR; există în alt panou: MAP |
| MZ11.26 | Evidența gospodăriilor aflate în responsabilitatea zonală | MISSING-AUTO | doar context: GOSP |
| MZ11.27 | Istoricul vizitelor și controalelor independente efectuate | MISSING-AUTO | – |
| MZ11.28 | Evidența intervențiilor proprii în teren | PARTIAL-AUTO | INC |
| MZ11.29 | Evidența incidentelor coordonate | PARTIAL-AUTO | INC |
| MZ11.30 | Evidența măsurilor corective dispuse și verificate | MISSING-AUTO | – |
| MZ11.31 | Evidența rapoartelor transmise către Admin | MISSING-AUTO | – |
| MZ11.32 | Evidența activităților de instruire și sprijin managerial | MISSING-AUTO | doar context: MGR |
| MZ11.33 | Preluarea automată a activităților din cartonașele operaționale | MISSING-AUTO | există în alt panou: VAMA |
| MZ11.34 | Confirmarea activităților prin GNSS și dovezi atunci când este necesară | MISSING-AUTO | – |
| MZ11.35 | Indicatorii profesionali proprii rezultați din activitatea documentată | PARTIAL-AUTO | DOC |
| MZ11.36 | Monitorizarea punctualității executării sarcinilor proprii | PARTIAL-AUTO | TASK |
| MZ11.37 | Monitorizarea efectuării controalelor independente | MISSING-AUTO | – |
| MZ11.38 | Monitorizarea completitudinii rapoartelor proprii | MISSING-AUTO | – |
| MZ11.39 | Monitorizarea timpilor de răspuns și coordonare a intervențiilor | PARTIAL-AUTO | INC |
| MZ11.40 | Monitorizarea obiectivelor profesionale atribuite | MISSING-AUTO | – |
| MZ11.41 | Compararea rezultatelor cu obiectivele configurate în Master | MISSING-AUTO | – |
| MZ11.42 | Acces la evaluările profesionale proprii efectuate de Admin | MISSING-AUTO | – |
| MZ11.43 | Acces la observațiile și recomandările evaluatorului | MISSING-AUTO | doar context: ORD |
| MZ11.44 | Transmiterea unui răspuns la evaluarea proprie | MISSING-AUTO | – |
| MZ11.45 | Monitorizarea măsurilor de îmbunătățire profesională | MISSING-AUTO | – |
| MZ11.46 | Istoricul evaluărilor și rezultatelor profesionale | MISSING-AUTO | – |
| MZ11.47 | Acces la condițiile contractuale proprii de remunerare | MISSING-AUTO | există în alt panou: CONTR |
| MZ11.48 | Vizualizarea tarifului propriu aprobat contractual | MISSING-AUTO | există în alt panou: CONTR, PRICE |
| MZ11.49 | Centralizarea volumelor eligibile pentru remunerare | MISSING-AUTO | există în alt panou: GEO |
| MZ11.50 | Separarea cantităților prognozate de cele confirmate contractual | MISSING-AUTO | există în alt panou: CONTR, SIM |
| MZ11.51 | Calculul automat al remunerației conform regulilor Master | MISSING-AUTO | – |
| MZ11.52 | Calculul obligațiilor individuale ale gospodăriilor beneficiare | MISSING-AUTO | doar context: GOSP |
| MZ11.53 | Centralizarea remunerației proprii pe contract și perioadă | MISSING-AUTO | există în alt panou: CONTR |
| MZ11.54 | Separarea remunerației provizorii de cea confirmată | MISSING-AUTO | – |
| MZ11.55 | Evidența obligațiilor aprobate pentru plată | MISSING-AUTO | există în alt panou: PAY |
| MZ11.56 | Evidența sumelor efectiv achitate | MISSING-AUTO | doar context: LOT |
| MZ11.57 | Evidența sumelor rămase de achitat | MISSING-AUTO | – |
| MZ11.58 | Monitorizarea termenelor de plată contractuale | MISSING-AUTO | există în alt panou: CONTR, PAY |
| MZ11.59 | Evidența ajustărilor justificate și autorizate ale remunerației proprii | PARTIAL-AUTO | DOC |
| MZ11.60 | Istoricul calculelor și versiunilor regulilor contractuale aplicate | MISSING-AUTO | există în alt panou: CONTR |
| MZ11.61 | Acces la documentele justificative ale serviciilor proprii | PARTIAL-AUTO | DOC |
| MZ11.62 | Acces la situațiile individuale ale obligațiilor beneficiarilor | MISSING-AUTO | – |
| MZ11.63 | Acces la documentele fiscale proprii disponibile în platformă | PARTIAL-AUTO | DOC |
| MZ11.64 | Monitorizarea stadiului documentelor necesare fiscalizării | PARTIAL-AUTO | DOC |
| MZ11.65 | Acces la confirmările plăților proprii | MISSING-AUTO | există în alt panou: PAY |
| MZ11.66 | Reconcilierea remunerației confirmate cu plățile înregistrate | MISSING-AUTO | există în alt panou: PAY |
| MZ11.67 | Identificarea diferențelor privind remunerația proprie | MISSING-AUTO | – |
| MZ11.68 | Solicitarea verificării diferențelor constatate | MISSING-AUTO | – |
| MZ11.69 | Monitorizarea soluționării solicitărilor de reconciliere | MISSING-AUTO | – |
| MZ11.70 | Exportul documentelor proprii pentru evidența contabilă | PARTIAL-AUTO | DOC |
| MZ11.71 | Comunicare contractuală și profesională cu Admin | PARTIAL-AUTO | NOTIF |
| MZ11.72 | Acces la procedurile și materialele de instruire aplicabile rolului | MISSING-AUTO | – |
| MZ11.73 | Transmiterea propunerilor de îmbunătățire operațională | MISSING-AUTO | – |
| MZ11.74 | Notificări privind documentele contractuale proprii | PARTIAL-AUTO | DOC, NOTIF |
| MZ11.75 | Notificări privind aprobarea și confirmarea remunerației proprii | PARTIAL-AUTO | TASK, NOTIF |
| MZ11.76 | Rapoarte și exporturi privind exclusiv activitatea și contractele proprii | MISSING-AUTO | există în alt panou: CONTR |
| MZ11.77 | Asistent AI contextual pentru responsabilități și situația contractuală proprie | MISSING | Nu există asistent / agent AI în cod. |
| MZ11.78 | Audit complet al activităților, evaluărilor și calculelor contractuale | MISSING-AUTO | există în alt panou: CONTR, AUDIT |
