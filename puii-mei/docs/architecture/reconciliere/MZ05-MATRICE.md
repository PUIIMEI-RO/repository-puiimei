# MZ05 — matricea de reconciliere (Manager zonal, pre-clasificare 14.12.2026)

Generat de `scripts/docs/reconciliere.mjs` din `../role-inventory/MZ05.md` (78 funcționalități, text original). Suprafața evaluată: **Manager zonal** — contează doar componentele disponibile acestui rol. Codurile din coloana „Componente” sunt în `CATALOG.md`. `PARTIAL-AUTO` = o componentă atinge funcționalitatea, nu că o acoperă integral.

| Status | Număr |
|---|---:|
| PARTIAL-AUTO (atinsă în cod) | 35 (45%) |
| MISSING-AUTO | 42 |
| MISSING (confirmat) | 1 |
| **Total** | **78** |

## Pe secțiuni

| Secțiune | Funcționalități | Atinse în cod |
|---|---:|---:|
| A. Centralizarea producției zonale | 10 | 2 (20%) |
| B. Monitorizarea creșterii și cântăririlor | 12 | 2 (17%) |
| C. Furaje, consum și randamente biologice | 16 | 8 (50%) |
| D. Etapele ciclului și condițiile de creștere | 10 | 5 (50%) |
| E. Mortalitate, sănătate și conformitate | 12 | 9 (75%) |
| F. Coordonare, analiză și intervenție | 10 | 5 (50%) |
| G. Integrare, audit și asistență | 8 | 4 (50%) |

## Funcționalități

