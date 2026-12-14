# MZ04 — matricea de reconciliere (Manager zonal, pre-clasificare 14.12.2026)

Generat de `scripts/docs/reconciliere.mjs` din `../role-inventory/MZ04.md` (74 funcționalități, text original). Suprafața evaluată: **Manager zonal** — contează doar componentele disponibile acestui rol. Codurile din coloana „Componente” sunt în `CATALOG.md`. `PARTIAL-AUTO` = o componentă atinge funcționalitatea, nu că o acoperă integral.

| Status | Număr |
|---|---:|
| PARTIAL-AUTO (atinsă în cod) | 30 (41%) |
| MISSING-AUTO | 43 |
| MISSING (confirmat) | 1 |
| **Total** | **74** |

## Pe secțiuni

| Secțiune | Funcționalități | Atinse în cod |
|---|---:|---:|
| A. Planificarea și organizarea controalelor | 12 | 2 (17%) |
| B. Prezență în teren și colectarea dovezilor | 12 | 5 (42%) |
| C. Verificarea fizică și operațională | 16 | 12 (75%) |
| D. Controlul activității managerului local | 10 | 3 (30%) |
| E. Neconformități, rectificări și remedieri | 12 | 3 (25%) |
| F. Raportare, audit și asistență | 12 | 5 (42%) |

## Funcționalități

