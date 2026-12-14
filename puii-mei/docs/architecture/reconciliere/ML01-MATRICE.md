# ML01 — matricea de reconciliere (Manager local, pre-clasificare 14.12.2026)

Generat de `scripts/docs/reconciliere.mjs` din `../role-inventory/ML01.md` (24 funcționalități, text original). Suprafața evaluată: **Manager local** — contează doar componentele disponibile acestui rol. Codurile din coloana „Componente” sunt în `CATALOG.md`. `PARTIAL-AUTO` = o componentă atinge funcționalitatea, nu că o acoperă integral.

| Status | Număr |
|---|---:|
| PARTIAL-AUTO (atinsă în cod) | 15 (63%) |
| MISSING-AUTO | 8 |
| MISSING (confirmat) | 1 |
| **Total** | **24** |

## Pe secțiuni

| Secțiune | Funcționalități | Atinse în cod |
|---|---:|---:|
| Imagine operațională | 6 | 2 (33%) |
| Activitate zilnică | 6 | 4 (67%) |
| Alerte și intervenții | 6 | 6 (100%) |
| Control și trasabilitate | 6 | 3 (50%) |

## Funcționalități

| ID | Funcționalitate | Status | Componente / motiv |
|---|---|---|---|
| ML01.01 | Harta teritoriului atribuit | MISSING-AUTO | doar context: TERR; există în alt panou: MAP |
| ML01.02 | Gospodării active și în curs de înrolare | PARTIAL-AUTO | GOSP, ENROL |
| ML01.03 | Loturi active și efective | MISSING-AUTO | doar context: LOT |
| ML01.04 | Zile de creștere și countdown | MISSING-AUTO | doar context: LOT |
| ML01.05 | Capacitate disponibilă și angajată | PARTIAL-AUTO | CAP |
| ML01.06 | Comenzi aferente gospodăriilor | MISSING-AUTO | doar context: GOSP |
| ML01.07 | Sarcinile proprii ale managerului | PARTIAL-AUTO | MGR, TASK |
| ML01.08 | Monitorizarea sarcinilor gospodarilor | PARTIAL-AUTO | GOSP, TASK |
| ML01.09 | Calendarul vizitelor în teren | MISSING-AUTO | – |
| ML01.10 | Controale veterinare programate | PARTIAL-AUTO | VET |
| ML01.11 | Calendarul sacrificărilor și livrărilor | MISSING-AUTO | există în alt panou: SLAUGHTER, DELIV |
| ML01.12 | Necesar de aprovizionare | PARTIAL-AUTO | SUPPLY |
| ML01.13 | Jurnale zilnice necompletate | PARTIAL-AUTO | LOG |
| ML01.14 | Abateri de la planul de creștere | PARTIAL-AUTO | INC |
| ML01.15 | Mortalitate și incidente | PARTIAL-AUTO | MORT, INC |
| ML01.16 | Defecțiuni ale echipamentelor | PARTIAL-AUTO | EQUIP |
| ML01.17 | Documente expirate sau incomplete | PARTIAL-AUTO | DOC |
| ML01.18 | Sesizări ale clienților aferenți teritoriului | PARTIAL-AUTO | TERR, ORD, INC |
| ML01.19 | Istoricul intervențiilor managerului | PARTIAL-AUTO | MGR, INC |
| ML01.20 | Solicitări în așteptarea aprobării Admin | PARTIAL-AUTO | TASK |
| ML01.21 | Acces direct la cartonașele relevante | MISSING-AUTO | există în alt panou: VAMA |
| ML01.22 | Filtrare pe gospodărie, lot, perioadă și urgență | PARTIAL-AUTO | GOSP, LOT, FILTER |
| ML01.23 | Interogarea analizelor desktop la cerere | MISSING-AUTO | doar context: ORD; există în alt panou: ANALYT |
| ML01.24 | Asistent AI contextual | MISSING | Nu există asistent / agent AI în cod. |
