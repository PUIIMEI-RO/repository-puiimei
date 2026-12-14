# MZ10 — matricea de reconciliere (Manager zonal, pre-clasificare 14.12.2026)

Generat de `scripts/docs/reconciliere.mjs` din `../role-inventory/MZ10.md` (106 funcționalități, text original). Suprafața evaluată: **Manager zonal** — contează doar componentele disponibile acestui rol. Codurile din coloana „Componente” sunt în `CATALOG.md`. `PARTIAL-AUTO` = o componentă atinge funcționalitatea, nu că o acoperă integral.

| Status | Număr |
|---|---:|
| PARTIAL-AUTO (atinsă în cod) | 31 (29%) |
| MISSING-AUTO | 70 |
| MISSING (confirmat) | 5 |
| **Total** | **106** |

## Pe secțiuni

| Secțiune | Funcționalități | Atinse în cod |
|---|---:|---:|
| A. Analize generale ale zonei | 10 | 2 (20%) |
| B. Analize biologice și de producție | 12 | 4 (33%) |
| C. Analiza gospodăriilor și capacităților | 10 | 7 (70%) |
| D. Evaluarea performanței managerilor locali | 12 | 3 (25%) |
| E. Conformitate și incidente | 10 | 4 (40%) |
| F. Resurse, aprovizionare și servicii contractate | 10 | 5 (50%) |
| G. Sacrificare, comenzi și livrări | 10 | 2 (20%) |
| H. Calitatea datelor și metodologia analizelor | 10 | 1 (10%) |
| I. Instrumente de analiză și reprezentare grafică | 10 | 3 (30%) |
| J. Raportare, ICA, VAMA și asistență AI | 12 | 0 (0%) |

## Funcționalități

