# MZ03 — matricea de reconciliere (Manager zonal, pre-clasificare 14.12.2026)

Generat de `scripts/docs/reconciliere.mjs` din `../role-inventory/MZ03.md` (59 funcționalități, text original). Suprafața evaluată: **Manager zonal** — contează doar componentele disponibile acestui rol. Codurile din coloana „Componente” sunt în `CATALOG.md`. `PARTIAL-AUTO` = o componentă atinge funcționalitatea, nu că o acoperă integral.

| Status | Număr |
|---|---:|
| PARTIAL-AUTO (atinsă în cod) | 35 (59%) |
| MISSING-AUTO | 23 |
| MISSING (confirmat) | 1 |
| **Total** | **59** |

## Pe secțiuni

| Secțiune | Funcționalități | Atinse în cod |
|---|---:|---:|
| A. Registrul gospodăriilor zonale | 8 | 1 (13%) |
| B. Înrolare și dezvoltare teritorială | 12 | 6 (50%) |
| C. Infrastructură și capacitate de producție | 15 | 13 (87%) |
| D. Conformitate și verificare independentă | 10 | 7 (70%) |
| E. Coordonare și utilizarea capacităților | 8 | 4 (50%) |
| F. Integrare, audit și asistență | 6 | 4 (67%) |

## Funcționalități

