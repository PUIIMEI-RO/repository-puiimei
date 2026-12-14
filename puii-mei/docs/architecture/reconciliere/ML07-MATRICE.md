# ML07 — matricea de reconciliere (Manager local, pre-clasificare 14.12.2026)

Generat de `scripts/docs/reconciliere.mjs` din `../role-inventory/ML07.md` (40 funcționalități, text original). Suprafața evaluată: **Manager local** — contează doar componentele disponibile acestui rol. Codurile din coloana „Componente” sunt în `CATALOG.md`. `PARTIAL-AUTO` = o componentă atinge funcționalitatea, nu că o acoperă integral.

| Status | Număr |
|---|---:|
| PARTIAL-AUTO (atinsă în cod) | 25 (63%) |
| MISSING-AUTO | 14 |
| MISSING (confirmat) | 1 |
| **Total** | **40** |

## Pe secțiuni

| Secțiune | Funcționalități | Atinse în cod |
|---|---:|---:|
| Planificare și coordonare | 8 | 4 (50%) |
| Documentarea controalelor | 8 | 4 (50%) |
| Tratamente și măsuri veterinare | 8 | 5 (63%) |
| Conformitate și incidente | 8 | 5 (63%) |
| Trasabilitate și analiză | 8 | 7 (88%) |

## Funcționalități

| ID | Funcționalitate | Status | Componente / motiv |
|---|---|---|---|
| ML07.01 | Centralizarea controalelor veterinare din teritoriul atribuit | PARTIAL-AUTO | TERR, VET |
| ML07.02 | Registrul medicilor veterinari și datele de contact autorizate | PARTIAL-AUTO | VET, DOC |
| ML07.03 | Asocierea medicului veterinar cu gospodăriile deservite | PARTIAL-AUTO | GOSP, VET |
| ML07.04 | Calendarul centralizat al vizitelor | MISSING-AUTO | – |
| ML07.05 | Programarea automată conform protocoalelor aprobate | MISSING-AUTO | – |
| ML07.06 | Solicitarea și programarea manuală a controalelor | MISSING-AUTO | – |
| ML07.07 | Corelarea controalelor cu ciclurile de producție | MISSING-AUTO | doar context: LOT |
| ML07.08 | Optimizarea deplasărilor în limitele protocoalelor de biosecuritate | PARTIAL-AUTO | VET |
| ML07.09 | Identificarea gospodăriei, lotului și efectivului verificat | MISSING-AUTO | doar context: GOSP, LOT |
| ML07.10 | Acces la istoricul relevant al creșterii și mortalității | PARTIAL-AUTO | MORT |
| ML07.11 | Înregistrarea participării la control și a prezenței în teren | MISSING-AUTO | – |
| ML07.12 | Încărcarea raportului medico-veterinar | PARTIAL-AUTO | VET |
| ML07.13 | Înregistrarea identității medicului emitent și autenticității documentului | PARTIAL-AUTO | DOC, USER |
| ML07.14 | Încărcarea rezultatelor de laborator | MISSING-AUTO | – |
| ML07.15 | Înregistrarea probelor recoltate și urmărirea rezultatelor | MISSING-AUTO | – |
| ML07.16 | Fotografii, documente și observații asociate controlului | PARTIAL-AUTO | LOG, DOC |
| ML07.17 | Registrul vaccinărilor efectuate | PARTIAL-AUTO | VET |
| ML07.18 | Registrul tratamentelor prescrise și administrate | PARTIAL-AUTO | VET |
| ML07.19 | Evidența produselor veterinare, cantităților și loturilor | PARTIAL-AUTO | LOT, VET |
| ML07.20 | Evidența instrucțiunilor și prescripțiilor medicului | MISSING-AUTO | – |
| ML07.21 | Monitorizarea executării tratamentelor prescrise | PARTIAL-AUTO | VET |
| ML07.22 | Monitorizarea perioadelor de așteptare aplicabile | MISSING-AUTO | – |
| ML07.23 | Înregistrarea restricțiilor dispuse de medic sau autoritate | MISSING-AUTO | – |
| ML07.24 | Generarea sarcinilor aferente măsurilor dispuse | PARTIAL-AUTO | TASK |
| ML07.25 | Identificarea controalelor restante și documentelor expirate | PARTIAL-AUTO | DOC |
| ML07.26 | Notificarea gospodarului, medicului și managerului conform permisiunilor | PARTIAL-AUTO | GOSP, MGR, NOTIF |
| ML07.27 | Escaladarea situațiilor urgente către Admin | PARTIAL-AUTO | INC |
| ML07.28 | Corelarea controalelor cu incidentele ML06 | PARTIAL-AUTO | INC |
| ML07.29 | Identificarea loturilor și comenzilor afectate de restricții | MISSING-AUTO | doar context: LOT |
| ML07.30 | Blocarea operațiunilor incompatibile cu restricțiile active | MISSING-AUTO | – |
| ML07.31 | Programarea reevaluării după măsurile corective | MISSING-AUTO | – |
| ML07.32 | Verificarea documentelor necesare înaintea sacrificării | PARTIAL-AUTO | SLAUGHTER, DOC |
| ML07.33 | Dosarul sanitar-veterinar permanent al gospodăriei | PARTIAL-AUTO | GOSP, VET, DOC |
| ML07.34 | Istoricul sanitar-veterinar individual al fiecărui lot | PARTIAL-AUTO | LOT, VET |
| ML07.35 | Evidența costurilor veterinare asociate fără dublarea cheltuielilor | PARTIAL-AUTO | VET |
| ML07.36 | Proiecția autorizată a informațiilor relevante către client | PARTIAL-AUTO | ORD, DOC |
| ML07.37 | Indicatori de conformitate și frecvență a incidentelor | PARTIAL-AUTO | INC |
| ML07.38 | Filtrare, căutare, rapoarte și exporturi autorizate | PARTIAL-AUTO | DOC, FILTER |
| ML07.39 | Istoricul documentelor, rectificărilor și aprobărilor | PARTIAL-AUTO | TASK, DOC |
| ML07.40 | Asistent AI contextual pentru proceduri și documentație | MISSING | Nu există asistent / agent AI în cod. |
