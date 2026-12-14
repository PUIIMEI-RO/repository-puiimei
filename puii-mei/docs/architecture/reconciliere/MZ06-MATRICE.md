# MZ06 — matricea de reconciliere (Manager zonal, pre-clasificare 14.12.2026)

Generat de `scripts/docs/reconciliere.mjs` din `../role-inventory/MZ06.md` (66 funcționalități, text original). Suprafața evaluată: **Manager zonal** — contează doar componentele disponibile acestui rol. Codurile din coloana „Componente” sunt în `CATALOG.md`. `PARTIAL-AUTO` = o componentă atinge funcționalitatea, nu că o acoperă integral.

| Status | Număr |
|---|---:|
| PARTIAL-AUTO (atinsă în cod) | 42 (64%) |
| MISSING-AUTO | 23 |
| MISSING (confirmat) | 1 |
| **Total** | **66** |

## Pe secțiuni

| Secțiune | Funcționalități | Atinse în cod |
|---|---:|---:|
| A. Centralizarea sarcinilor zonale | 10 | 9 (90%) |
| B. Planificare și coordonare | 12 | 5 (42%) |
| C. Monitorizarea executării | 12 | 7 (58%) |
| D. Intervenții și măsuri corective | 12 | 8 (67%) |
| E. Analiza performanței operaționale | 10 | 4 (40%) |
| F. Comunicare, integrare și audit | 10 | 9 (90%) |

## Funcționalități

