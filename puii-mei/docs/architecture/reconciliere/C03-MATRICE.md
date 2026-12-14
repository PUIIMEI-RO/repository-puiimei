# C03 — matricea de reconciliere (Client, pre-clasificare 14.12.2026)

Generat de `scripts/docs/reconciliere.mjs` din `../role-inventory/C03.md` (33 funcționalități, text original). Suprafața evaluată: **Client** — contează doar componentele disponibile acestui rol. Codurile din coloana „Componente” sunt în `CATALOG.md`. `PARTIAL-AUTO` = o componentă atinge funcționalitatea, nu că o acoperă integral.

| Status | Număr |
|---|---:|
| PARTIAL-AUTO (atinsă în cod) | 18 (55%) |
| MISSING-AUTO | 15 |
| MISSING (confirmat) | 0 |
| **Total** | **33** |

## Funcționalități

| ID | Funcționalitate | Status | Componente / motiv |
|---|---|---|---|
| C03·1 | Conectarea automată la comanda C02 | MISSING-AUTO | doar context: ORD |
| C03·2 | Afișarea tuturor loturilor și țarcurilor alocate comenzii | PARTIAL-AUTO | LOT, TARC, ALLOC |
| C03·3 | Identificarea permanentă a lotului | MISSING-AUTO | doar context: LOT |
| C03·4 | Proveniența puilor de o zi | PARTIAL-AUTO | PUI, TRACE |
| C03·5 | Timeline de producție de 70 zile | MISSING-AUTO | – |
| C03·6 | Countdown dinamic | MISSING-AUTO | doar context: LOT |
| C03·7 | Separarea datei estimate de data confirmată | MISSING-AUTO | – |
| C03·8 | Calendar zilnic interactiv al creșterii | MISSING-AUTO | – |
| C03·9 | Fotografii zilnice cu dată și oră | PARTIAL-AUTO | LOG |
| C03·10 | Jurnal comun preluat din sursa G05 | PARTIAL-AUTO | LOG |
| C03·11 | Monitorizarea mutării zilnice a țarcului mobil | PARTIAL-AUTO | TARC |
| C03·12 | Vizualizarea planului de rotație autorizat | PARTIAL-AUTO | TARC, DOC |
| C03·13 | Monitorizarea schimbării zilnice a așternutului pentru producția de iarnă | MISSING-AUTO | există în alt panou: STOCK |
| C03·14 | Monitorizarea alimentației | MISSING-AUTO | – |
| C03·15 | Monitorizarea consumului de apă | MISSING-AUTO | – |
| C03·16 | Evoluția greutății vii | PARTIAL-AUTO | WEIGH |
| C03·17 | Monitorizarea mortalității | PARTIAL-AUTO | MORT |
| C03·18 | Informarea privind compensarea și realocarea | PARTIAL-AUTO | ALLOC, PAY |
| C03·19 | Rezultatele controalelor veterinare autorizate | PARTIAL-AUTO | DOC |
| C03·20 | Evidența tratamentelor autorizate pentru afișare | PARTIAL-AUTO | DOC |
| C03·21 | Comunicarea întârzierilor și incidentelor relevante | PARTIAL-AUTO | INC, NOTIF |
| C03·22 | Separarea greutății vii de greutatea carcasei | PARTIAL-AUTO | WEIGH, SLAUGHTER |
| C03·23 | Trasabilitatea până la sacrificare și ambalare | PARTIAL-AUTO | SLAUGHTER, TRACE |
| C03·24 | Conectarea la identificatorii QR | PARTIAL-AUTO | QR |
| C03·25 | Pașaport digital de proveniență | PARTIAL-AUTO | PUI, TRACE |
| C03·26 | Istoricul complet al loturilor asociate | MISSING-AUTO | doar context: LOT |
| C03·27 | Notificări automate pentru evenimente importante | PARTIAL-AUTO | NOTIF |
| C03·28 | Proiecție identică a informațiilor în toate interfețele | MISSING-AUTO | există în alt panou: SIM |
| C03·29 | Protejarea informațiilor private și coordonatelor exacte | MISSING-AUTO | există în alt panou: MAP |
| C03·30 | Gestionare integrală pentru Admin | MISSING-AUTO | – |
| C03·31 | Configurare structurală exclusiv Master | MISSING-AUTO | – |
| C03·32 | Permisiuni individuale prin VAMA | MISSING-AUTO | există în alt panou: VAMA |
| C03·33 | Audit și trasabilitate până la sursă | PARTIAL-AUTO | TRACE |
