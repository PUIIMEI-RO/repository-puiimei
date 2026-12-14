# C06 — matricea de reconciliere (Client, pre-clasificare 14.12.2026)

Generat de `scripts/docs/reconciliere.mjs` din `../role-inventory/C06.md` (42 funcționalități, text original). Suprafața evaluată: **Client** — contează doar componentele disponibile acestui rol. Codurile din coloana „Componente” sunt în `CATALOG.md`. `PARTIAL-AUTO` = o componentă atinge funcționalitatea, nu că o acoperă integral.

| Status | Număr |
|---|---:|
| PARTIAL-AUTO (atinsă în cod) | 19 (45%) |
| MISSING-AUTO | 23 |
| MISSING (confirmat) | 0 |
| **Total** | **42** |

## Funcționalități

| ID | Funcționalitate | Status | Componente / motiv |
|---|---|---|---|
| C06·1 | Identificator unic și permanent pentru fiecare sesizare | PARTIAL-AUTO | INC |
| C06·2 | Asocierea cu profilul client C01 | MISSING-AUTO | doar context: ORD |
| C06·3 | Asocierea cu comanda contractuală C02 | PARTIAL-AUTO | ORD, CONTR |
| C06·4 | Asocierea cu lotul și țarcul sursă | PARTIAL-AUTO | LOT, TARC |
| C06·5 | Asocierea cu livrarea și coletul afectat | PARTIAL-AUTO | DELIV |
| C06·6 | Asocierea cu plățile și documentele C04 | PARTIAL-AUTO | PAY, DOC |
| C06·7 | Categorii și subcategorii configurabile | MISSING-AUTO | – |
| C06·8 | Clasificarea incidentelor după prioritate | PARTIAL-AUTO | INC |
| C06·9 | Distribuirea automată către responsabil | MISSING-AUTO | – |
| C06·10 | Asistent contextual pentru client | MISSING-AUTO | doar context: ORD |
| C06·11 | Transfer către operator uman | MISSING-AUTO | – |
| C06·12 | Crearea sesizărilor direct din cartonașele sursă | PARTIAL-AUTO | INC |
| C06·13 | Preluarea automată a informațiilor existente | MISSING-AUTO | – |
| C06·14 | Atașarea fotografiilor și documentelor | PARTIAL-AUTO | LOG, DOC |
| C06·15 | Comunicare între client și responsabil în cadrul sesizării | PARTIAL-AUTO | ORD, INC, NOTIF |
| C06·16 | Separarea conversației publice de notele interne | MISSING-AUTO | – |
| C06·17 | Termene de răspuns și soluționare configurabile | MISSING-AUTO | – |
| C06·18 | Escaladarea automată a termenelor depășite | PARTIAL-AUTO | INC |
| C06·19 | Notificarea clientului la modificarea stării | PARTIAL-AUTO | ORD, NOTIF |
| C06·20 | Vizualizarea progresului soluționării | MISSING-AUTO | – |
| C06·21 | Gestionarea incidentelor privind siguranța alimentară | PARTIAL-AUTO | INC |
| C06·22 | Identificarea tuturor comenzilor potențial afectate | MISSING-AUTO | – |
| C06·23 | Conectarea cu responsabilul veterinar | MISSING-AUTO | există în alt panou: VET |
| C06·24 | Conectarea incidentelor cu harta operațională G09 | PARTIAL-AUTO | INC |
| C06·25 | Blocarea operațiunilor afectate conform procedurii aprobate | MISSING-AUTO | – |
| C06·26 | Gestionarea completării produselor lipsă | PARTIAL-AUTO | MORT |
| C06·27 | Gestionarea compensărilor și livrărilor decalate | PARTIAL-AUTO | PAY, DELIV |
| C06·28 | Gestionarea solicitărilor de rambursare prin C04 | MISSING-AUTO | există în alt panou: INV |
| C06·29 | Aprobarea soluțiilor financiare conform permisiunilor | MISSING-AUTO | există în alt panou: TASK, VAMA |
| C06·30 | Prevenirea compensărilor și rambursărilor duplicate | PARTIAL-AUTO | PAY |
| C06·31 | Confirmarea soluționării de către client | MISSING-AUTO | doar context: ORD |
| C06·32 | Posibilitatea contestării sau redeschiderii sesizării | PARTIAL-AUTO | INC |
| C06·33 | Evaluarea satisfacției clientului | MISSING-AUTO | doar context: ORD |
| C06·34 | Integrarea evaluărilor în indicatorii G08 | MISSING-AUTO | există în alt panou: ANALYT |
| C06·35 | Analiza cauzelor și incidentelor recurente | PARTIAL-AUTO | INC |
| C06·36 | Istoric complet fără suprascriere | MISSING-AUTO | – |
| C06·37 | Protejarea informațiilor private | MISSING-AUTO | – |
| C06·38 | Proiecție unică în toate interfețele | MISSING-AUTO | există în alt panou: SIM |
| C06·39 | Gestionare integrală pentru Admin | MISSING-AUTO | – |
| C06·40 | Configurare structurală exclusiv Master | MISSING-AUTO | – |
| C06·41 | Permisiuni individuale prin VAMA | MISSING-AUTO | există în alt panou: VAMA |
| C06·42 | Audit și trasabilitate completă | PARTIAL-AUTO | TRACE |
