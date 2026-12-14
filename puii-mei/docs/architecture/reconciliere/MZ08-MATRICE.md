# MZ08 — matricea de reconciliere (Manager zonal, pre-clasificare 14.12.2026)

Generat de `scripts/docs/reconciliere.mjs` din `../role-inventory/MZ08.md` (88 funcționalități, text original). Suprafața evaluată: **Manager zonal** — contează doar componentele disponibile acestui rol. Codurile din coloana „Componente” sunt în `CATALOG.md`. `PARTIAL-AUTO` = o componentă atinge funcționalitatea, nu că o acoperă integral.

| Status | Număr |
|---|---:|
| PARTIAL-AUTO (atinsă în cod) | 50 (57%) |
| MISSING-AUTO | 37 |
| MISSING (confirmat) | 1 |
| **Total** | **88** |

## Pe secțiuni

| Secțiune | Funcționalități | Atinse în cod |
|---|---:|---:|
| A. Centralizarea stocurilor zonale | 12 | 7 (58%) |
| B. Furaje și reconcilierea cantităților reale | 10 | 8 (80%) |
| C. Prognoza necesarului de aprovizionare | 12 | 4 (33%) |
| D. Planificarea și coordonarea aprovizionărilor | 14 | 8 (57%) |
| E. Redistribuirea resurselor | 10 | 1 (10%) |
| F. Echipamente și mentenanță | 12 | 11 (92%) |
| G. Analiză, coordonare și prevenție | 10 | 5 (50%) |
| H. Integrare, audit și asistență | 8 | 6 (75%) |

## Funcționalități

