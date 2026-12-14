# ML02 — matricea de reconciliere (Manager local, pre-clasificare 14.12.2026)

Generat de `scripts/docs/reconciliere.mjs` din `../role-inventory/ML02.md` (28 funcționalități, text original). Suprafața evaluată: **Manager local** — contează doar componentele disponibile acestui rol. Codurile din coloana „Componente” sunt în `CATALOG.md`. `PARTIAL-AUTO` = o componentă atinge funcționalitatea, nu că o acoperă integral.

| Status | Număr |
|---|---:|
| PARTIAL-AUTO (atinsă în cod) | 17 (61%) |
| MISSING-AUTO | 10 |
| MISSING (confirmat) | 1 |
| **Total** | **28** |

## Pe secțiuni

| Secțiune | Funcționalități | Atinse în cod |
|---|---:|---:|
| Identificare și înrolare | 6 | 2 (33%) |
| Evaluare și pregătire | 8 | 6 (75%) |
| Administrare operațională | 8 | 6 (75%) |
| Control și trasabilitate | 6 | 3 (50%) |

## Funcționalități

| ID | Funcționalitate | Status | Componente / motiv |
|---|---|---|---|
| ML02.01 | Adăugare gospodărie nouă din teren | MISSING-AUTO | doar context: GOSP |
| ML02.02 | Date de identificare ale gospodarului | MISSING-AUTO | doar context: GOSP |
| ML02.03 | Localizare exactă și coordonate | MISSING-AUTO | există în alt panou: COLD, MAP |
| ML02.04 | Date de contact și reprezentanți | MISSING-AUTO | – |
| ML02.05 | Încărcare documente și fotografii | PARTIAL-AUTO | LOG, DOC |
| ML02.06 | Verificarea completitudinii dosarului | PARTIAL-AUTO | DOC |
| ML02.07 | Checklist de eligibilitate | MISSING-AUTO | există în alt panou: GEO |
| ML02.08 | Evaluarea infrastructurii existente | PARTIAL-AUTO | EQUIP |
| ML02.09 | Acces la măsurători, planuri DXF și suprafețe | PARTIAL-AUTO | LAND |
| ML02.10 | Determinarea capacității propuse conform regulilor existente | PARTIAL-AUTO | CAP |
| ML02.11 | Inventarul echipamentelor disponibile și necesare | PARTIAL-AUTO | EQUIP |
| ML02.12 | Estimarea investiției necesare | PARTIAL-AUTO | INV |
| ML02.13 | Urmărirea stadiului finanțării și amenajării | PARTIAL-AUTO | INV |
| ML02.14 | Raport de verificare finală și solicitare de activare | MISSING-AUTO | există în alt panou: ANALYT |
| ML02.15 | Fișa centralizată a fiecărei gospodării | MISSING-AUTO | doar context: GOSP |
| ML02.16 | Situația țarcurilor, loturilor și capacităților | PARTIAL-AUTO | LOT, TARC, CAP |
| ML02.17 | Acces contextual la jurnalele de creștere | PARTIAL-AUTO | LOG |
| ML02.18 | Acces la documentele și contractele autorizate | PARTIAL-AUTO | DOC |
| ML02.19 | Istoricul vizitelor și controalelor | MISSING-AUTO | – |
| ML02.20 | Acces la indicatorii de performanță autorizați | PARTIAL-AUTO | DOC |
| ML02.21 | Comunicare directă cu gospodarul | PARTIAL-AUTO | GOSP, NOTIF |
| ML02.22 | Solicitare suspendare, reactivare sau încetare a colaborării | PARTIAL-AUTO | USER |
| ML02.23 | Istoricul modificărilor și aprobărilor | PARTIAL-AUTO | TASK |
| ML02.24 | Monitorizarea valabilității documentelor | PARTIAL-AUTO | DOC |
| ML02.25 | Filtrare, căutare și localizare pe hartă | PARTIAL-AUTO | FILTER |
| ML02.26 | Rapoarte și exporturi în limitele VAMA | MISSING-AUTO | există în alt panou: VAMA |
| ML02.27 | Asistent AI contextual | MISSING | Nu există asistent / agent AI în cod. |
| ML02.28 | Acces direct la cartonașele operaționale asociate | MISSING-AUTO | există în alt panou: VAMA |
