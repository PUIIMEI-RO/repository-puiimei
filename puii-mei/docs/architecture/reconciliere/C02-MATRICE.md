# C02 — matricea de reconciliere (Client, pre-clasificare 14.12.2026)

Generat de `scripts/docs/reconciliere.mjs` din `../role-inventory/C02.md` (38 funcționalități, text original). Suprafața evaluată: **Client** — contează doar componentele disponibile acestui rol. Codurile din coloana „Componente” sunt în `CATALOG.md`. `PARTIAL-AUTO` = o componentă atinge funcționalitatea, nu că o acoperă integral.

| Status | Număr |
|---|---:|
| PARTIAL-AUTO (atinsă în cod) | 24 (63%) |
| MISSING-AUTO | 14 |
| MISSING (confirmat) | 0 |
| **Total** | **38** |

## Funcționalități

| ID | Funcționalitate | Status | Componente / motiv |
|---|---|---|---|
| C02·1 | Identificator permanent și unic al comenzii | MISSING-AUTO | – |
| C02·2 | Asocierea cu profilul client C01 | MISSING-AUTO | doar context: ORD |
| C02·3 | Asocierea cu gospodăria producătoare | MISSING-AUTO | doar context: GOSP |
| C02·4 | Asocierea cu contractul și versiunile sale | PARTIAL-AUTO | CONTR |
| C02·5 | Selectarea producției de vară sau iarnă | MISSING-AUTO | – |
| C02·6 | Verificarea automată a razei comerciale de 80 km | PARTIAL-AUTO | GEO |
| C02·7 | Verificarea capacității comerciale G07 | PARTIAL-AUTO | CAP |
| C02·8 | Rezervarea temporară a capacității la checkout | PARTIAL-AUTO | CAP, CART |
| C02·9 | Prevenirea rezervărilor simultane peste capacitate | PARTIAL-AUTO | CAP, CART |
| C02·10 | Separarea stărilor comerciale, biologice, financiare și logistice | MISSING-AUTO | – |
| C02·11 | Preț/kg contractual păstrat | PARTIAL-AUTO | CONTR, PRICE |
| C02·12 | Separarea greutății estimate de cea reală | PARTIAL-AUTO | WEIGH |
| C02·13 | Calculul automat al valorii finale după cântărire și livrare | PARTIAL-AUTO | WEIGH, DELIV |
| C02·14 | Evidența avansului și a soldului | PARTIAL-AUTO | PAY |
| C02·15 | Rezervă temporară de mortalitate inclusă în avans | PARTIAL-AUTO | MORT, PAY |
| C02·16 | Deducerea integrală a avansului fără dublare | PARTIAL-AUTO | PAY |
| C02·17 | Închiderea rezervei la decontarea finală | PARTIAL-AUTO | PAY |
| C02·18 | Compensarea fără supliment de preț pentru mortalitate | PARTIAL-AUTO | MORT, PAY, PRICE |
| C02·19 | Alocarea comenzii în loturi și țarcuri | PARTIAL-AUTO | LOT, TARC, ALLOC |
| C02·20 | Trasabilitatea realocărilor | PARTIAL-AUTO | ALLOC, TRACE |
| C02·21 | Gestionarea livrărilor parțiale și decalate | PARTIAL-AUTO | DELIV |
| C02·22 | Informarea clientului despre modificări și întârzieri | MISSING-AUTO | doar context: ORD |
| C02·23 | Timeline complet al comenzii | MISSING-AUTO | – |
| C02·24 | Conectarea jurnalului de creștere | PARTIAL-AUTO | LOG |
| C02·25 | Conectarea controalelor veterinare autorizate | PARTIAL-AUTO | DOC |
| C02·26 | Conectarea documentelor și facturilor | PARTIAL-AUTO | DOC |
| C02·27 | Integrarea sistemului cu trei coduri QR | PARTIAL-AUTO | QR |
| C02·28 | Conectarea dovezilor fotografice de livrare | PARTIAL-AUTO | LOG, DELIV |
| C02·29 | Confirmarea recepției de către client | MISSING-AUTO | doar context: ORD; există în alt panou: SUPPLY |
| C02·30 | Solicitări de modificare sau anulare | PARTIAL-AUTO | CANCEL |
| C02·31 | Gestionarea incidentelor comerciale și reclamațiilor | PARTIAL-AUTO | INC |
| C02·32 | Recomandă o nouă comandă din istoricul clientului | MISSING-AUTO | doar context: ORD |
| C02·33 | Istoric complet fără suprascriere | MISSING-AUTO | – |
| C02·34 | Proiecție unică în toate interfețele | MISSING-AUTO | există în alt panou: SIM |
| C02·35 | Gestionare integrală pentru Admin | MISSING-AUTO | – |
| C02·36 | Configurare structurală exclusiv Master | MISSING-AUTO | – |
| C02·37 | Permisiuni individuale prin VAMA | MISSING-AUTO | există în alt panou: VAMA |
| C02·38 | Audit și trasabilitate completă | PARTIAL-AUTO | TRACE |
