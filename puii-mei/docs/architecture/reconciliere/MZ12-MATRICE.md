# MZ12 — matricea de reconciliere (Manager zonal, pre-clasificare 14.12.2026)

Generat de `scripts/docs/reconciliere.mjs` din `../role-inventory/MZ12.md` (92 funcționalități, text original). Suprafața evaluată: **Manager zonal** — contează doar componentele disponibile acestui rol. Codurile din coloana „Componente” sunt în `CATALOG.md`. `PARTIAL-AUTO` = o componentă atinge funcționalitatea, nu că o acoperă integral.

| Status | Număr |
|---|---:|
| PARTIAL-AUTO (atinsă în cod) | 46 (50%) |
| MISSING-AUTO | 42 |
| MISSING (confirmat) | 4 |
| **Total** | **92** |

## Pe secțiuni

| Secțiune | Funcționalități | Atinse în cod |
|---|---:|---:|
| A. Comunicare profesională și contextuală | 12 | 10 (83%) |
| B. Coordonare ierarhică și solicitări | 14 | 7 (50%) |
| C. Raportare operațională zonală | 16 | 2 (13%) |
| D. Notificări și alerte zonale | 14 | 13 (93%) |
| E. Asistent AI contextual | 18 | 6 (33%) |
| F. Îmbunătățire și dezvoltare operațională | 8 | 2 (25%) |
| G. Integrare, securitate și audit | 10 | 6 (60%) |

## Funcționalități

