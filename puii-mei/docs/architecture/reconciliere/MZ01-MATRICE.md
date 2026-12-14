# MZ01 — matricea de reconciliere (Manager zonal, pre-clasificare 14.12.2026)

Generat de `scripts/docs/reconciliere.mjs` din `../role-inventory/MZ01.md` (46 funcționalități, text original). Suprafața evaluată: **Manager zonal** — contează doar componentele disponibile acestui rol. Codurile din coloana „Componente” sunt în `CATALOG.md`. `PARTIAL-AUTO` = o componentă atinge funcționalitatea, nu că o acoperă integral.

| Status | Număr |
|---|---:|
| PARTIAL-AUTO (atinsă în cod) | 21 (46%) |
| MISSING-AUTO | 24 |
| MISSING (confirmat) | 1 |
| **Total** | **46** |

## Pe secțiuni

| Secțiune | Funcționalități | Atinse în cod |
|---|---:|---:|
| A. Imaginea generală a zonei | 10 | 2 (20%) |
| B. Supravegherea managerilor locali | 10 | 3 (30%) |
| C. Controlul operațional zonal | 10 | 9 (90%) |
| D. Activitatea proprie a managerului zonal | 8 | 3 (38%) |
| E. Navigare, analiză și asistență | 8 | 4 (50%) |

## Funcționalități

| ID | Funcționalitate | Status | Componente / motiv |
|---|---|---|---|
| MZ01.01 | Harta completă a zonei atribuite | MISSING-AUTO | doar context: TERR; există în alt panou: MAP |
| MZ01.02 | Delimitarea teritoriilor managerilor locali pe hartă | MISSING-AUTO | doar context: MGR, TERR; există în alt panou: MAP |
| MZ01.03 | Lista managerilor locali din subordine | MISSING-AUTO | doar context: MGR |
| MZ01.04 | Numărul gospodăriilor active și în curs de înrolare | PARTIAL-AUTO | GOSP, ENROL |
| MZ01.05 | Situația loturilor active și efectivelor | MISSING-AUTO | doar context: LOT |
| MZ01.06 | Capacitatea disponibilă, ocupată și angajată | PARTIAL-AUTO | CAP |
| MZ01.07 | Distribuția loturilor după zilele de creștere | MISSING-AUTO | doar context: LOT; există în alt panou: DELIV |
| MZ01.08 | Countdown până la sacrificare pe loturi | MISSING-AUTO | doar context: LOT; există în alt panou: SLAUGHTER |
| MZ01.09 | Centralizarea comenzilor aferente zonei | MISSING-AUTO | doar context: TERR |
| MZ01.10 | Calendarul operațional integrat al zonei | MISSING-AUTO | doar context: TERR |
| MZ01.11 | Situația activității fiecărui manager local | MISSING-AUTO | doar context: MGR |
| MZ01.12 | Monitorizarea îndeplinirii sarcinilor managerilor locali | PARTIAL-AUTO | MGR, TASK |
| MZ01.13 | Monitorizarea punctualității actualizării platformei | MISSING-AUTO | – |
| MZ01.14 | Monitorizarea completitudinii datelor introduse | MISSING-AUTO | – |
| MZ01.15 | Identificarea gospodăriilor insuficient monitorizate | MISSING-AUTO | doar context: GOSP |
| MZ01.16 | Situația vizitelor efectuate și programate de managerii locali | MISSING-AUTO | doar context: MGR |
| MZ01.17 | Monitorizarea solicitărilor și intervențiilor acestora | PARTIAL-AUTO | INC |
| MZ01.18 | Compararea indicatorilor operaționali între teritoriile atribuite | MISSING-AUTO | doar context: TERR; există în alt panou: ANALYT |
| MZ01.19 | Acces contextual la proiecțiile autorizate ale managerilor locali | PARTIAL-AUTO | MGR, DOC |
| MZ01.20 | Identificarea situațiilor care necesită verificare independentă | MISSING-AUTO | – |
| MZ01.21 | Centralizarea jurnalelor zilnice necompletate | PARTIAL-AUTO | LOG |
| MZ01.22 | Identificarea abaterilor de la planurile de creștere | PARTIAL-AUTO | INC |
| MZ01.23 | Monitorizarea mortalității și incidentelor | PARTIAL-AUTO | MORT, INC |
| MZ01.24 | Monitorizarea cântăririlor săptămânale și dovezilor fotografice | PARTIAL-AUTO | LOG |
| MZ01.25 | Monitorizarea stocurilor și necesarului de aprovizionare | PARTIAL-AUTO | SUPPLY, STOCK |
| MZ01.26 | Monitorizarea disponibilității echipamentelor | PARTIAL-AUTO | EQUIP |
| MZ01.27 | Situația controalelor veterinare și restricțiilor active | PARTIAL-AUTO | VET |
| MZ01.28 | Situația documentelor expirate sau incomplete | PARTIAL-AUTO | DOC |
| MZ01.29 | Calendarul sacrificărilor și livrărilor din zonă | MISSING-AUTO | doar context: TERR; există în alt panou: SLAUGHTER, DELIV |
| MZ01.30 | Identificarea riscurilor operaționale asupra comenzilor și capacității | PARTIAL-AUTO | CAP |
| MZ01.31 | Centralizarea sarcinilor proprii | PARTIAL-AUTO | TASK |
| MZ01.32 | Calendarul controalelor independente în teren | MISSING-AUTO | – |
| MZ01.33 | Lista gospodăriilor propuse pentru verificare suplimentară | MISSING-AUTO | doar context: GOSP |
| MZ01.34 | Centralizarea solicitărilor provenite de la managerii locali | MISSING-AUTO | doar context: MGR |
| MZ01.35 | Centralizarea solicitărilor în așteptarea deciziei zonale | MISSING-AUTO | – |
| MZ01.36 | Acces la istoricul controalelor și intervențiilor proprii | PARTIAL-AUTO | INC |
| MZ01.37 | Monitorizarea implementării măsurilor dispuse | MISSING-AUTO | – |
| MZ01.38 | Identificarea situațiilor care necesită escaladare către Admin | PARTIAL-AUTO | INC |
| MZ01.39 | Acces direct la cartonașele operaționale relevante | MISSING-AUTO | există în alt panou: VAMA |
| MZ01.40 | Navigare de la zonă la manager local, gospodărie, lot și înregistrare | MISSING-AUTO | doar context: GOSP, MGR, TERR, LOT |
| MZ01.41 | Filtrare pe teritoriu, manager local, gospodărie, lot și perioadă | PARTIAL-AUTO | GOSP, MGR, TERR, LOT, FILTER |
| MZ01.42 | Filtrare după urgență și stare de conformitate | PARTIAL-AUTO | FILTER |
| MZ01.43 | Personalizarea widgeturilor în limitele configurației Master | MISSING-AUTO | – |
| MZ01.44 | Interogarea analizelor desktop autorizate la cerere | PARTIAL-AUTO | ORD, DOC |
| MZ01.45 | Rapoarte operaționale zonale și exporturi autorizate | PARTIAL-AUTO | DOC |
| MZ01.46 | Asistent AI contextual limitat prin VAMA | MISSING | Nu există asistent / agent AI în cod. |
