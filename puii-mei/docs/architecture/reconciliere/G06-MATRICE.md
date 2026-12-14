# G06 — matricea de reconciliere (Gospodar, pre-clasificare 14.12.2026)

Generat de `scripts/docs/reconciliere.mjs` din `../role-inventory/G06.md` (33 funcționalități, text original). Suprafața evaluată: **Gospodar** — contează doar componentele disponibile acestui rol. Codurile din coloana „Componente” sunt în `CATALOG.md`. `PARTIAL-AUTO` = o componentă atinge funcționalitatea, nu că o acoperă integral.

| Status | Număr |
|---|---:|
| PARTIAL-AUTO (atinsă în cod) | 22 (67%) |
| MISSING-AUTO | 11 |
| MISSING (confirmat) | 0 |
| **Total** | **33** |

## Funcționalități

| ID | Funcționalitate | Status | Componente / motiv |
|---|---|---|---|
| G06·1 | Identificator permanent pentru fiecare echipament | PARTIAL-AUTO | EQUIP |
| G06·2 | Catalog centralizat de categorii | MISSING-AUTO | – |
| G06·3 | Inventariere de către managerul local | MISSING-AUTO | – |
| G06·4 | Fotografii și specificații tehnice | PARTIAL-AUTO | LOG |
| G06·5 | Asociere cu gospodăria și țarcul | PARTIAL-AUTO | GOSP, TARC |
| G06·6 | Integrare cu planul topografic unde este aplicabilă | MISSING-AUTO | există în alt panou: ANALYT |
| G06·7 | Separarea proprietarului de finanțator și utilizator | PARTIAL-AUTO | USER |
| G06·8 | Evidența furnizorilor și achizițiilor | PARTIAL-AUTO | SUPPLY |
| G06·9 | Conectare la modulul investiții | PARTIAL-AUTO | INV |
| G06·10 | Facturi și documente de achiziție | PARTIAL-AUTO | SUPPLY, FEE, DOC |
| G06·11 | Garanții și manuale de utilizare | MISSING-AUTO | – |
| G06·12 | Permisiuni distincte de previzualizare și descărcare | MISSING-AUTO | există în alt panou: VAMA |
| G06·13 | Identificare opțională prin QR | PARTIAL-AUTO | QR |
| G06·14 | Istoric complet al echipamentului | PARTIAL-AUTO | EQUIP |
| G06·15 | Raportarea defecțiunilor de către gospodar | MISSING-AUTO | doar context: GOSP; există în alt panou: ANALYT |
| G06·16 | Notificarea managerului local | PARTIAL-AUTO | NOTIF |
| G06·17 | Clasificarea priorității incidentelor | PARTIAL-AUTO | INC |
| G06·18 | Mentenanță preventivă programată | PARTIAL-AUTO | EQUIP |
| G06·19 | Flux complet de mentenanță corectivă | PARTIAL-AUTO | EQUIP |
| G06·20 | Gestionarea intervențiilor în garanție | PARTIAL-AUTO | INC |
| G06·21 | Aprobarea cheltuielilor conform regulilor financiare | PARTIAL-AUTO | EXPENSE, TASK |
| G06·22 | Verificarea echipamentului după intervenție | PARTIAL-AUTO | INC, EQUIP |
| G06·23 | Conectarea incidentelor la harta operațională | PARTIAL-AUTO | INC |
| G06·24 | Evaluarea impactului asupra capacității | PARTIAL-AUTO | CAP |
| G06·25 | Blocarea capacității afectate când este necesar | PARTIAL-AUTO | CAP |
| G06·26 | Protejarea comenzilor deja confirmate | MISSING-AUTO | – |
| G06·27 | Evidența transferurilor între țarcuri și gospodării | PARTIAL-AUTO | GOSP, TARC |
| G06·28 | Scoaterea din funcțiune și arhivarea | PARTIAL-AUTO | DOC |
| G06·29 | Evidența costurilor și amortizării aplicabile | MISSING-AUTO | – |
| G06·30 | Gestionare integrală pentru Admin | MISSING-AUTO | – |
| G06·31 | Configurare structurală exclusiv Master | MISSING-AUTO | – |
| G06·32 | Permisiuni individuale prin VAMA | MISSING-AUTO | există în alt panou: VAMA |
| G06·33 | Audit și trasabilitate completă | PARTIAL-AUTO | TRACE |