| ID | Funcționalitate | Status | Componente / motiv |
|---|---|---|---|
| MZ10.01 | Dashboard analitic zonal pentru desktop | MISSING-AUTO | doar context: DASH |
| MZ10.02 | Centralizarea indicatorilor operaționali ai zonei | MISSING | Nu există asistent / agent AI în cod. |
| MZ10.03 | Analiza evoluției zilnice, săptămânale, lunare și anuale | MISSING-AUTO | există în alt panou: ANALYT |
| MZ10.04 | Compararea rezultatelor între perioade echivalente | MISSING-AUTO | – |
| MZ10.05 | Analiza dezvoltării numărului de gospodării active | MISSING-AUTO | doar context: GOSP; există în alt panou: ANALYT |
| MZ10.06 | Analiza evoluției efectivelor și loturilor | MISSING-AUTO | doar context: LOT; există în alt panou: ANALYT |
| MZ10.07 | Analiza cantităților fizice produse și livrate | MISSING-AUTO | există în alt panou: ANALYT |
| MZ10.08 | Analiza capacității aprobate și operaționale | PARTIAL-AUTO | CAP |
| MZ10.09 | Analiza utilizării capacității disponibile | PARTIAL-AUTO | CAP |
| MZ10.10 | Identificarea tendințelor operaționale zonale | MISSING-AUTO | – |
| MZ10.11 | Compararea curbelor de creștere între loturi comparabile | MISSING-AUTO | doar context: LOT |
| MZ10.12 | Analiza greutăților vii medii măsurate | MISSING-AUTO | există în alt panou: WEIGH, ANALYT |
| MZ10.13 | Analiza sporurilor de greutate între perioade | MISSING-AUTO | există în alt panou: WEIGH, ANALYT |
| MZ10.14 | Analiza consumurilor reale de furaje | PARTIAL-AUTO | FEED |
| MZ10.15 | Analiza consumurilor medii raportate la efectivul real | MISSING-AUTO | doar context: LOT; există în alt panou: ANALYT |
| MZ10.16 | Analiza randamentelor biologice conform formulelor Master | MISSING-AUTO | există în alt panou: ANALYT |
| MZ10.17 | Analiza mortalității pe etape de creștere | PARTIAL-AUTO | MORT |
| MZ10.18 | Analiza pierderilor fizice de furaje | PARTIAL-AUTO | MORT, FEED |
| MZ10.19 | Analiza randamentelor reale de sacrificare | MISSING-AUTO | există în alt panou: SLAUGHTER, ANALYT |
| MZ10.20 | Compararea rezultatelor finale cu estimările inițiale | MISSING-AUTO | – |
| MZ10.21 | Compararea ciclurilor de vară și iarnă | MISSING-AUTO | doar context: LOT |
| MZ10.22 | Identificarea abaterilor biologice repetitive | PARTIAL-AUTO | INC |
| MZ10.23 | Compararea gospodăriilor cu caracteristici operaționale echivalente | MISSING-AUTO | doar context: GOSP |
| MZ10.24 | Analiza gradului de utilizare a capacităților pe gospodărie | PARTIAL-AUTO | GOSP, CAP |
| MZ10.25 | Analiza evoluției capacităților pe teritorii | PARTIAL-AUTO | TERR, CAP |
| MZ10.26 | Analiza duratei procesului de înrolare și activare | PARTIAL-AUTO | ENROL |
| MZ10.27 | Analiza blocajelor privind dezvoltarea gospodăriilor | MISSING-AUTO | doar context: GOSP; există în alt panou: ANALYT, READY |
| MZ10.28 | Analiza disponibilității infrastructurii și echipamentelor | PARTIAL-AUTO | EQUIP |
| MZ10.29 | Identificarea gospodăriilor cu abateri operaționale multiple | PARTIAL-AUTO | GOSP, INC |
| MZ10.30 | Analiza eficienței măsurilor corective aplicate | MISSING-AUTO | există în alt panou: ANALYT |
| MZ10.31 | Identificarea necesarului fizic de dezvoltare a capacității | PARTIAL-AUTO | CAP |
| MZ10.32 | Monitorizarea evoluției gospodăriilor după intervenții | PARTIAL-AUTO | GOSP, INC |
| MZ10.33 | Centralizarea indicatorilor profesionali ai managerilor locali | MISSING | Nu există asistent / agent AI în cod. |
| MZ10.34 | Compararea punctualității executării sarcinilor | PARTIAL-AUTO | TASK |
| MZ10.35 | Compararea completitudinii și actualității datelor introduse | MISSING-AUTO | – |
| MZ10.36 | Analiza frecvenței și rezultatelor vizitelor în teren | MISSING-AUTO | există în alt panou: ANALYT |
| MZ10.37 | Analiza timpilor de răspuns și de remediere a incidentelor | PARTIAL-AUTO | INC |
| MZ10.38 | Analiza volumului și complexității activității pe manager local | MISSING-AUTO | doar context: MGR; există în alt panou: ANALYT |
| MZ10.39 | Normalizarea comparațiilor după volumul responsabilităților | MISSING-AUTO | – |
| MZ10.40 | Analiza rezultatelor controalelor independente | MISSING-AUTO | există în alt panou: ANALYT |
| MZ10.41 | Identificarea necesarului de sprijin și instruire | MISSING-AUTO | – |
| MZ10.42 | Utilizarea criteriilor și ponderilor aprobate exclusiv în Master | MISSING-AUTO | – |
| MZ10.43 | Generarea evaluărilor fundamentate pe date verificabile | MISSING-AUTO | – |
| MZ10.44 | Transmiterea rezultatelor către dosarele profesionale MZ02 | PARTIAL-AUTO | DOC |
| MZ10.45 | Analiza frecvenței neconformităților pe categorii | PARTIAL-AUTO | INC |
| MZ10.46 | Analiza gravității incidentelor | PARTIAL-AUTO | INC |
| MZ10.47 | Analiza recurenței incidentelor și cauzelor confirmate | PARTIAL-AUTO | INC |
| MZ10.48 | Analiza duratei de remediere pe categorii | MISSING-AUTO | există în alt panou: ANALYT |
| MZ10.49 | Compararea timpilor de intervenție între teritorii | PARTIAL-AUTO | TERR, INC |
| MZ10.50 | Analiza eficienței măsurilor preventive | MISSING-AUTO | există în alt panou: ANALYT |
| MZ10.51 | Identificarea tiparelor sistemice între gospodării | MISSING-AUTO | doar context: GOSP |
| MZ10.52 | Analiza rezultatelor controalelor zonale succesive | MISSING-AUTO | există în alt panou: ANALYT |
| MZ10.53 | Generarea matricei de conformitate operațională | MISSING-AUTO | – |
| MZ10.54 | Identificarea priorităților pentru controalele independente | MISSING-AUTO | – |
| MZ10.55 | Analiza diferențelor dintre consumurile estimate și cele reale | MISSING-AUTO | există în alt panou: ANALYT |
| MZ10.56 | Analiza punctualității aprovizionărilor | PARTIAL-AUTO | SUPPLY |
| MZ10.57 | Analiza frecvenței deficitelor individuale de resurse | MISSING-AUTO | există în alt panou: ANALYT |
| MZ10.58 | Analiza gradului de utilizare fizică a depozitelor temporare contractate | PARTIAL-AUTO | DEPOT |
| MZ10.59 | Analiza cantitativă a distribuției prin depozitele temporare | PARTIAL-AUTO | DEPOT |
| MZ10.60 | Monitorizarea frecvenței contractărilor bilaterale excepționale între gospodării | MISSING-AUTO | doar context: GOSP; există în alt panou: CONTR |
| MZ10.61 | Analiza disponibilității echipamentelor și duratei indisponibilității | PARTIAL-AUTO | EQUIP |
| MZ10.62 | Analiza disponibilității prestatorilor contractați | MISSING-AUTO | există în alt panou: CONTR, ANALYT |
| MZ10.63 | Analiza îndeplinirii obligațiilor operaționale ale prestatorilor autorizați | PARTIAL-AUTO | DOC |
| MZ10.64 | Identificarea blocajelor logistice repetitive | MISSING-AUTO | există în alt panou: READY |
| MZ10.65 | Analiza volumelor fizice de producție finală | MISSING-AUTO | există în alt panou: ANALYT |
| MZ10.66 | Analiza diferențelor dintre producția programată și cea realizată | MISSING-AUTO | există în alt panou: ANALYT |
| MZ10.67 | Analiza procentului de comenzi onorate integral | MISSING-AUTO | există în alt panou: ANALYT |
| MZ10.68 | Analiza comenzilor cu livrare parțială sau neconfirmată | MISSING-AUTO | există în alt panou: DELIV, ANALYT |
| MZ10.69 | Analiza punctualității sacrificărilor | MISSING-AUTO | există în alt panou: SLAUGHTER, ANALYT |
| MZ10.70 | Analiza punctualității transportului și livrărilor | MISSING-AUTO | există în alt panou: DELIV, ANALYT |
| MZ10.71 | Analiza incidentelor logistice și a cauzelor acestora | PARTIAL-AUTO | INC |
| MZ10.72 | Analiza completitudinii trasabilității individuale a produselor | MISSING-AUTO | există în alt panou: TRACE, ANALYT |
| MZ10.73 | Analiza conformității circuitului celor trei coduri QR | PARTIAL-AUTO | TARC |
| MZ10.74 | Analiza eficienței operaționale a curselor de transport | MISSING-AUTO | există în alt panou: DELIV, ANALYT |
| MZ10.75 | Monitorizarea completitudinii înregistrărilor sursă | MISSING-AUTO | – |
| MZ10.76 | Separarea datelor măsurate, calculate și estimate | MISSING-AUTO | – |
| MZ10.77 | Identificarea datelor incomplete sau nereconciliate | MISSING-AUTO | – |
| MZ10.78 | Excluderea justificată a datelor neeligibile din comparații | MISSING-AUTO | există în alt panou: GEO |
| MZ10.79 | Compararea loturilor după aceeași zi și etapă biologică | MISSING-AUTO | doar context: LOT |
| MZ10.80 | Normalizarea indicatorilor după efective și perioade comparabile | MISSING-AUTO | doar context: LOT; există în alt panou: ANALYT |
| MZ10.81 | Identificarea versiunilor referințelor Master utilizate | MISSING-AUTO | – |
| MZ10.82 | Acces la formulele operaționale autorizate ale indicatorilor | PARTIAL-AUTO | DOC |
| MZ10.83 | Acces direct la înregistrările originale din care rezultă indicatorii | MISSING-AUTO | există în alt panou: ANALYT |
| MZ10.84 | Indicarea limitărilor și calității datelor pentru fiecare analiză | MISSING-AUTO | există în alt panou: ANALYT |
| MZ10.85 | Filtrare pe manager local, gospodărie, lot, sezon și perioadă | PARTIAL-AUTO | GOSP, MGR, LOT, FILTER |
| MZ10.86 | Selectarea individuală a indicatorilor analizați | MISSING-AUTO | există în alt panou: ANALYT |
| MZ10.87 | Compararea simultană a mai multor teritorii | MISSING-AUTO | doar context: TERR |
| MZ10.88 | Grafice cronologice de evoluție | MISSING-AUTO | există în alt panou: ANALYT |
| MZ10.89 | Grafice comparative cu abateri semnate față de referință | PARTIAL-AUTO | INC |
| MZ10.90 | Reprezentarea progresului activităților exclusiv între 0 și 100% | MISSING-AUTO | – |
| MZ10.91 | Reprezentarea diferențelor dintre procente în puncte procentuale | MISSING-AUTO | – |
| MZ10.92 | Matrice de conformitate și analiză multidimensională | MISSING-AUTO | există în alt panou: ANALYT |
| MZ10.93 | Personalizarea vizualizărilor în limitele configurației Master | MISSING-AUTO | – |
| MZ10.94 | Salvarea filtrelor și configurațiilor personale autorizate | PARTIAL-AUTO | DOC, FILTER |
| MZ10.95 | Generarea rapoartelor operaționale zonale | MISSING-AUTO | – |
| MZ10.96 | Generarea rapoartelor comparative periodice | MISSING-AUTO | – |
| MZ10.97 | Transmiterea rapoartelor și recomandărilor către Admin | MISSING-AUTO | doar context: ORD |
| MZ10.98 | Transmiterea datelor validate pentru calibrarea parametrilor Master | MISSING-AUTO | – |
| MZ10.99 | Acces la istoricul rapoartelor și analizelor | MISSING-AUTO | există în alt panou: ANALYT |
| MZ10.100 | Exporturi cantitative în limitele VAMA | MISSING-AUTO | există în alt panou: VAMA |
| MZ10.101 | Interogarea individuală a analizelor desktop prin telecomanda mobilă | MISSING-AUTO | doar context: ORD; există în alt panou: ANALYT |
| MZ10.102 | Asistent AI contextual pentru interpretarea indicatorilor | MISSING | Nu există asistent / agent AI în cod. |
| MZ10.103 | Asistent AI pentru identificarea tendințelor și propunerilor de îmbunătățire | MISSING | Nu există asistent / agent AI în cod. |
| MZ10.104 | Aplicarea permisiunilor VAMA asupra tuturor interogărilor AI | MISSING | Nu există asistent / agent AI în cod. |
| MZ10.105 | Interzicerea obținerii indirecte a datelor financiare strategice prin agregare | MISSING-AUTO | – |
| MZ10.106 | Audit complet al analizelor, exporturilor și recomandărilor | MISSING-AUTO | doar context: ORD; există în alt panou: AUDIT, ANALYT |
