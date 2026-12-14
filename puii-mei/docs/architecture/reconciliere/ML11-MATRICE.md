# ML11 — matricea de reconciliere (Manager local, pre-clasificare 14.12.2026)

Generat de `scripts/docs/reconciliere.mjs` din `../role-inventory/ML11.md` (48 funcționalități, text original). Suprafața evaluată: **Manager local** — contează doar componentele disponibile acestui rol. Codurile din coloana „Componente” sunt în `CATALOG.md`. `PARTIAL-AUTO` = o componentă atinge funcționalitatea, nu că o acoperă integral.

| Status | Număr |
|---|---:|
| PARTIAL-AUTO (atinsă în cod) | 10 (21%) |
| MISSING-AUTO | 37 |
| MISSING (confirmat) | 1 |
| **Total** | **48** |

## Pe secțiuni

| Secțiune | Funcționalități | Atinse în cod |
|---|---:|---:|
| A. Profil profesional și contractual | 10 | 1 (10%) |
| B. Evidența activității în teren | 10 | 3 (30%) |
| C. Performanță profesională | 10 | 3 (30%) |
| D. Remunerația proprie | 12 | 2 (17%) |
| E. Integrare, audit și asistență | 6 | 1 (17%) |

## Funcționalități

| ID | Funcționalitate | Status | Componente / motiv |
|---|---|---|---|
| ML11.01 | Profilul profesional propriu | MISSING-AUTO | – |
| ML11.02 | Datele de identificare și contact proprii | MISSING-AUTO | – |
| ML11.03 | Teritoriul și limitele responsabilității atribuite | MISSING-AUTO | doar context: TERR |
| ML11.04 | Lista gospodăriilor aflate în responsabilitate | MISSING-AUTO | doar context: GOSP |
| ML11.05 | Identificarea managerului zonal responsabil | MISSING-AUTO | doar context: MGR |
| ML11.06 | Acces la contractul propriu și anexele sale | MISSING-AUTO | există în alt panou: CONTR |
| ML11.07 | Acces la fișa responsabilităților și atribuțiilor | MISSING-AUTO | – |
| ML11.08 | Monitorizarea valabilității documentelor proprii | PARTIAL-AUTO | DOC |
| ML11.09 | Istoricul modificărilor contractuale | MISSING-AUTO | există în alt panou: CONTR, AUDIT |
| ML11.10 | Solicitarea actualizării datelor proprii | MISSING-AUTO | – |
| ML11.11 | Calendarul activității profesionale proprii | MISSING-AUTO | – |
| ML11.12 | Evidența vizitelor efectuate în gospodării | MISSING-AUTO | doar context: GOSP |
| ML11.13 | Istoricul inspecțiilor și verificărilor proprii | MISSING-AUTO | – |
| ML11.14 | Evidența gospodăriilor înrolate | MISSING-AUTO | doar context: GOSP |
| ML11.15 | Evidența gospodăriilor pregătite pentru activare | MISSING-AUTO | doar context: GOSP |
| ML11.16 | Evidența intervențiilor operaționale efectuate | PARTIAL-AUTO | INC |
| ML11.17 | Evidența incidentelor gestionate | PARTIAL-AUTO | INC |
| ML11.18 | Evidența sarcinilor proprii finalizate | PARTIAL-AUTO | TASK |
| ML11.19 | Preluarea automată a activităților din cartonașele operaționale | MISSING-AUTO | există în alt panou: VAMA |
| ML11.20 | Confirmarea activităților prin GNSS și dovezi, când este necesară | MISSING-AUTO | – |
| ML11.21 | Indicatori privind respectarea termenelor | MISSING-AUTO | există în alt panou: ANALYT |
| ML11.22 | Indicatori privind completitudinea datelor actualizate | MISSING-AUTO | există în alt panou: ANALYT |
| ML11.23 | Indicatori privind conformitatea gospodăriilor gestionate | MISSING-AUTO | doar context: GOSP; există în alt panou: ANALYT |
| ML11.24 | Indicatori privind timpul de răspuns la incidente | PARTIAL-AUTO | INC |
| ML11.25 | Indicatori privind remedierea neconformităților | PARTIAL-AUTO | INC |
| ML11.26 | Monitorizarea obiectivelor profesionale atribuite | MISSING-AUTO | – |
| ML11.27 | Acces la evaluările proprii efectuate de managerul zonal sau Admin | MISSING-AUTO | doar context: MGR |
| ML11.28 | Acces la observațiile și recomandările evaluatorului | MISSING-AUTO | doar context: ORD |
| ML11.29 | Transmiterea unui răspuns la evaluarea proprie | MISSING-AUTO | – |
| ML11.30 | Monitorizarea sarcinilor de îmbunătățire profesională | PARTIAL-AUTO | TASK |
| ML11.31 | Acces la condițiile contractuale proprii de remunerare | MISSING-AUTO | există în alt panou: CONTR |
| ML11.32 | Vizualizarea tarifului contractual propriu | MISSING-AUTO | există în alt panou: CONTR, PRICE |
| ML11.33 | Centralizarea cantităților eligibile pentru remunerare | MISSING-AUTO | există în alt panou: GEO |
| ML11.34 | Calcularea automată a remunerației conform regulilor Master | MISSING-AUTO | – |
| ML11.35 | Separarea remunerației provizorii de cea confirmată | MISSING-AUTO | – |
| ML11.36 | Evidența remunerației aprobate pentru plată | MISSING-AUTO | există în alt panou: PAY |
| ML11.37 | Evidența remunerației efectiv achitate | MISSING-AUTO | doar context: LOT |
| ML11.38 | Evidența diferențelor rămase de achitat | MISSING-AUTO | – |
| ML11.39 | Istoricul remunerațiilor pe perioade | MISSING-AUTO | – |
| ML11.40 | Acces la documentele justificative ale remunerației proprii | PARTIAL-AUTO | DOC |
| ML11.41 | Solicitarea verificării diferențelor constatate | MISSING-AUTO | – |
| ML11.42 | Notificarea aprobării și confirmării plăților proprii | PARTIAL-AUTO | TASK, NOTIF |
| ML11.43 | Acces la procedurile și materialele de instruire aplicabile rolului | MISSING-AUTO | – |
| ML11.44 | Comunicare contextuală cu managerul zonal și ierarhia autorizată | PARTIAL-AUTO | MGR, DOC, NOTIF |
| ML11.45 | Transmiterea propunerilor de îmbunătățire operațională | MISSING-AUTO | – |
| ML11.46 | Istoricul solicitărilor și răspunsurilor primite | MISSING-AUTO | – |
| ML11.47 | Rapoarte și exporturi privind exclusiv activitatea proprie | MISSING-AUTO | – |
| ML11.48 | Asistent AI contextual pentru activitate, responsabilități și remunerația proprie | MISSING | Nu există asistent / agent AI în cod. |