| ID | Funcționalitate | Status | Componente / motiv |
|---|---|---|---|
| MZ06.01 | Registrul tuturor sarcinilor operaționale din zona atribuită | PARTIAL-AUTO | TERR, TASK |
| MZ06.02 | Centralizarea sarcinilor proprii ale managerului zonal | PARTIAL-AUTO | MGR, TASK |
| MZ06.03 | Centralizarea sarcinilor managerilor locali | PARTIAL-AUTO | MGR, TASK |
| MZ06.04 | Monitorizarea sarcinilor gospodarilor prin proiecțiile autorizate | PARTIAL-AUTO | GOSP, TASK, DOC |
| MZ06.05 | Calendarul integrat zilnic, săptămânal și lunar | MISSING-AUTO | – |
| MZ06.06 | Distribuția sarcinilor pe teritorii și gospodării | PARTIAL-AUTO | GOSP, TERR, DELIV, TASK |
| MZ06.07 | Reprezentarea stării sarcinilor pe hartă | PARTIAL-AUTO | TASK |
| MZ06.08 | Centralizarea sarcinilor recurente generate automat | PARTIAL-AUTO | TASK |
| MZ06.09 | Centralizarea sarcinilor dependente de etapele ciclului de creștere | PARTIAL-AUTO | LOT, TASK |
| MZ06.10 | Centralizarea sarcinilor rezultate din incidente și controale | PARTIAL-AUTO | INC, TASK |
| MZ06.11 | Crearea sarcinilor proprii ale managerului zonal | PARTIAL-AUTO | MGR, TASK |
| MZ06.12 | Crearea sarcinilor pentru managerii locali în limitele autorității | PARTIAL-AUTO | MGR, TASK |
| MZ06.13 | Atribuirea responsabililor și termenelor | MISSING-AUTO | – |
| MZ06.14 | Stabilirea priorităților conform regulilor Master | MISSING-AUTO | – |
| MZ06.15 | Atașarea instrucțiunilor, documentelor și dovezilor | PARTIAL-AUTO | DOC |
| MZ06.16 | Stabilirea dependențelor între sarcini | PARTIAL-AUTO | TASK |
| MZ06.17 | Coordonarea sarcinilor care implică mai multe teritorii | PARTIAL-AUTO | TERR, TASK |
| MZ06.18 | Identificarea conflictelor de calendar | MISSING-AUTO | – |
| MZ06.19 | Identificarea suprasolicitării managerilor locali | MISSING-AUTO | doar context: MGR |
| MZ06.20 | Coordonarea sprijinului operațional între teritorii | MISSING-AUTO | doar context: TERR |
| MZ06.21 | Propunerea delegării temporare a responsabilităților | MISSING-AUTO | – |
| MZ06.22 | Reprogramarea justificată în limitele autorității zonale | MISSING-AUTO | – |
| MZ06.23 | Monitorizarea live a stării sarcinilor | PARTIAL-AUTO | TASK |
| MZ06.24 | Monitorizarea termenelor de executare | MISSING-AUTO | – |
| MZ06.25 | Acces la dovezile și confirmările de executare | MISSING-AUTO | – |
| MZ06.26 | Preluarea confirmărilor din jurnalele zilnice fără duplicarea datelor | PARTIAL-AUTO | LOG |
| MZ06.27 | Verificarea confirmărilor GNSS pentru activitățile care le necesită | MISSING-AUTO | – |
| MZ06.28 | Identificarea automată a sarcinilor întârziate | PARTIAL-AUTO | TASK |
| MZ06.29 | Identificarea sarcinilor declarate finalizate fără dovezile obligatorii | PARTIAL-AUTO | TASK |
| MZ06.30 | Solicitarea completării dovezilor | PARTIAL-AUTO | MORT |
| MZ06.31 | Solicitarea explicațiilor privind întârzierile | MISSING-AUTO | – |
| MZ06.32 | Verificarea independentă a executării sarcinilor selectate | PARTIAL-AUTO | TASK |
| MZ06.33 | Acceptarea sau respingerea justificată a executării în limitele autorității | MISSING-AUTO | – |
| MZ06.34 | Monitorizarea sarcinilor reprogramate și a justificărilor | PARTIAL-AUTO | TASK |
| MZ06.35 | Identificarea situațiilor care necesită intervenție zonală | PARTIAL-AUTO | INC |
| MZ06.36 | Înregistrarea intervențiilor proprii ale managerului zonal | PARTIAL-AUTO | MGR, INC |
| MZ06.37 | Generarea sarcinilor corective din constatările zonale | PARTIAL-AUTO | TASK |
| MZ06.38 | Generarea sarcinilor corective din controalele independente | PARTIAL-AUTO | TASK |
| MZ06.39 | Coordonarea intervențiilor care depășesc un singur teritoriu | PARTIAL-AUTO | TERR, INC |
| MZ06.40 | Solicitarea resurselor suplimentare necesare intervenției | PARTIAL-AUTO | INC |
| MZ06.41 | Solicitarea intervențiilor tehnice sau medico-veterinare autorizate | PARTIAL-AUTO | VET, INC, DOC |
| MZ06.42 | Monitorizarea implementării măsurilor corective | MISSING-AUTO | – |
| MZ06.43 | Verificarea independentă a dovezilor de remediere | MISSING-AUTO | – |
| MZ06.44 | Confirmarea finalizării măsurilor corective în limitele autorității | MISSING-AUTO | – |
| MZ06.45 | Escaladarea intervențiilor nesoluționate către Admin | PARTIAL-AUTO | INC |
| MZ06.46 | Monitorizarea implementării deciziilor Admin | MISSING-AUTO | – |
| MZ06.47 | Calculul procentului de sarcini finalizate din totalul aplicabil | PARTIAL-AUTO | TASK |
| MZ06.48 | Calculul procentului de sarcini executate la timp | PARTIAL-AUTO | TASK |
| MZ06.49 | Calculul abaterilor față de obiectivele configurate în Master | PARTIAL-AUTO | INC |
| MZ06.50 | Compararea performanței între teritorii comparabile | MISSING-AUTO | doar context: TERR |
| MZ06.51 | Monitorizarea timpilor de răspuns și de executare | MISSING-AUTO | – |
| MZ06.52 | Identificarea cauzelor recurente ale întârzierilor | MISSING-AUTO | – |
| MZ06.53 | Analiza volumului de activitate pe manager local | MISSING-AUTO | doar context: MGR; există în alt panou: ANALYT |
| MZ06.54 | Identificarea blocajelor dintre sarcinile dependente | PARTIAL-AUTO | TASK |
| MZ06.55 | Transmiterea indicatorilor relevanți către evaluarea managerială MZ02 | MISSING-AUTO | doar context: MGR; există în alt panou: ANALYT |
| MZ06.56 | Propunerea îmbunătățirilor de procedură către Admin și Master | MISSING-AUTO | – |
| MZ06.57 | Notificarea managerilor locali privind sarcinile atribuite | PARTIAL-AUTO | MGR, TASK, NOTIF |
| MZ06.58 | Notificarea întârzierilor și blocajelor relevante | PARTIAL-AUTO | NOTIF |
| MZ06.59 | Comunicarea contextuală privind fiecare sarcină sau intervenție | PARTIAL-AUTO | INC, TASK, NOTIF |
| MZ06.60 | Acces direct la gospodăriile, loturile și incidentele asociate | PARTIAL-AUTO | GOSP, LOT, INC |
| MZ06.61 | Istoricul sarcinilor, dispozițiilor și modificărilor | PARTIAL-AUTO | TARC, TASK |
| MZ06.62 | Filtrare pe manager local, gospodărie, responsabil, prioritate și stare | PARTIAL-AUTO | GOSP, MGR, FILTER |
| MZ06.63 | Interogarea analizelor desktop autorizate la cerere | PARTIAL-AUTO | ORD, DOC |
| MZ06.64 | Rapoarte operaționale zonale și exporturi autorizate | PARTIAL-AUTO | DOC |
| MZ06.65 | Asistent AI contextual pentru coordonarea sarcinilor și intervențiilor | MISSING | Nu există asistent / agent AI în cod. |
| MZ06.66 | Audit complet al atribuțiilor, confirmărilor și aprobărilor | PARTIAL-AUTO | TASK |
