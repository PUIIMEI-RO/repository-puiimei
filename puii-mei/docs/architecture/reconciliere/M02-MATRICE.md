# M02 — matricea de reconciliere (MASTER, pre-clasificare 14.12.2026)

Generat de `scripts/docs/reconciliere.mjs` din `../master-inventory/M02.md` (186 funcționalități, text original). Suprafața evaluată: **MASTER** — contează doar componentele disponibile acestui rol. Codurile din coloana „Componente” sunt în `CATALOG.md`. `PARTIAL-AUTO` = o componentă atinge funcționalitatea, nu că o acoperă integral.

| Status | Număr |
|---|---:|
| PARTIAL-AUTO (atinsă în cod) | 60 (32%) |
| MISSING-AUTO | 125 |
| MISSING (confirmat) | 1 |
| **Total** | **186** |

## Pe secțiuni

| Secțiune | Funcționalități | Atinse în cod |
|---|---:|---:|
| M02.01 — Identitatea și structura businessului | 10 | 4 (40%) |
| M02.02 — Structura teritorială | 12 | 4 (33%) |
| M02.03 — Modelul gospodăriilor | 12 | 5 (42%) |
| M02.04 — Produse și servicii | 12 | 1 (8%) |
| M02.05 — Politica de capacitate | 12 | 9 (75%) |
| M02.06 — Modelul comercial | 14 | 3 (21%) |
| M02.07 — Contracte și relații juridice | 14 | 13 (93%) |
| M02.08 — Modelul economic | 16 | 6 (38%) |
| M02.09 — Organizarea personalului | 14 | 1 (7%) |
| M02.10 — Politici operaționale generale | 14 | 1 (7%) |
| M02.11 — Furnizori și parteneriate | 12 | 3 (25%) |
| M02.12 — Experiența clientului și transparența | 12 | 3 (25%) |
| M02.13 — Obiective și dezvoltare | 12 | 3 (25%) |
| M02.14 — Controlul modificărilor de business | 20 | 4 (20%) |

## Funcționalități

