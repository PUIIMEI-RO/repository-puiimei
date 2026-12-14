# MZ07 — matricea de reconciliere (Manager zonal, pre-clasificare 14.12.2026)

Generat de `scripts/docs/reconciliere.mjs` din `../role-inventory/MZ07.md` (76 funcționalități, text original). Suprafața evaluată: **Manager zonal** — contează doar componentele disponibile acestui rol. Codurile din coloana „Componente” sunt în `CATALOG.md`. `PARTIAL-AUTO` = o componentă atinge funcționalitatea, nu că o acoperă integral.

| Status | Număr |
|---|---:|
| PARTIAL-AUTO (atinsă în cod) | 51 (67%) |
| MISSING-AUTO | 24 |
| MISSING (confirmat) | 1 |
| **Total** | **76** |

## Pe secțiuni

| Secțiune | Funcționalități | Atinse în cod |
|---|---:|---:|
| A. Centralizarea incidentelor zonale | 10 | 9 (90%) |
| B. Evaluarea impactului operațional | 10 | 4 (40%) |
| C. Corelarea incidentelor și identificarea cauzelor comune | 10 | 8 (80%) |
| D. Coordonarea intervențiilor | 12 | 9 (75%) |
| E. Escaladări și decizii | 8 | 6 (75%) |
| F. Monitorizarea remedierii și închiderea incidentelor | 10 | 4 (40%) |
| G. Analiză, prevenție și îmbunătățire | 8 | 4 (50%) |
| H. Integrare, audit și asistență | 8 | 7 (88%) |

## Funcționalități