| ID | Funcționalitate | Status | Componente / motiv |
|---|---|---|---|
| MZ03.01 | Registrul tuturor gospodăriilor din zona atribuită | MISSING-AUTO | doar context: GOSP, TERR |
| MZ03.02 | Distribuția gospodăriilor pe manageri locali | MISSING-AUTO | doar context: GOSP, MGR; există în alt panou: DELIV |
| MZ03.03 | Identificarea gospodăriilor pe hartă | MISSING-AUTO | doar context: GOSP; există în alt panou: MAP |
| MZ03.04 | Centralizarea stărilor operaționale ale gospodăriilor | MISSING-AUTO | doar context: GOSP |
| MZ03.05 | Acces la fișa individuală autorizată a fiecărei gospodării | PARTIAL-AUTO | GOSP, DOC |
| MZ03.06 | Acces la datele profesionale de contact ale gospodarilor | MISSING-AUTO | doar context: GOSP |
| MZ03.07 | Identificarea responsabililor operaționali | MISSING-AUTO | – |
| MZ03.08 | Istoricul repartizării gospodăriilor către managerii locali | MISSING-AUTO | doar context: GOSP, MGR; există în alt panou: ALLOC |
| MZ03.09 | Centralizarea gospodăriilor în curs de înrolare | PARTIAL-AUTO | GOSP, ENROL |
| MZ03.10 | Monitorizarea completitudinii dosarelor de înrolare | PARTIAL-AUTO | ENROL, DOC |
| MZ03.11 | Monitorizarea verificărilor de eligibilitate | MISSING-AUTO | există în alt panou: GEO |
| MZ03.12 | Acces la constatările managerilor locali din teren | MISSING-AUTO | doar context: MGR |
| MZ03.13 | Monitorizarea măsurătorilor și planurilor topografice | MISSING-AUTO | există în alt panou: ANALYT |
| MZ03.14 | Monitorizarea evaluării infrastructurii existente | PARTIAL-AUTO | EQUIP |
| MZ03.15 | Monitorizarea necesarului fizic de amenajare și dotare | MISSING-AUTO | – |
| MZ03.16 | Monitorizarea stadiului finanțării fără acces la valori financiare | PARTIAL-AUTO | INV |
| MZ03.17 | Identificarea blocajelor din procesul de înrolare | PARTIAL-AUTO | ENROL |
| MZ03.18 | Monitorizarea termenelor de pregătire pentru activare | MISSING-AUTO | – |
| MZ03.19 | Verificarea dosarelor înaintea transmiterii către Admin | PARTIAL-AUTO | DOC |
| MZ03.20 | Transmiterea recomandărilor de activare către Admin | MISSING-AUTO | doar context: ORD |
| MZ03.21 | Centralizarea suprafețelor utile aprobate | MISSING-AUTO | – |
| MZ03.22 | Acces la planurile topografice și fișierele DXF autorizate | PARTIAL-AUTO | LAND, DOC |
| MZ03.23 | Acces la configurația țarcurilor și adăposturilor | PARTIAL-AUTO | TARC, EQUIP |
| MZ03.24 | Verificarea proiectării celor 14 poziții de rotație | PARTIAL-AUTO | TARC |
| MZ03.25 | Monitorizarea capacității proiectate pe gospodărie | PARTIAL-AUTO | GOSP, CAP |
| MZ03.26 | Monitorizarea capacității aprobate pe gospodărie | PARTIAL-AUTO | GOSP, CAP |
| MZ03.27 | Monitorizarea capacității operaționale efective | PARTIAL-AUTO | LOT, CAP |
| MZ03.28 | Monitorizarea capacității ocupate de loturile active | PARTIAL-AUTO | LOT, CAP |
| MZ03.29 | Monitorizarea capacității angajate pentru ciclurile viitoare | PARTIAL-AUTO | LOT, CAP |
| MZ03.30 | Monitorizarea capacității disponibile și neangajate | PARTIAL-AUTO | CAP |
| MZ03.31 | Monitorizarea capacităților temporar restricționate | PARTIAL-AUTO | CAP |
| MZ03.32 | Centralizarea capacităților pe manager local și zonă | PARTIAL-AUTO | MGR, TERR, CAP |
| MZ03.33 | Monitorizarea capacităților în funcție de etapa de creștere și sezon | PARTIAL-AUTO | CAP |
| MZ03.34 | Identificarea depășirilor limitelor configurate în Master | MISSING-AUTO | – |
| MZ03.35 | Proiecția dezvoltării capacității zonale | PARTIAL-AUTO | CAP |
| MZ03.36 | Monitorizarea valabilității documentelor gospodăriilor | PARTIAL-AUTO | GOSP, DOC |
| MZ03.37 | Monitorizarea conformității infrastructurii și dotărilor | PARTIAL-AUTO | EQUIP |
| MZ03.38 | Monitorizarea controalelor veterinare și restricțiilor active | PARTIAL-AUTO | VET |
| MZ03.39 | Identificarea diferențelor dintre capacitatea declarată și cea constatată | PARTIAL-AUTO | CAP |
| MZ03.40 | Solicitarea verificărilor suplimentare de către managerii locali | MISSING-AUTO | doar context: MGR |
| MZ03.41 | Programarea controalelor independente efectuate de managerul zonal | MISSING-AUTO | doar context: MGR |
| MZ03.42 | Înregistrarea constatărilor independente privind gospodăriile | MISSING-AUTO | doar context: GOSP |
| MZ03.43 | Monitorizarea remedierii neconformităților | PARTIAL-AUTO | INC |
| MZ03.44 | Propunerea restricționării temporare a capacităților afectate | PARTIAL-AUTO | CAP |
| MZ03.45 | Propunerea suspendării sau reactivării gospodăriilor către Admin | PARTIAL-AUTO | GOSP, USER |
| MZ03.46 | Identificarea gospodăriilor cu capacitate insuficient utilizată | PARTIAL-AUTO | GOSP, CAP |
| MZ03.47 | Identificarea deficitelor regionale de capacitate | PARTIAL-AUTO | CAP |
| MZ03.48 | Corelarea capacității disponibile cu necesarul operațional | PARTIAL-AUTO | CAP |
| MZ03.49 | Propunerea redistribuirii loturilor viitoare între gospodării eligibile | MISSING-AUTO | doar context: GOSP, LOT; există în alt panou: GEO |
| MZ03.50 | Propunerea dezvoltării infrastructurii de producție | PARTIAL-AUTO | EQUIP |
| MZ03.51 | Propunerea redistribuirii responsabilităților managerilor locali | MISSING-AUTO | doar context: MGR |
| MZ03.52 | Monitorizarea impactului restricțiilor asupra comenzilor și loturilor | MISSING-AUTO | doar context: LOT |
| MZ03.53 | Urmărirea implementării deciziilor aprobate de Admin | MISSING-AUTO | – |
| MZ03.54 | Acces contextual la cartonașele operaționale asociate gospodăriilor | MISSING-AUTO | doar context: GOSP; există în alt panou: VAMA |
| MZ03.55 | Filtrare pe manager local, gospodărie, capacitate și stare | PARTIAL-AUTO | GOSP, MGR, CAP, FILTER |
| MZ03.56 | Compararea capacităților între teritorii | PARTIAL-AUTO | TERR, CAP |
| MZ03.57 | Istoricul modificărilor de capacitate și al aprobărilor | PARTIAL-AUTO | CAP, TASK |
| MZ03.58 | Rapoarte cantitative și exporturi zonale autorizate | PARTIAL-AUTO | DOC |
| MZ03.59 | Asistent AI contextual pentru monitorizarea gospodăriilor și capacităților | MISSING | Nu există asistent / agent AI în cod. |
