# ML09 — matricea de reconciliere (Manager local, pre-clasificare 14.12.2026)

Generat de `scripts/docs/reconciliere.mjs` din `../role-inventory/ML09.md` (54 funcționalități, text original). Suprafața evaluată: **Manager local** — contează doar componentele disponibile acestui rol. Codurile din coloana „Componente” sunt în `CATALOG.md`. `PARTIAL-AUTO` = o componentă atinge funcționalitatea, nu că o acoperă integral.

| Status | Număr |
|---|---:|
| PARTIAL-AUTO (atinsă în cod) | 15 (28%) |
| MISSING-AUTO | 38 |
| MISSING (confirmat) | 1 |
| **Total** | **54** |

## Pe secțiuni

| Secțiune | Funcționalități | Atinse în cod |
|---|---:|---:|
| Planificarea sacrificării | 8 | 2 (25%) |
| Verificări premergătoare | 8 | 3 (38%) |
| Sacrificare și evidență fizică | 10 | 2 (20%) |
| Alocarea și pregătirea comenzilor | 10 | 0 (0%) |
| Logistică și predare | 9 | 6 (67%) |
| Reconciliere și finalizare | 9 | 2 (22%) |

## Funcționalități

| ID | Funcționalitate | Status | Componente / motiv |
|---|---|---|---|
| ML09.01 | Centralizarea loturilor apropiate de maturitate | MISSING-AUTO | doar context: LOT |
| ML09.02 | Calendarul sacrificărilor pe teritoriu | MISSING-AUTO | doar context: TERR; există în alt panou: SLAUGHTER |
| ML09.03 | Estimarea volumului de produs finit | MISSING-AUTO | există în alt panou: SLAUGHTER |
| ML09.04 | Corelarea programului cu precomenzile confirmate | MISSING-AUTO | – |
| ML09.05 | Planificarea personalului auxiliar | MISSING-AUTO | – |
| ML09.06 | Planificarea echipamentelor necesare | PARTIAL-AUTO | EQUIP |
| ML09.07 | Calculul necesarului de consumabile și ambalaje | PARTIAL-AUTO | STOCK |
| ML09.08 | Corelarea programului cu disponibilitatea transportului | MISSING-AUTO | există în alt panou: DELIV |
| ML09.09 | Checklist operațional înaintea sacrificării | MISSING-AUTO | există în alt panou: SLAUGHTER |
| ML09.10 | Verificarea conformității veterinare și documentelor | PARTIAL-AUTO | VET, DOC |
| ML09.11 | Verificarea perioadelor de așteptare și restricțiilor active | MISSING-AUTO | – |
| ML09.12 | Confirmarea efectivului disponibil | MISSING-AUTO | doar context: LOT |
| ML09.13 | Verificarea echipamentelor și infrastructurii | PARTIAL-AUTO | EQUIP |
| ML09.14 | Verificarea stocurilor necesare | PARTIAL-AUTO | STOCK |
| ML09.15 | Confirmarea personalului responsabil | MISSING-AUTO | – |
| ML09.16 | Solicitarea autorizării operaționale | MISSING-AUTO | – |
| ML09.17 | Confirmarea începerii operațiunilor | MISSING-AUTO | – |
| ML09.18 | Înregistrarea participanților și responsabilităților | MISSING-AUTO | – |
| ML09.19 | Evidența efectivului sacrificat | MISSING-AUTO | doar context: LOT; există în alt panou: SLAUGHTER |
| ML09.20 | Înregistrarea greutății vii măsurate conform protocolului | MISSING-AUTO | există în alt panou: WEIGH |
| ML09.21 | Cântărirea individuală a produselor finite | MISSING-AUTO | există în alt panou: WEIGH |
| ML09.22 | Înregistrarea greutății brute, tarei și greutății nete | MISSING-AUTO | există în alt panou: WEIGH |
| ML09.23 | Evidența diferențelor de masă și a subproduselor | MISSING-AUTO | – |
| ML09.24 | Calculul randamentului real de sacrificare | MISSING-AUTO | există în alt panou: SLAUGHTER |
| ML09.25 | Evidența consumabilelor utilizate | PARTIAL-AUTO | STOCK |
| ML09.26 | Înregistrarea neconformităților constatate | PARTIAL-AUTO | INC |
| ML09.27 | Identificator unic pentru fiecare produs finit | MISSING-AUTO | există în alt panou: SLAUGHTER |
| ML09.28 | Asocierea produsului cu lotul de proveniență | MISSING-AUTO | doar context: LOT; există în alt panou: PUI, TRACE |
| ML09.29 | Alocarea individuală a produselor pe comenzi | MISSING-AUTO | există în alt panou: ALLOC |
| ML09.30 | Verificarea numărului de pui alocați fiecărei comenzi | MISSING-AUTO | există în alt panou: ALLOC |
| ML09.31 | Calculul greutății nete totale pe comandă | MISSING-AUTO | doar context: ORD; există în alt panou: WEIGH |
| ML09.32 | Identificarea deficitului sau excedentului de producție | MISSING-AUTO | – |
| ML09.33 | Propunerea compensării între loturi eligibile | MISSING-AUTO | doar context: LOT; există în alt panou: PAY, GEO |
| ML09.34 | Evidența comenzilor cu livrare parțială | MISSING-AUTO | există în alt panou: DELIV |
| ML09.35 | Generarea etichetelor și identificatorilor coletelor | MISSING-AUTO | există în alt panou: DELIV |
| ML09.36 | Verificarea ambalării și condițiilor de păstrare | MISSING-AUTO | există în alt panou: SLAUGHTER |
| ML09.37 | Generarea listei de colete disponibile pentru ridicare | MISSING-AUTO | există în alt panou: DELIV |
| ML09.38 | Acces la calendarul și atribuirea curselor autorizate | PARTIAL-AUTO | DOC |
| ML09.39 | Verificarea documentației de transport | PARTIAL-AUTO | DOC |
| ML09.40 | Monitorizarea circuitului celor trei coduri QR | PARTIAL-AUTO | TARC |
| ML09.41 | Confirmarea predării fizice către curier | MISSING-AUTO | există în alt panou: DELIV |
| ML09.42 | Acces la fotografiile și măsurătorile de la predare | PARTIAL-AUTO | LOG |
| ML09.43 | Monitorizarea livrărilor aferente teritoriului | MISSING-AUTO | doar context: TERR; există în alt panou: DELIV |
| ML09.44 | Identificarea coletelor nelivrate, refuzate sau neconforme | PARTIAL-AUTO | INC |
| ML09.45 | Generarea incidentelor logistice și escaladarea acestora | PARTIAL-AUTO | INC |
| ML09.46 | Calculul automat al valorii finale pe baza greutății nete și prețului contractual | MISSING-AUTO | există în alt panou: WEIGH, CONTR, PRICE |
| ML09.47 | Vizualizarea situației financiare a comenzilor autorizate | PARTIAL-AUTO | DOC |
| ML09.48 | Reconcilierea efectivului sacrificat cu produsele și comenzile | MISSING-AUTO | doar context: LOT; există în alt panou: SLAUGHTER |
| ML09.49 | Confirmarea finalizării fizice a lotului | MISSING-AUTO | doar context: LOT |
| ML09.50 | Generarea sarcinilor de igienizare și pregătire pentru următorul ciclu | PARTIAL-AUTO | LOT, TASK |
| ML09.51 | Raportul final de sacrificare și livrare | MISSING-AUTO | există în alt panou: SLAUGHTER, DELIV, ANALYT |
| ML09.52 | Istoric, audit și trasabilitate individuală | MISSING-AUTO | există în alt panou: TRACE, AUDIT |
| ML09.53 | Indicatori de randament și eficiență operațională | MISSING-AUTO | există în alt panou: ANALYT |
| ML09.54 | Asistent AI contextual pentru proceduri și coordonare | MISSING | Nu există asistent / agent AI în cod. |
