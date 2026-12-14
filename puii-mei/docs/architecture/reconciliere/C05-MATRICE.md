# C05 — matricea de reconciliere (Client, pre-clasificare 14.12.2026)

Generat de `scripts/docs/reconciliere.mjs` din `../role-inventory/C05.md` (44 funcționalități, text original). Suprafața evaluată: **Client** — contează doar componentele disponibile acestui rol. Codurile din coloana „Componente” sunt în `CATALOG.md`. `PARTIAL-AUTO` = o componentă atinge funcționalitatea, nu că o acoperă integral.

| Status | Număr |
|---|---:|
| PARTIAL-AUTO (atinsă în cod) | 29 (66%) |
| MISSING-AUTO | 15 |
| MISSING (confirmat) | 0 |
| **Total** | **44** |

## Funcționalități

| ID | Funcționalitate | Status | Componente / motiv |
|---|---|---|---|
| C05·1 | Identificator unic pentru fiecare livrare | PARTIAL-AUTO | DELIV |
| C05·2 | Asocierea cu comanda contractuală C02 | PARTIAL-AUTO | ORD, CONTR |
| C05·3 | Asocierea cu gospodăria producătoare | MISSING-AUTO | doar context: GOSP |
| C05·4 | Asocierea cu loturile și țarcurile sursă | PARTIAL-AUTO | LOT, TARC |
| C05·5 | Gestionarea livrărilor integrale și parțiale | PARTIAL-AUTO | DELIV |
| C05·6 | Identificarea individuală a coletelor | PARTIAL-AUTO | DELIV |
| C05·7 | Afișarea cantității și greutății reale expediate | PARTIAL-AUTO | WEIGH |
| C05·8 | Afișarea cantității rămase de livrat | MISSING-AUTO | – |
| C05·9 | Calendar și interval estimat de livrare | PARTIAL-AUTO | DELIV |
| C05·10 | Identificarea curierului alocat | PARTIAL-AUTO | ALLOC, DELIV |
| C05·11 | Integrarea sistemului cu trei coduri QR | PARTIAL-AUTO | QR |
| C05·12 | Acces securizat al curierului prin browser și PIN | PARTIAL-AUTO | DELIV, QR |
| C05·13 | Prevenirea reutilizării neautorizate a confirmărilor QR | PARTIAL-AUTO | QR, DOC |
| C05·14 | Confirmarea predării către curier | PARTIAL-AUTO | DELIV |
| C05·15 | Fotografie obligatorie la ridicare | PARTIAL-AUTO | LOG |
| C05·16 | Înregistrarea orei și poziției la ridicare | MISSING-AUTO | – |
| C05·17 | Înregistrarea poziției GPS la fiecare livrare | PARTIAL-AUTO | DELIV, COLD |
| C05·18 | Interogarea poziției curierului la cerere | PARTIAL-AUTO | ORD, DELIV |
| C05·19 | Afișarea vechimii ultimei poziții GPS | PARTIAL-AUTO | TARC, COLD |
| C05·20 | Estimarea dinamică a orei de sosire | MISSING-AUTO | – |
| C05·21 | Notificarea clientului înainte de sosire | PARTIAL-AUTO | ORD, NOTIF |
| C05·22 | Protejarea adreselor celorlalți clienți | PARTIAL-AUTO | ORD, ADDR |
| C05·23 | Înregistrarea temperaturii la ridicare și fiecare livrare | PARTIAL-AUTO | DELIV, COLD |
| C05·24 | Alerte pentru neconformitatea temperaturii | PARTIAL-AUTO | COLD, INC, NOTIF |
| C05·25 | Verificarea produselor la recepție | MISSING-AUTO | există în alt panou: SUPPLY |
| C05·26 | Fotografie obligatorie la recepție | PARTIAL-AUTO | LOG |
| C05·27 | Confirmarea recepției prin QR | PARTIAL-AUTO | QR |
| C05·28 | Conectarea soldului aferent livrării la C04 | PARTIAL-AUTO | PAY, DELIV |
| C05·29 | Transfer bancar și plată online la livrare | PARTIAL-AUTO | PAY, DELIV |
| C05·30 | Separarea recepției fizice de confirmarea financiară | MISSING-AUTO | există în alt panou: SUPPLY |
| C05·31 | Gestionarea absenței clientului | MISSING-AUTO | doar context: ORD |
| C05·32 | Gestionarea refuzului recepției | MISSING-AUTO | există în alt panou: SUPPLY |
| C05·33 | Gestionarea produselor lipsă sau deteriorate | MISSING-AUTO | – |
| C05·34 | Gestionarea întârzierilor și reprogramărilor | MISSING-AUTO | – |
| C05·35 | Trasabilitatea incidentelor logistice | PARTIAL-AUTO | TRACE, INC |
| C05·36 | Conectarea la modulul de reclamații C06 | PARTIAL-AUTO | INC |
| C05·37 | Conectarea la harta operațională G09 | MISSING-AUTO | există în alt panou: MAP |
| C05·38 | Protejarea datelor personale și a poziției în afara cursei active | PARTIAL-AUTO | GDPR |
| C05·39 | Istoricul integral al livrărilor | PARTIAL-AUTO | DELIV |
| C05·40 | Proiecție unică în toate interfețele | MISSING-AUTO | există în alt panou: SIM |
| C05·41 | Gestionare integrală pentru Admin | MISSING-AUTO | – |
| C05·42 | Configurare structurală exclusiv Master | MISSING-AUTO | – |
| C05·43 | Permisiuni individuale prin VAMA | MISSING-AUTO | există în alt panou: VAMA |
| C05·44 | Audit și trasabilitate completă | PARTIAL-AUTO | TRACE |
