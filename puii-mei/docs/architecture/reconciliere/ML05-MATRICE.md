# ML05 — matricea de reconciliere (Manager local, pre-clasificare 14.12.2026)

Generat de `scripts/docs/reconciliere.mjs` din `../role-inventory/ML05.md` (32 funcționalități, text original). Suprafața evaluată: **Manager local** — contează doar componentele disponibile acestui rol. Codurile din coloana „Componente” sunt în `CATALOG.md`. `PARTIAL-AUTO` = o componentă atinge funcționalitatea, nu că o acoperă integral.

| Status | Număr |
|---|---:|
| PARTIAL-AUTO (atinsă în cod) | 21 (66%) |
| MISSING-AUTO | 10 |
| MISSING (confirmat) | 1 |
| **Total** | **32** |

## Pe secțiuni

| Secțiune | Funcționalități | Atinse în cod |
|---|---:|---:|
| Monitorizare centralizată | 6 | 4 (67%) |
| Generare și atribuire | 8 | 6 (75%) |
| Executare și verificare | 8 | 4 (50%) |
| Alerte și situații excepționale | 5 | 4 (80%) |
| Control și trasabilitate | 5 | 3 (60%) |

## Funcționalități

| ID | Funcționalitate | Status | Componente / motiv |
|---|---|---|---|
| ML05.01 | Lista tuturor sarcinilor din teritoriul atribuit | PARTIAL-AUTO | TERR, TASK |
| ML05.02 | Sarcinile proprii ale managerului | PARTIAL-AUTO | MGR, TASK |
| ML05.03 | Sarcinile individuale ale gospodarilor | PARTIAL-AUTO | GOSP, TASK |
| ML05.04 | Calendar zilnic, săptămânal și lunar | MISSING-AUTO | – |
| ML05.05 | Progresul activităților pe gospodărie | MISSING-AUTO | doar context: GOSP |
| ML05.06 | Reprezentarea stării sarcinilor pe hartă | PARTIAL-AUTO | TASK |
| ML05.07 | Generarea automată a sarcinilor recurente | PARTIAL-AUTO | TASK |
| ML05.08 | Generarea sarcinilor în funcție de ziua ciclului | PARTIAL-AUTO | LOT, TASK |
| ML05.09 | Generarea sarcinilor din stocuri și necesarul de aprovizionare | PARTIAL-AUTO | SUPPLY, STOCK, TASK |
| ML05.10 | Crearea sarcinilor operaționale manuale | PARTIAL-AUTO | TASK |
| ML05.11 | Atribuirea responsabilului și a termenului | MISSING-AUTO | – |
| ML05.12 | Stabilirea priorității în limitele regulilor aprobate | MISSING-AUTO | – |
| ML05.13 | Atașarea instrucțiunilor, documentelor și fotografiilor | PARTIAL-AUTO | LOG, DOC |
| ML05.14 | Stabilirea dependențelor între sarcini | PARTIAL-AUTO | TASK |
| ML05.15 | Confirmarea executării de către responsabil | MISSING-AUTO | – |
| ML05.16 | Preluarea confirmărilor din jurnalul zilnic fără dublarea datelor | PARTIAL-AUTO | LOG |
| ML05.17 | Acces la fotografii și dovezi de executare | PARTIAL-AUTO | LOG |
| ML05.18 | Verificarea sarcinilor care necesită control suplimentar | PARTIAL-AUTO | TASK |
| ML05.19 | Acceptarea sau respingerea justificată a executării | MISSING-AUTO | – |
| ML05.20 | Solicitarea remedierii sau completării dovezilor | PARTIAL-AUTO | MORT |
| ML05.21 | Verificarea în teren cu confirmare GNSS atunci când este necesară | MISSING-AUTO | – |
| ML05.22 | Înregistrarea observațiilor managerului | MISSING-AUTO | doar context: MGR |
| ML05.23 | Identificarea automată a sarcinilor întârziate | PARTIAL-AUTO | TASK |
| ML05.24 | Notificarea responsabilului și managerului | PARTIAL-AUTO | MGR, NOTIF |
| ML05.25 | Escaladarea către Admin conform regulilor aprobate | PARTIAL-AUTO | INC |
| ML05.26 | Reprogramarea justificată în limitele permisiunilor | MISSING-AUTO | există în alt panou: VAMA |
| ML05.27 | Generarea sarcinilor corective din incidente | PARTIAL-AUTO | INC, TASK |
| ML05.28 | Istoricul tuturor sarcinilor și modificărilor | PARTIAL-AUTO | TASK |
| ML05.29 | Indicatori de conformitate și punctualitate | MISSING-AUTO | există în alt panou: ANALYT |
| ML05.30 | Filtrare pe gospodărie, responsabil, lot, prioritate și stare | PARTIAL-AUTO | GOSP, LOT, FILTER |
| ML05.31 | Rapoarte și exporturi autorizate | PARTIAL-AUTO | DOC |
| ML05.32 | Asistent AI contextual pentru activități și proceduri | MISSING | Nu există asistent / agent AI în cod. |