| ID | Funcționalitate | Status | Componente / motiv |
|---|---|---|---|
| MZ04.01 | Calendarul tuturor controalelor independente din zona atribuită | MISSING-AUTO | doar context: TERR |
| MZ04.02 | Programarea manuală a controalelor în teren | MISSING-AUTO | – |
| MZ04.03 | Generarea controalelor periodice conform regulilor Master | MISSING-AUTO | – |
| MZ04.04 | Selectarea tipului și obiectivului controlului | MISSING-AUTO | – |
| MZ04.05 | Programarea controalelor inopinate conform procedurilor aprobate | MISSING-AUTO | – |
| MZ04.06 | Generarea controalelor din incidente și abateri operaționale | PARTIAL-AUTO | INC |
| MZ04.07 | Programarea controalelor de verificare a remedierilor | MISSING-AUTO | – |
| MZ04.08 | Programarea controalelor înaintea activării gospodăriilor | MISSING-AUTO | doar context: GOSP |
| MZ04.09 | Identificarea gospodăriilor cu risc operațional ridicat | MISSING-AUTO | doar context: GOSP |
| MZ04.10 | Selectarea managerului local și a gospodăriei supuse verificării | MISSING-AUTO | doar context: GOSP, MGR |
| MZ04.11 | Acces la istoricul inspecțiilor și controalelor anterioare | MISSING-AUTO | – |
| MZ04.12 | Pregătirea documentației și checklistului aplicabil | PARTIAL-AUTO | DOC |
| MZ04.13 | Confirmarea prezenței managerului zonal prin GNSS | MISSING-AUTO | doar context: MGR |
| MZ04.14 | Înregistrarea datei și orei începerii controlului | MISSING-AUTO | – |
| MZ04.15 | Identificarea participanților la control | MISSING-AUTO | – |
| MZ04.16 | Fotografii și materiale video georeferențiate | PARTIAL-AUTO | LOG |
| MZ04.17 | Înregistrarea observațiilor direct din teren | MISSING-AUTO | – |
| MZ04.18 | Colectarea măsurătorilor independente cu echipament topografic extern | PARTIAL-AUTO | EQUIP |
| MZ04.19 | Importul fișierelor DXF și verificarea sistemului de coordonate | PARTIAL-AUTO | LAND |
| MZ04.20 | Verificarea contururilor și suprafețelor gospodăriei | MISSING-AUTO | doar context: GOSP |
| MZ04.21 | Compararea planurilor existente cu măsurătorile independente | MISSING-AUTO | – |
| MZ04.22 | Verificarea amplasării țarcurilor și adăposturilor | PARTIAL-AUTO | TARC, EQUIP |
| MZ04.23 | Verificarea celor 14 poziții de rotație | PARTIAL-AUTO | TARC |
| MZ04.24 | Înregistrarea finalizării controlului în teren | MISSING-AUTO | – |
| MZ04.25 | Verificarea efectivului real din gospodărie și pe țarc | PARTIAL-AUTO | GOSP, LOT, TARC |
| MZ04.26 | Verificarea condițiilor de creștere corespunzătoare zilei ciclului | MISSING-AUTO | doar context: LOT |
| MZ04.27 | Verificarea infrastructurii interioare înaintea pragului de 21 de zile | PARTIAL-AUTO | EQUIP |
| MZ04.28 | Verificarea tranziției după ziua 21 în funcție de sezon și condiții | MISSING-AUTO | – |
| MZ04.29 | Verificarea densității și capacității disponibile conform Master | PARTIAL-AUTO | TARC, CAP |
| MZ04.30 | Verificarea cântăririlor săptămânale și a dovezilor fotografice | PARTIAL-AUTO | LOG |
| MZ04.31 | Efectuarea cântăririlor independente conform protocolului aprobat | MISSING-AUTO | există în alt panou: WEIGH |
| MZ04.32 | Verificarea fizică a stocurilor de furaje prin cântărire | PARTIAL-AUTO | FEED, STOCK |
| MZ04.33 | Verificarea recepțiilor nete de furaje și a tarelor înregistrate | PARTIAL-AUTO | FEED |
| MZ04.34 | Verificarea evidenței administrărilor zilnice de furaje | PARTIAL-AUTO | FEED |
| MZ04.35 | Verificarea cântăririi furajelor aruncate la curățarea hrănitorilor | PARTIAL-AUTO | FEED |
| MZ04.36 | Verificarea concordanței dintre stocurile fizice și evidențele platformei | PARTIAL-AUTO | STOCK |
| MZ04.37 | Verificarea alimentării cu apă și energie | MISSING-AUTO | – |
| MZ04.38 | Verificarea echipamentelor și funcționalității acestora | PARTIAL-AUTO | EQUIP |
| MZ04.39 | Verificarea igienei și biosecurității conform checklistului aprobat | PARTIAL-AUTO | VET |
| MZ04.40 | Verificarea documentației și restricțiilor medico-veterinare | PARTIAL-AUTO | VET, DOC |
| MZ04.41 | Acces la rapoartele și constatările managerului local supuse verificării | MISSING-AUTO | doar context: MGR |
| MZ04.42 | Verificarea executării sarcinilor declarate ca finalizate | PARTIAL-AUTO | TASK |
| MZ04.43 | Verificarea dovezilor fotografice și documentare | PARTIAL-AUTO | LOG, DOC |
| MZ04.44 | Verificarea actualizării corecte și la timp a platformei | MISSING-AUTO | – |
| MZ04.45 | Verificarea concordanței dintre observațiile managerului local și realitatea constatată | MISSING-AUTO | doar context: MGR |
| MZ04.46 | Verificarea intervențiilor și remedierilor raportate | PARTIAL-AUTO | INC |
| MZ04.47 | Identificarea omisiunilor sau erorilor de raportare | MISSING-AUTO | există în alt panou: ANALYT |
| MZ04.48 | Înregistrarea constatărilor independente privind activitatea managerială | MISSING-AUTO | doar context: MGR |
| MZ04.49 | Solicitarea explicațiilor managerului local | MISSING-AUTO | doar context: MGR |
| MZ04.50 | Transmiterea rezultatelor relevante către evaluarea profesională MZ02 | MISSING-AUTO | – |
| MZ04.51 | Înregistrarea distinctă a fiecărei neconformități constatate | PARTIAL-AUTO | INC |
| MZ04.52 | Clasificarea neconformităților conform catalogului Master | PARTIAL-AUTO | INC |
| MZ04.53 | Stabilirea gravității conform regulilor aprobate | MISSING-AUTO | – |
| MZ04.54 | Asocierea constatărilor cu înregistrările originale verificate | MISSING-AUTO | – |
| MZ04.55 | Identificarea impactului operațional asupra loturilor și comenzilor | MISSING-AUTO | doar context: LOT |
| MZ04.56 | Dispunerea măsurilor corective în limitele autorității zonale | MISSING-AUTO | – |
| MZ04.57 | Atribuirea responsabililor și termenelor de remediere | MISSING-AUTO | – |
| MZ04.58 | Solicitarea rectificării justificate și versionate a datelor eronate | MISSING-AUTO | – |
| MZ04.59 | Propunerea restricționării temporare a operațiunilor afectate | MISSING-AUTO | – |
| MZ04.60 | Escaladarea neconformităților critice către Admin | PARTIAL-AUTO | INC |
| MZ04.61 | Monitorizarea implementării măsurilor corective | MISSING-AUTO | – |
| MZ04.62 | Verificarea independentă și confirmarea remedierii | MISSING-AUTO | – |
| MZ04.63 | Generarea raportului complet al controlului independent | MISSING-AUTO | există în alt panou: ANALYT |
| MZ04.64 | Confirmarea electronică a raportului de către participanți | MISSING-AUTO | există în alt panou: ANALYT |
| MZ04.65 | Înregistrarea observațiilor sau a refuzului de confirmare al participanților | MISSING-AUTO | – |
| MZ04.66 | Transmiterea raportului către Admin conform circuitului autorizat | PARTIAL-AUTO | TARC, DOC |
| MZ04.67 | Comunicarea constatărilor către managerul local responsabil | PARTIAL-AUTO | MGR, NOTIF |
| MZ04.68 | Monitorizarea deciziilor și aprobărilor rezultate din control | PARTIAL-AUTO | TASK |
| MZ04.69 | Istoricul controalelor, constatărilor și remedierilor | MISSING-AUTO | – |
| MZ04.70 | Compararea rezultatelor controalelor succesive | MISSING-AUTO | – |
| MZ04.71 | Indicatori privind frecvența și repetarea neconformităților | PARTIAL-AUTO | INC |
| MZ04.72 | Filtrare și exporturi autorizate ale rapoartelor de control | PARTIAL-AUTO | DOC, FILTER |
| MZ04.73 | Asistent AI contextual pentru executarea procedurilor de control | MISSING | Nu există asistent / agent AI în cod. |
| MZ04.74 | Audit complet al accesului, constatărilor și rectificărilor | MISSING-AUTO | există în alt panou: AUDIT |
