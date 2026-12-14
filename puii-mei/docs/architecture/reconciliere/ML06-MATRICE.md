# ML06 — matricea de reconciliere (Manager local, pre-clasificare 14.12.2026)

Generat de `scripts/docs/reconciliere.mjs` din `../role-inventory/ML06.md` (40 funcționalități, text original). Suprafața evaluată: **Manager local** — contează doar componentele disponibile acestui rol. Codurile din coloana „Componente” sunt în `CATALOG.md`. `PARTIAL-AUTO` = o componentă atinge funcționalitatea, nu că o acoperă integral.

| Status | Număr |
|---|---:|
| PARTIAL-AUTO (atinsă în cod) | 26 (65%) |
| MISSING-AUTO | 13 |
| MISSING (confirmat) | 1 |
| **Total** | **40** |

## Pe secțiuni

| Secțiune | Funcționalități | Atinse în cod |
|---|---:|---:|
| Identificare și raportare | 8 | 7 (88%) |
| Evaluarea impactului | 8 | 5 (63%) |
| Intervenție și remediere | 9 | 5 (56%) |
| Comunicare și escaladare | 5 | 4 (80%) |
| Verificare și închidere | 6 | 2 (33%) |
| Audit și analiză | 4 | 3 (75%) |

## Funcționalități

| ID | Funcționalitate | Status | Componente / motiv |
|---|---|---|---|
| ML06.01 | Centralizarea incidentelor din teritoriul atribuit | PARTIAL-AUTO | TERR, INC |
| ML06.02 | Raportarea manuală a incidentelor din teren | PARTIAL-AUTO | INC |
| ML06.03 | Generarea automată din abaterile jurnalelor | PARTIAL-AUTO | LOG, INC |
| ML06.04 | Generarea automată din stocuri și aprovizionare | PARTIAL-AUTO | SUPPLY, STOCK |
| ML06.05 | Preluarea incidentelor din echipamente și mentenanță | PARTIAL-AUTO | INC, EQUIP |
| ML06.06 | Preluarea sesizărilor relevante ale clienților | PARTIAL-AUTO | ORD, INC |
| ML06.07 | Clasificarea incidentelor conform catalogului aprobat | PARTIAL-AUTO | INC |
| ML06.08 | Stabilirea priorității conform regulilor existente | MISSING-AUTO | – |
| ML06.09 | Asocierea incidentului cu gospodăria, lotul și țarcul | PARTIAL-AUTO | GOSP, LOT, TARC, INC |
| ML06.10 | Identificarea echipamentelor și resurselor afectate | PARTIAL-AUTO | EQUIP |
| ML06.11 | Evaluarea impactului asupra capacității disponibile | PARTIAL-AUTO | CAP |
| ML06.12 | Identificarea comenzilor și livrărilor potențial afectate | MISSING-AUTO | există în alt panou: DELIV |
| ML06.13 | Identificarea sarcinilor și operațiunilor afectate | PARTIAL-AUTO | TASK |
| ML06.14 | Estimarea impactului economic în limitele VAMA | MISSING-AUTO | există în alt panou: VAMA |
| ML06.15 | Înregistrarea constatărilor, fotografiilor și documentelor | PARTIAL-AUTO | LOG, DOC |
| ML06.16 | Confirmarea prezenței în teren prin GNSS când este necesară | MISSING-AUTO | – |
| ML06.17 | Preluarea incidentului de către manager | PARTIAL-AUTO | MGR, INC |
| ML06.18 | Atribuirea responsabililor și termenelor | MISSING-AUTO | – |
| ML06.19 | Generarea sarcinilor corective | PARTIAL-AUTO | TASK |
| ML06.20 | Solicitarea intervenției medico-veterinare | PARTIAL-AUTO | VET, INC |
| ML06.21 | Solicitarea reparațiilor sau înlocuirii echipamentelor | PARTIAL-AUTO | EQUIP |
| ML06.22 | Solicitarea aprovizionării urgente | PARTIAL-AUTO | SUPPLY |
| ML06.23 | Propunerea blocării temporare a operațiunilor afectate | MISSING-AUTO | – |
| ML06.24 | Propunerea compensării producției între loturi eligibile | MISSING-AUTO | doar context: LOT; există în alt panou: PAY, GEO |
| ML06.25 | Monitorizarea progresului remedierii | MISSING-AUTO | – |
| ML06.26 | Notificarea automată a persoanelor responsabile | PARTIAL-AUTO | NOTIF |
| ML06.27 | Escaladarea incidentelor către Admin | PARTIAL-AUTO | INC |
| ML06.28 | Comunicarea contextuală cu gospodarul | PARTIAL-AUTO | GOSP, NOTIF |
| ML06.29 | Monitorizarea timpilor de răspuns și remediere | MISSING-AUTO | – |
| ML06.30 | Actualizarea proiecțiilor operaționale pentru utilizatorii afectați | PARTIAL-AUTO | USER |
| ML06.31 | Verificarea dovezilor de remediere | MISSING-AUTO | – |
| ML06.32 | Inspecție suplimentară când este necesară | MISSING-AUTO | – |
| ML06.33 | Solicitarea ridicării blocajelor după verificare | MISSING-AUTO | există în alt panou: READY |
| ML06.34 | Închiderea incidentului conform nivelului de autorizare | PARTIAL-AUTO | INC |
| ML06.35 | Redeschiderea incidentului în cazul reapariției problemei | PARTIAL-AUTO | INC |
| ML06.36 | Analiza cauzei și propunerea măsurilor preventive | MISSING-AUTO | există în alt panou: ANALYT |
| ML06.37 | Cronologia completă a evenimentelor și intervențiilor | PARTIAL-AUTO | INC |
| ML06.38 | Indicatori privind frecvența și durata incidentelor | PARTIAL-AUTO | INC |
| ML06.39 | Filtrare, comparații și exporturi autorizate | PARTIAL-AUTO | DOC, FILTER |
| ML06.40 | Asistent AI contextual pentru proceduri și escaladare | MISSING | Nu există asistent / agent AI în cod. |
