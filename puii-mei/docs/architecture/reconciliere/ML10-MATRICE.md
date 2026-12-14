# ML10 — matricea de reconciliere (Manager local, pre-clasificare 14.12.2026)

Generat de `scripts/docs/reconciliere.mjs` din `../role-inventory/ML10.md` (43 funcționalități, text original). Suprafața evaluată: **Manager local** — contează doar componentele disponibile acestui rol. Codurile din coloana „Componente” sunt în `CATALOG.md`. `PARTIAL-AUTO` = o componentă atinge funcționalitatea, nu că o acoperă integral.

| Status | Număr |
|---|---:|
| PARTIAL-AUTO (atinsă în cod) | 22 (51%) |
| MISSING-AUTO | 20 |
| MISSING (confirmat) | 1 |
| **Total** | **43** |

## Pe secțiuni

| Secțiune | Funcționalități | Atinse în cod |
|---|---:|---:|
| Monitorizarea resurselor | 10 | 4 (40%) |
| Planificare și aprovizionare | 9 | 4 (44%) |
| Echipamente și infrastructură | 8 | 6 (75%) |
| Monitorizarea eficienței operaționale | 8 | 3 (38%) |
| Integrare și control | 8 | 5 (63%) |

## Funcționalități

| ID | Funcționalitate | Status | Componente / motiv |
|---|---|---|---|
| ML10.01 | Centralizarea resurselor din teritoriul atribuit | MISSING-AUTO | doar context: TERR |
| ML10.02 | Situația resurselor pe gospodărie | MISSING-AUTO | doar context: GOSP |
| ML10.03 | Situația resurselor pe lot | MISSING-AUTO | doar context: LOT |
| ML10.04 | Evidența cantităților recepționate | MISSING-AUTO | – |
| ML10.05 | Evidența cantităților utilizate | MISSING-AUTO | – |
| ML10.06 | Evidența stocurilor disponibile live | PARTIAL-AUTO | STOCK |
| ML10.07 | Evidența pierderilor fizice înregistrate | PARTIAL-AUTO | MORT |
| ML10.08 | Corelarea resurselor cu jurnalele zilnice | PARTIAL-AUTO | LOG |
| ML10.09 | Compararea consumurilor reale cu referințele Master | MISSING-AUTO | – |
| ML10.10 | Identificarea abaterilor operaționale | PARTIAL-AUTO | INC |
| ML10.11 | Calculul necesarului de resurse pe gospodărie | MISSING-AUTO | doar context: GOSP |
| ML10.12 | Calculul necesarului de resurse pe teritoriu | MISSING-AUTO | doar context: TERR |
| ML10.13 | Corelarea necesarului cu zilele de creștere | MISSING-AUTO | doar context: LOT |
| ML10.14 | Proiecția datei de epuizare a stocurilor | PARTIAL-AUTO | STOCK |
| ML10.15 | Calendarul aprovizionărilor | PARTIAL-AUTO | SUPPLY |
| ML10.16 | Monitorizarea solicitărilor de aprovizionare | PARTIAL-AUTO | SUPPLY |
| ML10.17 | Confirmarea recepțiilor fizice | MISSING-AUTO | – |
| ML10.18 | Identificarea diferențelor cantitative | MISSING-AUTO | – |
| ML10.20 | Solicitarea redistribuirii autorizate a resurselor | PARTIAL-AUTO | DOC |
| ML10.21 | Inventarul echipamentelor din teritoriu | PARTIAL-AUTO | TERR, EQUIP |
| ML10.22 | Disponibilitatea echipamentelor | PARTIAL-AUTO | EQUIP |
| ML10.23 | Monitorizarea stării de funcționare | MISSING-AUTO | – |
| ML10.24 | Necesarul de echipamente suplimentare | PARTIAL-AUTO | EQUIP |
| ML10.25 | Solicitarea reparațiilor și înlocuirilor | PARTIAL-AUTO | EQUIP |
| ML10.26 | Urmărirea intervențiilor de mentenanță | PARTIAL-AUTO | INC, EQUIP |
| ML10.27 | Evidența utilizării echipamentelor | PARTIAL-AUTO | EQUIP |
| ML10.28 | Monitorizarea consumurilor fizice de apă și energie | MISSING-AUTO | – |
| ML10.29 | Indicatori de utilizare a resurselor | MISSING-AUTO | există în alt panou: ANALYT |
| ML10.30 | Compararea consumurilor între loturi comparabile | MISSING-AUTO | doar context: LOT |
| ML10.31 | Identificarea gospodăriilor care necesită intervenție | PARTIAL-AUTO | GOSP, INC |
| ML10.38 | Monitorizarea remunerației proprii | MISSING-AUTO | – |
| ML10.39 | Istoricul remunerațiilor proprii | MISSING-AUTO | – |
| ML10.40 | Acces la documentele aferente remunerației proprii | PARTIAL-AUTO | DOC |
| ML10.41 | Sesizarea diferențelor operaționale constatate | PARTIAL-AUTO | INC |
| ML10.42 | Transmiterea solicitărilor către nivelul superior | MISSING-AUTO | – |
| ML10.43 | Notificări privind disponibilitatea resurselor | PARTIAL-AUTO | NOTIF |
| ML10.44 | Generarea sarcinilor corective | PARTIAL-AUTO | TASK |
| ML10.45 | Acces direct la cartonașele operaționale asociate | MISSING-AUTO | există în alt panou: VAMA |
| ML10.46 | Filtrare pe gospodărie, lot, resursă și perioadă | PARTIAL-AUTO | GOSP, LOT, FILTER |
| ML10.47 | Rapoarte cantitative autorizate | PARTIAL-AUTO | DOC |
| ML10.48 | Istoricul operațiunilor și audit | MISSING-AUTO | există în alt panou: AUDIT |
| ML10.49 | Interogarea analizelor operaționale desktop autorizate | PARTIAL-AUTO | DOC |
| ML10.50 | Asistent AI contextual limitat prin VAMA | MISSING | Nu există asistent / agent AI în cod. |
