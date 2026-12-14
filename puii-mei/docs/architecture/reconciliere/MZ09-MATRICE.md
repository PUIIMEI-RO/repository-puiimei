# MZ09 — matricea de reconciliere (Manager zonal, pre-clasificare 14.12.2026)

Generat de `scripts/docs/reconciliere.mjs` din `../role-inventory/MZ09.md` (94 funcționalități, text original). Suprafața evaluată: **Manager zonal** — contează doar componentele disponibile acestui rol. Codurile din coloana „Componente” sunt în `CATALOG.md`. `PARTIAL-AUTO` = o componentă atinge funcționalitatea, nu că o acoperă integral.

| Status | Număr |
|---|---:|
| PARTIAL-AUTO (atinsă în cod) | 31 (33%) |
| MISSING-AUTO | 61 |
| MISSING (confirmat) | 2 |
| **Total** | **94** |

## Pe secțiuni

| Secțiune | Funcționalități | Atinse în cod |
|---|---:|---:|
| A. Planificarea producției finale | 12 | 3 (25%) |
| B. Coordonarea prestatorilor și resurselor | 10 | 4 (40%) |
| C. Verificarea înaintea sacrificării | 12 | 4 (33%) |
| D. Monitorizarea sacrificărilor | 12 | 2 (17%) |
| E. Trasabilitate și alocarea comenzilor | 12 | 2 (17%) |
| F. Transport și livrare | 16 | 7 (44%) |
| G. Finalizarea ciclurilor și analiza rezultatelor | 12 | 3 (25%) |
| H. Integrare, audit și asistență | 8 | 6 (75%) |

## Funcționalități

