# MZ02 — matricea de reconciliere (Manager zonal, pre-clasificare 14.12.2026)

Generat de `scripts/docs/reconciliere.mjs` din `../role-inventory/MZ02.md` (58 funcționalități, text original). Suprafața evaluată: **Manager zonal** — contează doar componentele disponibile acestui rol. Codurile din coloana „Componente” sunt în `CATALOG.md`. `PARTIAL-AUTO` = o componentă atinge funcționalitatea, nu că o acoperă integral.

| Status | Număr |
|---|---:|
| PARTIAL-AUTO (atinsă în cod) | 17 (29%) |
| MISSING-AUTO | 39 |
| MISSING (confirmat) | 2 |
| **Total** | **58** |

## Pe secțiuni

| Secțiune | Funcționalități | Atinse în cod |
|---|---:|---:|
| A. Evidența managerilor locali | 10 | 3 (30%) |
| B. Înrolare și organizarea echipei | 10 | 2 (20%) |
| C. Coordonarea activității | 12 | 2 (17%) |
| D. Verificarea și evaluarea performanței | 12 | 4 (33%) |
| E. Măsuri corective și sprijin operațional | 8 | 1 (13%) |
| F. Integrare, audit și asistență | 6 | 5 (83%) |

## Funcționalități

| ID | Funcționalitate | Status | Componente / motiv |
|---|---|---|---|
| MZ02.01 | Registrul managerilor locali din subordine | MISSING-AUTO | doar context: MGR |
| MZ02.02 | Fișa profesională individuală a fiecărui manager local | MISSING-AUTO | doar context: MGR |
| MZ02.03 | Datele de identificare și contact profesionale autorizate | PARTIAL-AUTO | DOC |
| MZ02.04 | Situația activării și disponibilității managerilor locali | MISSING-AUTO | doar context: MGR |
| MZ02.05 | Acces la atribuțiile și responsabilitățile operaționale | MISSING-AUTO | – |
| MZ02.06 | Acces la teritoriul atribuit fiecărui manager local | MISSING-AUTO | doar context: MGR, TERR |
| MZ02.07 | Lista gospodăriilor repartizate fiecărui manager local | MISSING-AUTO | doar context: GOSP, MGR; există în alt panou: ALLOC |
| MZ02.08 | Situația capacităților și efectivelor gestionate | PARTIAL-AUTO | LOT, CAP |
| MZ02.09 | Identificarea teritoriilor insuficient acoperite | MISSING-AUTO | doar context: TERR |
| MZ02.10 | Istoricul repartizărilor și modificărilor autorizate | PARTIAL-AUTO | DOC |
| MZ02.11 | Propunerea unor noi manageri locali | MISSING-AUTO | doar context: MGR |
| MZ02.12 | Înregistrarea datelor profesionale ale candidaților | MISSING-AUTO | – |
| MZ02.13 | Verificarea documentației profesionale în limitele VAMA | PARTIAL-AUTO | DOC |
| MZ02.14 | Evaluarea pregătirii operaționale a candidaților | MISSING-AUTO | – |
| MZ02.15 | Monitorizarea procesului de instruire | MISSING-AUTO | – |
| MZ02.16 | Propunerea teritoriului de responsabilitate | MISSING-AUTO | doar context: TERR |
| MZ02.17 | Transmiterea raportului de evaluare către Admin | MISSING-AUTO | există în alt panou: ANALYT |
| MZ02.18 | Monitorizarea solicitărilor de activare | MISSING-AUTO | – |
| MZ02.19 | Propunerea redistribuirii responsabilităților și teritoriilor | MISSING-AUTO | doar context: TERR |
| MZ02.20 | Propunerea suspendării, reactivării sau înlocuirii managerilor locali | PARTIAL-AUTO | MGR, USER |
| MZ02.21 | Calendarul integrat al managerilor locali | MISSING-AUTO | doar context: MGR |
| MZ02.22 | Monitorizarea sarcinilor proprii ale fiecărui manager local | PARTIAL-AUTO | MGR, TASK |
| MZ02.23 | Atribuirea sarcinilor suplimentare autorizate | PARTIAL-AUTO | TASK, DOC |
| MZ02.24 | Coordonarea activităților care implică mai multe teritorii | MISSING-AUTO | doar context: TERR |
| MZ02.25 | Stabilirea priorităților operaționale conform regulilor Master | MISSING-AUTO | – |
| MZ02.26 | Coordonarea vizitelor și inspecțiilor în gospodării | MISSING-AUTO | doar context: GOSP |
| MZ02.27 | Monitorizarea confirmărilor GNSS asociate vizitelor obligatorii | MISSING-AUTO | – |
| MZ02.28 | Monitorizarea disponibilității managerilor locali | MISSING-AUTO | doar context: MGR |
| MZ02.29 | Propunerea delegării temporare a responsabilităților | MISSING-AUTO | – |
| MZ02.30 | Identificarea suprasolicitării managerilor locali | MISSING-AUTO | doar context: MGR |
| MZ02.31 | Monitorizarea actualizării platformei și completitudinii datelor | MISSING-AUTO | – |
| MZ02.32 | Verificarea respectării procedurilor operaționale | MISSING-AUTO | – |
| MZ02.33 | Acces la indicatorii operaționali individuali ai managerilor locali | MISSING | Nu există asistent / agent AI în cod. |
| MZ02.34 | Compararea rezultatelor între teritorii comparabile | MISSING-AUTO | doar context: TERR |
| MZ02.35 | Evaluarea punctualității executării sarcinilor | PARTIAL-AUTO | TASK |
| MZ02.36 | Evaluarea calității și completitudinii documentației | PARTIAL-AUTO | DOC |
| MZ02.37 | Evaluarea monitorizării gospodăriilor atribuite | MISSING-AUTO | doar context: GOSP |
| MZ02.38 | Evaluarea intervențiilor și gestionării incidentelor | PARTIAL-AUTO | INC |
| MZ02.39 | Identificarea diferențelor dintre situația raportată și cea constatată | MISSING-AUTO | există în alt panou: ANALYT |
| MZ02.40 | Înregistrarea observațiilor și dovezilor verificărilor | MISSING-AUTO | – |
| MZ02.41 | Generarea evaluărilor profesionale periodice | MISSING-AUTO | – |
| MZ02.42 | Comunicarea evaluării către managerul local | PARTIAL-AUTO | MGR, NOTIF |
| MZ02.43 | Acces la răspunsul managerului local privind evaluarea | MISSING-AUTO | doar context: MGR |
| MZ02.44 | Transmiterea evaluării profesionale către Admin | MISSING-AUTO | – |
| MZ02.45 | Dispunerea măsurilor corective în limitele autorității zonale | MISSING-AUTO | – |
| MZ02.46 | Atribuirea responsabililor și termenelor de remediere | MISSING-AUTO | – |
| MZ02.47 | Monitorizarea implementării măsurilor corective | MISSING-AUTO | – |
| MZ02.48 | Verificarea dovezilor de remediere | MISSING-AUTO | – |
| MZ02.49 | Confirmarea sau respingerea justificată a remedierii | MISSING-AUTO | – |
| MZ02.50 | Programarea controalelor independente suplimentare | MISSING-AUTO | – |
| MZ02.51 | Identificarea nevoilor de instruire profesională | MISSING-AUTO | – |
| MZ02.52 | Escaladarea neconformităților persistente către Admin | PARTIAL-AUTO | INC |
| MZ02.53 | Acces contextual la proiecțiile operaționale autorizate ale managerilor locali | PARTIAL-AUTO | MGR, DOC |
| MZ02.54 | Comunicare individuală și de grup cu managerii locali | PARTIAL-AUTO | MGR, NOTIF |
| MZ02.55 | Istoricul dispozițiilor, evaluărilor și intervențiilor | PARTIAL-AUTO | TARC, INC |
| MZ02.56 | Filtrare pe manager local, teritoriu, perioadă și stare | PARTIAL-AUTO | MGR, TERR, FILTER |
| MZ02.57 | Rapoarte și exporturi operaționale autorizate | PARTIAL-AUTO | DOC |
| MZ02.58 | Asistent AI contextual pentru coordonarea și evaluarea echipei | MISSING | Nu există asistent / agent AI în cod. |
