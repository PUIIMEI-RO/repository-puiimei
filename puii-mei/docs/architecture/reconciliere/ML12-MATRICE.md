# ML12 — matricea de reconciliere (Manager local, pre-clasificare 14.12.2026)

Generat de `scripts/docs/reconciliere.mjs` din `../role-inventory/ML12.md` (54 funcționalități, text original). Suprafața evaluată: **Manager local** — contează doar componentele disponibile acestui rol. Codurile din coloana „Componente” sunt în `CATALOG.md`. `PARTIAL-AUTO` = o componentă atinge funcționalitatea, nu că o acoperă integral.

| Status | Număr |
|---|---:|
| PARTIAL-AUTO (atinsă în cod) | 37 (69%) |
| MISSING-AUTO | 15 |
| MISSING (confirmat) | 2 |
| **Total** | **54** |

## Pe secțiuni

| Secțiune | Funcționalități | Atinse în cod |
|---|---:|---:|
| A. Comunicare contextuală | 12 | 11 (92%) |
| B. Solicitări și aprobări | 12 | 5 (42%) |
| C. Alerte și notificări | 12 | 11 (92%) |
| D. Asistent AI operațional | 12 | 6 (50%) |
| E. Trasabilitate și integrare | 6 | 4 (67%) |

## Funcționalități