| ID | Funcționalitate | Status | Componente / motiv |
|---|---|---|---|
| MZ07.01 | Registrul tuturor incidentelor din zona atribuită | PARTIAL-AUTO | TERR, INC |
| MZ07.02 | Centralizarea incidentelor raportate de gospodari | PARTIAL-AUTO | GOSP, INC |
| MZ07.03 | Centralizarea incidentelor raportate de managerii locali | PARTIAL-AUTO | MGR, INC |
| MZ07.04 | Preluarea incidentelor generate automat de platformă | PARTIAL-AUTO | INC |
| MZ07.05 | Preluarea neconformităților constatate în controalele independente | PARTIAL-AUTO | INC |
| MZ07.06 | Raportarea manuală a incidentelor de către managerul zonal | PARTIAL-AUTO | MGR, INC |
| MZ07.07 | Clasificarea incidentelor conform catalogului Master | PARTIAL-AUTO | INC |
| MZ07.08 | Stabilirea gravității conform regulilor aprobate | MISSING-AUTO | – |
| MZ07.09 | Reprezentarea incidentelor pe harta zonei | PARTIAL-AUTO | TERR, INC |
| MZ07.10 | Identificarea incidentelor critice și a celor care necesită intervenție zonală | PARTIAL-AUTO | INC |
| MZ07.11 | Identificarea gospodăriilor, loturilor și țarcurilor afectate | PARTIAL-AUTO | GOSP, LOT, TARC |
| MZ07.12 | Identificarea managerilor locali responsabili | MISSING-AUTO | doar context: MGR |
| MZ07.13 | Determinarea efectivelor afectate și potențial afectate | MISSING-AUTO | doar context: LOT |
| MZ07.14 | Evaluarea impactului asupra capacității operaționale | PARTIAL-AUTO | CAP |
| MZ07.15 | Identificarea comenzilor și livrărilor potențial afectate | MISSING-AUTO | există în alt panou: DELIV |
| MZ07.16 | Identificarea sarcinilor și operațiunilor afectate | PARTIAL-AUTO | TASK |
| MZ07.17 | Identificarea resurselor și echipamentelor indisponibile | PARTIAL-AUTO | EQUIP |
| MZ07.18 | Evaluarea riscului de extindere către alte gospodării | MISSING-AUTO | doar context: GOSP |
| MZ07.19 | Separarea impactului confirmat de impactul potențial estimat | MISSING-AUTO | – |
| MZ07.20 | Actualizarea impactului operațional pe măsură ce apar informații noi | MISSING-AUTO | – |
| MZ07.21 | Identificarea incidentelor similare din gospodării diferite | PARTIAL-AUTO | GOSP, INC |
| MZ07.22 | Corelarea incidentelor cu loturile de furaje | PARTIAL-AUTO | LOT, FEED, INC |
| MZ07.23 | Corelarea incidentelor cu loturile de pui de o zi | PARTIAL-AUTO | LOT, INC |
| MZ07.24 | Corelarea incidentelor cu furnizorii și aprovizionările comune | PARTIAL-AUTO | TERR, SUPPLY, INC |
| MZ07.25 | Corelarea incidentelor cu echipamentele și seriile acestora | PARTIAL-AUTO | INC, EQUIP |
| MZ07.26 | Corelarea incidentelor cu factori de mediu înregistrați | PARTIAL-AUTO | INC |
| MZ07.27 | Identificarea neconformităților repetitive ale procedurilor | PARTIAL-AUTO | INC |
| MZ07.28 | Identificarea tiparelor asociate unor teritorii sau procese | MISSING-AUTO | doar context: TERR |
| MZ07.29 | Gruparea incidentelor asociate într-un dosar comun de investigație | PARTIAL-AUTO | INV, INC, DOC |
| MZ07.30 | Înregistrarea distinctă a cauzelor suspectate și confirmate | MISSING-AUTO | – |
| MZ07.31 | Preluarea incidentelor care necesită coordonare zonală | PARTIAL-AUTO | INC |
| MZ07.32 | Atribuirea responsabililor și termenelor de remediere | MISSING-AUTO | – |
| MZ07.33 | Dispunerea măsurilor corective autorizate | PARTIAL-AUTO | DOC |
| MZ07.34 | Coordonarea intervențiilor între mai multe teritorii | PARTIAL-AUTO | TERR, INC |
| MZ07.35 | Solicitarea intervențiilor medico-veterinare autorizate | PARTIAL-AUTO | VET, INC, DOC |
| MZ07.36 | Solicitarea intervențiilor tehnice și de mentenanță | PARTIAL-AUTO | INC, EQUIP |
| MZ07.37 | Solicitarea aprovizionărilor și resurselor urgente | PARTIAL-AUTO | SUPPLY |
| MZ07.38 | Coordonarea redistribuirii autorizate a resurselor | PARTIAL-AUTO | DOC |
| MZ07.39 | Programarea controalelor independente asociate incidentelor | PARTIAL-AUTO | INC |
| MZ07.40 | Propunerea restricționării temporare a operațiunilor afectate | MISSING-AUTO | – |
| MZ07.41 | Propunerea compensării producției între loturi eligibile | MISSING-AUTO | doar context: LOT; există în alt panou: PAY, GEO |
| MZ07.42 | Înregistrarea intervențiilor directe ale managerului zonal | PARTIAL-AUTO | MGR, INC |
| MZ07.43 | Escaladarea incidentelor către Admin conform regulilor Master | PARTIAL-AUTO | INC |
| MZ07.44 | Notificarea simultană a nivelurilor autorizate în cazul incidentelor critice | PARTIAL-AUTO | INC, DOC, NOTIF |
| MZ07.45 | Monitorizarea incidentelor care așteaptă aprobarea Admin | PARTIAL-AUTO | INC, TASK |
| MZ07.46 | Transmiterea documentației și dovezilor necesare deciziilor | PARTIAL-AUTO | DOC |
| MZ07.47 | Monitorizarea deciziilor și instrucțiunilor primite | MISSING-AUTO | – |
| MZ07.48 | Comunicarea deciziilor către managerii locali responsabili | PARTIAL-AUTO | MGR, NOTIF |
| MZ07.49 | Monitorizarea implementării deciziilor aprobate | MISSING-AUTO | – |
| MZ07.50 | Actualizarea utilizatorilor afectați prin proiecțiile autorizate | PARTIAL-AUTO | DOC, USER |
| MZ07.51 | Monitorizarea live a progresului remedierii | MISSING-AUTO | – |
| MZ07.52 | Monitorizarea timpilor de răspuns și de intervenție | PARTIAL-AUTO | INC |
| MZ07.53 | Identificarea termenelor de remediere depășite | MISSING-AUTO | – |
| MZ07.54 | Acces la dovezile și confirmările remedierilor | MISSING-AUTO | – |
| MZ07.55 | Verificarea independentă a rezultatelor intervențiilor | PARTIAL-AUTO | INC |
| MZ07.56 | Acceptarea sau respingerea justificată a remedierilor | MISSING-AUTO | – |
| MZ07.57 | Solicitarea măsurilor corective suplimentare | MISSING-AUTO | – |
| MZ07.58 | Solicitarea ridicării restricțiilor după confirmarea conformității | MISSING-AUTO | – |
| MZ07.59 | Închiderea incidentului în limitele autorității zonale | PARTIAL-AUTO | INC |
| MZ07.60 | Redeschiderea incidentului dacă problema reapare | PARTIAL-AUTO | INC |
| MZ07.61 | Analiza frecvenței incidentelor pe gospodării și teritorii | PARTIAL-AUTO | GOSP, TERR, INC |
| MZ07.62 | Compararea timpilor de răspuns între managerii locali | MISSING-AUTO | doar context: MGR |
| MZ07.63 | Compararea abaterilor față de obiectivele configurate în Master | PARTIAL-AUTO | INC |
| MZ07.64 | Analiza duratei și recurenței incidentelor | PARTIAL-AUTO | INC |
| MZ07.65 | Analiza cauzelor confirmate ale incidentelor | PARTIAL-AUTO | INC |
| MZ07.66 | Identificarea măsurilor preventive posibile | MISSING-AUTO | – |
| MZ07.67 | Monitorizarea eficienței măsurilor preventive implementate | MISSING-AUTO | – |
| MZ07.68 | Transmiterea propunerilor de îmbunătățire structurală către Admin și Master | MISSING-AUTO | – |
| MZ07.69 | Cronologia completă a evenimentelor și intervențiilor | PARTIAL-AUTO | INC |
| MZ07.70 | Acces contextual la înregistrările originale asociate incidentelor | PARTIAL-AUTO | INC |
| MZ07.71 | Filtrare pe gospodărie, manager local, lot, categorie, gravitate și stare | PARTIAL-AUTO | GOSP, MGR, LOT, FILTER |
| MZ07.72 | Interogarea analizelor desktop autorizate la cerere | PARTIAL-AUTO | ORD, DOC |
| MZ07.73 | Rapoarte zonale și exporturi operaționale autorizate | PARTIAL-AUTO | DOC |
| MZ07.74 | Asistent AI contextual pentru investigare, proceduri și escaladare | MISSING | Nu există asistent / agent AI în cod. |
| MZ07.75 | Audit complet al constatărilor, intervențiilor și aprobărilor | PARTIAL-AUTO | INC, TASK |
| MZ07.76 | Păstrarea istoricului incidentelor și a relațiilor dintre acestea | PARTIAL-AUTO | INC |
