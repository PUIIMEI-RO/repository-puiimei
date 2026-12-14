# G02 — matricea de reconciliere (Gospodar, pre-clasificare 14.12.2026)

Generat de `scripts/docs/reconciliere.mjs` din `../role-inventory/G02.md` (12 funcționalități, text original). Suprafața evaluată: **Gospodar** — contează doar componentele disponibile acestui rol. Codurile din coloana „Componente” sunt în `CATALOG.md`. `PARTIAL-AUTO` = o componentă atinge funcționalitatea, nu că o acoperă integral.

| Status | Număr |
|---|---:|
| PARTIAL-AUTO (atinsă în cod) | 9 (75%) |
| MISSING-AUTO | 3 |
| MISSING (confirmat) | 0 |
| **Total** | **12** |

## Funcționalități

| ID | Funcționalitate | Status | Componente / motiv |
|---|---|---|---|
| G02·1 | Înregistrare gospodărie | MISSING-AUTO | doar context: GOSP |
| G02·2 | Completare identitate producător | PARTIAL-AUTO | GOSP, MORT, USER |
| G02·3 | Actualizare date administrative | MISSING-AUTO | – |
| G02·4 | Înregistrare coordonate GPS | PARTIAL-AUTO | COLD |
| G02·5 | Încărcare fotografii | PARTIAL-AUTO | LOG |
| G02·6 | Încărcare documente | PARTIAL-AUTO | DOC |
| G02·7 | Propunere versiune publică document | PARTIAL-AUTO | DOC |
| G02·8 | Înregistrare infrastructură | PARTIAL-AUTO | DELIV, EQUIP |
| G02·9 | Adăugare și configurare țarcuri | PARTIAL-AUTO | TARC |
| G02·10 | Introducere date bancare pentru verificare | PARTIAL-AUTO | IBAN |
| G02·11 | Solicitare investiție | PARTIAL-AUTO | INV |
| G02·12 | Solicitare activare comercială | MISSING-AUTO | există în alt panou: ENROL |