| ID | Funcționalitate | Status | Componente / motiv |
|---|---|---|---|
| ML12.01 | Centru unificat de comunicare profesională | PARTIAL-AUTO | NOTIF |
| ML12.02 | Comunicare directă cu gospodarii din teritoriul atribuit | PARTIAL-AUTO | GOSP, TERR, NOTIF |
| ML12.03 | Comunicare directă cu managerul zonal responsabil | PARTIAL-AUTO | MGR, NOTIF |
| ML12.04 | Comunicare cu Admin în limitele circuitelor autorizate | PARTIAL-AUTO | TARC, DOC, NOTIF |
| ML12.05 | Comunicare cu medicii veterinari autorizați | PARTIAL-AUTO | VET, DOC, NOTIF |
| ML12.06 | Comunicare cu personalul de aprovizionare și mentenanță | PARTIAL-AUTO | SUPPLY, EQUIP, NOTIF |
| ML12.07 | Comunicare cu personalul auxiliar și curierii autorizați | PARTIAL-AUTO | DELIV, DOC, NOTIF |
| ML12.08 | Conversații operaționale de grup cu participanți autorizați | PARTIAL-AUTO | DOC |
| ML12.09 | Asocierea conversațiilor cu gospodăria, lotul și țarcul | PARTIAL-AUTO | GOSP, LOT, TARC |
| ML12.10 | Asocierea conversațiilor cu sarcini, comenzi și incidente | PARTIAL-AUTO | INC, TASK |
| ML12.11 | Transmiterea fotografiilor, documentelor și mesajelor vocale | PARTIAL-AUTO | LOG, DOC, NOTIF |
| ML12.12 | Înregistrarea concluziilor operaționale ale discuțiilor telefonice | MISSING-AUTO | – |
| ML12.13 | Centralizarea solicitărilor proprii și a celor primite | MISSING-AUTO | – |
| ML12.14 | Crearea solicitărilor operaționale contextualizate | MISSING-AUTO | – |
| ML12.15 | Preluarea solicitărilor transmise de gospodari | MISSING-AUTO | doar context: GOSP |
| ML12.16 | Stabilirea responsabilului conform circuitului autorizat | PARTIAL-AUTO | TARC, DOC |
| ML12.17 | Trimiterea solicitărilor către managerul zonal | MISSING-AUTO | doar context: MGR |
| ML12.18 | Escaladarea solicitărilor către Admin conform regulilor VAMA | PARTIAL-AUTO | INC |
| ML12.19 | Acces la starea curentă a fiecărei solicitări | MISSING-AUTO | – |
| ML12.20 | Vizualizarea aprobărilor, respingerilor și justificărilor | PARTIAL-AUTO | TASK |
| ML12.21 | Completarea informațiilor solicitate de nivelul superior | PARTIAL-AUTO | MORT |
| ML12.22 | Monitorizarea termenelor de răspuns | MISSING-AUTO | – |
| ML12.23 | Notificarea întârzierilor și blocajelor | PARTIAL-AUTO | NOTIF |
| ML12.24 | Confirmarea implementării deciziilor aprobate | MISSING-AUTO | – |
| ML12.25 | Centru unificat de notificări | PARTIAL-AUTO | NOTIF |
| ML12.26 | Clasificarea notificărilor după tip și prioritate | PARTIAL-AUTO | NOTIF |
| ML12.27 | Notificări privind sarcinile și termenele operaționale | PARTIAL-AUTO | TASK, NOTIF |
| ML12.28 | Notificări privind jurnalele zilnice și abaterile constatate | PARTIAL-AUTO | LOG, INC, NOTIF |
| ML12.29 | Notificări privind stocurile și aprovizionarea | PARTIAL-AUTO | SUPPLY, STOCK, NOTIF |
| ML12.30 | Notificări privind incidentele și situațiile urgente | PARTIAL-AUTO | INC, NOTIF |
| ML12.31 | Notificări privind inspecțiile și controalele programate | PARTIAL-AUTO | NOTIF |
| ML12.32 | Notificări privind sacrificările, transportul și livrările | PARTIAL-AUTO | SLAUGHTER, DELIV, NOTIF |
| ML12.33 | Notificări privind documentele care necesită actualizare | PARTIAL-AUTO | DOC, NOTIF |
| ML12.34 | Notificări privind dispozițiile managerului zonal și Admin | PARTIAL-AUTO | MGR, TARC, NOTIF |
| ML12.35 | Confirmarea primirii și luării la cunoștință a instrucțiunilor | MISSING-AUTO | – |
| ML12.36 | Acces direct din notificare la cartonașul relevant | PARTIAL-AUTO | NOTIF |
| ML12.37 | Asistent AI contextual disponibil pe toate cartonașele | MISSING | Nu există asistent / agent AI în cod. |
| ML12.38 | Interogarea informațiilor operaționale autorizate | PARTIAL-AUTO | DOC |
| ML12.39 | Răspunsuri bazate pe procedurile aprobate | MISSING-AUTO | – |
| ML12.40 | Ghidarea pas cu pas în executarea procedurilor | PARTIAL-AUTO | HELP |
| ML12.41 | Explicarea alertelor și abaterilor operaționale | PARTIAL-AUTO | INC, NOTIF |
| ML12.42 | Recomandarea acțiunilor permise de rol | PARTIAL-AUTO | ORD, USER |
| ML12.43 | Asistență la redactarea rapoartelor și solicitărilor | MISSING-AUTO | – |
| ML12.44 | Rezumatul activităților și situațiilor prioritare | PARTIAL-AUTO | NOTIF |
| ML12.45 | Interogarea la cerere a analizelor desktop autorizate | PARTIAL-AUTO | ORD, DOC |
| ML12.46 | Identificarea și prezentarea înregistrărilor sursă | MISSING-AUTO | – |
| ML12.47 | Solicitarea confirmării umane înaintea acțiunilor cu efect operațional | MISSING-AUTO | – |
| ML12.48 | Aplicarea integrală a restricțiilor VAMA asupra răspunsurilor AI | MISSING | Nu există asistent / agent AI în cod. |
| ML12.49 | Istoricul conversațiilor și solicitărilor operaționale | MISSING-AUTO | – |
| ML12.50 | Evidența autorului, destinatarului și momentului comunicării | PARTIAL-AUTO | NOTIF |
| ML12.51 | Arhivarea documentelor și dovezilor asociate | PARTIAL-AUTO | DOC |
| ML12.52 | Transformarea comunicărilor relevante în sarcini sau incidente fără duplicare | PARTIAL-AUTO | INC, TASK, NOTIF |
| ML12.53 | Căutarea și filtrarea comunicărilor autorizate | PARTIAL-AUTO | DOC, NOTIF, FILTER |
| ML12.54 | Audit și exporturi în limitele permisiunilor VAMA | MISSING-AUTO | există în alt panou: AUDIT, VAMA |
