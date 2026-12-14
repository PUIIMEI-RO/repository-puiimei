# C04 — matricea de reconciliere (Client, pre-clasificare 14.12.2026)

Generat de `scripts/docs/reconciliere.mjs` din `../role-inventory/C04.md` (34 funcționalități, text original). Suprafața evaluată: **Client** — contează doar componentele disponibile acestui rol. Codurile din coloana „Componente” sunt în `CATALOG.md`. `PARTIAL-AUTO` = o componentă atinge funcționalitatea, nu că o acoperă integral.

| Status | Număr |
|---|---:|
| PARTIAL-AUTO (atinsă în cod) | 20 (59%) |
| MISSING-AUTO | 14 |
| MISSING (confirmat) | 0 |
| **Total** | **34** |

## Funcționalități

| ID | Funcționalitate | Status | Componente / motiv |
|---|---|---|---|
| C04·1 | Cartonaș financiar unic pentru fiecare comandă contractuală | PARTIAL-AUTO | ORD, CONTR |
| C04·2 | Identificarea gospodăriei beneficiare a plăților | PARTIAL-AUTO | GOSP, PAY |
| C04·3 | Separarea valorii estimate de valoarea finală | MISSING-AUTO | – |
| C04·4 | Păstrarea prețului/kg contractual | PARTIAL-AUTO | CONTR, PRICE |
| C04·5 | Preluarea automată a greutății reale după sacrificare | PARTIAL-AUTO | WEIGH, SLAUGHTER |
| C04·6 | Calcularea automată a valorii finale | MISSING-AUTO | – |
| C04·7 | Evidența avansului solicitat și achitat | PARTIAL-AUTO | PAY |
| C04·8 | Includerea rezervei temporare de mortalitate în avans | PARTIAL-AUTO | MORT, PAY |
| C04·9 | Deducerea integrală a avansului fără dublare | PARTIAL-AUTO | PAY |
| C04·10 | Închiderea rezervei la decontarea finală | PARTIAL-AUTO | PAY |
| C04·11 | Compensarea mortalității fără majorarea prețului contractual | PARTIAL-AUTO | MORT, CONTR, PAY, PRICE |
| C04·12 | Calcularea automată a soldului | PARTIAL-AUTO | PAY |
| C04·13 | Gestionarea eventualelor diferențe de rambursat | MISSING-AUTO | – |
| C04·14 | Evidența financiară a livrărilor parțiale și decalate | PARTIAL-AUTO | DELIV |
| C04·15 | Separarea inițierii plății de confirmarea încasării | PARTIAL-AUTO | PAY |
| C04·16 | Confirmarea plăților prin reconciliere | PARTIAL-AUTO | PAY |
| C04·17 | Prevenirea dublării tranzacțiilor | MISSING-AUTO | – |
| C04·18 | Istoricul cronologic al tuturor plăților | PARTIAL-AUTO | PAY |
| C04·19 | Notificări privind termenele și confirmările de plată | PARTIAL-AUTO | PAY, NOTIF |
| C04·20 | Acces la contract și la versiunile acceptate | PARTIAL-AUTO | CONTR |
| C04·21 | Acces la documentele aferente avansului | PARTIAL-AUTO | PAY, DOC |
| C04·22 | Acces la documentele fiscale finale | PARTIAL-AUTO | DOC |
| C04·23 | Acces la fișa de cântărire | PARTIAL-AUTO | WEIGH |
| C04·24 | Acces la documentele de livrare și recepție | PARTIAL-AUTO | DELIV, DOC |
| C04·25 | Previzualizare și descărcare distincte | MISSING-AUTO | – |
| C04·26 | Gestionarea solicitărilor de rambursare | MISSING-AUTO | există în alt panou: INV |
| C04·27 | Semnalarea diferențelor financiare de către client | MISSING-AUTO | doar context: ORD |
| C04·28 | Protejarea costurilor și remunerațiilor interne | MISSING-AUTO | – |
| C04·29 | Protejarea datelor bancare sensibile | MISSING-AUTO | – |
| C04·30 | Proiecție financiară identică în toate interfețele | MISSING-AUTO | există în alt panou: SIM |
| C04·31 | Gestionare integrală pentru Admin | MISSING-AUTO | – |
| C04·32 | Configurare structurală exclusiv Master | MISSING-AUTO | – |
| C04·33 | Permisiuni individuale prin VAMA | MISSING-AUTO | există în alt panou: VAMA |
| C04·34 | Istoric fără suprascriere și audit complet | MISSING-AUTO | există în alt panou: AUDIT |