| ID | Funcționalitate | Status | Componente / motiv |
|---|---|---|---|
| M02.01.01 | Configurarea identității companiei PUII MEI | PARTIAL-AUTO | USER, CONFIG |
| M02.01.02 | Configurarea datelor juridice ale companiei | PARTIAL-AUTO | CONFIG, LEGAL |
| M02.01.03 | Configurarea entităților juridice participante | PARTIAL-AUTO | CONFIG, LEGAL |
| M02.01.04 | Definirea statutului companiei de consultanță și administrare | MISSING-AUTO | – |
| M02.01.05 | Configurarea relațiilor juridice dintre participanți | PARTIAL-AUTO | CONFIG, LEGAL |
| M02.01.06 | Definirea obiectivelor strategice | MISSING-AUTO | – |
| M02.01.07 | Definirea liniilor de business | MISSING-AUTO | – |
| M02.01.08 | Configurarea unităților operaționale | MISSING-AUTO | doar context: CONFIG |
| M02.01.09 | Configurarea serviciilor oferite gospodăriilor | MISSING-AUTO | doar context: GOSP, CONFIG |
| M02.01.10 | Definirea limitelor de autoritate ale companiei | MISSING-AUTO | – |
| M02.02.01 | Configurarea structurii teritoriale naționale | MISSING-AUTO | doar context: CONFIG |
| M02.02.02 | Crearea zonelor operaționale | MISSING-AUTO | – |
| M02.02.03 | Modificarea limitelor zonelor | MISSING-AUTO | – |
| M02.02.04 | Crearea teritoriilor managerilor locali | MISSING-AUTO | doar context: MGR |
| M02.02.05 | Modificarea limitelor teritoriilor | MISSING-AUTO | – |
| M02.02.06 | Configurarea criteriilor de dimensionare teritorială | MISSING-AUTO | doar context: CONFIG |
| M02.02.07 | Configurarea condițiilor de activare a zonelor | MISSING-AUTO | doar context: CONFIG |
| M02.02.08 | Configurarea regulilor de alocare a gospodăriilor | MISSING-AUTO | doar context: GOSP, CONFIG; există în alt panou: ALLOC |
| M02.02.09 | Configurarea razei comerciale interne de 80 km | PARTIAL-AUTO | GEO, CONFIG |
| M02.02.10 | Configurarea metodei de calcul al distanțelor | PARTIAL-AUTO | GEO, CONFIG |
| M02.02.11 | Prevenirea suprapunerilor teritoriale neautorizate | PARTIAL-AUTO | DOC |
| M02.02.12 | Simularea extinderii teritoriale | PARTIAL-AUTO | SIM |
| M02.03.01 | Definirea tipurilor de gospodării eligibile | PARTIAL-AUTO | GOSP, GEO |
| M02.03.02 | Configurarea criteriilor de eligibilitate | PARTIAL-AUTO | GEO, CONFIG |
| M02.03.03 | Configurarea documentelor obligatorii | PARTIAL-AUTO | DOC, CONFIG |
| M02.03.04 | Configurarea condițiilor minime de infrastructură | MISSING-AUTO | doar context: CONFIG; există în alt panou: DELIV, EQUIP |
| M02.03.05 | Configurarea etapelor de înrolare | MISSING-AUTO | doar context: CONFIG; există în alt panou: ENROL |
| M02.03.06 | Configurarea responsabilităților gospodăriei | MISSING-AUTO | doar context: GOSP, CONFIG |
| M02.03.07 | Configurarea obligațiilor contractuale | PARTIAL-AUTO | CONTR, CONFIG |
| M02.03.08 | Configurarea regulilor de activare | MISSING-AUTO | doar context: CONFIG |
| M02.03.09 | Configurarea regulilor de suspendare | PARTIAL-AUTO | USER, CONFIG |
| M02.03.10 | Configurarea regulilor de reactivare | MISSING-AUTO | doar context: CONFIG |
| M02.03.11 | Configurarea regulilor de retragere din rețea | MISSING-AUTO | doar context: CONFIG |
| M02.03.12 | Configurarea procedurii de transfer între teritorii | MISSING-AUTO | doar context: CONFIG |
| M02.04.01 | Registrul produselor și serviciilor | MISSING-AUTO | – |
| M02.04.02 | Crearea unui tip nou de produs | MISSING-AUTO | – |
| M02.04.03 | Configurarea produsului pui de vară | MISSING-AUTO | doar context: CONFIG |
| M02.04.04 | Configurarea produsului pui de iarnă | MISSING-AUTO | doar context: CONFIG |
| M02.04.05 | Configurarea caracteristicilor produselor | MISSING-AUTO | doar context: CONFIG |
| M02.04.06 | Configurarea unităților de măsură | MISSING-AUTO | doar context: CONFIG |
| M02.04.07 | Configurarea standardelor comerciale | MISSING-AUTO | doar context: CONFIG |
| M02.04.08 | Configurarea informațiilor afișate clienților | MISSING-AUTO | doar context: ORD, CONFIG |
| M02.04.09 | Configurarea cerințelor de trasabilitate | PARTIAL-AUTO | TRACE, CONFIG |
| M02.04.10 | Configurarea sezonalității | MISSING-AUTO | doar context: CONFIG |
| M02.04.11 | Activarea și dezactivarea produselor | MISSING-AUTO | – |
| M02.04.12 | Versionarea definițiilor produselor | MISSING-AUTO | – |
| M02.05.01 | Definirea metodologiei de calcul al capacității | PARTIAL-AUTO | CAP |
| M02.05.02 | Configurarea densității maxime de 22 kg/mp | MISSING-AUTO | doar context: CONFIG; există în alt panou: TARC |
| M02.05.03 | Configurarea ponderii suprafețelor utile | MISSING-AUTO | doar context: CONFIG |
| M02.05.04 | Configurarea capacității pe tip de țarc | PARTIAL-AUTO | CAP, CONFIG |
| M02.05.05 | Configurarea capacității pe sezon | PARTIAL-AUTO | CAP, CONFIG |
| M02.05.06 | Configurarea rezervelor operaționale de capacitate | PARTIAL-AUTO | CAP, CONFIG |
| M02.05.07 | Configurarea regulilor de ocupare | MISSING-AUTO | doar context: CONFIG |
| M02.05.08 | Configurarea regulilor de eliberare a capacității | PARTIAL-AUTO | CAP, CONFIG |
| M02.05.09 | Configurarea restricțiilor sanitare asupra capacității | PARTIAL-AUTO | CAP, CONFIG |
| M02.05.10 | Configurarea limitelor de contractare | PARTIAL-AUTO | CONTR, CONFIG |
| M02.05.11 | Configurarea condițiilor de majorare a capacității | PARTIAL-AUTO | CAP, CONFIG |
| M02.05.12 | Simularea capacității înainte de aprobarea modificărilor | PARTIAL-AUTO | CAP, SIM |
| M02.06.01 | Configurarea mecanismului de precomandă | MISSING-AUTO | doar context: ORD, CONFIG |
| M02.06.02 | Configurarea condițiilor de acceptare a comenzilor | MISSING-AUTO | doar context: CONFIG |
| M02.06.03 | Configurarea perioadelor comerciale | MISSING-AUTO | doar context: CONFIG |
| M02.06.04 | Configurarea cantităților minime și maxime | MISSING-AUTO | doar context: CONFIG |
| M02.06.05 | Configurarea rezervării temporare la checkout | MISSING-AUTO | doar context: CONFIG; există în alt panou: CART |
| M02.06.06 | Configurarea regulilor de alocare în gospodării | MISSING-AUTO | doar context: GOSP, CONFIG; există în alt panou: ALLOC |
| M02.06.07 | Configurarea regulilor de alocare în loturi și țarcuri | MISSING-AUTO | doar context: LOT, CONFIG; există în alt panou: TARC, ALLOC |
| M02.06.08 | Configurarea regulilor de confirmare contractuală | PARTIAL-AUTO | CONTR, CONFIG |
| M02.06.09 | Configurarea regulilor de anulare | MISSING-AUTO | doar context: CONFIG; există în alt panou: CANCEL |
| M02.06.10 | Configurarea condițiilor de livrare parțială | MISSING-AUTO | doar context: CONFIG; există în alt panou: DELIV |
| M02.06.11 | Configurarea condițiilor de livrare decalată | MISSING-AUTO | doar context: CONFIG; există în alt panou: DELIV |
| M02.06.12 | Configurarea regulilor de compensare fără supliment de preț | PARTIAL-AUTO | PRICE, CONFIG |
| M02.06.13 | Configurarea regulilor de închidere a comenzilor | MISSING-AUTO | doar context: CONFIG |
| M02.06.14 | Protejarea condițiilor contractuale deja acceptate | PARTIAL-AUTO | CONTR |
| M02.07.01 | Registrul tipurilor de contracte | PARTIAL-AUTO | CONTR |
| M02.07.02 | Configurarea șabloanelor contractuale | PARTIAL-AUTO | CONTR, CONFIG |
| M02.07.03 | Configurarea contractului tripartit | PARTIAL-AUTO | CONTR, CONFIG |
| M02.07.04 | Configurarea mandatului acordat de gospodărie | PARTIAL-AUTO | GOSP, CONTR, CONFIG |
| M02.07.05 | Configurarea limitelor mandatului | PARTIAL-AUTO | CONTR, CONFIG |
| M02.07.06 | Configurarea responsabilităților fiecărei părți | MISSING-AUTO | doar context: CONFIG |
| M02.07.07 | Configurarea contractelor personalului operațional | PARTIAL-AUTO | CONTR, CONFIG |
| M02.07.08 | Configurarea contractelor furnizorilor | PARTIAL-AUTO | CONTR, CONFIG |
| M02.07.09 | Configurarea contractelor logistice | PARTIAL-AUTO | CONTR, CONFIG |
| M02.07.10 | Configurarea anexelor contractuale | PARTIAL-AUTO | CONTR, CONFIG |
| M02.07.11 | Configurarea fluxului de aprobare juridică | PARTIAL-AUTO | CONFIG, LEGAL |
| M02.07.12 | Configurarea semnării și acceptării documentelor | PARTIAL-AUTO | CONTR, DOC, CONFIG |
| M02.07.13 | Versionarea contractelor | PARTIAL-AUTO | CONTR |
| M02.07.14 | Păstrarea versiunii contractuale aferente fiecărei comenzi | PARTIAL-AUTO | CONTR, CONFIG |
| M02.08.01 | Configurarea principiilor modelului economic | MISSING-AUTO | doar context: ECON, CONFIG |
| M02.08.02 | Definirea structurii costurilor eligibile | PARTIAL-AUTO | ECON, GEO |
| M02.08.03 | Definirea categoriilor de venituri | MISSING-AUTO | doar context: ECON |
| M02.08.04 | Definirea componentelor prețului per kilogram | PARTIAL-AUTO | PRICE |
| M02.08.05 | Configurarea remunerației companiei per kilogram | PARTIAL-AUTO | PRICE, CONFIG |
| M02.08.06 | Configurarea remunerației managerului zonal | MISSING-AUTO | doar context: MGR, CONFIG |
| M02.08.07 | Configurarea remunerației managerului local | MISSING-AUTO | doar context: MGR, CONFIG |
| M02.08.08 | Configurarea mecanismului de rambursare a investițiilor | PARTIAL-AUTO | INV, CONFIG |
| M02.08.09 | Configurarea regulilor economice pentru gospodării | MISSING-AUTO | doar context: GOSP, ECON, CONFIG |
| M02.08.10 | Configurarea formulelor de rentabilitate | MISSING-AUTO | doar context: ECON, CONFIG |
| M02.08.11 | Configurarea principiilor de distribuire a costurilor | MISSING-AUTO | doar context: ECON, CONFIG |
| M02.08.12 | Configurarea principiilor de regularizare financiară | MISSING-AUTO | doar context: ECON, CONFIG; există în alt panou: PAY |
| M02.08.13 | Configurarea rezervei temporare de mortalitate în avans | MISSING-AUTO | doar context: CONFIG; există în alt panou: MORT, PAY |
| M02.08.14 | Garantarea deducerii integrale a avansului | MISSING-AUTO | există în alt panou: PAY |
| M02.08.15 | Interzicerea majorării prețului contractual prin rezerva de mortalitate | PARTIAL-AUTO | CONTR, PRICE |
| M02.08.16 | Simularea efectelor modificărilor economice | PARTIAL-AUTO | ECON, SIM |
| M02.09.01 | Definirea structurii organizaționale | MISSING-AUTO | – |
| M02.09.02 | Definirea pozițiilor operaționale | MISSING-AUTO | există în alt panou: TARC |
| M02.09.03 | Configurarea atribuțiilor Adminului | MISSING-AUTO | doar context: CONFIG |
| M02.09.04 | Configurarea atribuțiilor managerului zonal | MISSING-AUTO | doar context: MGR, CONFIG |
| M02.09.05 | Configurarea atribuțiilor managerului local | MISSING-AUTO | doar context: MGR, CONFIG |
| M02.09.06 | Configurarea atribuțiilor gospodarului | MISSING-AUTO | doar context: GOSP, CONFIG |
| M02.09.07 | Configurarea atribuțiilor curierului | MISSING-AUTO | doar context: CONFIG; există în alt panou: DELIV |
| M02.09.08 | Configurarea reprezentării operaționale permanente | MISSING-AUTO | doar context: CONFIG |
| M02.09.09 | Configurarea criteriilor de recrutare | MISSING-AUTO | doar context: CONFIG |
| M02.09.10 | Configurarea cerințelor de calificare | MISSING-AUTO | doar context: CONFIG |
| M02.09.11 | Configurarea condițiilor de autorizare internă | MISSING-AUTO | doar context: CONFIG |
| M02.09.12 | Configurarea criteriilor de performanță | MISSING-AUTO | doar context: CONFIG |
| M02.09.13 | Configurarea condițiilor de suspendare | PARTIAL-AUTO | USER, CONFIG |
| M02.09.14 | Configurarea procedurilor de înlocuire a personalului | MISSING-AUTO | doar context: CONFIG |
| M02.10.01 | Definirea standardelor operaționale ale companiei | MISSING-AUTO | – |
| M02.10.02 | Configurarea ciclului standard de creștere de 70 zile | MISSING-AUTO | doar context: LOT, CONFIG |
| M02.10.03 | Configurarea etapelor ciclului biologic | MISSING-AUTO | doar context: LOT, CONFIG |
| M02.10.04 | Configurarea standardelor de bunăstare | MISSING-AUTO | doar context: CONFIG; există în alt panou: VET |
| M02.10.05 | Configurarea politicii de control veterinar | MISSING-AUTO | doar context: CONFIG; există în alt panou: VET |
| M02.10.06 | Configurarea politicii de repaus sanitar | MISSING-AUTO | doar context: CONFIG; există în alt panou: VET |
| M02.10.07 | Configurarea politicii de aprovizionare | MISSING-AUTO | doar context: CONFIG; există în alt panou: SUPPLY |
| M02.10.08 | Configurarea politicii de sacrificare | PARTIAL-AUTO | SLAUGHTER, CONFIG |
| M02.10.09 | Configurarea politicii de distribuție | MISSING-AUTO | doar context: CONFIG; există în alt panou: DELIV |
| M02.10.10 | Configurarea politicii de gestionare a incidentelor | MISSING-AUTO | doar context: CONFIG; există în alt panou: INC |
| M02.10.11 | Configurarea regulilor de conformitate | MISSING-AUTO | doar context: CONFIG |
| M02.10.12 | Configurarea mecanismului de escaladare | MISSING-AUTO | doar context: CONFIG; există în alt panou: INC |
| M02.10.13 | Configurarea responsabilităților pentru fiecare procedură | MISSING-AUTO | doar context: CONFIG |
| M02.10.14 | Versionarea politicilor operaționale | MISSING-AUTO | doar context: CONFIG |
| M02.11.01 | Definirea categoriilor de furnizori | MISSING-AUTO | există în alt panou: SUPPLY |
| M02.11.02 | Configurarea criteriilor de eligibilitate | PARTIAL-AUTO | GEO, CONFIG |
| M02.11.03 | Configurarea standardelor de calitate | MISSING-AUTO | doar context: CONFIG |
| M02.11.04 | Configurarea documentelor obligatorii | PARTIAL-AUTO | DOC, CONFIG |
| M02.11.05 | Configurarea procesului de aprobare | MISSING-AUTO | doar context: CONFIG; există în alt panou: TASK |
| M02.11.06 | Configurarea criteriilor de evaluare | MISSING-AUTO | doar context: CONFIG |
| M02.11.07 | Configurarea regulilor de aprovizionare alternativă | MISSING-AUTO | doar context: CONFIG; există în alt panou: SUPPLY |
| M02.11.08 | Configurarea condițiilor de suspendare | PARTIAL-AUTO | USER, CONFIG |
| M02.11.09 | Configurarea tipurilor de parteneriate | MISSING-AUTO | doar context: CONFIG; există în alt panou: ENROL |
| M02.11.10 | Configurarea regulilor de colaborare | MISSING-AUTO | doar context: CONFIG |
| M02.11.11 | Configurarea politicii de conflicte de interese | MISSING-AUTO | doar context: CONFIG |
| M02.11.12 | Configurarea regulilor de înlocuire a furnizorilor | MISSING-AUTO | doar context: CONFIG; există în alt panou: SUPPLY |
| M02.12.01 | Configurarea principiilor experienței clientului | MISSING-AUTO | doar context: ORD, CONFIG |
| M02.12.02 | Configurarea informațiilor contractuale prezentate | PARTIAL-AUTO | CONTR, CONFIG |
| M02.12.03 | Configurarea informațiilor biologice prezentate | MISSING-AUTO | doar context: CONFIG |
| M02.12.04 | Configurarea informațiilor financiare prezentate | MISSING-AUTO | doar context: ECON, CONFIG |
| M02.12.05 | Configurarea informațiilor logistice prezentate | MISSING-AUTO | doar context: CONFIG |
| M02.12.06 | Configurarea indicatorilor publici de transparență | PARTIAL-AUTO | ANALYT, CONFIG |
| M02.12.07 | Configurarea regulilor de publicare a datelor gospodăriilor | MISSING-AUTO | doar context: GOSP, CONFIG |
| M02.12.08 | Configurarea politicilor de anonimizare | MISSING-AUTO | doar context: CONFIG |
| M02.12.09 | Configurarea standardelor de comunicare | PARTIAL-AUTO | NOTIF, CONFIG |
| M02.12.10 | Configurarea politicii de sesizări | MISSING-AUTO | doar context: CONFIG; există în alt panou: INC |
| M02.12.11 | Configurarea termenelor de răspuns | MISSING-AUTO | doar context: CONFIG |
| M02.12.12 | Configurarea mecanismelor de escaladare către operatorul uman | MISSING-AUTO | doar context: CONFIG; există în alt panou: INC |
| M02.13.01 | Configurarea obiectivelor anuale | MISSING-AUTO | doar context: CONFIG |
| M02.13.02 | Configurarea obiectivelor lunare | MISSING-AUTO | doar context: CONFIG |
| M02.13.03 | Configurarea țintelor privind gospodăriile active | MISSING-AUTO | doar context: GOSP, CONFIG |
| M02.13.04 | Configurarea țintelor privind clienții | MISSING-AUTO | doar context: ORD, CONFIG |
| M02.13.05 | Configurarea țintelor privind volumele contractate | PARTIAL-AUTO | CONTR, CONFIG |
| M02.13.06 | Configurarea obiectivelor financiare | MISSING-AUTO | doar context: ECON, CONFIG |
| M02.13.07 | Configurarea obiectivelor teritoriale | MISSING-AUTO | doar context: CONFIG |
| M02.13.08 | Configurarea pragurilor de rentabilitate | MISSING-AUTO | doar context: ECON, CONFIG |
| M02.13.09 | Configurarea scenariilor de dezvoltare | PARTIAL-AUTO | SIM, CONFIG |
| M02.13.10 | Compararea scenariilor de business | PARTIAL-AUTO | SIM |
| M02.13.11 | Configurarea criteriilor pentru proiecte pilot | MISSING-AUTO | doar context: CONFIG |
| M02.13.12 | Configurarea etapelor de lansare comercială | MISSING-AUTO | doar context: CONFIG |
| M02.14.01 | Registrul central al parametrilor businessului | MISSING-AUTO | doar context: CONFIG |
| M02.14.02 | Identificator unic pentru fiecare parametru | MISSING-AUTO | doar context: CONFIG |
| M02.14.03 | Definirea valorilor implicite | MISSING-AUTO | – |
| M02.14.04 | Definirea valorilor permise | MISSING-AUTO | – |
| M02.14.05 | Definirea unităților de măsură | MISSING-AUTO | – |
| M02.14.06 | Definirea domeniului de aplicabilitate | MISSING-AUTO | – |
| M02.14.07 | Identificarea cartonașelor ICA afectate | PARTIAL-AUTO | VAMA |
| M02.14.08 | Identificarea proceselor și interfețelor afectate | MISSING-AUTO | – |
| M02.14.09 | Verificarea dependențelor înainte de modificare | MISSING-AUTO | – |
| M02.14.10 | Simularea impactului asupra ecosistemului | PARTIAL-AUTO | SIM |
| M02.14.11 | Protejarea comenzilor și contractelor existente | PARTIAL-AUTO | CONTR |
| M02.14.12 | Salvarea configurațiilor în stadiu de proiect | MISSING-AUTO | doar context: CONFIG |
| M02.14.13 | Aprobarea explicită de către Master | MISSING-AUTO | există în alt panou: TASK |
| M02.14.14 | Programarea datei de intrare în vigoare | MISSING-AUTO | – |
| M02.14.15 | Activarea controlată a configurațiilor | MISSING-AUTO | doar context: CONFIG |
| M02.14.16 | Revenirea controlată la o versiune anterioară | MISSING-AUTO | doar context: CONFIG |
| M02.14.17 | Jurnalizarea integrală a modificărilor | MISSING-AUTO | există în alt panou: LOG |
| M02.14.18 | Compararea versiunilor de configurare | MISSING-AUTO | doar context: CONFIG |
| M02.14.19 | Validarea juridică și contabilă unde este necesară | PARTIAL-AUTO | LEGAL |
| M02.14.20 | Asistent AI contextual pentru configurarea businessului | MISSING | Nu există asistent / agent AI în cod. |