| ID | Funcționalitate | Status | Componente / motiv |
|---|---|---|---|
| MZ09.01 | Centralizarea loturilor apropiate de maturitate | MISSING-AUTO | doar context: LOT |
| MZ09.02 | Calendarul zonal al sacrificărilor | MISSING-AUTO | există în alt panou: SLAUGHTER |
| MZ09.03 | Distribuția sacrificărilor pe manageri locali și gospodării | MISSING-AUTO | doar context: GOSP, MGR; există în alt panou: SLAUGHTER, DELIV |
| MZ09.04 | Estimarea cantităților de produs finit | MISSING-AUTO | există în alt panou: SLAUGHTER |
| MZ09.05 | Corelarea producției estimate cu precomenzile confirmate | MISSING-AUTO | – |
| MZ09.06 | Identificarea zilelor cu volum ridicat de sacrificare | MISSING-AUTO | există în alt panou: SLAUGHTER |
| MZ09.07 | Identificarea conflictelor de calendar între gospodării | MISSING-AUTO | doar context: GOSP |
| MZ09.08 | Monitorizarea capacităților operaționale de sacrificare | PARTIAL-AUTO | CAP |
| MZ09.09 | Planificarea necesarului de personal auxiliar | MISSING-AUTO | – |
| MZ09.10 | Planificarea necesarului de echipamente | PARTIAL-AUTO | EQUIP |
| MZ09.11 | Calculul necesarului de ambalaje și consumabile | PARTIAL-AUTO | STOCK |
| MZ09.12 | Corelarea sacrificărilor cu disponibilitatea transportului | MISSING-AUTO | există în alt panou: SLAUGHTER, DELIV |
| MZ09.13 | Centralizarea disponibilității prestatorilor din zonă | MISSING-AUTO | doar context: TERR |
| MZ09.14 | Identificarea necesarului suplimentar de personal auxiliar | MISSING-AUTO | – |
| MZ09.15 | Monitorizarea confirmării serviciilor contractate de gospodării | MISSING-AUTO | doar context: GOSP; există în alt panou: CONTR |
| MZ09.16 | Coordonarea personalului auxiliar între gospodării beneficiare | MISSING-AUTO | doar context: GOSP |
| MZ09.17 | Coordonarea utilizării echipamentelor comune autorizate | PARTIAL-AUTO | TERR, EQUIP, DOC |
| MZ09.18 | Identificarea conflictelor privind disponibilitatea echipamentelor | PARTIAL-AUTO | EQUIP |
| MZ09.19 | Solicitarea contractării serviciilor operaționale necesare | MISSING-AUTO | există în alt panou: CONTR |
| MZ09.20 | Monitorizarea aprovizionării cu ambalaje și consumabile | PARTIAL-AUTO | SUPPLY, STOCK |
| MZ09.21 | Monitorizarea pregătirii echipamentelor și infrastructurii | PARTIAL-AUTO | EQUIP |
| MZ09.22 | Verificarea acoperirii necesarului operațional fără acces la valorile contractuale | MISSING-AUTO | există în alt panou: CONTR |
| MZ09.23 | Centralizarea checklisturilor operaționale înaintea sacrificării | MISSING-AUTO | există în alt panou: SLAUGHTER |
| MZ09.24 | Monitorizarea documentației medico-veterinare | PARTIAL-AUTO | VET, DOC |
| MZ09.25 | Monitorizarea restricțiilor și perioadelor de așteptare aplicabile | MISSING-AUTO | – |
| MZ09.26 | Verificarea disponibilității efectivelor programate | MISSING-AUTO | doar context: LOT |
| MZ09.27 | Monitorizarea condițiilor de igienă documentate | PARTIAL-AUTO | DOC |
| MZ09.28 | Verificarea pregătirii personalului responsabil | MISSING-AUTO | – |
| MZ09.29 | Verificarea disponibilității echipamentelor necesare | PARTIAL-AUTO | EQUIP |
| MZ09.30 | Monitorizarea aprobărilor operaționale aplicabile | PARTIAL-AUTO | TASK |
| MZ09.31 | Identificarea gospodăriilor care nu îndeplinesc condițiile necesare | MISSING-AUTO | doar context: GOSP |
| MZ09.32 | Solicitarea verificărilor suplimentare de către managerii locali | MISSING-AUTO | doar context: MGR |
| MZ09.33 | Programarea controalelor zonale independente înaintea sacrificării | MISSING-AUTO | există în alt panou: SLAUGHTER |
| MZ09.34 | Propunerea reprogramării operațiunilor neeligibile | MISSING-AUTO | există în alt panou: GEO |
| MZ09.35 | Monitorizarea live a începerii și finalizării operațiunilor | MISSING-AUTO | – |
| MZ09.36 | Centralizarea participanților și responsabilităților | MISSING-AUTO | – |
| MZ09.37 | Monitorizarea efectivelor efectiv sacrificate | MISSING-AUTO | doar context: LOT; există în alt panou: SLAUGHTER |
| MZ09.38 | Monitorizarea cântăririlor efectivelor vii conform protocolului | MISSING-AUTO | doar context: LOT; există în alt panou: WEIGH |
| MZ09.39 | Monitorizarea cântăririlor individuale ale produselor finite | MISSING-AUTO | există în alt panou: WEIGH |
| MZ09.40 | Monitorizarea greutăților brute, tarelor și greutăților nete | MISSING-AUTO | există în alt panou: WEIGH |
| MZ09.41 | Centralizarea cantităților de produs finit obținute | MISSING-AUTO | există în alt panou: SLAUGHTER |
| MZ09.42 | Monitorizarea diferențelor de masă și subproduselor | MISSING-AUTO | – |
| MZ09.43 | Calculul randamentelor reale de sacrificare | MISSING-AUTO | există în alt panou: SLAUGHTER |
| MZ09.44 | Compararea rezultatelor reale cu estimările Master | MISSING-AUTO | – |
| MZ09.45 | Monitorizarea consumabilelor utilizate | PARTIAL-AUTO | STOCK |
| MZ09.46 | Centralizarea neconformităților constatate în timpul operațiunilor | PARTIAL-AUTO | INC |
| MZ09.47 | Monitorizarea identificatorilor individuali ai produselor finite | MISSING | Nu există asistent / agent AI în cod. |
| MZ09.48 | Verificarea asocierii produselor cu loturile de proveniență | MISSING-AUTO | doar context: LOT; există în alt panou: PUI, TRACE |
| MZ09.49 | Monitorizarea alocării individuale a produselor pe comenzi | MISSING-AUTO | există în alt panou: ALLOC |
| MZ09.50 | Verificarea numărului de produse alocate fiecărei comenzi | MISSING-AUTO | există în alt panou: ALLOC |
| MZ09.51 | Monitorizarea greutăților nete cumulate pe comenzi | MISSING-AUTO | există în alt panou: WEIGH |
| MZ09.52 | Identificarea deficitelor și excedentelor reale de producție | MISSING-AUTO | – |
| MZ09.53 | Propunerea soluțiilor autorizate pentru comenzile afectate | PARTIAL-AUTO | DOC |
| MZ09.54 | Verificarea eligibilității oricărei realocări între gospodării distincte | MISSING-AUTO | doar context: GOSP; există în alt panou: ALLOC, GEO |
| MZ09.55 | Monitorizarea comenzilor cu livrare parțială | MISSING-AUTO | există în alt panou: DELIV |
| MZ09.56 | Monitorizarea etichetării și identificării coletelor | MISSING-AUTO | există în alt panou: DELIV |
| MZ09.57 | Verificarea concordanței dintre produse, colete și comenzi | MISSING-AUTO | există în alt panou: DELIV |
| MZ09.58 | Monitorizarea condițiilor de ambalare documentate | PARTIAL-AUTO | DOC |
| MZ09.59 | Centralizarea coletelor disponibile pentru ridicare | MISSING-AUTO | există în alt panou: DELIV |
| MZ09.60 | Calendarul zonal al curselor de transport | MISSING-AUTO | există în alt panou: DELIV |
| MZ09.61 | Monitorizarea disponibilității transportatorilor contractați | MISSING-AUTO | există în alt panou: CONTR, DELIV |
| MZ09.62 | Coordonarea ridicărilor din mai multe gospodării | MISSING-AUTO | doar context: GOSP |
| MZ09.63 | Verificarea capacității fizice a mijloacelor de transport | PARTIAL-AUTO | CAP |
| MZ09.64 | Monitorizarea documentației aferente transportului | PARTIAL-AUTO | DOC |
| MZ09.65 | Monitorizarea circuitului celor trei coduri QR | PARTIAL-AUTO | TARC |
| MZ09.66 | Monitorizarea confirmărilor fizice de predare către curier | MISSING-AUTO | există în alt panou: DELIV |
| MZ09.67 | Acces la fotografiile și dovezile de predare autorizate | PARTIAL-AUTO | LOG, DOC |
| MZ09.68 | Monitorizarea condițiilor de păstrare și temperaturilor înregistrate | MISSING-AUTO | există în alt panou: COLD |
| MZ09.69 | Monitorizarea progresului curselor și livrărilor | MISSING-AUTO | există în alt panou: DELIV |
| MZ09.70 | Monitorizarea confirmărilor efectuate de clienți | MISSING-AUTO | doar context: ORD |
| MZ09.71 | Identificarea coletelor nelivrate, refuzate sau neconforme | PARTIAL-AUTO | INC |
| MZ09.72 | Coordonarea intervențiilor logistice între teritorii | PARTIAL-AUTO | TERR, INC |
| MZ09.73 | Escaladarea incidentelor logistice către Admin | PARTIAL-AUTO | INC |
| MZ09.74 | Verificarea respectării limitelor geografice configurate și aplicabile | MISSING-AUTO | există în alt panou: MAP, ANALYT |
| MZ09.75 | Reconcilierea efectivelor sacrificate cu produsele finite | MISSING-AUTO | doar context: LOT; există în alt panou: SLAUGHTER |
| MZ09.76 | Reconcilierea produselor finite cu comenzile alocate | MISSING-AUTO | există în alt panou: ALLOC |
| MZ09.77 | Reconcilierea coletelor ridicate cu livrările confirmate | MISSING-AUTO | există în alt panou: DELIV |
| MZ09.78 | Monitorizarea finalizării fizice a loturilor | MISSING-AUTO | doar context: LOT |
| MZ09.79 | Monitorizarea sarcinilor de igienizare după sacrificare | PARTIAL-AUTO | TASK |
| MZ09.80 | Monitorizarea pregătirii gospodăriilor pentru următorul ciclu | MISSING-AUTO | doar context: GOSP, LOT |
| MZ09.81 | Compararea randamentelor biologice între loturi comparabile | MISSING-AUTO | doar context: LOT |
| MZ09.82 | Compararea abaterilor față de estimările Master | PARTIAL-AUTO | INC |
| MZ09.83 | Compararea punctualității sacrificărilor și livrărilor între teritorii | MISSING-AUTO | doar context: TERR; există în alt panou: SLAUGHTER, DELIV |
| MZ09.84 | Identificarea cauzelor pierderilor fizice și întârzierilor | PARTIAL-AUTO | MORT |
| MZ09.85 | Transmiterea rezultatelor validate pentru calibrarea parametrilor Master | MISSING-AUTO | – |
| MZ09.86 | Generarea rapoartelor zonale de sacrificare și livrare | MISSING-AUTO | există în alt panou: SLAUGHTER, DELIV |
| MZ09.87 | Acces contextual la înregistrările individuale originale | MISSING-AUTO | – |
| MZ09.88 | Acces la istoricul operațiunilor și intervențiilor | PARTIAL-AUTO | INC |
| MZ09.89 | Filtrare pe manager local, gospodărie, lot, comandă și perioadă | PARTIAL-AUTO | GOSP, MGR, LOT, ORD, FILTER |
| MZ09.90 | Notificări privind blocajele și situațiile prioritare | PARTIAL-AUTO | NOTIF |
| MZ09.91 | Interogarea analizelor desktop autorizate la cerere | PARTIAL-AUTO | ORD, DOC |
| MZ09.92 | Rapoarte cantitative și exporturi autorizate | PARTIAL-AUTO | DOC |
| MZ09.93 | Asistent AI contextual pentru coordonarea sacrificărilor și livrărilor | MISSING | Nu există asistent / agent AI în cod. |
| MZ09.94 | Audit complet al operațiunilor, dovezilor, aprobărilor și rectificărilor | PARTIAL-AUTO | TASK |
