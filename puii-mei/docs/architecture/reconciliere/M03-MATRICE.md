# M03 — matricea de reconciliere (MASTER, pre-clasificare 14.12.2026)

Generat de `scripts/docs/reconciliere.mjs` din `../master-inventory/M03.md` (335 funcționalități, text original). Suprafața evaluată: **MASTER** — contează doar componentele disponibile acestui rol. Codurile din coloana „Componente” sunt în `CATALOG.md`. `PARTIAL-AUTO` = o componentă atinge funcționalitatea, nu că o acoperă integral.

| Status | Număr |
|---|---:|
| PARTIAL-AUTO (atinsă în cod) | 144 (43%) |
| MISSING-AUTO | 184 |
| MISSING (confirmat) | 7 |
| **Total** | **335** |

## Pe secțiuni

| Secțiune | Funcționalități | Atinse în cod |
|---|---:|---:|
| M03.01 — Arhitectura financiară | 12 | 1 (8%) |
| M03.02 — Conturi bancare și mandate | 15 | 11 (73%) |
| M03.03 — Integrarea serviciilor bancare | 14 | 2 (14%) |
| M03.04 — Catalogul central de costuri | 22 | 6 (27%) |
| M03.05 — Prețuri de referință | 14 | 12 (86%) |
| M03.06 — Motorul de calcul economic | 20 | 2 (10%) |
| M03.07 — Mecanismul prețului contractual | 16 | 8 (50%) |
| M03.08 — Avansuri și rezervă temporară de mortalitate | 18 | 5 (28%) |
| M03.09 — Plăți și regularizări | 18 | 4 (22%) |
| M03.10 — Remunerațiile participanților | 18 | 5 (28%) |
| M03.11 — Investiții și recuperarea investițiilor | 20 | 17 (85%) |
| M03.12 — Bugete și necesar de finanțare | 16 | 4 (25%) |
| M03.13 — Furnizori, facturi și cheltuieli | 16 | 9 (56%) |
| M03.14 — Fiscalitate și contabilitate | 18 | 16 (89%) |
| M03.15 — Reconciliere financiară | 20 | 3 (15%) |
| M03.16 — Rentabilitate și performanță economică | 18 | 10 (56%) |
| M03.17 — Simulatorul financiar Master | 20 | 20 (100%) |
| M03.18 — Control financiar și audit | 20 | 6 (30%) |
| M03.19 — Versionare și asistent AI financiar | 20 | 3 (15%) |

## Funcționalități

