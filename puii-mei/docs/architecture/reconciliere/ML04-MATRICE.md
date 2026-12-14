# ML04 — matricea de reconciliere (Manager local, pre-clasificare 14.12.2026)

Generat de `scripts/docs/reconciliere.mjs` din `../role-inventory/ML04.md` (36 funcționalități, text original). Suprafața evaluată: **Manager local** — contează doar componentele disponibile acestui rol. Codurile din coloana „Componente” sunt în `CATALOG.md`. `PARTIAL-AUTO` = o componentă atinge funcționalitatea, nu că o acoperă integral.

| Status | Număr |
|---|---:|
| PARTIAL-AUTO (atinsă în cod) | 14 (39%) |
| MISSING-AUTO | 21 |
| MISSING (confirmat) | 1 |
| **Total** | **36** |

## Pe secțiuni

| Secțiune | Funcționalități | Atinse în cod |
|---|---:|---:|
| Monitorizarea producției | 6 | 2 (33%) |
| Planificare și capacitate | 7 | 2 (29%) |
| Deschiderea unui ciclu | 6 | 3 (50%) |
| Monitorizarea creșterii | 7 | 5 (71%) |
| Finalizarea ciclului | 6 | 1 (17%) |
| Control și trasabilitate | 4 | 1 (25%) |

## Funcționalități

| ID | Funcționalitate | Status | Componente / motiv |
|---|---|---|---|
| ML04.01 | Centralizarea tuturor loturilor din teritoriul atribuit | MISSING-AUTO | doar context: TERR, LOT |
| ML04.02 | Efective inițiale, actuale, comandate și alocate | MISSING-AUTO | doar context: LOT, ORD; există în alt panou: ALLOC |
| ML04.03 | Countdown individual pentru fiecare ciclu de 70 de zile | MISSING-AUTO | doar context: LOT |
| ML04.04 | Monitorizarea producției de vară și de iarnă | MISSING-AUTO | – |
| ML04.05 | Situația ocupării țarcurilor | PARTIAL-AUTO | TARC |
| ML04.06 | Monitorizarea densității maxime aprobate | PARTIAL-AUTO | TARC |
| ML04.07 | Calendarul centralizat al ciclurilor de producție | MISSING-AUTO | doar context: LOT |
| ML04.08 | Planificarea propusă a loturilor viitoare | MISSING-AUTO | doar context: LOT |
| ML04.09 | Capacitatea fizică, disponibilă, rezervată și angajată | PARTIAL-AUTO | CAP |
| ML04.10 | Identificarea suprapunerilor și blocajelor de capacitate | PARTIAL-AUTO | CAP |
| ML04.11 | Estimarea producției viitoare în kg | MISSING-AUTO | – |
| ML04.12 | Corelarea producției cu precomenzile confirmate | MISSING-AUTO | – |
| ML04.13 | Propunerea decalării loturilor cu justificare | MISSING-AUTO | doar context: LOT |
| ML04.14 | Verificarea disponibilității țarcului | PARTIAL-AUTO | TARC |
| ML04.15 | Checklist de pregătire înaintea populării | MISSING-AUTO | – |
| ML04.16 | Confirmarea disponibilității puilor de o zi | MISSING-AUTO | – |
| ML04.17 | Confirmarea disponibilității furajelor și echipamentelor | PARTIAL-AUTO | FEED, EQUIP |
| ML04.18 | Verificarea condițiilor și documentelor necesare | PARTIAL-AUTO | DOC |
| ML04.19 | Solicitarea autorizării începerii ciclului | MISSING-AUTO | doar context: LOT |
| ML04.20 | Acces la jurnalele zilnice ale gospodarilor | PARTIAL-AUTO | GOSP, LOG |
| ML04.21 | Verificarea rotației celor 14 poziții pentru loturile de vară | PARTIAL-AUTO | LOT, TARC |
| ML04.22 | Monitorizarea așternutului pentru loturile de iarnă | PARTIAL-AUTO | LOT, STOCK |
| ML04.23 | Monitorizarea consumului de furaje | PARTIAL-AUTO | FEED |
| ML04.24 | Monitorizarea cântăririlor și evoluției greutății | MISSING-AUTO | există în alt panou: WEIGH |
| ML04.25 | Monitorizarea mortalității și a efectului asupra alocărilor | PARTIAL-AUTO | MORT |
| ML04.26 | Compararea rezultatelor reale cu estimările | MISSING-AUTO | – |
| ML04.27 | Identificarea loturilor apropiate de maturitate | MISSING-AUTO | doar context: LOT |
| ML04.28 | Verificarea pregătirii pentru sacrificare | MISSING-AUTO | există în alt panou: SLAUGHTER |
| ML04.29 | Monitorizarea deficitului sau excedentului de producție | MISSING-AUTO | – |
| ML04.30 | Propunerea compensării între loturi eligibile | MISSING-AUTO | doar context: LOT; există în alt panou: PAY, GEO |
| ML04.31 | Confirmarea finalizării fizice a lotului | MISSING-AUTO | doar context: LOT |
| ML04.32 | Verificarea pregătirii țarcului pentru următorul ciclu | PARTIAL-AUTO | LOT, TARC |
| ML04.33 | Istoricul complet al ciclurilor de producție | MISSING-AUTO | doar context: LOT |
| ML04.34 | Solicitarea rectificării înregistrărilor eronate | MISSING-AUTO | – |
| ML04.35 | Filtrare, comparații și exporturi autorizate | PARTIAL-AUTO | DOC, FILTER |
| ML04.36 | Asistent AI contextual pentru managementul producției | MISSING | Nu există asistent / agent AI în cod. |
