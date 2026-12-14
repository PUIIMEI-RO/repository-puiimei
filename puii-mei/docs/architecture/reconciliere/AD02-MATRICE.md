# AD02 — matricea de reconciliere (Admin, pre-clasificare 14.12.2026)

Generat de `scripts/docs/reconciliere.mjs` din `../admin-inventory/AD02.md` (80 funcționalități, text original). Suprafața evaluată: **Admin** — contează doar componentele disponibile acestui rol. Codurile din coloana „Componente” sunt în `CATALOG.md`. `PARTIAL-AUTO` = o componentă atinge funcționalitatea, nu că o acoperă integral.

| Status | Număr |
|---|---:|
| PARTIAL-AUTO (atinsă în cod) | 54 (68%) |
| MISSING-AUTO | 26 |
| MISSING (confirmat) | 0 |
| **Total** | **80** |

## Funcționalități

| ID | Funcționalitate | Status | Componente / motiv |
|---|---|---|---|
| AD02.01 | Registrul central al gospodăriilor | MISSING-AUTO | doar context: GOSP |
| AD02.02 | Profilul individual al gospodăriei | MISSING-AUTO | doar context: GOSP |
| AD02.03 | Datele de identificare ale gospodarului | MISSING-AUTO | doar context: GOSP |
| AD02.04 | Datele de contact | MISSING-AUTO | – |
| AD02.05 | Coordonatele geografice confirmate în teren | PARTIAL-AUTO | MAP, ANALYT |
| AD02.06 | Apartenența teritorială | MISSING-AUTO | doar context: TERR |
| AD02.07 | Managerul local responsabil | MISSING-AUTO | doar context: MGR |
| AD02.08 | Managerul zonal responsabil | MISSING-AUTO | doar context: MGR |
| AD02.09 | Statutul gospodăriei în program | MISSING-AUTO | doar context: GOSP |
| AD02.10 | Istoricul modificărilor profilului | PARTIAL-AUTO | AUDIT |
| AD02.11 | Gospodării propuse pentru înrolare | PARTIAL-AUTO | GOSP, ENROL |
| AD02.12 | Dosarul de înrolare | PARTIAL-AUTO | ENROL, DOC |
| AD02.13 | Documentele încărcate de managerul local | PARTIAL-AUTO | MGR, DOC |
| AD02.14 | Rezultatul verificării fizice în teren | MISSING-AUTO | – |
| AD02.15 | Verificarea criteriilor de eligibilitate existente | PARTIAL-AUTO | GEO |
| AD02.16 | Neconformitățile identificate la înrolare | PARTIAL-AUTO | ENROL, INC |
| AD02.17 | Documentele lipsă sau incomplete | PARTIAL-AUTO | DOC |
| AD02.18 | Solicitarea completării dosarului | PARTIAL-AUTO | MORT, DOC |
| AD02.19 | Aprobarea operațională conform criteriilor existente | PARTIAL-AUTO | TASK |
| AD02.20 | Respingerea motivată a dosarului | PARTIAL-AUTO | DOC |
| AD02.21 | Istoricul deciziilor de înrolare | PARTIAL-AUTO | ENROL |
| AD02.22 | Lista gospodăriilor eligibile pentru investiții | PARTIAL-AUTO | GOSP, INV, GEO |
| AD02.23 | Inventarul țarcurilor existente | PARTIAL-AUTO | TARC |
| AD02.24 | Inventarul spațiilor interioare | MISSING-AUTO | – |
| AD02.25 | Suprafețele verificate în teren | MISSING-AUTO | – |
| AD02.26 | Capacitatea maximă aprobată | PARTIAL-AUTO | CAP |
| AD02.27 | Capacitatea disponibilă pentru producție | PARTIAL-AUTO | CAP |
| AD02.28 | Capacitatea ocupată | PARTIAL-AUTO | CAP |
| AD02.29 | Densitatea estimată la maturitate | PARTIAL-AUTO | TARC |
| AD02.30 | Configurarea sezonieră a exploatării în limitele aprobate | MISSING-AUTO | – |
| AD02.31 | Inventarul echipamentelor | PARTIAL-AUTO | EQUIP |
| AD02.32 | Starea tehnică a infrastructurii | PARTIAL-AUTO | EQUIP |
| AD02.33 | Necesarul de reparații și mentenanță | PARTIAL-AUTO | EQUIP |
| AD02.34 | Istoricul verificărilor infrastructurii | PARTIAL-AUTO | EQUIP |
| AD02.35 | Registrul documentelor gospodăriei | PARTIAL-AUTO | GOSP, DOC |
| AD02.36 | Autorizațiile și înregistrările aplicabile | PARTIAL-AUTO | DOC |
| AD02.37 | Contractele gospodăriei | PARTIAL-AUTO | GOSP, CONTR |
| AD02.38 | Mandatele de reprezentare | PARTIAL-AUTO | CONTR |
| AD02.39 | Valabilitatea documentelor | PARTIAL-AUTO | DOC |
| AD02.40 | Alertele privind expirarea documentelor | PARTIAL-AUTO | DOC, NOTIF |
| AD02.41 | Controalele sanitar-veterinare programate | PARTIAL-AUTO | VET |
| AD02.42 | Rezultatele controalelor veterinare | PARTIAL-AUTO | VET |
| AD02.43 | Măsurile corective impuse | MISSING-AUTO | – |
| AD02.44 | Dovezile remedierii neconformităților | PARTIAL-AUTO | INC |
| AD02.45 | Restricțiile operaționale active | MISSING-AUTO | – |
| AD02.46 | Istoricul conformității gospodăriei | MISSING-AUTO | doar context: GOSP |
| AD02.47 | Loturile active ale gospodăriei | MISSING-AUTO | doar context: GOSP, LOT |
| AD02.48 | Efectivul real de pui | MISSING-AUTO | doar context: LOT |
| AD02.49 | Sarcinile zilnice obligatorii | PARTIAL-AUTO | TASK |
| AD02.50 | Gradul de îndeplinire a sarcinilor | PARTIAL-AUTO | TASK |
| AD02.51 | Jurnalele de creștere | PARTIAL-AUTO | LOG |
| AD02.52 | Dovezile foto și video | MISSING-AUTO | – |
| AD02.53 | Incidentele raportate | PARTIAL-AUTO | INC, ANALYT |
| AD02.54 | Mortalitatea înregistrată | PARTIAL-AUTO | MORT |
| AD02.55 | Abaterile de la programul de creștere | PARTIAL-AUTO | INC |
| AD02.56 | Necesarul de intervenție al managerului | PARTIAL-AUTO | MGR, INC |
| AD02.57 | Istoricul loturilor finalizate | MISSING-AUTO | doar context: LOT |
| AD02.58 | Performanța operațională a gospodăriei | MISSING-AUTO | doar context: GOSP |
| AD02.59 | Situația investițiilor gospodăriei | PARTIAL-AUTO | GOSP, INV |
| AD02.60 | Necesarul de finanțare aprobat | PARTIAL-AUTO | INV |
| AD02.61 | Finanțările primite | PARTIAL-AUTO | INV |
| AD02.62 | Soldul investițiilor de rambursat | PARTIAL-AUTO | PAY, INV |
| AD02.63 | Cheltuielile operaționale înregistrate | PARTIAL-AUTO | ECON, EXPENSE |
| AD02.64 | Veniturile gospodăriei | MISSING-AUTO | doar context: GOSP, ECON |
| AD02.65 | Rezultatul economic pe lot | MISSING-AUTO | doar context: LOT, ECON |
| AD02.66 | Profitul net al gospodăriei | MISSING-AUTO | doar context: GOSP, ECON |
| AD02.67 | Situația obligațiilor fiscale înregistrate | PARTIAL-AUTO | LEGAL |
| AD02.68 | Situația decontărilor și plăților | PARTIAL-AUTO | PAY |
| AD02.69 | Istoricul financiar al gospodăriei | MISSING-AUTO | doar context: GOSP, ECON |
| AD02.70 | Indicatorii economici per kilogram livrat | PARTIAL-AUTO | PRICE, ECON, ANALYT |
| AD02.71 | Activarea gospodăriei după îndeplinirea condițiilor aprobate | PARTIAL-AUTO | GOSP, ENROL |
| AD02.72 | Suspendarea temporară motivată | PARTIAL-AUTO | USER |
| AD02.73 | Reactivarea după remedierea neconformităților | PARTIAL-AUTO | INC |
| AD02.74 | Retragerea gospodăriei din program | MISSING-AUTO | doar context: GOSP |
| AD02.75 | Realocarea către un manager autorizat | PARTIAL-AUTO | MGR, ALLOC, DOC |
| AD02.76 | Verificarea obligațiilor înainte de ieșirea din program | MISSING-AUTO | – |
| AD02.77 | Arhivarea profilului fără pierderea istoricului | PARTIAL-AUTO | DOC |
| AD02.78 | Jurnalul complet al acțiunilor administrative | PARTIAL-AUTO | LOG |
| AD02.79 | Trasabilitatea aprobărilor și intervențiilor | PARTIAL-AUTO | TRACE, INC, TASK |
| AD02.80 | Exportul dosarului complet al gospodăriei | PARTIAL-AUTO | GOSP, DOC |
