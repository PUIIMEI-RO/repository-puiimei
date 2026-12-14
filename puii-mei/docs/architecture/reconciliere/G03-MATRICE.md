# G03 — matricea de reconciliere (Gospodar, pre-clasificare 14.12.2026)

Generat de `scripts/docs/reconciliere.mjs` din `../role-inventory/G03.md` (14 funcționalități, text original). Suprafața evaluată: **Gospodar** — contează doar componentele disponibile acestui rol. Codurile din coloana „Componente” sunt în `CATALOG.md`. `PARTIAL-AUTO` = o componentă atinge funcționalitatea, nu că o acoperă integral.

| Status | Număr |
|---|---:|
| PARTIAL-AUTO (atinsă în cod) | 7 (50%) |
| MISSING-AUTO | 7 |
| MISSING (confirmat) | 0 |
| **Total** | **14** |

## Funcționalități

| ID | Funcționalitate | Status | Componente / motiv |
|---|---|---|---|
| G03·1 | Managerul local înregistrează gospodăria în teren | MISSING-AUTO | doar context: GOSP |
| G03·2 | Localizarea GPS și fotografiile sunt obligatorii | PARTIAL-AUTO | LOG, COLD |
| G03·3 | Verificare fizică înainte de activare | MISSING-AUTO | – |
| G03·4 | Checklist de eligibilitate configurabil din Master | MISSING-AUTO | există în alt panou: GEO |
| G03·5 | Generare deviz pentru infrastructura necesară | PARTIAL-AUTO | DELIV, EQUIP |
| G03·6 | Gospodarul alege planul de rambursare, dacă este cazul | PARTIAL-AUTO | GOSP, INV |
| G03·7 | Gospodăriile eligibile apar în panoul investitorilor | PARTIAL-AUTO | GOSP, INV, DASH |
| G03·8 | Finanțarea completă deblochează etapa de implementare | PARTIAL-AUTO | INV |
| G03·9 | Verificare finală înainte de activare | MISSING-AUTO | – |
| G03·10 | Investiția poate fi neaplicabilă dacă infrastructura există | PARTIAL-AUTO | INV, DELIV, EQUIP |
| G03·11 | Activarea comercială necesită aprobare autorizată | PARTIAL-AUTO | TASK, DOC |
| G03·12 | Precomenzile se deschid numai după activare | MISSING-AUTO | – |
| G03·13 | Profilul public se publică la activare | MISSING-AUTO | – |
| G03·14 | Istoric complet pentru fiecare etapă și responsabil | MISSING-AUTO | – |
