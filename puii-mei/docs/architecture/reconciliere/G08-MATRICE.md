# G08 — matricea de reconciliere (Gospodar, pre-clasificare 14.12.2026)

Generat de `scripts/docs/reconciliere.mjs` din `../role-inventory/G08.md` (24 funcționalități, text original). Suprafața evaluată: **Gospodar** — contează doar componentele disponibile acestui rol. Codurile din coloana „Componente” sunt în `CATALOG.md`. `PARTIAL-AUTO` = o componentă atinge funcționalitatea, nu că o acoperă integral.

| Status | Număr |
|---|---:|
| PARTIAL-AUTO (atinsă în cod) | 11 (46%) |
| MISSING-AUTO | 13 |
| MISSING (confirmat) | 0 |
| **Total** | **24** |

## Funcționalități

| ID | Funcționalitate | Status | Componente / motiv |
|---|---|---|---|
| G08·1 | Centralizarea automată a indicatorilor | MISSING-AUTO | există în alt panou: ANALYT |
| G08·2 | Analiză per țarc, lot, gospodărie și sezon | PARTIAL-AUTO | GOSP, LOT, TARC |
| G08·3 | Performanță biologică | MISSING-AUTO | – |
| G08·4 | Monitorizarea mortalității bugetate și realizate | PARTIAL-AUTO | MORT |
| G08·5 | Randamentul de asimilare a furajelor | PARTIAL-AUTO | FEED |
| G08·6 | Randamentul sacrificării | PARTIAL-AUTO | SLAUGHTER |
| G08·7 | Separarea greutății vii de greutatea carcasei | PARTIAL-AUTO | WEIGH, SLAUGHTER |
| G08·8 | Monitorizarea consumurilor | MISSING-AUTO | – |
| G08·9 | Conversia costurilor în lei/kg | MISSING-AUTO | există în alt panou: PRICE |
| G08·10 | Calculul rezultatului financiar real | MISSING-AUTO | – |
| G08·11 | Monitorizarea rezervei biologice | MISSING-AUTO | – |
| G08·12 | Monitorizarea compensărilor și livrărilor decalate | PARTIAL-AUTO | PAY, DELIV |
| G08·13 | Evidența rambursării investițiilor | PARTIAL-AUTO | INV |
| G08·14 | Profit net după regularizare fiscală | PARTIAL-AUTO | PAY, LEGAL |
| G08·15 | Compararea costurilor bugetate cu cele realizate | MISSING-AUTO | – |
| G08·16 | Performanță operațională și respectarea sarcinilor | PARTIAL-AUTO | TASK |
| G08·17 | Performanță comercială și evaluări clienți | MISSING-AUTO | doar context: ORD |
| G08·18 | Conformitate veterinară | PARTIAL-AUTO | VET |
| G08·19 | Comparații istorice între loturi | MISSING-AUTO | doar context: LOT |
| G08·20 | Comparații normalizate între gospodării | MISSING-AUTO | doar context: GOSP |
| G08·21 | Indicatori și praguri configurabile din Master | MISSING-AUTO | există în alt panou: ANALYT |
| G08·22 | Separarea informațiilor publice de cele private | MISSING-AUTO | – |
| G08·23 | Permisiuni individuale prin VAMA | MISSING-AUTO | există în alt panou: VAMA |
| G08·24 | Trasabilitate până la înregistrarea sursă | PARTIAL-AUTO | TRACE |