| ID | Funcționalitate | Status | Componente / motiv |
|---|---|---|---|
| MZ08.01 | Registrul tuturor resurselor fizice din zona atribuită | MISSING-AUTO | doar context: TERR |
| MZ08.02 | Centralizarea stocurilor pe manager local și gospodărie | PARTIAL-AUTO | GOSP, MGR, STOCK |
| MZ08.03 | Centralizarea stocurilor pe tip de resursă și lot de proveniență | PARTIAL-AUTO | LOT, STOCK |
| MZ08.04 | Monitorizarea live a stocurilor de furaje | PARTIAL-AUTO | FEED, STOCK |
| MZ08.05 | Monitorizarea stocurilor de așternuturi | PARTIAL-AUTO | STOCK |
| MZ08.06 | Monitorizarea stocurilor de consumabile | PARTIAL-AUTO | STOCK |
| MZ08.07 | Evidența cantităților recepționate și utilizate | MISSING-AUTO | – |
| MZ08.08 | Evidența cantităților rezervate și indisponibile | MISSING-AUTO | – |
| MZ08.09 | Separarea stocurilor disponibile de resursele aflate în tranzit | PARTIAL-AUTO | STOCK |
| MZ08.10 | Acces la istoricul mișcărilor fizice de stoc | PARTIAL-AUTO | STOCK |
| MZ08.11 | Monitorizarea termenelor de valabilitate aplicabile resurselor | MISSING-AUTO | – |
| MZ08.12 | Identificarea resurselor supuse restricțiilor de utilizare | MISSING-AUTO | – |
| MZ08.13 | Centralizarea recepțiilor brute, tarelor și cantităților nete | MISSING-AUTO | – |
| MZ08.14 | Monitorizarea cântăririlor efectuate la recepție | PARTIAL-AUTO | SUPPLY |
| MZ08.15 | Monitorizarea cantităților reale administrate din jurnalele zilnice | PARTIAL-AUTO | LOG |
| MZ08.16 | Monitorizarea cantităților aruncate la curățarea hrănitorilor | PARTIAL-AUTO | FEED |
| MZ08.17 | Monitorizarea cantităților rămase în hrănitori | PARTIAL-AUTO | FEED |
| MZ08.18 | Separarea stocului din depozit de furajele aflate în hrănitori | PARTIAL-AUTO | FEED, DEPOT, STOCK |
| MZ08.19 | Calculul consumului efectiv prin reconcilierea cantităților | MISSING-AUTO | doar context: LOT |
| MZ08.20 | Identificarea diferențelor dintre stocurile fizice și cele înregistrate | PARTIAL-AUTO | STOCK |
| MZ08.21 | Monitorizarea pierderilor de furaje înregistrate distinct | PARTIAL-AUTO | MORT, FEED |
| MZ08.22 | Acces la dovezile și documentele asociate mișcărilor de stoc | PARTIAL-AUTO | STOCK, DOC |
| MZ08.23 | Calculul necesarului viitor pe baza curbelor zilnice Master | MISSING-AUTO | – |
| MZ08.24 | Corelarea necesarului cu ziua de creștere a fiecărui lot | MISSING-AUTO | doar context: LOT |
| MZ08.25 | Corelarea necesarului cu efectivul real prezent | MISSING-AUTO | doar context: LOT |
| MZ08.26 | Separarea necesarului pe tipuri de furaje | PARTIAL-AUTO | FEED |
| MZ08.27 | Calculul necesarului individual pe gospodărie | MISSING-AUTO | doar context: GOSP |
| MZ08.28 | Centralizarea necesarului pe manager local și zonă | MISSING-AUTO | doar context: MGR, TERR |
| MZ08.29 | Proiecția datei de epuizare a fiecărui stoc | PARTIAL-AUTO | STOCK |
| MZ08.30 | Integrarea rezervelor operaționale configurate în Master | MISSING-AUTO | – |
| MZ08.31 | Integrarea termenelor necesare aprovizionării | PARTIAL-AUTO | SUPPLY |
| MZ08.32 | Recalcularea prognozelor după fiecare actualizare relevantă | MISSING-AUTO | există în alt panou: SIM |
| MZ08.33 | Simularea stocurilor cu și fără aprovizionările planificate | PARTIAL-AUTO | SUPPLY, STOCK |
| MZ08.34 | Separarea necesarului estimat de cantitățile efectiv măsurate | MISSING-AUTO | doar context: LOT |
| MZ08.35 | Centralizarea solicitărilor de aprovizionare ale managerilor locali | PARTIAL-AUTO | MGR, SUPPLY |
| MZ08.36 | Identificarea automată a gospodăriilor sub pragul configurat | MISSING-AUTO | doar context: GOSP |
| MZ08.37 | Generarea solicitărilor de aprovizionare conform regulilor aprobate | PARTIAL-AUTO | SUPPLY |
| MZ08.38 | Stabilirea priorității operaționale a aprovizionărilor | PARTIAL-AUTO | SUPPLY |
| MZ08.39 | Gruparea solicitărilor individuale în planuri comune zonale | MISSING-AUTO | doar context: TERR |
| MZ08.40 | Planificarea calendarului aprovizionărilor | PARTIAL-AUTO | SUPPLY |
| MZ08.41 | Coordonarea punctelor de încărcare și descărcare | MISSING-AUTO | – |
| MZ08.42 | Corelarea aprovizionărilor cu disponibilitatea transportului | PARTIAL-AUTO | SUPPLY |
| MZ08.43 | Monitorizarea cantităților solicitate, aprobate și expediate | MISSING-AUTO | – |
| MZ08.44 | Monitorizarea stării aprovizionărilor aflate în tranzit | PARTIAL-AUTO | SUPPLY |
| MZ08.45 | Monitorizarea întârzierilor de aprovizionare | PARTIAL-AUTO | SUPPLY |
| MZ08.46 | Coordonarea aprovizionărilor urgente | PARTIAL-AUTO | SUPPLY |
| MZ08.47 | Monitorizarea recepțiilor fizice confirmate | MISSING-AUTO | – |
| MZ08.48 | Reconcilierea cantităților expediate cu cele efectiv recepționate | MISSING-AUTO | doar context: LOT |
| MZ08.49 | Identificarea gospodăriilor cu resurse transferabile | MISSING-AUTO | doar context: GOSP |
| MZ08.50 | Identificarea gospodăriilor cu deficit operațional | MISSING-AUTO | doar context: GOSP |
| MZ08.51 | Verificarea acoperirii necesarului gospodăriei sursă după transfer | MISSING-AUTO | doar context: GOSP |
| MZ08.52 | Verificarea compatibilității resurselor și loturilor de proveniență | MISSING-AUTO | doar context: LOT; există în alt panou: PUI, TRACE |
| MZ08.53 | Propunerea redistribuirii resurselor între gospodării eligibile | MISSING-AUTO | doar context: GOSP; există în alt panou: GEO |
| MZ08.54 | Transmiterea solicitărilor de transfer către nivelul autorizat | PARTIAL-AUTO | DOC |
| MZ08.55 | Coordonarea transferurilor aprobate între teritorii | MISSING-AUTO | doar context: TERR |
| MZ08.56 | Monitorizarea ieșirilor, tranzitului și recepțiilor aferente transferului | MISSING-AUTO | – |
| MZ08.57 | Reconcilierea cantităților transferate | MISSING-AUTO | – |
| MZ08.58 | Păstrarea trasabilității resurselor redistribuite | MISSING-AUTO | există în alt panou: TRACE |
| MZ08.59 | Inventarul centralizat al echipamentelor din zonă | PARTIAL-AUTO | TERR, EQUIP |
| MZ08.60 | Identificarea echipamentelor pe gospodărie, categorie și serie | PARTIAL-AUTO | GOSP, EQUIP |
| MZ08.61 | Monitorizarea echipamentelor funcționale și indisponibile | PARTIAL-AUTO | EQUIP |
| MZ08.62 | Monitorizarea calendarului de mentenanță | PARTIAL-AUTO | EQUIP |
| MZ08.63 | Centralizarea solicitărilor de reparație și înlocuire | PARTIAL-AUTO | EQUIP |
| MZ08.64 | Identificarea echipamentelor de rezervă disponibile | PARTIAL-AUTO | EQUIP |
| MZ08.65 | Coordonarea utilizării echipamentelor comune autorizate | PARTIAL-AUTO | TERR, EQUIP, DOC |
| MZ08.66 | Identificarea conflictelor de utilizare a echipamentelor | PARTIAL-AUTO | EQUIP |
| MZ08.67 | Propunerea redistribuirii temporare a echipamentelor | PARTIAL-AUTO | EQUIP |
| MZ08.68 | Monitorizarea intervențiilor tehnice și confirmărilor de remediere | PARTIAL-AUTO | INC |
| MZ08.69 | Centralizarea necesarului fizic de echipamente suplimentare | PARTIAL-AUTO | EQUIP |
| MZ08.70 | Monitorizarea consumurilor fizice de apă și energie înregistrate | MISSING-AUTO | – |
| MZ08.71 | Compararea consumurilor reale între teritorii comparabile | MISSING-AUTO | doar context: TERR |
| MZ08.72 | Compararea consumurilor cu referințele Master | MISSING-AUTO | – |
| MZ08.73 | Identificarea deficitelor repetitive de resurse | MISSING-AUTO | – |
| MZ08.74 | Identificarea pierderilor fizice neobișnuite | PARTIAL-AUTO | MORT |
| MZ08.75 | Identificarea cauzelor întârzierilor de aprovizionare | PARTIAL-AUTO | SUPPLY |
| MZ08.76 | Analiza abaterilor față de obiectivele logistice configurate | PARTIAL-AUTO | INC |
| MZ08.77 | Evaluarea riscurilor operaționale asupra loturilor și comenzilor | MISSING-AUTO | doar context: LOT |
| MZ08.78 | Generarea sarcinilor corective asociate resurselor | PARTIAL-AUTO | TASK |
| MZ08.79 | Escaladarea blocajelor de aprovizionare către Admin | PARTIAL-AUTO | SUPPLY, INC |
| MZ08.80 | Transmiterea propunerilor de optimizare a distribuției resurselor | MISSING-AUTO | există în alt panou: DELIV |
| MZ08.81 | Acces contextual la înregistrările originale ale fiecărei mișcări de resurse | MISSING-AUTO | – |
| MZ08.82 | Acces direct la gospodăriile, loturile și incidentele asociate | PARTIAL-AUTO | GOSP, LOT, INC |
| MZ08.83 | Filtrare pe manager local, gospodărie, resursă, lot și perioadă | PARTIAL-AUTO | GOSP, MGR, LOT, FILTER |
| MZ08.84 | Interogarea analizelor desktop autorizate la cerere | PARTIAL-AUTO | ORD, DOC |
| MZ08.85 | Rapoarte cantitative zonale și exporturi autorizate | PARTIAL-AUTO | DOC |
| MZ08.86 | Notificări privind stocurile, aprovizionările și echipamentele | PARTIAL-AUTO | SUPPLY, STOCK, EQUIP, NOTIF |
| MZ08.87 | Asistent AI contextual pentru coordonarea resurselor | MISSING | Nu există asistent / agent AI în cod. |
| MZ08.88 | Audit complet al mișcărilor, aprobărilor și confirmărilor | PARTIAL-AUTO | TASK |
