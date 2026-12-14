# C07 — matricea de reconciliere (Client, pre-clasificare 14.12.2026)

Generat de `scripts/docs/reconciliere.mjs` din `../role-inventory/C07.md` (38 funcționalități, text original). Suprafața evaluată: **Client** — contează doar componentele disponibile acestui rol. Codurile din coloana „Componente” sunt în `CATALOG.md`. `PARTIAL-AUTO` = o componentă atinge funcționalitatea, nu că o acoperă integral.

| Status | Număr |
|---|---:|
| PARTIAL-AUTO (atinsă în cod) | 26 (68%) |
| MISSING-AUTO | 12 |
| MISSING (confirmat) | 0 |
| **Total** | **38** |

## Funcționalități

| ID | Funcționalitate | Status | Componente / motiv |
|---|---|---|---|
| C07·1 | Identificator unic pentru fiecare notificare | PARTIAL-AUTO | NOTIF |
| C07·2 | Centralizarea automată a evenimentelor autorizate | PARTIAL-AUTO | DOC |
| C07·3 | Asocierea cu profilul client C01 | MISSING-AUTO | doar context: ORD |
| C07·4 | Asocierea cu comanda sau cartonașul sursă | MISSING-AUTO | doar context: ORD; există în alt panou: VAMA |
| C07·5 | Acces direct la informația care a generat notificarea | PARTIAL-AUTO | NOTIF |
| C07·6 | Clasificarea notificărilor pe categorii | PARTIAL-AUTO | NOTIF |
| C07·7 | Clasificarea după prioritate | MISSING-AUTO | – |
| C07·8 | Separarea notificărilor informative de cele care necesită acțiune | PARTIAL-AUTO | NOTIF |
| C07·9 | Notificări privind siguranța alimentară | PARTIAL-AUTO | NOTIF |
| C07·10 | Notificări privind securitatea contului | PARTIAL-AUTO | NOTIF |
| C07·11 | Notificări privind evoluția producției | PARTIAL-AUTO | NOTIF |
| C07·12 | Notificări privind mortalitatea și compensările | PARTIAL-AUTO | MORT, PAY, NOTIF |
| C07·13 | Notificări financiare și contractuale | PARTIAL-AUTO | CONTR, NOTIF |
| C07·14 | Notificări privind livrarea | PARTIAL-AUTO | DELIV, NOTIF |
| C07·15 | Notificări privind soluționarea reclamațiilor | PARTIAL-AUTO | INC, NOTIF |
| C07·16 | Notificări privind loturile viitoare | PARTIAL-AUTO | LOT, NOTIF |
| C07·17 | Recomandări bazate pe istoricul clientului | MISSING-AUTO | doar context: ORD |
| C07·18 | Gestionarea preferințelor de notificare | PARTIAL-AUTO | NOTIF |
| C07·19 | Separarea comunicărilor esențiale de cele comerciale | PARTIAL-AUTO | NOTIF |
| C07·20 | Gestionarea consimțământului pentru comunicări comerciale | PARTIAL-AUTO | NOTIF, GDPR |
| C07·21 | Configurație individuală a canalelor de comunicare | PARTIAL-AUTO | NOTIF |
| C07·22 | Rezumat periodic al evenimentelor | PARTIAL-AUTO | NOTIF |
| C07·23 | Programarea notificărilor | PARTIAL-AUTO | NOTIF |
| C07·24 | Prevenirea notificărilor duplicate | PARTIAL-AUTO | NOTIF |
| C07·25 | Evidența notificărilor citite și necitite | PARTIAL-AUTO | NOTIF |
| C07·26 | Marcarea individuală sau colectivă drept citite | MISSING-AUTO | – |
| C07·27 | Monitorizarea expedierii și confirmărilor disponibile | MISSING-AUTO | – |
| C07·28 | Gestionarea erorilor și reîncercarea transmiterii | MISSING-AUTO | – |
| C07·29 | Escaladarea comunicărilor critice nerecepționate conform procedurii | PARTIAL-AUTO | INC, NOTIF |
| C07·30 | Șabloane centralizate în română și engleză | MISSING-AUTO | – |
| C07·31 | Protejarea datelor private în notificările externe | PARTIAL-AUTO | NOTIF |
| C07·32 | Verificarea permisiunilor inclusiv la deschiderea notificării | PARTIAL-AUTO | NOTIF |
| C07·33 | Istoricul integral al comunicărilor | PARTIAL-AUTO | NOTIF |
| C07·34 | Proiecție unică în toate interfețele | MISSING-AUTO | există în alt panou: SIM |
| C07·35 | Gestionare integrală pentru Admin | MISSING-AUTO | – |
| C07·36 | Configurare structurală exclusiv Master | MISSING-AUTO | – |
| C07·37 | Permisiuni individuale prin VAMA | MISSING-AUTO | există în alt panou: VAMA |
| C07·38 | Audit și trasabilitate completă | PARTIAL-AUTO | TRACE |