| ID | Funcționalitate | Status | Componente / motiv |
|---|---|---|---|
| MZ12.01 | Centru unificat de comunicare profesională zonală | PARTIAL-AUTO | NOTIF |
| MZ12.02 | Comunicare directă cu Admin | PARTIAL-AUTO | NOTIF |
| MZ12.03 | Comunicare individuală cu managerii locali din subordine | PARTIAL-AUTO | MGR, NOTIF |
| MZ12.04 | Comunicare de grup cu managerii locali din zonă | PARTIAL-AUTO | MGR, TERR, NOTIF |
| MZ12.05 | Comunicare contextuală cu gospodăriile când este necesară intervenția zonală | PARTIAL-AUTO | GOSP, INC, NOTIF |
| MZ12.06 | Comunicare cu medicii veterinari autorizați | PARTIAL-AUTO | VET, DOC, NOTIF |
| MZ12.07 | Comunicare cu depozitarii și prestatorii logistici contractați | PARTIAL-AUTO | DEPOT, NOTIF |
| MZ12.08 | Comunicare cu transportatorii și personalul auxiliar autorizat | PARTIAL-AUTO | DELIV, DOC, NOTIF |
| MZ12.09 | Asocierea conversațiilor cu managerii locali și teritoriile atribuite | MISSING-AUTO | doar context: MGR, TERR |
| MZ12.10 | Asocierea conversațiilor cu gospodării, loturi, sarcini și incidente | PARTIAL-AUTO | GOSP, LOT, INC, TASK |
| MZ12.11 | Transmiterea mesajelor, documentelor, fotografiilor și înregistrărilor vocale | PARTIAL-AUTO | LOG, DOC, NOTIF |
| MZ12.12 | Înregistrarea concluziilor operaționale ale discuțiilor telefonice | MISSING-AUTO | – |
| MZ12.13 | Centralizarea solicitărilor primite de la managerii locali | MISSING-AUTO | doar context: MGR |
| MZ12.14 | Centralizarea solicitărilor proprii ale managerului zonal | MISSING-AUTO | doar context: MGR |
| MZ12.15 | Clasificarea solicitărilor după tip, prioritate și responsabilitate | MISSING-AUTO | – |
| MZ12.16 | Verificarea justificărilor și documentației solicitărilor | PARTIAL-AUTO | DOC |
| MZ12.17 | Soluționarea solicitărilor în limitele autorității zonale | MISSING-AUTO | – |
| MZ12.18 | Solicitarea completării informațiilor insuficiente | PARTIAL-AUTO | MORT |
| MZ12.19 | Transmiterea solicitărilor către Admin conform circuitelor autorizate | PARTIAL-AUTO | TARC, DOC |
| MZ12.20 | Monitorizarea solicitărilor în așteptarea deciziilor Admin | MISSING-AUTO | – |
| MZ12.21 | Acces la aprobările, respingerile și justificările aferente | PARTIAL-AUTO | TASK |
| MZ12.22 | Comunicarea deciziilor către managerii locali responsabili | PARTIAL-AUTO | MGR, NOTIF |
| MZ12.23 | Monitorizarea termenelor de implementare a deciziilor | MISSING-AUTO | – |
| MZ12.24 | Confirmarea implementării dispozițiilor primite | PARTIAL-AUTO | TARC |
| MZ12.25 | Escaladarea solicitărilor nesoluționate sau critice | PARTIAL-AUTO | INC |
| MZ12.26 | Monitorizarea stadiului operațional al serviciilor contractate de gospodării | MISSING-AUTO | doar context: GOSP; există în alt panou: CONTR |
| MZ12.27 | Generarea rapoartelor operaționale zilnice | MISSING-AUTO | – |
| MZ12.28 | Generarea rapoartelor săptămânale zonale | MISSING-AUTO | – |
| MZ12.29 | Generarea rapoartelor lunare de performanță | MISSING-AUTO | – |
| MZ12.30 | Generarea rapoartelor speciale solicitate de Admin | MISSING-AUTO | – |
| MZ12.31 | Centralizarea rezultatelor tuturor managerilor locali | MISSING-AUTO | doar context: MGR |
| MZ12.32 | Centralizarea rezultatelor controalelor independente | MISSING-AUTO | – |
| MZ12.33 | Centralizarea situațiilor prioritare și incidentelor critice | PARTIAL-AUTO | INC |
| MZ12.34 | Centralizarea necesarului de resurse și serviciilor operaționale | MISSING-AUTO | – |
| MZ12.35 | Centralizarea situației gospodăriilor în curs de înrolare | PARTIAL-AUTO | GOSP, ENROL |
| MZ12.36 | Preluarea automată a indicatorilor din motorul analitic ICA | MISSING-AUTO | există în alt panou: VAMA, ANALYT |
| MZ12.37 | Adăugarea observațiilor și concluziilor proprii ale managerului zonal | MISSING-AUTO | doar context: MGR |
| MZ12.38 | Atașarea înregistrărilor sursă și dovezilor relevante | MISSING-AUTO | – |
| MZ12.39 | Formularea recomandărilor și deciziilor solicitate Adminului | MISSING-AUTO | doar context: ORD |
| MZ12.40 | Verificarea și confirmarea umană a rapoartelor înaintea transmiterii | MISSING-AUTO | – |
| MZ12.41 | Monitorizarea confirmării primirii rapoartelor | MISSING-AUTO | – |
| MZ12.42 | Istoricul și versionarea rapoartelor zonale | MISSING-AUTO | – |
| MZ12.43 | Centru unificat de notificări zonale | PARTIAL-AUTO | NOTIF |
| MZ12.44 | Clasificarea alertelor conform priorităților Master | PARTIAL-AUTO | NOTIF |
| MZ12.45 | Notificări privind incidentele și neconformitățile critice | PARTIAL-AUTO | INC, NOTIF |
| MZ12.46 | Notificări privind sarcinile și intervențiile întârziate | PARTIAL-AUTO | INC, TASK, NOTIF |
| MZ12.47 | Notificări privind jurnalele și cântăririle incomplete | PARTIAL-AUTO | LOG, NOTIF |
| MZ12.48 | Notificări privind abaterile biologice și operaționale | PARTIAL-AUTO | INC, NOTIF |
| MZ12.49 | Notificări privind stocurile și aprovizionările prioritare | PARTIAL-AUTO | SUPPLY, STOCK, NOTIF |
| MZ12.50 | Notificări privind depozitele temporare și operațiunile logistice | PARTIAL-AUTO | DEPOT, NOTIF |
| MZ12.51 | Notificări privind controalele independente programate | PARTIAL-AUTO | NOTIF |
| MZ12.52 | Notificări privind sacrificările și livrările | PARTIAL-AUTO | SLAUGHTER, DELIV, NOTIF |
| MZ12.53 | Notificări privind solicitările și deciziile Admin | PARTIAL-AUTO | NOTIF |
| MZ12.54 | Notificări privind documentația și contractele proprii | PARTIAL-AUTO | DOC, NOTIF |
| MZ12.55 | Confirmarea luării la cunoștință a instrucțiunilor | MISSING-AUTO | – |
| MZ12.56 | Acces direct din fiecare notificare la cartonașul relevant | PARTIAL-AUTO | NOTIF |
| MZ12.57 | Asistent AI disponibil pe toate cartonașele managerului zonal | MISSING | Nu există asistent / agent AI în cod. |
| MZ12.58 | Identificarea contextului operațional al cartonașului activ | MISSING-AUTO | există în alt panou: VAMA |
| MZ12.59 | Interogarea datelor autorizate din zona atribuită | PARTIAL-AUTO | TERR, DOC |
| MZ12.60 | Interogarea individuală a analizelor desktop din telecomanda mobilă | MISSING-AUTO | doar context: ORD; există în alt panou: ANALYT |
| MZ12.61 | Explicarea procedurilor și responsabilităților aprobate | MISSING-AUTO | – |
| MZ12.62 | Ghidarea pas cu pas în executarea controalelor independente | PARTIAL-AUTO | HELP |
| MZ12.63 | Explicarea indicatorilor operaționali și abaterilor constatate | PARTIAL-AUTO | INC |
| MZ12.64 | Identificarea situațiilor care necesită atenție prioritară | MISSING-AUTO | – |
| MZ12.65 | Identificarea tendințelor și posibilelor cauze comune ale incidentelor | PARTIAL-AUTO | TERR, INC |
| MZ12.66 | Separarea concluziilor confirmate de ipotezele AI | MISSING | Nu există asistent / agent AI în cod. |
| MZ12.67 | Recomandarea acțiunilor operaționale permise de rol | PARTIAL-AUTO | ORD, USER |
| MZ12.68 | Asistență la redactarea rapoartelor zonale | MISSING-AUTO | – |
| MZ12.69 | Asistență la redactarea solicitărilor și măsurilor corective | MISSING-AUTO | – |
| MZ12.70 | Pregătirea rezumatelor operaționale pentru Admin | PARTIAL-AUTO | NOTIF |
| MZ12.71 | Identificarea înregistrărilor originale care justifică răspunsurile | MISSING-AUTO | – |
| MZ12.72 | Indicarea calității și limitărilor datelor utilizate | MISSING-AUTO | – |
| MZ12.73 | Solicitarea confirmării umane înaintea acțiunilor cu efect operațional | MISSING-AUTO | – |
| MZ12.74 | Aplicarea integrală a permisiunilor VAMA asupra interogărilor AI | MISSING | Nu există asistent / agent AI în cod. |
| MZ12.75 | Înregistrarea propunerilor de îmbunătățire identificate în teren | MISSING-AUTO | – |
| MZ12.76 | Centralizarea sugestiilor managerilor locali | MISSING-AUTO | doar context: MGR |
| MZ12.77 | Documentarea problemelor repetitive ale procedurilor existente | PARTIAL-AUTO | DOC |
| MZ12.78 | Fundamentarea propunerilor pe date și dovezi verificabile | MISSING-AUTO | – |
| MZ12.79 | Transmiterea propunerilor operaționale către Admin | MISSING-AUTO | – |
| MZ12.80 | Transmiterea propunerilor structurale către Master prin circuitul autorizat | PARTIAL-AUTO | TARC, DOC |
| MZ12.81 | Monitorizarea deciziilor privind propunerile transmise | MISSING-AUTO | – |
| MZ12.82 | Monitorizarea rezultatelor îmbunătățirilor implementate | MISSING-AUTO | – |
| MZ12.83 | Transformarea comunicărilor relevante în sarcini sau incidente fără duplicare | PARTIAL-AUTO | INC, TASK, NOTIF |
| MZ12.84 | Istoricul comunicărilor, solicitărilor și dispozițiilor | PARTIAL-AUTO | TARC, NOTIF |
| MZ12.85 | Evidența autorului, destinatarului, datei și contextului comunicării | PARTIAL-AUTO | NOTIF |
| MZ12.86 | Arhivarea documentelor și dovezilor asociate | PARTIAL-AUTO | DOC |
| MZ12.87 | Căutarea și filtrarea comunicărilor autorizate | PARTIAL-AUTO | DOC, NOTIF, FILTER |
| MZ12.88 | Protejarea confidențialității informațiilor contractuale proprii și ale terților | MISSING-AUTO | există în alt panou: CONTR, GDPR |
| MZ12.89 | Interzicerea obținerii indirecte a informațiilor financiare strategice | MISSING-AUTO | – |
| MZ12.90 | Rapoarte și exporturi în limitele permisiunilor VAMA | MISSING-AUTO | există în alt panou: VAMA |
| MZ12.91 | Auditul acțiunilor și interogărilor asistentului AI | MISSING | Nu există asistent / agent AI în cod. |
| MZ12.92 | Audit complet al transmiterii, aprobării și implementării deciziilor | PARTIAL-AUTO | TASK |