| ID | Funcționalitate | Status | Componente / motiv |
|---|---|---|---|
| M03.01.01 | Definirea entităților financiare participante | MISSING-AUTO | doar context: ECON |
| M03.01.02 | Separarea patrimoniilor companiei și gospodăriilor | MISSING-AUTO | doar context: GOSP |
| M03.01.03 | Configurarea centrelor de cost | MISSING-AUTO | doar context: ECON, CONFIG |
| M03.01.04 | Configurarea centrelor de venit | MISSING-AUTO | doar context: ECON, CONFIG |
| M03.01.05 | Definirea circuitelor financiare | MISSING-AUTO | doar context: ECON; există în alt panou: TARC |
| M03.01.06 | Definirea responsabilităților financiare | MISSING-AUTO | doar context: ECON |
| M03.01.07 | Configurarea unităților economice de analiză | PARTIAL-AUTO | ECON, ANALYT, CONFIG |
| M03.01.08 | Configurarea monedelor acceptate | MISSING-AUTO | doar context: CONFIG |
| M03.01.09 | Configurarea regulilor de conversie valutară | MISSING-AUTO | doar context: CONFIG |
| M03.01.10 | Configurarea preciziei calculelor monetare | MISSING-AUTO | doar context: CONFIG |
| M03.01.11 | Configurarea regulilor de rotunjire | MISSING-AUTO | doar context: CONFIG |
| M03.01.12 | Configurarea perioadelor financiare | MISSING-AUTO | doar context: ECON, CONFIG |
| M03.02.01 | Definirea tipurilor de conturi bancare | PARTIAL-AUTO | USER |
| M03.02.02 | Configurarea relației dintre gospodărie și contul bancar | PARTIAL-AUTO | GOSP, USER, CONFIG |
| M03.02.03 | Configurarea conturilor companiei | PARTIAL-AUTO | USER, CONFIG |
| M03.02.04 | Configurarea mandatelor bancare | PARTIAL-AUTO | CONTR, CONFIG |
| M03.02.05 | Definirea limitelor mandatului pentru fiecare gospodărie | PARTIAL-AUTO | GOSP, CONTR |
| M03.02.06 | Configurarea drepturilor de consultare a conturilor | PARTIAL-AUTO | USER, CONFIG |
| M03.02.07 | Configurarea drepturilor de inițiere a plăților | MISSING-AUTO | doar context: CONFIG; există în alt panou: PAY |
| M03.02.08 | Configurarea drepturilor de aprobare a plăților | MISSING-AUTO | doar context: CONFIG; există în alt panou: PAY, TASK |
| M03.02.09 | Configurarea plafoanelor tranzacționale | MISSING-AUTO | doar context: CONFIG |
| M03.02.10 | Configurarea aprobărilor multiple | MISSING-AUTO | doar context: CONFIG; există în alt panou: TASK |
| M03.02.11 | Configurarea beneficiarilor autorizați | PARTIAL-AUTO | DOC, CONFIG |
| M03.02.12 | Configurarea perioadelor de valabilitate a mandatelor | PARTIAL-AUTO | CONTR, CONFIG |
| M03.02.13 | Configurarea suspendării mandatelor | PARTIAL-AUTO | CONTR, USER, CONFIG |
| M03.02.14 | Configurarea revocării mandatelor | PARTIAL-AUTO | CONTR, CONFIG |
| M03.02.15 | Prevenirea tranzacțiilor în afara mandatului | PARTIAL-AUTO | CONTR |
| M03.03.01 | Registrul integrărilor bancare | MISSING-AUTO | doar context: TECH |
| M03.03.02 | Configurarea furnizorilor de servicii bancare autorizați | PARTIAL-AUTO | DOC, CONFIG |
| M03.03.03 | Configurarea conexiunilor bancare | MISSING-AUTO | doar context: CONFIG |
| M03.03.04 | Configurarea importului extraselor | MISSING-AUTO | doar context: CONFIG |
| M03.03.05 | Configurarea sincronizării tranzacțiilor | MISSING-AUTO | doar context: CONFIG |
| M03.03.06 | Configurarea frecvenței sincronizării | MISSING-AUTO | doar context: CONFIG |
| M03.03.07 | Configurarea identificatorilor tranzacțiilor | MISSING-AUTO | doar context: CONFIG |
| M03.03.08 | Configurarea detectării tranzacțiilor duplicate | MISSING-AUTO | doar context: CONFIG |
| M03.03.09 | Configurarea tratării tranzacțiilor în așteptare | MISSING-AUTO | doar context: CONFIG |
| M03.03.10 | Configurarea tratării tranzacțiilor respinse | MISSING-AUTO | doar context: CONFIG |
| M03.03.11 | Configurarea tratării tranzacțiilor returnate | MISSING-AUTO | doar context: CONFIG |
| M03.03.12 | Configurarea procedurilor de indisponibilitate bancară | MISSING-AUTO | doar context: CONFIG |
| M03.03.13 | Configurarea alertelor privind expirarea conexiunilor | PARTIAL-AUTO | DOC, NOTIF, CONFIG |
| M03.03.14 | Configurarea jurnalizării operațiunilor bancare | MISSING-AUTO | doar context: CONFIG; există în alt panou: LOG |
| M03.04.01 | Crearea categoriilor de costuri | MISSING-AUTO | doar context: ECON |
| M03.04.02 | Crearea subcategoriilor de costuri | MISSING-AUTO | doar context: ECON |
| M03.04.03 | Definirea costurilor cu puii de o zi | MISSING-AUTO | doar context: ECON |
| M03.04.04 | Definirea costurilor cu furajele | PARTIAL-AUTO | FEED, ECON |
| M03.04.05 | Definirea costurilor cu așternutul | MISSING-AUTO | doar context: ECON; există în alt panou: STOCK |
| M03.04.06 | Definirea costurilor cu energia electrică | MISSING-AUTO | doar context: ECON |
| M03.04.07 | Definirea costurilor cu apa | MISSING-AUTO | doar context: ECON |
| M03.04.08 | Definirea costurilor veterinare | MISSING-AUTO | doar context: ECON; există în alt panou: VET |
| M03.04.09 | Definirea costurilor cu tratamentele autorizate | PARTIAL-AUTO | ECON, DOC |
| M03.04.10 | Definirea costurilor cu personalul | MISSING-AUTO | doar context: ECON |
| M03.04.11 | Definirea costurilor cu sacrificarea | PARTIAL-AUTO | SLAUGHTER, ECON |
| M03.04.12 | Definirea costurilor cu ambalarea | PARTIAL-AUTO | SLAUGHTER, ECON |
| M03.04.13 | Definirea costurilor cu transportul frigorific | MISSING-AUTO | doar context: ECON; există în alt panou: DELIV, COLD |
| M03.04.14 | Definirea costurilor cu mentenanța | MISSING-AUTO | doar context: ECON; există în alt panou: EQUIP |
| M03.04.15 | Definirea costurilor administrative | MISSING-AUTO | doar context: ECON |
| M03.04.16 | Definirea costurilor cu consumabilele | MISSING-AUTO | doar context: ECON; există în alt panou: STOCK |
| M03.04.17 | Definirea costurilor directe și indirecte | MISSING-AUTO | doar context: ECON |
| M03.04.18 | Definirea costurilor fixe și variabile | MISSING-AUTO | doar context: ECON |
| M03.04.19 | Definirea unităților de măsură pentru fiecare cost | MISSING-AUTO | doar context: ECON |
| M03.04.20 | Configurarea criteriilor de eligibilitate a costurilor | PARTIAL-AUTO | ECON, GEO, CONFIG |
| M03.04.21 | Configurarea documentelor justificative obligatorii | PARTIAL-AUTO | DOC, CONFIG |
| M03.04.22 | Versionarea catalogului de costuri | MISSING-AUTO | doar context: ECON |
| M03.05.01 | Registrul central al prețurilor de referință | PARTIAL-AUTO | PRICE |
| M03.05.02 | Configurarea prețurilor pe furnizor | PARTIAL-AUTO | PRICE, CONFIG |
| M03.05.03 | Configurarea prețurilor pe teritoriu | PARTIAL-AUTO | PRICE, CONFIG |
| M03.05.04 | Configurarea prețurilor sezoniere | PARTIAL-AUTO | PRICE, CONFIG |
| M03.05.05 | Configurarea prețurilor pe volum achiziționat | PARTIAL-AUTO | PRICE, CONFIG |
| M03.05.06 | Configurarea perioadelor de valabilitate | MISSING-AUTO | doar context: CONFIG |
| M03.05.07 | Configurarea prețurilor minime și maxime de referință | PARTIAL-AUTO | PRICE, CONFIG |
| M03.05.08 | Configurarea surselor de preț | PARTIAL-AUTO | PRICE, CONFIG |
| M03.05.09 | Configurarea pragurilor de abatere | MISSING-AUTO | doar context: CONFIG; există în alt panou: INC |
| M03.05.10 | Configurarea alertelor privind variațiile de preț | PARTIAL-AUTO | PRICE, NOTIF, CONFIG |
| M03.05.11 | Compararea prețurilor între furnizori | PARTIAL-AUTO | PRICE |
| M03.05.12 | Compararea prețurilor între perioade | PARTIAL-AUTO | PRICE |
| M03.05.13 | Separarea prețurilor estimate de prețurile reale | PARTIAL-AUTO | PRICE |
| M03.05.14 | Păstrarea istoricului prețurilor de achiziție | PARTIAL-AUTO | PRICE |
| M03.06.01 | Configurarea formulelor economice | MISSING-AUTO | doar context: ECON, CONFIG |
| M03.06.02 | Definirea variabilelor de calcul | MISSING-AUTO | – |
| M03.06.03 | Definirea unităților de măsură | MISSING-AUTO | – |
| M03.06.04 | Configurarea dependențelor dintre formule | MISSING-AUTO | doar context: CONFIG |
| M03.06.05 | Calculul costului estimat per pui | MISSING-AUTO | doar context: ECON |
| M03.06.06 | Calculul costului real per pui | MISSING-AUTO | doar context: ECON |
| M03.06.07 | Calculul costului estimat per lot | MISSING-AUTO | doar context: LOT, ECON |
| M03.06.08 | Calculul costului real per lot | MISSING-AUTO | doar context: LOT, ECON |
| M03.06.09 | Calculul costului per kilogram de greutate vie | PARTIAL-AUTO | PRICE, ECON |
| M03.06.10 | Calculul costului per kilogram post-sacrificare | PARTIAL-AUTO | SLAUGHTER, PRICE, ECON |
| M03.06.11 | Configurarea coeficienților de conversie estimați | MISSING-AUTO | doar context: CONFIG |
| M03.06.12 | Recalcularea pe baza greutăților reale | MISSING-AUTO | există în alt panou: WEIGH |
| M03.06.13 | Configurarea costurilor indirecte alocate | MISSING-AUTO | doar context: ECON, CONFIG; există în alt panou: ALLOC |
| M03.06.14 | Configurarea metodelor de repartizare a costurilor | MISSING-AUTO | doar context: ECON, CONFIG; există în alt panou: ALLOC |
| M03.06.15 | Configurarea tratamentului diferențelor de consum | MISSING-AUTO | doar context: CONFIG; există în alt panou: VET |
| M03.06.16 | Configurarea tratamentului pierderilor operaționale | MISSING-AUTO | doar context: CONFIG; există în alt panou: MORT, VET |
| M03.06.17 | Verificarea dimensională a formulelor | MISSING-AUTO | – |
| M03.06.18 | Detectarea formulelor circulare | MISSING-AUTO | – |
| M03.06.19 | Validarea rezultatelor de calcul | MISSING-AUTO | – |
| M03.06.20 | Versionarea motorului economic | MISSING-AUTO | doar context: ECON |
| M03.07.01 | Definirea componentelor prețului per kilogram | PARTIAL-AUTO | PRICE |
| M03.07.02 | Configurarea formulei de estimare a prețului | PARTIAL-AUTO | PRICE, CONFIG |
| M03.07.03 | Configurarea costului estimat de producție | MISSING-AUTO | doar context: ECON, CONFIG |
| M03.07.04 | Configurarea componentei gospodăriei | MISSING-AUTO | doar context: GOSP, CONFIG |
| M03.07.05 | Configurarea componentei companiei | MISSING-AUTO | doar context: CONFIG |
| M03.07.06 | Configurarea componentei managerului zonal | MISSING-AUTO | doar context: MGR, CONFIG |
| M03.07.07 | Configurarea componentei managerului local | MISSING-AUTO | doar context: MGR, CONFIG |
| M03.07.08 | Configurarea componentei logistice | MISSING-AUTO | doar context: CONFIG |
| M03.07.09 | Configurarea componentei de rambursare a investiției | PARTIAL-AUTO | INV, CONFIG |
| M03.07.10 | Configurarea taxelor incluse unde sunt aplicabile | MISSING-AUTO | doar context: CONFIG |
| M03.07.11 | Configurarea regulilor de afișare a prețului | PARTIAL-AUTO | PRICE, CONFIG |
| M03.07.12 | Configurarea perioadei de valabilitate a ofertei | MISSING-AUTO | doar context: CONFIG |
| M03.07.13 | Fixarea prețului contractual per kilogram | PARTIAL-AUTO | CONTR, PRICE |
| M03.07.14 | Protejarea prețului contractual împotriva modificărilor ulterioare | PARTIAL-AUTO | CONTR, PRICE |
| M03.07.15 | Separarea prețului contractual de costul real calculat | PARTIAL-AUTO | CONTR, PRICE, ECON |
| M03.07.16 | Configurarea regulilor pentru eventualele diferențe economice fără transfer necontractual către client | PARTIAL-AUTO | ORD, CONTR, ECON, CONFIG |
| M03.08.01 | Configurarea formulei de calcul al avansului | MISSING-AUTO | doar context: CONFIG; există în alt panou: PAY |
| M03.08.02 | Configurarea componentelor avansului | MISSING-AUTO | doar context: CONFIG; există în alt panou: PAY |
| M03.08.03 | Configurarea valorii necesare pentru populare | MISSING-AUTO | doar context: CONFIG |
| M03.08.04 | Configurarea valorii necesare pentru aprovizionare | MISSING-AUTO | doar context: CONFIG; există în alt panou: SUPPLY |
| M03.08.05 | Configurarea rezervei temporare de mortalitate | MISSING-AUTO | doar context: CONFIG; există în alt panou: MORT |
| M03.08.06 | Configurarea bazei de calcul a rezervei | MISSING-AUTO | doar context: CONFIG |
| M03.08.07 | Configurarea pragurilor de rezervă | MISSING-AUTO | doar context: CONFIG |
| M03.08.08 | Configurarea evidenței distincte a rezervei | MISSING-AUTO | doar context: CONFIG |
| M03.08.09 | Interzicerea tratării rezervei drept venit suplimentar al companiei | MISSING-AUTO | doar context: ECON |
| M03.08.10 | Interzicerea majorării prețului final prin rezervă | PARTIAL-AUTO | PRICE |
| M03.08.11 | Garantarea deducerii integrale a avansului | MISSING-AUTO | există în alt panou: PAY |
| M03.08.12 | Configurarea închiderii rezervei la regularizare | MISSING-AUTO | doar context: CONFIG; există în alt panou: PAY |
| M03.08.13 | Configurarea realocării comenzilor afectate de mortalitate | MISSING-AUTO | doar context: CONFIG; există în alt panou: MORT, ALLOC |
| M03.08.14 | Configurarea livrărilor decalate fără supliment de preț | PARTIAL-AUTO | PRICE, CONFIG |
| M03.08.15 | Configurarea compensării în limitele contractuale | PARTIAL-AUTO | CONTR, CONFIG |
| M03.08.16 | Configurarea alertelor pentru avansuri insuficiente | PARTIAL-AUTO | NOTIF, CONFIG |
| M03.08.17 | Configurarea tratamentului soldurilor neutilizate | MISSING-AUTO | doar context: CONFIG; există în alt panou: PAY, VET |
| M03.08.18 | Configurarea trasabilității integrale a avansului | PARTIAL-AUTO | TRACE, CONFIG |
| M03.09.01 | Configurarea metodelor de plată | MISSING-AUTO | doar context: CONFIG; există în alt panou: PAY |
| M03.09.02 | Configurarea identificatorilor unici de plată | MISSING-AUTO | doar context: CONFIG; există în alt panou: PAY |
| M03.09.03 | Configurarea termenelor de plată | MISSING-AUTO | doar context: CONFIG; există în alt panou: PAY |
| M03.09.04 | Configurarea regulilor pentru plăți parțiale | MISSING-AUTO | doar context: CONFIG; există în alt panou: PAY |
| M03.09.05 | Configurarea regulilor pentru plăți excedentare | MISSING-AUTO | doar context: CONFIG; există în alt panou: PAY |
| M03.09.06 | Configurarea regulilor pentru plăți insuficiente | MISSING-AUTO | doar context: CONFIG; există în alt panou: PAY |
| M03.09.07 | Configurarea regulilor pentru plăți nerecunoscute | MISSING-AUTO | doar context: CONFIG; există în alt panou: PAY |
| M03.09.08 | Configurarea regularizării pe baza greutății reale livrate | MISSING-AUTO | doar context: CONFIG; există în alt panou: WEIGH, PAY |
| M03.09.09 | Configurarea deducerii integrale a avansului | MISSING-AUTO | doar context: CONFIG; există în alt panou: PAY |
| M03.09.10 | Configurarea repartizării proporționale a avansului la livrări parțiale | MISSING-AUTO | doar context: CONFIG; există în alt panou: ALLOC, PAY, DELIV |
| M03.09.11 | Configurarea regularizărilor pentru livrări decalate | MISSING-AUTO | doar context: CONFIG; există în alt panou: PAY, DELIV |
| M03.09.12 | Configurarea rambursărilor către clienți | PARTIAL-AUTO | ORD, INV, CONFIG |
| M03.09.13 | Configurarea rambursărilor aferente anulărilor | PARTIAL-AUTO | INV, CONFIG |
| M03.09.14 | Configurarea verificării soldurilor finale | MISSING-AUTO | doar context: CONFIG; există în alt panou: PAY |
| M03.09.15 | Configurarea termenelor de închidere financiară | MISSING-AUTO | doar context: ECON, CONFIG |
| M03.09.16 | Configurarea documentelor de regularizare | PARTIAL-AUTO | DOC, CONFIG |
| M03.09.17 | Prevenirea facturării duplicate | PARTIAL-AUTO | FEE |
| M03.09.18 | Configurarea procedurilor de corecție financiară | MISSING-AUTO | doar context: ECON, CONFIG |
| M03.10.01 | Configurarea remunerației companiei per kilogram | PARTIAL-AUTO | PRICE, CONFIG |
| M03.10.02 | Configurarea remunerației managerului zonal per kilogram | PARTIAL-AUTO | MGR, PRICE, CONFIG |
| M03.10.03 | Configurarea remunerației managerului local per kilogram | PARTIAL-AUTO | MGR, PRICE, CONFIG |
| M03.10.04 | Configurarea mecanismului economic al gospodăriei | MISSING-AUTO | doar context: GOSP, ECON, CONFIG |
| M03.10.05 | Configurarea remunerației curierilor | MISSING-AUTO | doar context: CONFIG; există în alt panou: DELIV |
| M03.10.06 | Configurarea bazei de calcul a remunerațiilor | MISSING-AUTO | doar context: CONFIG |
| M03.10.07 | Configurarea momentului de exigibilitate | MISSING-AUTO | doar context: CONFIG |
| M03.10.08 | Configurarea regulilor pentru volume parțiale | MISSING-AUTO | doar context: CONFIG |
| M03.10.09 | Configurarea diferențelor între teritorii | MISSING-AUTO | doar context: CONFIG |
| M03.10.10 | Configurarea diferențelor între produse | MISSING-AUTO | doar context: CONFIG |
| M03.10.11 | Configurarea diferențelor între perioade contractuale | PARTIAL-AUTO | CONTR, CONFIG |
| M03.10.12 | Configurarea pragurilor și plafoanelor | MISSING-AUTO | doar context: CONFIG |
| M03.10.13 | Configurarea eventualelor bonusuri aprobate | MISSING-AUTO | doar context: CONFIG; există în alt panou: EXPENSE |
| M03.10.14 | Configurarea tratamentului corecțiilor | MISSING-AUTO | doar context: CONFIG; există în alt panou: VET |
| M03.10.15 | Configurarea documentelor justificative | PARTIAL-AUTO | DOC, CONFIG |
| M03.10.16 | Configurarea calendarului de decontare | MISSING-AUTO | doar context: CONFIG; există în alt panou: PAY |
| M03.10.17 | Prevenirea remunerațiilor duplicate | MISSING-AUTO | – |
| M03.10.18 | Versionarea grilelor de remunerație | MISSING-AUTO | – |
| M03.11.01 | Registrul tipurilor de investiții | PARTIAL-AUTO | INV |
| M03.11.02 | Configurarea criteriilor investițiilor eligibile | PARTIAL-AUTO | INV, GEO, CONFIG |
| M03.11.03 | Configurarea surselor de finanțare | PARTIAL-AUTO | INV, CONFIG |
| M03.11.04 | Configurarea titularului dreptului de proprietate | MISSING-AUTO | doar context: CONFIG |
| M03.11.05 | Configurarea evidenței investiției inițiale | PARTIAL-AUTO | INV, CONFIG |
| M03.11.06 | Configurarea costurilor de instalare | MISSING-AUTO | doar context: ECON, CONFIG |
| M03.11.07 | Configurarea costurilor de extindere | MISSING-AUTO | doar context: ECON, CONFIG |
| M03.11.08 | Configurarea evidenței investițiilor suplimentare | PARTIAL-AUTO | INV, CONFIG |
| M03.11.09 | Configurarea mecanismului de recuperare per kilogram | PARTIAL-AUTO | PRICE, CONFIG, BACKUP |
| M03.11.10 | Configurarea opțiunilor de rambursare între 3 și 10 lei/kg | PARTIAL-AUTO | PRICE, INV, CONFIG |
| M03.11.11 | Configurarea perioadei estimate de recuperare | PARTIAL-AUTO | CONFIG, BACKUP |
| M03.11.12 | Configurarea ratelor aplicabile în baza contractelor | PARTIAL-AUTO | CONTR, CONFIG |
| M03.11.13 | Configurarea soldului investiției | PARTIAL-AUTO | INV, CONFIG |
| M03.11.14 | Configurarea recuperării anticipate | PARTIAL-AUTO | CONFIG, BACKUP |
| M03.11.15 | Prevenirea recuperării peste valoarea datorată | PARTIAL-AUTO | BACKUP |
| M03.11.16 | Oprirea automată a componentei la recuperarea integrală conform contractului | PARTIAL-AUTO | CONTR, BACKUP |
| M03.11.17 | Configurarea amortizării contabile separat de rambursare | PARTIAL-AUTO | INV, CONFIG, LEGAL |
| M03.11.18 | Configurarea tratamentului investiției la retragerea gospodăriei | PARTIAL-AUTO | GOSP, INV, CONFIG |
| M03.11.19 | Configurarea scenariilor de recuperare | PARTIAL-AUTO | SIM, CONFIG, BACKUP |
| M03.11.20 | Versionarea condițiilor de finanțare | PARTIAL-AUTO | INV |
| M03.12.01 | Configurarea bugetelor pe gospodărie | MISSING-AUTO | doar context: GOSP, ECON, CONFIG |
| M03.12.02 | Configurarea bugetelor pe lot | MISSING-AUTO | doar context: LOT, ECON, CONFIG |
| M03.12.03 | Configurarea bugetelor pe țarc | MISSING-AUTO | doar context: ECON, CONFIG; există în alt panou: TARC |
| M03.12.04 | Configurarea bugetelor teritoriale | MISSING-AUTO | doar context: ECON, CONFIG |
| M03.12.05 | Configurarea bugetelor companiei | MISSING-AUTO | doar context: ECON, CONFIG |
| M03.12.06 | Configurarea bugetelor pentru investiții | PARTIAL-AUTO | ECON, INV, CONFIG |
| M03.12.07 | Configurarea bugetelor pentru aprovizionare | MISSING-AUTO | doar context: ECON, CONFIG; există în alt panou: SUPPLY |
| M03.12.08 | Configurarea bugetelor pentru logistică | MISSING-AUTO | doar context: ECON, CONFIG |
| M03.12.09 | Configurarea rezervelor financiare | MISSING-AUTO | doar context: ECON, CONFIG |
| M03.12.10 | Configurarea pragurilor de depășire | MISSING-AUTO | doar context: CONFIG |
| M03.12.11 | Configurarea limitelor de aprobare | MISSING-AUTO | doar context: CONFIG; există în alt panou: TASK |
| M03.12.12 | Configurarea revizuirii bugetelor | MISSING-AUTO | doar context: ECON, CONFIG |
| M03.12.13 | Configurarea prognozei necesarului de finanțare | PARTIAL-AUTO | INV, SIM, CONFIG |
| M03.12.14 | Configurarea prognozei lichidităților | PARTIAL-AUTO | SIM, CONFIG |
| M03.12.15 | Compararea bugetelor cu execuția reală | MISSING-AUTO | doar context: ECON |
| M03.12.16 | Configurarea blocării cheltuielilor neautorizate | PARTIAL-AUTO | ECON, DOC, CONFIG |
| M03.13.01 | Configurarea metodelor de decontare cu furnizorii | MISSING-AUTO | doar context: CONFIG; există în alt panou: SUPPLY, PAY |
| M03.13.02 | Configurarea condițiilor comerciale de achiziție | MISSING-AUTO | doar context: CONFIG; există în alt panou: SUPPLY |
| M03.13.03 | Configurarea termenelor de plată către furnizori | MISSING-AUTO | doar context: CONFIG; există în alt panou: SUPPLY, PAY |
| M03.13.04 | Configurarea documentelor justificative | PARTIAL-AUTO | DOC, CONFIG |
| M03.13.05 | Configurarea asocierea facturilor cu furnizorii | PARTIAL-AUTO | FEE, CONFIG |
| M03.13.06 | Configurarea asocierii facturilor cu gospodăriile | PARTIAL-AUTO | GOSP, FEE, CONFIG |
| M03.13.07 | Configurarea asocierii facturilor cu loturile | PARTIAL-AUTO | LOT, FEE, CONFIG |
| M03.13.08 | Configurarea asocierii facturilor cu recepțiile | PARTIAL-AUTO | FEE, CONFIG |
| M03.13.09 | Configurarea repartizării facturilor între centre de cost | PARTIAL-AUTO | FEE, ECON, CONFIG |
| M03.13.10 | Configurarea verificării facturilor duplicate | PARTIAL-AUTO | FEE, CONFIG |
| M03.13.11 | Configurarea verificării diferențelor cantitative | MISSING-AUTO | doar context: CONFIG |
| M03.13.12 | Configurarea verificării diferențelor valorice | MISSING-AUTO | doar context: CONFIG |
| M03.13.13 | Configurarea circuitului de aprobare | MISSING-AUTO | doar context: CONFIG; există în alt panou: TARC, TASK |
| M03.13.14 | Configurarea tratamentului facturilor contestate | PARTIAL-AUTO | FEE, CONFIG |
| M03.13.15 | Configurarea notelor de credit și documentelor de corecție | PARTIAL-AUTO | DOC, CONFIG |
| M03.13.16 | Configurarea evidenței obligațiilor către furnizori | MISSING-AUTO | doar context: CONFIG; există în alt panou: SUPPLY |
| M03.14.01 | Configurarea profilurilor fiscale ale participanților | PARTIAL-AUTO | CONFIG, LEGAL |
| M03.14.02 | Configurarea regimurilor fiscale aplicabile | PARTIAL-AUTO | CONFIG, LEGAL |
| M03.14.03 | Configurarea regulilor TVA aplicabile | MISSING-AUTO | doar context: CONFIG |
| M03.14.04 | Configurarea tratamentului contabil al avansurilor | PARTIAL-AUTO | CONFIG, LEGAL |
| M03.14.05 | Configurarea tratamentului contabil al regularizărilor | PARTIAL-AUTO | CONFIG, LEGAL |
| M03.14.06 | Configurarea tratamentului contabil al remunerațiilor | PARTIAL-AUTO | CONFIG, LEGAL |
| M03.14.07 | Configurarea tratamentului contabil al investițiilor | PARTIAL-AUTO | INV, CONFIG, LEGAL |
| M03.14.08 | Configurarea tratamentului contabil al rambursărilor | PARTIAL-AUTO | INV, CONFIG, LEGAL |
| M03.14.09 | Configurarea separării fondurilor administrate de veniturile proprii ale companiei | MISSING-AUTO | doar context: ECON, CONFIG |
| M03.14.10 | Configurarea documentelor fiscale | PARTIAL-AUTO | DOC, CONFIG, LEGAL |
| M03.14.11 | Configurarea integrărilor de facturare electronică unde sunt obligatorii | PARTIAL-AUTO | FEE, CONFIG, TECH |
| M03.14.12 | Configurarea exporturilor către contabilitate | PARTIAL-AUTO | CONFIG, LEGAL |
| M03.14.13 | Configurarea mapării pe conturi contabile | PARTIAL-AUTO | USER, CONFIG, LEGAL |
| M03.14.14 | Configurarea calendarului obligațiilor fiscale | PARTIAL-AUTO | CONFIG, LEGAL |
| M03.14.15 | Configurarea alertelor privind obligațiile fiscale | PARTIAL-AUTO | NOTIF, CONFIG, LEGAL |
| M03.14.16 | Configurarea verificării modificărilor legislative | PARTIAL-AUTO | CONFIG, LEGAL |
| M03.14.17 | Configurarea aprobării regulilor de către contabil și jurist | PARTIAL-AUTO | CONFIG, LEGAL |
| M03.14.18 | Versionarea regulilor fiscale și contabile | PARTIAL-AUTO | LEGAL |
| M03.15.01 | Integrarea celor 36 de reguli REC validate anterior | MISSING-AUTO | doar context: TECH |
| M03.15.02 | Configurarea periodicității reconcilierii | MISSING-AUTO | doar context: CONFIG |
| M03.15.03 | Configurarea reconcilierii bancare | MISSING-AUTO | doar context: CONFIG |
| M03.15.04 | Configurarea reconcilierii avansurilor | MISSING-AUTO | doar context: CONFIG; există în alt panou: PAY |
| M03.15.05 | Configurarea reconcilierii plăților clienților | MISSING-AUTO | doar context: ORD, CONFIG; există în alt panou: PAY |
| M03.15.06 | Configurarea reconcilierii facturilor | PARTIAL-AUTO | FEE, CONFIG |
| M03.15.07 | Configurarea reconcilierii cheltuielilor | MISSING-AUTO | doar context: ECON, CONFIG; există în alt panou: EXPENSE |
| M03.15.08 | Configurarea reconcilierii achizițiilor cu recepțiile | MISSING-AUTO | doar context: CONFIG; există în alt panou: SUPPLY |
| M03.15.09 | Configurarea reconcilierii cantităților contractate și livrate | PARTIAL-AUTO | CONTR, CONFIG |
| M03.15.10 | Configurarea reconcilierii regularizărilor | MISSING-AUTO | doar context: CONFIG; există în alt panou: PAY |
| M03.15.11 | Configurarea reconcilierii rezervelor de mortalitate | MISSING-AUTO | doar context: CONFIG; există în alt panou: MORT |
| M03.15.12 | Configurarea reconcilierii remunerațiilor | MISSING-AUTO | doar context: CONFIG |
| M03.15.13 | Configurarea reconcilierii investițiilor | PARTIAL-AUTO | INV, CONFIG |
| M03.15.14 | Configurarea reconcilierii soldurilor participanților | MISSING-AUTO | doar context: CONFIG; există în alt panou: PAY |
| M03.15.15 | Configurarea toleranțelor financiare | MISSING-AUTO | doar context: ECON, CONFIG |
| M03.15.16 | Configurarea clasificării diferențelor | MISSING-AUTO | doar context: CONFIG |
| M03.15.17 | Configurarea escaladării neconcordanțelor | MISSING-AUTO | doar context: CONFIG; există în alt panou: INC |
| M03.15.18 | Configurarea blocării închiderilor neconforme | MISSING-AUTO | doar context: CONFIG; există în alt panou: INC |
| M03.15.19 | Configurarea reverificărilor după corecții | MISSING-AUTO | doar context: CONFIG |
| M03.15.20 | Păstrarea dovezilor reconcilierii | MISSING-AUTO | – |
| M03.16.01 | Configurarea indicatorilor de rentabilitate | PARTIAL-AUTO | ECON, ANALYT, CONFIG |
| M03.16.02 | Calculul profitabilității per gospodărie | MISSING-AUTO | doar context: GOSP, ECON |
| M03.16.03 | Calculul profitabilității per lot | MISSING-AUTO | doar context: LOT, ECON |
| M03.16.04 | Calculul profitabilității per țarc | MISSING-AUTO | doar context: ECON; există în alt panou: TARC |
| M03.16.05 | Calculul profitabilității per kilogram | PARTIAL-AUTO | PRICE, ECON |
| M03.16.06 | Calculul profitabilității per produs | MISSING-AUTO | doar context: ECON |
| M03.16.07 | Calculul profitabilității per teritoriu | MISSING-AUTO | doar context: ECON |
| M03.16.08 | Calculul profitabilității per sezon | MISSING-AUTO | doar context: ECON |
| M03.16.09 | Calculul profitabilității companiei | MISSING-AUTO | doar context: ECON |
| M03.16.10 | Configurarea indicatorilor de productivitate financiară | PARTIAL-AUTO | ECON, ANALYT, CONFIG |
| M03.16.11 | Configurarea pragului de rentabilitate | MISSING-AUTO | doar context: ECON, CONFIG |
| M03.16.12 | Calculul duratei de recuperare a investițiilor | PARTIAL-AUTO | INV, BACKUP |
| M03.16.13 | Analiza abaterilor dintre estimat și realizat | PARTIAL-AUTO | ANALYT |
| M03.16.14 | Analiza influenței mortalității | PARTIAL-AUTO | ANALYT |
| M03.16.15 | Analiza influenței consumului de furaje | PARTIAL-AUTO | FEED, ANALYT |
| M03.16.16 | Analiza influenței greutății finale | PARTIAL-AUTO | ANALYT |
| M03.16.17 | Analiza influenței costurilor logistice | PARTIAL-AUTO | ECON, ANALYT |
| M03.16.18 | Configurarea alertelor de nerentabilitate | PARTIAL-AUTO | ECON, NOTIF, CONFIG |
| M03.17.01 | Simularea unui lot înainte de populare | PARTIAL-AUTO | LOT, SIM |
| M03.17.02 | Simularea unei gospodării noi | PARTIAL-AUTO | GOSP, SIM |
| M03.17.03 | Simularea unei zone operaționale | PARTIAL-AUTO | SIM |
| M03.17.04 | Simularea variației efectivelor | PARTIAL-AUTO | LOT, SIM |
| M03.17.05 | Simularea variației greutății finale | PARTIAL-AUTO | SIM |
| M03.17.06 | Simularea variației mortalității | PARTIAL-AUTO | SIM |
| M03.17.07 | Simularea variației prețurilor furajelor | PARTIAL-AUTO | FEED, PRICE, SIM |
| M03.17.08 | Simularea variației prețurilor puilor de o zi | PARTIAL-AUTO | PRICE, SIM |
| M03.17.09 | Simularea variației costurilor energetice | PARTIAL-AUTO | ECON, SIM |
| M03.17.10 | Simularea variației cheltuielilor logistice | PARTIAL-AUTO | ECON, SIM |
| M03.17.11 | Simularea modificării remunerațiilor | PARTIAL-AUTO | SIM |
| M03.17.12 | Simularea diferitelor valori de avans | PARTIAL-AUTO | SIM |
| M03.17.13 | Simularea rambursării investițiilor | PARTIAL-AUTO | INV, SIM |
| M03.17.14 | Simularea fluxului de numerar pe 70 de zile | PARTIAL-AUTO | SIM |
| M03.17.15 | Simularea mai multor cicluri de creștere | PARTIAL-AUTO | LOT, SIM |
| M03.17.16 | Simularea creșterii numărului de gospodării | PARTIAL-AUTO | GOSP, SIM |
| M03.17.17 | Simularea scenariilor de risc economic | PARTIAL-AUTO | ECON, SIM |
| M03.17.18 | Compararea scenariilor optimist, realist și pesimist | PARTIAL-AUTO | SIM |
| M03.17.19 | Salvarea scenariilor independente | PARTIAL-AUTO | SIM |
| M03.17.20 | Separarea completă a simulărilor de datele reale | PARTIAL-AUTO | SIM |
| M03.18.01 | Registrul central al parametrilor financiari | MISSING-AUTO | doar context: ECON, CONFIG |
| M03.18.02 | Identificator unic pentru fiecare parametru | MISSING-AUTO | doar context: CONFIG |
| M03.18.03 | Configurarea domeniului de aplicabilitate | MISSING-AUTO | doar context: CONFIG |
| M03.18.04 | Configurarea valorilor implicite și permise | MISSING-AUTO | doar context: CONFIG |
| M03.18.05 | Configurarea limitelor financiare | MISSING-AUTO | doar context: ECON, CONFIG |
| M03.18.06 | Configurarea regulilor de autorizare | MISSING-AUTO | doar context: CONFIG |
| M03.18.07 | Separarea inițierii de aprobarea tranzacțiilor unde este necesar | MISSING-AUTO | există în alt panou: TASK |
| M03.18.08 | Configurarea alertelor privind operațiunile neobișnuite | PARTIAL-AUTO | NOTIF, CONFIG |
| M03.18.09 | Configurarea controlului tranzacțiilor duplicate | MISSING-AUTO | doar context: CONFIG |
| M03.18.10 | Configurarea controlului modificării conturilor beneficiarilor | PARTIAL-AUTO | USER, CONFIG |
| M03.18.11 | Configurarea protecției împotriva modificării retroactive | MISSING-AUTO | doar context: CONFIG |
| M03.18.12 | Configurarea corecțiilor prin înregistrări compensatorii | MISSING-AUTO | doar context: CONFIG; există în alt panou: PAY |
| M03.18.13 | Configurarea închiderii perioadelor financiare | MISSING-AUTO | doar context: ECON, CONFIG |
| M03.18.14 | Configurarea redeschiderii controlate a perioadelor | MISSING-AUTO | doar context: CONFIG |
| M03.18.15 | Jurnalizarea identității autorului fiecărei modificări | PARTIAL-AUTO | USER |
| M03.18.16 | Jurnalizarea datei și orei fiecărei modificări | MISSING-AUTO | există în alt panou: LOG |
| M03.18.17 | Păstrarea valorii anterioare și a valorii noi | MISSING-AUTO | – |
| M03.18.18 | Configurarea rapoartelor de audit | PARTIAL-AUTO | AUDIT, CONFIG |
| M03.18.19 | Configurarea exporturilor pentru verificatori autorizați | PARTIAL-AUTO | DOC, CONFIG |
| M03.18.20 | Integrarea regulilor financiare cu ICA și VAMA | PARTIAL-AUTO | ECON, VAMA, TECH |
| M03.19.01 | Configurarea versiunilor succesive ale modelului financiar | MISSING-AUTO | doar context: ECON, CONFIG |
| M03.19.02 | Identificarea formulelor afectate de modificări | MISSING-AUTO | – |
| M03.19.03 | Identificarea contractelor afectate de modificări | PARTIAL-AUTO | CONTR |
| M03.19.04 | Identificarea cartonașelor ICA afectate | PARTIAL-AUTO | VAMA |
| M03.19.05 | Identificarea participanților afectați | MISSING-AUTO | – |
| M03.19.06 | Testarea configurației înainte de activare | MISSING-AUTO | doar context: CONFIG |
| M03.19.07 | Compararea configurației active cu cea propusă | MISSING-AUTO | doar context: CONFIG |
| M03.19.08 | Aprobarea explicită de către Master | MISSING-AUTO | există în alt panou: TASK |
| M03.19.09 | Configurarea datei de intrare în vigoare | MISSING-AUTO | doar context: CONFIG |
| M03.19.10 | Activarea controlată a configurației | MISSING-AUTO | doar context: CONFIG |
| M03.19.11 | Revenirea controlată la o versiune anterioară | MISSING-AUTO | doar context: CONFIG |
| M03.19.12 | Configurarea asistentului AI financiar | MISSING | Nu există asistent / agent AI în cod. |
| M03.19.13 | Explicarea formulelor și rezultatelor de către AI | MISSING | Nu există asistent / agent AI în cod. |
| M03.19.14 | Identificarea anomaliilor financiare de către AI | MISSING | Nu există asistent / agent AI în cod. |
| M03.19.15 | Propunerea optimizărilor economice de către AI | MISSING | Nu există asistent / agent AI în cod. |
| M03.19.16 | Generarea simulărilor la cererea Masterului | PARTIAL-AUTO | ORD, SIM |
| M03.19.17 | Interzicerea modificării autonome a configurațiilor financiare de către AI | MISSING | Nu există asistent / agent AI în cod. |
| M03.19.18 | Interzicerea efectuării plăților de către AI fără autorizarea necesară | MISSING | Nu există asistent / agent AI în cod. |
| M03.19.19 | Trasabilitatea recomandărilor AI până la datele sursă | MISSING | Nu există asistent / agent AI în cod. |
| M03.19.20 | Jurnalizarea tuturor operațiunilor asistentului financiar | MISSING-AUTO | doar context: ECON; există în alt panou: LOG |
