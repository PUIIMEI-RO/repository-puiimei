# C08 — matricea de reconciliere (Client, pre-clasificare 14.12.2026)

Generat de `scripts/docs/reconciliere.mjs` din `../role-inventory/C08.md` (38 funcționalități, text original). Suprafața evaluată: **Client** — contează doar componentele disponibile acestui rol. Codurile din coloana „Componente” sunt în `CATALOG.md`. `PARTIAL-AUTO` = o componentă atinge funcționalitatea, nu că o acoperă integral.

| Status | Număr |
|---|---:|
| PARTIAL-AUTO (atinsă în cod) | 20 (53%) |
| MISSING-AUTO | 18 |
| MISSING (confirmat) | 0 |
| **Total** | **38** |

## Funcționalități

| ID | Funcționalitate | Status | Componente / motiv |
|---|---|---|---|
| C08·1 | Conectarea directă la profilul unic C01 | MISSING-AUTO | – |
| C08·2 | Evitarea duplicării datelor clientului | MISSING-AUTO | doar context: ORD |
| C08·3 | Gestionarea datelor personale | PARTIAL-AUTO | GDPR |
| C08·4 | Gestionarea numerelor de telefon și adreselor de e-mail | PARTIAL-AUTO | ADDR, NOTIF |
| C08·5 | Verificarea modificărilor datelor de contact | MISSING-AUTO | – |
| C08·6 | Gestionarea mai multor adrese de livrare | PARTIAL-AUTO | ADDR, DELIV |
| C08·7 | Verificarea eligibilității comerciale a adreselor | PARTIAL-AUTO | ADDR, GEO |
| C08·8 | Selectarea adresei preferate | PARTIAL-AUTO | ADDR |
| C08·9 | Păstrarea datelor istorice ale comenzilor și contractelor | PARTIAL-AUTO | CONTR |
| C08·10 | Gestionarea gospodăriilor favorite | MISSING-AUTO | doar context: GOSP |
| C08·11 | Gestionarea tipului de producție preferat | MISSING-AUTO | – |
| C08·12 | Gestionarea cantităților preferate | MISSING-AUTO | – |
| C08·13 | Recomandări comerciale fără generarea automată de comenzi | MISSING-AUTO | doar context: ORD |
| C08·14 | Conectarea preferințelor de notificare la C07 | PARTIAL-AUTO | NOTIF |
| C08·15 | Gestionarea consimțămintelor individuale | PARTIAL-AUTO | GDPR |
| C08·16 | Selectarea limbii română sau engleză | MISSING-AUTO | – |
| C08·17 | Selectarea temei luminoase sau întunecate | MISSING-AUTO | – |
| C08·18 | Sincronizarea preferințelor între dispozitive | MISSING-AUTO | – |
| C08·19 | Autentificare securizată la fiecare sesiune | PARTIAL-AUTO | USER |
| C08·20 | Gestionarea sesiunilor active | PARTIAL-AUTO | USER |
| C08·21 | Evidența dispozitivelor conectate fără exceptarea de la autentificare | PARTIAL-AUTO | USER |
| C08·22 | Revocarea sesiunilor individuale | PARTIAL-AUTO | USER |
| C08·23 | Recuperarea securizată a accesului | MISSING-AUTO | există în alt panou: BACKUP |
| C08·24 | Reverificarea identității pentru modificări sensibile | PARTIAL-AUTO | USER |
| C08·25 | Notificarea modificărilor de securitate | PARTIAL-AUTO | NOTIF |
| C08·26 | Acces la istoricul relevant al contului | MISSING-AUTO | – |
| C08·27 | Acces la condiții și versiunile documentelor acceptate | PARTIAL-AUTO | DOC |
| C08·28 | Solicitarea exportului datelor personale | PARTIAL-AUTO | GDPR |
| C08·29 | Solicitarea rectificării datelor personale | PARTIAL-AUTO | GDPR |
| C08·30 | Solicitarea dezactivării sau ștergerii contului | MISSING-AUTO | – |
| C08·31 | Verificarea obligațiilor contractuale active | PARTIAL-AUTO | CONTR |
| C08·32 | Păstrarea documentelor conform regulilor de retenție aprobate | PARTIAL-AUTO | DOC |
| C08·33 | Conectarea solicitărilor de asistență la C06 | MISSING-AUTO | – |
| C08·34 | Proiecție unică în toate interfețele | MISSING-AUTO | există în alt panou: SIM |
| C08·35 | Gestionare integrală operațională pentru Admin | MISSING-AUTO | – |
| C08·36 | Configurare structurală exclusiv Master | MISSING-AUTO | – |
| C08·37 | Permisiuni individuale prin VAMA | MISSING-AUTO | există în alt panou: VAMA |
| C08·38 | Audit și trasabilitate completă | PARTIAL-AUTO | TRACE |
