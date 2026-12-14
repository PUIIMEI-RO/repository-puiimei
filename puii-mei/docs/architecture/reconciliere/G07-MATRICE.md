# G07 — matricea de reconciliere (Gospodar, pre-clasificare 14.12.2026)

Generat de `scripts/docs/reconciliere.mjs` din `../role-inventory/G07.md` (20 funcționalități, text original). Suprafața evaluată: **Gospodar** — contează doar componentele disponibile acestui rol. Codurile din coloana „Componente” sunt în `CATALOG.md`. `PARTIAL-AUTO` = o componentă atinge funcționalitatea, nu că o acoperă integral.

| Status | Număr |
|---|---:|
| PARTIAL-AUTO (atinsă în cod) | 10 (50%) |
| MISSING-AUTO | 10 |
| MISSING (confirmat) | 0 |
| **Total** | **20** |

## Funcționalități

| ID | Funcționalitate | Status | Componente / motiv |
|---|---|---|---|
| G07·1 | Separarea capacității teoretice de cea aprobată | PARTIAL-AUTO | CAP |
| G07·2 | Separarea capacității operaționale de cea comercială | PARTIAL-AUTO | CAP |
| G07·3 | Calcul automat al capacității din suprafață și densitate | PARTIAL-AUTO | LAND, TARC, CAP |
| G07·4 | Utilizarea greutății vii estimate la maturitate | PARTIAL-AUTO | WEIGH |
| G07·5 | Centralizarea automată a tuturor țarcurilor | PARTIAL-AUTO | TARC |
| G07·6 | Separarea capacității de vară și de iarnă | PARTIAL-AUTO | CAP |
| G07·7 | Monitorizarea ocupării fizice și comerciale | MISSING-AUTO | – |
| G07·8 | Disponibilitate pentru precomenzi în timp real | MISSING-AUTO | – |
| G07·9 | Calendar estimativ al capacității viitoare | PARTIAL-AUTO | CAP |
| G07·10 | Posibilitatea configurării precomenzilor pentru loturi viitoare | MISSING-AUTO | doar context: LOT |
| G07·11 | Blocarea capacității afectate de defecțiuni | PARTIAL-AUTO | CAP |
| G07·12 | Blocarea capacității afectate de neconformități | PARTIAL-AUTO | CAP, INC |
| G07·13 | Verificarea resurselor comune și a limitelor logistice | MISSING-AUTO | – |
| G07·14 | Protejarea comenzilor deja confirmate | MISSING-AUTO | – |
| G07·15 | Estimarea producției anuale în pui și kg | MISSING-AUTO | – |
| G07·16 | Compararea producției estimate cu cea realizată | MISSING-AUTO | – |
| G07·17 | Calcularea potențialului de extindere | MISSING-AUTO | – |
| G07·18 | Conectarea extinderii la modulul investiții | PARTIAL-AUTO | INV |
| G07·19 | Proiecție publică identică în toate interfețele | MISSING-AUTO | există în alt panou: SIM |
| G07·20 | Istoric și audit complet | MISSING-AUTO | există în alt panou: AUDIT |