| ID | Funcționalitate | Status | Componente / motiv |
|---|---|---|---|
| MZ05.01 | Centralizarea tuturor loturilor active din zona atribuită | MISSING-AUTO | doar context: TERR, LOT |
| MZ05.02 | Distribuția loturilor pe manageri locali și gospodării | MISSING-AUTO | doar context: GOSP, MGR, LOT; există în alt panou: DELIV |
| MZ05.03 | Monitorizarea efectivelor inițiale și efectivelor reale prezente | MISSING-AUTO | doar context: LOT |
| MZ05.04 | Centralizarea mișcărilor de efective între loturi și țarcuri | PARTIAL-AUTO | LOT, TARC |
| MZ05.05 | Monitorizarea zilelor de creștere și a etapelor biologice | MISSING-AUTO | – |
| MZ05.06 | Monitorizarea countdownului până la sacrificare | MISSING-AUTO | doar context: LOT; există în alt panou: SLAUGHTER |
| MZ05.07 | Centralizarea capacităților ocupate de producția activă | PARTIAL-AUTO | CAP |
| MZ05.08 | Acces la istoricul loturilor finalizate | MISSING-AUTO | doar context: LOT |
| MZ05.09 | Compararea ciclurilor de producție succesive | MISSING-AUTO | doar context: LOT |
| MZ05.10 | Identificarea loturilor care necesită atenție prioritară | MISSING-AUTO | doar context: LOT |
| MZ05.11 | Acces la cântăririle săptămânale înregistrate | MISSING-AUTO | există în alt panou: WEIGH |
| MZ05.12 | Acces la fotografiile asociate fiecărei cântăriri | PARTIAL-AUTO | LOG |
| MZ05.13 | Monitorizarea completitudinii și punctualității cântăririlor | MISSING-AUTO | există în alt panou: WEIGH |
| MZ05.14 | Monitorizarea greutății vii medii măsurate | MISSING-AUTO | există în alt panou: WEIGH |
| MZ05.15 | Monitorizarea dimensiunii eșantionului cântărit conform protocolului | MISSING-AUTO | există în alt panou: WEIGH |
| MZ05.16 | Monitorizarea variației greutăților atunci când datele permit | MISSING-AUTO | există în alt panou: WEIGH |
| MZ05.17 | Calculul sporului de greutate între cântăriri succesive | MISSING-AUTO | există în alt panou: WEIGH |
| MZ05.18 | Compararea greutăților reale cu referințele Master | MISSING-AUTO | există în alt panou: WEIGH |
| MZ05.19 | Compararea curbelor de creștere între loturi comparabile | MISSING-AUTO | doar context: LOT |
| MZ05.20 | Identificarea întârzierilor de creștere și abaterilor semnificative | PARTIAL-AUTO | INC |
| MZ05.21 | Proiecția greutății la maturitate pe baza datelor disponibile | MISSING-AUTO | există în alt panou: WEIGH, SIM |
| MZ05.22 | Separarea valorilor măsurate de valorile estimate | MISSING-AUTO | – |
| MZ05.23 | Centralizarea recepțiilor nete de furaje pe gospodării și loturi | PARTIAL-AUTO | GOSP, LOT, FEED |
| MZ05.24 | Monitorizarea cantităților cântărite și administrate zilnic | MISSING-AUTO | există în alt panou: WEIGH |
| MZ05.25 | Monitorizarea cantităților aruncate la fiecare curățare a hrănitorilor | PARTIAL-AUTO | FEED |
| MZ05.26 | Monitorizarea cantităților rămase în hrănitori | PARTIAL-AUTO | FEED |
| MZ05.27 | Reconcilierea stocurilor fizice cu mișcările înregistrate | PARTIAL-AUTO | STOCK |
| MZ05.28 | Calculul consumului efectiv pe baza bilanțului cantitativ | MISSING-AUTO | doar context: LOT |
| MZ05.29 | Centralizarea consumului real pe perioade săptămânale de creștere | MISSING-AUTO | – |
| MZ05.30 | Calculul consumului mediu raportat la efectivul real prezent | MISSING-AUTO | doar context: LOT; există în alt panou: ANALYT |
| MZ05.31 | Compararea consumului real cu referințele Master pentru perioada biologică | MISSING-AUTO | – |
| MZ05.32 | Monitorizarea consumului cumulativ până la ziua curentă | MISSING-AUTO | – |
| MZ05.33 | Monitorizarea pierderilor de furaje înregistrate distinct | PARTIAL-AUTO | MORT, FEED |
| MZ05.34 | Calculul indicatorilor de conversie a furajelor conform formulelor Master | PARTIAL-AUTO | FEED |
| MZ05.35 | Compararea randamentelor biologice între loturi comparabile | MISSING-AUTO | doar context: LOT |
| MZ05.36 | Identificarea consumurilor neobișnuite și pierderilor excesive | PARTIAL-AUTO | MORT |
| MZ05.37 | Transmiterea propunerilor de recalibrare a curbelor către nivelul autorizat | PARTIAL-AUTO | DOC |
| MZ05.38 | Acces la versiunea curbelor de referință aplicabile fiecărui lot | MISSING-AUTO | doar context: LOT |
| MZ05.39 | Monitorizarea condițiilor de creștere din zilele 1–21 | MISSING-AUTO | – |
| MZ05.40 | Monitorizarea utilizării infrastructurii interioare și a încălzirii configurate | PARTIAL-AUTO | EQUIP |
| MZ05.41 | Monitorizarea alimentării cu apă și a condițiilor de mediu înregistrate | MISSING-AUTO | – |
| MZ05.42 | Verificarea pregătirii pentru tranziția de la pragul zilei 21 | MISSING-AUTO | – |
| MZ05.43 | Monitorizarea deciziei privind creșterea la interior sau exterior | MISSING-AUTO | – |
| MZ05.44 | Verificarea capacității spațiului extins după pragul zilei 21 | PARTIAL-AUTO | CAP |
| MZ05.45 | Monitorizarea densității raportate la greutatea efectivului | PARTIAL-AUTO | LOT, TARC |
| MZ05.46 | Monitorizarea rotației țarcurilor conform planurilor aprobate | PARTIAL-AUTO | TARC |
| MZ05.47 | Monitorizarea întreținerii așternuturilor și condițiilor de igienă | PARTIAL-AUTO | STOCK |
| MZ05.48 | Monitorizarea schimbărilor de regim determinate de sezon și condițiile locale | MISSING-AUTO | – |
| MZ05.49 | Centralizarea mortalității zilnice pe gospodării și loturi | PARTIAL-AUTO | GOSP, LOT, MORT |
| MZ05.50 | Monitorizarea mortalității cumulative | PARTIAL-AUTO | MORT |
| MZ05.51 | Compararea mortalității între loturi aflate în etape biologice comparabile | PARTIAL-AUTO | LOT, MORT |
| MZ05.52 | Identificarea depășirilor pragurilor de atenționare configurate | MISSING-AUTO | – |
| MZ05.53 | Acces la incidentele și cauzele de mortalitate documentate | PARTIAL-AUTO | MORT, INC, DOC |
| MZ05.54 | Monitorizarea controalelor medico-veterinare programate și efectuate | PARTIAL-AUTO | VET |
| MZ05.55 | Monitorizarea tratamentelor prescrise și documentate | PARTIAL-AUTO | VET, DOC |
| MZ05.56 | Monitorizarea restricțiilor și perioadelor de așteptare aplicabile | MISSING-AUTO | – |
| MZ05.57 | Identificarea loturilor cu restricții operaționale active | MISSING-AUTO | doar context: LOT |
| MZ05.58 | Verificarea completitudinii jurnalelor zilnice de creștere | PARTIAL-AUTO | LOG |
| MZ05.59 | Identificarea neconcordanțelor dintre jurnale, efective și cântăriri | PARTIAL-AUTO | LOT, LOG |
| MZ05.60 | Separarea abaterilor confirmate de situațiile cu date insuficiente | PARTIAL-AUTO | INC |
| MZ05.61 | Compararea performanței biologice între gospodării și teritorii | MISSING-AUTO | doar context: GOSP, TERR |
| MZ05.62 | Identificarea abaterilor izolate și a tendințelor repetitive zonale | PARTIAL-AUTO | INC |
| MZ05.63 | Identificarea gospodăriilor care necesită verificări independente | MISSING-AUTO | doar context: GOSP |
| MZ05.64 | Solicitarea verificărilor și explicațiilor managerilor locali | MISSING-AUTO | doar context: MGR |
| MZ05.65 | Generarea sarcinilor corective în limitele autorității zonale | PARTIAL-AUTO | TASK |
| MZ05.66 | Solicitarea intervențiilor medico-veterinare autorizate | PARTIAL-AUTO | VET, INC, DOC |
| MZ05.67 | Evaluarea impactului operațional asupra capacităților și comenzilor | PARTIAL-AUTO | CAP |
| MZ05.68 | Monitorizarea evoluției loturilor după intervenții | PARTIAL-AUTO | LOT, INC |
| MZ05.69 | Transmiterea situațiilor critice către Admin | MISSING-AUTO | – |
| MZ05.70 | Generarea rapoartelor zonale de producție | MISSING-AUTO | – |
| MZ05.71 | Acces contextual la înregistrările originale ale gospodarilor și managerilor locali | MISSING-AUTO | doar context: GOSP, MGR |
| MZ05.72 | Filtrare pe gospodărie, manager local, lot, sezon și etapă de creștere | PARTIAL-AUTO | GOSP, MGR, LOT, FILTER |
| MZ05.73 | Interogarea analizelor desktop autorizate la cerere | PARTIAL-AUTO | ORD, DOC |
| MZ05.74 | Monitorizarea calității și actualității datelor utilizate în analize | MISSING-AUTO | există în alt panou: ANALYT |
| MZ05.75 | Istoricul indicatorilor, alertelor și intervențiilor | PARTIAL-AUTO | INC, NOTIF |
| MZ05.76 | Rapoarte cantitative și exporturi autorizate | PARTIAL-AUTO | DOC |
| MZ05.77 | Asistent AI contextual pentru analiza producției și conformității | MISSING | Nu există asistent / agent AI în cod. |
| MZ05.78 | Audit complet al accesului, analizelor și deciziilor operaționale | MISSING-AUTO | există în alt panou: AUDIT, ANALYT |
