# C01 — matricea de reconciliere (Client, pre-clasificare 14.12.2026)

Generat de `scripts/docs/reconciliere.mjs` din `../role-inventory/C01.md` (31 funcționalități, text original). Suprafața evaluată: **Client** — contează doar componentele disponibile acestui rol. Codurile din coloana „Componente” sunt în `CATALOG.md`. `PARTIAL-AUTO` = o componentă atinge funcționalitatea, nu că o acoperă integral.

| Status | Număr |
|---|---:|
| PARTIAL-AUTO (atinsă în cod) | 15 (48%) |
| MISSING-AUTO | 16 |
| MISSING (confirmat) | 0 |
| **Total** | **31** |

## Funcționalități

| ID | Funcționalitate | Status | Componente / motiv |
|---|---|---|---|
| C01·1 | Identificator permanent pentru fiecare client | MISSING-AUTO | doar context: ORD |
| C01·2 | Profil unic independent de numărul comenzilor | MISSING-AUTO | – |
| C01·3 | Crearea automată a profilului în fluxul primei precomenzi | MISSING-AUTO | – |
| C01·4 | Fără înregistrare separată obligatorie înainte de precomandă | MISSING-AUTO | doar context: ORD |
| C01·5 | Verificarea identității la asocierea comenzilor ulterioare | PARTIAL-AUTO | USER |
| C01·6 | Acces individual prin număr comandă și cheie | MISSING-AUTO | doar context: ORD |
| C01·7 | Acces separat la profilul complet | MISSING-AUTO | – |
| C01·8 | Interfață web optimizată pentru telefon | MISSING-AUTO | – |
| C01·9 | Posibilitatea existenței mai multor adrese de livrare | PARTIAL-AUTO | ADDR, DELIV |
| C01·10 | Separarea adreselor de livrare de cele de facturare | PARTIAL-AUTO | ADDR, DELIV |
| C01·11 | Gestionarea datelor personale proprii | PARTIAL-AUTO | GDPR |
| C01·12 | Suport pentru persoane fizice și juridice eligibile | PARTIAL-AUTO | GEO |
| C01·13 | Comenzi simultane la mai multe gospodării | MISSING-AUTO | doar context: GOSP |
| C01·14 | Centralizarea contractelor proprii | PARTIAL-AUTO | CONTR |
| C01·15 | Centralizarea avansurilor și plăților | PARTIAL-AUTO | PAY |
| C01·16 | Acces la documentele fiscale proprii | PARTIAL-AUTO | DOC |
| C01·17 | Previzualizare și descărcare prin permisiuni distincte | MISSING-AUTO | există în alt panou: VAMA |
| C01·18 | Urmărirea producției din înregistrările sursă | MISSING-AUTO | – |
| C01·19 | Urmărirea livrărilor proprii | PARTIAL-AUTO | DELIV |
| C01·20 | Istoric complet al comenzilor | MISSING-AUTO | – |
| C01·21 | Indicatori personali calculați automat | MISSING-AUTO | există în alt panou: ANALYT |
| C01·22 | Preferințe individuale de notificare | PARTIAL-AUTO | NOTIF |
| C01·23 | Sesizări și asistență | PARTIAL-AUTO | INC |
| C01·24 | Gestionarea acordurilor și consimțămintelor | PARTIAL-AUTO | GDPR |
| C01·25 | Colectarea minimă a datelor personale | PARTIAL-AUTO | GDPR |
| C01·26 | Acces operațional limitat pentru manager și gospodar | MISSING-AUTO | doar context: GOSP |
| C01·27 | Acces logistic limitat pentru curier | PARTIAL-AUTO | DELIV |
| C01·28 | Gestionare integrală pentru Admin | MISSING-AUTO | – |
| C01·29 | Configurare structurală exclusiv Master | MISSING-AUTO | – |
| C01·30 | Proiecții informaționale prin VAMA fără duplicarea datelor | MISSING-AUTO | există în alt panou: VAMA, SIM |
| C01·31 | Audit și trasabilitate completă | PARTIAL-AUTO | TRACE |
