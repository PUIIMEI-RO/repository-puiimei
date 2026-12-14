# ML08 — matricea de reconciliere (Manager local, pre-clasificare 14.12.2026)

Generat de `scripts/docs/reconciliere.mjs` din `../role-inventory/ML08.md` (50 funcționalități, text original). Suprafața evaluată: **Manager local** — contează doar componentele disponibile acestui rol. Codurile din coloana „Componente” sunt în `CATALOG.md`. `PARTIAL-AUTO` = o componentă atinge funcționalitatea, nu că o acoperă integral.

| Status | Număr |
|---|---:|
| PARTIAL-AUTO (atinsă în cod) | 31 (62%) |
| MISSING-AUTO | 18 |
| MISSING (confirmat) | 1 |
| **Total** | **50** |

## Pe secțiuni

| Secțiune | Funcționalități | Atinse în cod |
|---|---:|---:|
| Vizibilitate și gestiune stocuri | 8 | 8 (100%) |
| Consum și jurnal zilnic | 8 | 4 (50%) |
| Planificare predictivă | 10 | 5 (50%) |
| Comenzi și aprovizionare | 10 | 5 (50%) |
| Inventariere și control fizic | 6 | 4 (67%) |
| Financiar și trasabilitate | 8 | 5 (63%) |

## Funcționalități

| ID | Funcționalitate | Status | Componente / motiv |
|---|---|---|---|
| ML08.01 | Centralizarea stocurilor tuturor gospodăriilor atribuite | PARTIAL-AUTO | GOSP, STOCK |
| ML08.02 | Stocuri individuale pe gospodărie | PARTIAL-AUTO | GOSP, STOCK |
| ML08.03 | Stocuri pe categorie și tip de resursă | PARTIAL-AUTO | STOCK |
| ML08.04 | Evidența loturilor de furnizor și termenelor de valabilitate | PARTIAL-AUTO | LOT, SUPPLY |
| ML08.05 | Evidența locațiilor de depozitare | PARTIAL-AUTO | DEPOT |
| ML08.06 | Distincția dintre stoc fizic, disponibil, rezervat și în tranzit | PARTIAL-AUTO | STOCK |
| ML08.07 | Registrul complet al mișcărilor de stoc | PARTIAL-AUTO | STOCK |
| ML08.08 | Reprezentarea situației stocurilor pe hartă | PARTIAL-AUTO | STOCK |
| ML08.09 | Scăderea automată a furajelor din stoc prin jurnalul zilnic | PARTIAL-AUTO | LOG, FEED, STOCK |
| ML08.10 | Evidența consumului separat pe lot de producție | MISSING-AUTO | doar context: LOT |
| ML08.11 | Consumul zilnic și cumulat pe gospodărie | MISSING-AUTO | doar context: GOSP |
| ML08.12 | Evidența consumului de așternuturi și alte materiale | PARTIAL-AUTO | STOCK |
| ML08.13 | Evidența produselor veterinare administrate conform prescripțiilor | PARTIAL-AUTO | VET |
| ML08.14 | Evidența pierderilor, deteriorărilor și expirărilor | PARTIAL-AUTO | MORT, DOC |
| ML08.15 | Rectificarea controlată a consumului fără dublarea mișcărilor | MISSING-AUTO | – |
| ML08.16 | Detectarea diferențelor și a consumurilor neobișnuite | MISSING-AUTO | – |
| ML08.17 | Calculul necesarului de furaje pe zilele ciclului | PARTIAL-AUTO | LOT, FEED |
| ML08.18 | Recalcularea necesarului în funcție de efectivul viu | MISSING-AUTO | doar context: LOT |
| ML08.19 | Compararea consumului estimat cu cel real | MISSING-AUTO | – |
| ML08.20 | Calculul autonomiei stocurilor | PARTIAL-AUTO | STOCK |
| ML08.21 | Estimarea datei de epuizare pentru fiecare resursă | MISSING-AUTO | – |
| ML08.22 | Calculul pragului de reaprovizionare | PARTIAL-AUTO | SUPPLY |
| ML08.23 | Integrarea termenelor de livrare ale furnizorilor | PARTIAL-AUTO | SUPPLY |
| ML08.24 | Calculul necesarului pentru loturile viitoare | MISSING-AUTO | doar context: LOT |
| ML08.25 | Centralizarea necesarului săptămânal și lunar pe teritoriu | MISSING-AUTO | doar context: TERR |
| ML08.26 | Generarea automată a propunerilor de aprovizionare | PARTIAL-AUTO | SUPPLY |
| ML08.27 | Crearea solicitărilor de aprovizionare de către manager | PARTIAL-AUTO | MGR, SUPPLY |
| ML08.28 | Verificarea și consolidarea necesarului mai multor gospodării | MISSING-AUTO | doar context: GOSP |
| ML08.29 | Acces la furnizorii și ofertele autorizate | PARTIAL-AUTO | SUPPLY, DOC |
| ML08.30 | Urmărirea aprobărilor și comenzilor către furnizori | PARTIAL-AUTO | SUPPLY, TASK |
| ML08.31 | Calendarul livrărilor programate | MISSING-AUTO | există în alt panou: DELIV |
| ML08.32 | Urmărirea livrărilor în tranzit | MISSING-AUTO | există în alt panou: DELIV |
| ML08.33 | Confirmarea cantităților recepționate efectiv | MISSING-AUTO | doar context: LOT |
| ML08.34 | Recepția parțială și evidența cantităților restante | MISSING-AUTO | – |
| ML08.35 | Încărcarea documentelor și fotografiilor de recepție | PARTIAL-AUTO | LOG, SUPPLY, DOC |
| ML08.36 | Gestionarea neconformităților la recepție | PARTIAL-AUTO | SUPPLY, INC |
| ML08.37 | Inventarierea fizică a stocurilor din teren | PARTIAL-AUTO | STOCK |
| ML08.38 | Compararea stocului fizic cu stocul calculat | PARTIAL-AUTO | STOCK |
| ML08.39 | Propunerea ajustărilor de inventar cu justificare | MISSING-AUTO | – |
| ML08.40 | Propunerea transferurilor de resurse între gospodării eligibile | MISSING-AUTO | doar context: GOSP; există în alt panou: GEO |
| ML08.41 | Trasabilitatea transferurilor și confirmarea recepției | PARTIAL-AUTO | SUPPLY |
| ML08.42 | Monitorizarea condițiilor de depozitare | PARTIAL-AUTO | DEPOT |
| ML08.43 | Asocierea aprovizionării cu documentele financiare | PARTIAL-AUTO | SUPPLY, DOC |
| ML08.44 | Evidența costului unitar de achiziție | PARTIAL-AUTO | SUPPLY |
| ML08.45 | Repartizarea costurilor consumate pe loturi fără dublare | MISSING-AUTO | doar context: LOT; există în alt panou: ALLOC |
| ML08.46 | Evidența valorică a stocurilor în limitele VAMA | PARTIAL-AUTO | STOCK |
| ML08.47 | Istoricul aprovizionărilor și consumurilor | PARTIAL-AUTO | SUPPLY |
| ML08.48 | Indicatori de eficiență și conformitate | MISSING-AUTO | există în alt panou: ANALYT |
| ML08.49 | Filtrare, rapoarte și exporturi autorizate | PARTIAL-AUTO | DOC, FILTER |
| ML08.50 | Asistent AI contextual pentru gestiune și aprovizionare | MISSING | Nu există asistent / agent AI în cod. |
