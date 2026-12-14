# AD03 — matricea de reconciliere (Admin, pre-clasificare 14.12.2026)

Generat de `scripts/docs/reconciliere.mjs` din `../admin-inventory/AD03.md` (106 funcționalități, text original). Suprafața evaluată: **Admin** — contează doar componentele disponibile acestui rol. Codurile din coloana „Componente” sunt în `CATALOG.md`. `PARTIAL-AUTO` = o componentă atinge funcționalitatea, nu că o acoperă integral.

| Status | Număr |
|---|---:|
| PARTIAL-AUTO (atinsă în cod) | 57 (54%) |
| MISSING-AUTO | 49 |
| MISSING (confirmat) | 0 |
| **Total** | **106** |

## Funcționalități

| ID | Funcționalitate | Status | Componente / motiv |
|---|---|---|---|
| AD03.001 | Registrul central al managerilor zonali | MISSING-AUTO | doar context: MGR |
| AD03.002 | Registrul central al managerilor locali | MISSING-AUTO | doar context: MGR |
| AD03.003 | Profilul individual al managerului | MISSING-AUTO | doar context: MGR |
| AD03.004 | Datele de identificare | MISSING-AUTO | – |
| AD03.005 | Datele de contact | MISSING-AUTO | – |
| AD03.006 | Statutul contractual | PARTIAL-AUTO | CONTR |
| AD03.007 | Documentele individuale | PARTIAL-AUTO | DOC |
| AD03.008 | Statutul operațional | MISSING-AUTO | – |
| AD03.009 | Data intrării în program | MISSING-AUTO | – |
| AD03.010 | Istoricul activității în cadrul proiectului | MISSING-AUTO | – |
| AD03.011 | Harta teritoriilor existente | PARTIAL-AUTO | TERR, MAP |
| AD03.012 | Delimitarea responsabilităților teritoriale | MISSING-AUTO | doar context: TERR |
| AD03.013 | Managerul zonal responsabil pentru fiecare teritoriu | MISSING-AUTO | doar context: MGR, TERR |
| AD03.014 | Managerii locali subordonați | MISSING-AUTO | doar context: MGR |
| AD03.015 | Gospodăriile repartizate fiecărui manager local | PARTIAL-AUTO | GOSP, MGR, ALLOC |
| AD03.016 | Gospodăriile repartizate fiecărei zone | PARTIAL-AUTO | GOSP, TERR, ALLOC |
| AD03.017 | Teritoriile fără acoperire operațională | MISSING-AUTO | doar context: TERR |
| AD03.018 | Distribuția volumului de muncă | PARTIAL-AUTO | DELIV |
| AD03.019 | Identificarea suprapunerilor teritoriale | MISSING-AUTO | doar context: TERR |
| AD03.020 | Realocarea managerilor între teritorii aprobate | PARTIAL-AUTO | MGR, TERR, ALLOC |
| AD03.021 | Realocarea gospodăriilor între manageri autorizați | PARTIAL-AUTO | GOSP, MGR, ALLOC, DOC |
| AD03.022 | Istoricul repartizărilor teritoriale | PARTIAL-AUTO | TERR, ALLOC |
| AD03.023 | Registrul candidaților | MISSING-AUTO | – |
| AD03.024 | Dosarul individual al candidatului | PARTIAL-AUTO | DOC |
| AD03.025 | Documentele necesare activării | PARTIAL-AUTO | DOC |
| AD03.026 | Verificarea criteriilor de eligibilitate aprobate | PARTIAL-AUTO | GEO |
| AD03.027 | Evaluarea pregătirii profesionale | MISSING-AUTO | – |
| AD03.028 | Evidența instruirii operaționale | MISSING-AUTO | – |
| AD03.029 | Rezultatele evaluărilor | MISSING-AUTO | – |
| AD03.030 | Documentele contractuale semnate | PARTIAL-AUTO | CONTR, DOC |
| AD03.031 | Aprobarea activării conform regulilor existente | PARTIAL-AUTO | TASK |
| AD03.032 | Respingerea motivată a candidatului | MISSING-AUTO | – |
| AD03.033 | Activarea accesului aferent rolului aprobat | MISSING-AUTO | – |
| AD03.034 | Istoricul procesului de recrutare | MISSING-AUTO | – |
| AD03.035 | Panoul sarcinilor managerilor zonali | PARTIAL-AUTO | MGR, TASK, DASH |
| AD03.036 | Panoul sarcinilor managerilor locali | PARTIAL-AUTO | MGR, TASK, DASH |
| AD03.037 | Sarcinile programate pentru ziua curentă | PARTIAL-AUTO | TASK |
| AD03.038 | Sarcinile finalizate | PARTIAL-AUTO | TASK |
| AD03.039 | Sarcinile restante | PARTIAL-AUTO | TASK |
| AD03.040 | Sarcinile urgente | PARTIAL-AUTO | TASK |
| AD03.041 | Alocarea sarcinilor operaționale existente | PARTIAL-AUTO | ALLOC, TASK |
| AD03.042 | Calendarul vizitelor în gospodării | MISSING-AUTO | doar context: GOSP |
| AD03.043 | Confirmarea vizitelor efectuate | MISSING-AUTO | – |
| AD03.044 | Dovezile activităților din teren | MISSING-AUTO | – |
| AD03.045 | Localizarea asociată evenimentelor operaționale autorizate | PARTIAL-AUTO | COLD, DOC |
| AD03.046 | Rapoartele zilnice de activitate | MISSING-AUTO | – |
| AD03.047 | Alertele privind întârzierile | PARTIAL-AUTO | NOTIF |
| AD03.048 | Istoricul sarcinilor și intervențiilor | PARTIAL-AUTO | INC, TASK |
| AD03.049 | Gospodăriile propuse de fiecare manager | MISSING-AUTO | doar context: GOSP, MGR |
| AD03.050 | Dosarele de înrolare întocmite | PARTIAL-AUTO | ENROL, DOC |
| AD03.051 | Verificările efectuate în teren | MISSING-AUTO | – |
| AD03.052 | Măsurătorile și coordonatele înregistrate | PARTIAL-AUTO | MAP |
| AD03.053 | Documentele colectate | PARTIAL-AUTO | DOC |
| AD03.054 | Gospodăriile activate | MISSING-AUTO | doar context: GOSP |
| AD03.055 | Gospodăriile în pregătire | MISSING-AUTO | doar context: GOSP |
| AD03.056 | Gospodăriile cu sarcini zilnice neîndeplinite | PARTIAL-AUTO | GOSP, TASK |
| AD03.057 | Incidentele din gospodăriile alocate | PARTIAL-AUTO | GOSP, ALLOC, INC |
| AD03.058 | Intervențiile efectuate pentru remediere | PARTIAL-AUTO | INC |
| AD03.059 | Supravegherea controalelor veterinare programate | PARTIAL-AUTO | VET |
| AD03.060 | Monitorizarea loturilor din responsabilitate | MISSING-AUTO | doar context: LOT |
| AD03.061 | Confirmările operaționale înainte de sacrificare | PARTIAL-AUTO | SLAUGHTER |
| AD03.062 | Supravegherea predării comenzilor către curieri | PARTIAL-AUTO | DELIV |
| AD03.063 | Numărul gospodăriilor gestionate | MISSING-AUTO | doar context: GOSP |
| AD03.064 | Numărul gospodăriilor active | MISSING-AUTO | doar context: GOSP |
| AD03.065 | Efectivul total de pui gestionat | MISSING-AUTO | doar context: LOT |
| AD03.066 | Cantitatea totală livrată | MISSING-AUTO | – |
| AD03.067 | Gradul de îndeplinire a sarcinilor | PARTIAL-AUTO | TASK |
| AD03.068 | Timpul mediu de răspuns la incidente | PARTIAL-AUTO | INC |
| AD03.069 | Rata de rezolvare a incidentelor | PARTIAL-AUTO | INC |
| AD03.070 | Gradul de conformitate al gospodăriilor gestionate | MISSING-AUTO | doar context: GOSP |
| AD03.071 | Rata mortalității loturilor gestionate | PARTIAL-AUTO | LOT, MORT |
| AD03.072 | Respectarea calendarului operațional | MISSING-AUTO | – |
| AD03.073 | Reclamațiile asociate activității managerului | PARTIAL-AUTO | MGR, INC |
| AD03.074 | Evaluarea calității documentației | PARTIAL-AUTO | DOC |
| AD03.075 | Comparația performanțelor managerilor | MISSING-AUTO | doar context: MGR |
| AD03.076 | Evoluția istorică a indicatorilor | PARTIAL-AUTO | ANALYT |
| AD03.077 | Identificarea necesarului de instruire suplimentară | MISSING-AUTO | – |
| AD03.078 | Identificarea supraîncărcării operaționale | MISSING-AUTO | – |
| AD03.079 | Schema de remunerare aprobată și aplicabilă managerului | MISSING-AUTO | doar context: MGR |
| AD03.080 | Cantitatea eligibilă pentru remunerare | PARTIAL-AUTO | GEO |
| AD03.081 | Tariful aplicabil per kilogram conform schemei aprobate | PARTIAL-AUTO | PRICE |
| AD03.082 | Calculul remunerației generate | MISSING-AUTO | – |
| AD03.083 | Situația remunerațiilor confirmate | MISSING-AUTO | – |
| AD03.084 | Situația sumelor achitate | MISSING-AUTO | – |
| AD03.085 | Situația sumelor restante | MISSING-AUTO | – |
| AD03.086 | Cheltuielile operaționale declarate | PARTIAL-AUTO | ECON, EXPENSE |
| AD03.087 | Documentele justificative ale cheltuielilor | PARTIAL-AUTO | ECON, EXPENSE, DOC |
| AD03.088 | Deconturile aprobate conform mandatului existent | PARTIAL-AUTO | CONTR, PAY |
| AD03.089 | Istoricul plăților | PARTIAL-AUTO | PAY |
| AD03.090 | Trasabilitatea calculelor și regularizărilor | PARTIAL-AUTO | TRACE, PAY |
| AD03.091 | Registrul incidentelor administrative | PARTIAL-AUTO | INC |
| AD03.092 | Sesizările privind activitatea managerilor | PARTIAL-AUTO | MGR, INC |
| AD03.093 | Solicitarea clarificărilor | MISSING-AUTO | – |
| AD03.094 | Măsurile corective operaționale | MISSING-AUTO | – |
| AD03.095 | Suspendarea motivată a activității conform procedurii | PARTIAL-AUTO | USER |
| AD03.096 | Reactivarea după îndeplinirea condițiilor | MISSING-AUTO | – |
| AD03.097 | Înlocuirea temporară a managerului | MISSING-AUTO | doar context: MGR |
| AD03.098 | Retragerea accesului operațional conform procedurii | MISSING-AUTO | – |
| AD03.099 | Predarea responsabilităților către alt manager | PARTIAL-AUTO | MGR, DELIV |
| AD03.100 | Verificarea obligațiilor restante la încetarea colaborării | MISSING-AUTO | – |
| AD03.101 | Arhivarea profilului | PARTIAL-AUTO | DOC |
| AD03.102 | Jurnalul acțiunilor efectuate de manager | PARTIAL-AUTO | MGR, LOG |
| AD03.103 | Jurnalul intervențiilor Adminului | PARTIAL-AUTO | LOG, INC |
| AD03.104 | Exportul dosarului individual | PARTIAL-AUTO | DOC |
| AD03.105 | Istoricul aprobărilor și deciziilor | PARTIAL-AUTO | TASK |
| AD03.106 | Trasabilitatea modificărilor de responsabilitate | PARTIAL-AUTO | TRACE |
