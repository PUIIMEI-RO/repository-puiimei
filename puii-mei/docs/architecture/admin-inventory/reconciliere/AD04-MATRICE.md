# AD04 — matricea de reconciliere (pre-clasificare)

Generat de `scripts/docs/reconciliere-ad.mjs` din `../AD04.md` (154 ID-uri, text original). Codurile din coloana „Componente” sunt definite în `CATALOG.md`. **Pre-clasificare**: `PARTIAL-AUTO` înseamnă că o componentă din cod atinge funcționalitatea, nu că o acoperă; `IMPLEMENTED` se acordă doar la verificarea manuală. Permisiunea pentru toate rândurile: rol `admin` (`requireUser`), fără capabilitate VAMA per funcție.

| Status | Număr |
|---|---:|
| PARTIAL-AUTO | 91 |
| MISSING-AUTO | 63 |
| MISSING (confirmat) | 0 |
| **Total** | **154** |

## ID-uri

| ID | Funcționalitate | Status | Componente / motiv |
|---|---|---|---|
| AD04.001 | Registrul central al țarcurilor | PARTIAL-AUTO | TARC |
| AD04.002 | Identificatorul unic al țarcului | PARTIAL-AUTO | TARC |
| AD04.003 | Gospodăria de apartenență | MISSING-AUTO | doar context: GOSP |
| AD04.004 | Localizarea geografică | PARTIAL-AUTO | COLD, GEO, KPI |
| AD04.005 | Tipul de exploatare sezonieră | MISSING-AUTO | – |
| AD04.006 | Suprafața utilă verificată | PARTIAL-AUTO | TARC |
| AD04.007 | Capacitatea maximă aprobată | PARTIAL-AUTO | CAP |
| AD04.008 | Capacitatea ocupată | PARTIAL-AUTO | CAP |
| AD04.009 | Capacitatea disponibilă | PARTIAL-AUTO | CAP |
| AD04.010 | Starea operațională a țarcului | PARTIAL-AUTO | TARC |
| AD04.011 | Dotările și echipamentele existente | PARTIAL-AUTO | EQUIP |
| AD04.012 | Documentația fotografică | PARTIAL-AUTO | LOG, DOC, KPI |
| AD04.013 | Istoricul verificărilor fizice | MISSING-AUTO | – |
| AD04.014 | Istoricul loturilor găzduite | MISSING-AUTO | doar context: LOT |
| AD04.015 | Capacitatea totală de producție a rețelei | PARTIAL-AUTO | CAP |
| AD04.016 | Capacitatea disponibilă pe gospodărie | PARTIAL-AUTO | GOSP, CAP |
| AD04.017 | Capacitatea disponibilă pe teritoriu | PARTIAL-AUTO | CAP, GEO |
| AD04.018 | Capacitatea disponibilă pe sezon | PARTIAL-AUTO | CAP |
| AD04.019 | Calendarul disponibilității țarcurilor | PARTIAL-AUTO | TARC, TASK |
| AD04.020 | Densitatea maximă aprobată de 22 kg/mp la maturitate | PARTIAL-AUTO | TARC |
| AD04.021 | Densitatea estimată înainte de sacrificare | PARTIAL-AUTO | TARC, SLAUGHTER |
| AD04.022 | Alertele privind depășirea capacității | PARTIAL-AUTO | CAP, NOTIF |
| AD04.023 | Capacitatea rezervată prin precomenzi | PARTIAL-AUTO | CAP |
| AD04.024 | Capacitatea rămasă pentru precomenzi | PARTIAL-AUTO | CAP |
| AD04.025 | Prognoza eliberării țarcurilor | PARTIAL-AUTO | TARC, SIM |
| AD04.026 | Identificarea deficitului de capacitate | PARTIAL-AUTO | CAP |
| AD04.027 | Identificarea capacității neutilizate | PARTIAL-AUTO | CAP |
| AD04.028 | Planificarea ciclurilor succesive | PARTIAL-AUTO | LOT, SIM |
| AD04.029 | Restricțiile temporare de producție | MISSING-AUTO | – |
| AD04.030 | Centralizarea necesarului de pui de o zi | PARTIAL-AUTO | PUI |
| AD04.031 | Registrul central al loturilor | MISSING-AUTO | doar context: LOT |
| AD04.032 | Identificatorul unic al lotului | MISSING-AUTO | doar context: LOT |
| AD04.033 | Gospodăria responsabilă | MISSING-AUTO | doar context: GOSP |
| AD04.034 | Țarcul alocat | PARTIAL-AUTO | TARC |
| AD04.035 | Managerul local responsabil | MISSING-AUTO | doar context: MGR |
| AD04.036 | Tipul de pui și exploatarea sezonieră | MISSING-AUTO | – |
| AD04.037 | Numărul de pui planificat | PARTIAL-AUTO | SIM |
| AD04.038 | Numărul de pui recepționat | MISSING-AUTO | – |
| AD04.039 | Furnizorul puilor de o zi | PARTIAL-AUTO | FEED |
| AD04.040 | Documentele de proveniență | PARTIAL-AUTO | DOC |
| AD04.041 | Data recepției puilor | MISSING-AUTO | – |
| AD04.042 | Confirmarea pregătirii țarcului | PARTIAL-AUTO | TARC |
| AD04.043 | Confirmarea disponibilității furajelor | PARTIAL-AUTO | FEED |
| AD04.044 | Confirmarea condițiilor de activare | MISSING-AUTO | – |
| AD04.045 | Asocierea precomenzilor cu lotul | MISSING-AUTO | doar context: LOT |
| AD04.046 | Activarea operațională a lotului | MISSING-AUTO | doar context: LOT |
| AD04.047 | Data începerii ciclului de creștere | MISSING-AUTO | doar context: LOT |
| AD04.048 | Ziua curentă a ciclului | MISSING-AUTO | doar context: LOT |
| AD04.049 | Numărul de zile rămase până la finalizare | MISSING-AUTO | – |
| AD04.050 | Reprezentarea grafică a progresului lotului | MISSING-AUTO | doar context: LOT, KPI |
| AD04.051 | Calendarul activităților obligatorii | MISSING-AUTO | doar context: TASK |
| AD04.052 | Sarcinile zilnice aferente lotului | PARTIAL-AUTO | LOT, LOG, TASK |
| AD04.053 | Confirmările de executare a sarcinilor | MISSING-AUTO | doar context: TASK |
| AD04.054 | Activitățile neconfirmate | MISSING-AUTO | – |
| AD04.055 | Alertele pentru sarcinile restante | PARTIAL-AUTO | NOTIF, TASK |
| AD04.056 | Jurnalul zilnic de creștere | PARTIAL-AUTO | LOG |
| AD04.057 | Dovezile foto și video | PARTIAL-AUTO | LOG |
| AD04.058 | Efectivul real actualizat | MISSING-AUTO | – |
| AD04.059 | Greutățile măsurate prin eșantionare | PARTIAL-AUTO | WEIGH |
| AD04.060 | Greutatea medie estimată | PARTIAL-AUTO | WEIGH |
| AD04.061 | Biomasa estimată a lotului | PARTIAL-AUTO | LOT, WEIGH |
| AD04.062 | Evoluția greutății în timp | PARTIAL-AUTO | WEIGH |
| AD04.063 | Abaterile de la parametrii aprobați | MISSING-AUTO | – |
| AD04.064 | Prognoza cantității finale de carne | PARTIAL-AUTO | SIM |
| AD04.065 | Istoricul intervențiilor managerului | PARTIAL-AUTO | MGR, INC |
| AD04.066 | Istoricul complet al evenimentelor lotului | MISSING-AUTO | doar context: LOT |
| AD04.067 | Necesarul estimat de furaje pentru lot | PARTIAL-AUTO | LOT, FEED |
| AD04.068 | Cantitatea de furaje recepționată | PARTIAL-AUTO | FEED |
| AD04.069 | Stocul disponibil de furaje | PARTIAL-AUTO | FEED |
| AD04.070 | Consumul zilnic înregistrat | PARTIAL-AUTO | LOG |
| AD04.071 | Consumul cumulat de furaje | PARTIAL-AUTO | FEED |
| AD04.072 | Necesarul de reaprovizionare | PARTIAL-AUTO | FEED |
| AD04.073 | Alertele privind insuficiența stocului | PARTIAL-AUTO | FEED, NOTIF |
| AD04.074 | Trasabilitatea loturilor de furaje | PARTIAL-AUTO | LOT, FEED, AUDIT |
| AD04.075 | Documentele furnizorilor de furaje | PARTIAL-AUTO | FEED, DOC |
| AD04.076 | Consumul de apă înregistrat unde există măsurători | PARTIAL-AUTO | WEIGH |
| AD04.077 | Consumul de energie atribuit lotului | MISSING-AUTO | doar context: LOT |
| AD04.078 | Consumul de materiale pentru așternut | MISSING-AUTO | – |
| AD04.079 | Consumul celorlalte materiale operaționale | MISSING-AUTO | – |
| AD04.080 | Randamentul de asimilare conform formulei aprobate | MISSING-AUTO | – |
| AD04.081 | Costurile consumurilor atribuite lotului | MISSING-AUTO | doar context: LOT, ECON |
| AD04.082 | Comparația consumurilor estimate cu cele reale | MISSING-AUTO | – |
| AD04.083 | Registrul mortalității pe lot | PARTIAL-AUTO | LOT, MORT |
| AD04.084 | Mortalitatea zilnică | PARTIAL-AUTO | LOG, MORT |
| AD04.085 | Mortalitatea cumulată | PARTIAL-AUTO | MORT |
| AD04.086 | Rata mortalității | PARTIAL-AUTO | MORT |
| AD04.087 | Cauzele raportate și confirmate distinct | MISSING-AUTO | doar context: KPI |
| AD04.088 | Dovezile aferente incidentelor | PARTIAL-AUTO | LOG, INC |
| AD04.089 | Evidența gestionării păsărilor decedate | MISSING-AUTO | – |
| AD04.090 | Alertele privind mortalitatea peste pragurile aprobate | PARTIAL-AUTO | MORT, NOTIF |
| AD04.091 | Impactul asupra efectivului disponibil | MISSING-AUTO | – |
| AD04.092 | Impactul asupra comenzilor asociate | MISSING-AUTO | – |
| AD04.093 | Registrul incidentelor operaționale | PARTIAL-AUTO | INC |
| AD04.094 | Clasificarea incidentelor conform regulilor existente | PARTIAL-AUTO | INC |
| AD04.095 | Intervențiile managerului local | PARTIAL-AUTO | MGR, INC |
| AD04.096 | Intervențiile veterinare | PARTIAL-AUTO | VET, INC |
| AD04.097 | Măsurile corective aplicate | MISSING-AUTO | – |
| AD04.098 | Restricționarea temporară a lotului | MISSING-AUTO | doar context: LOT |
| AD04.099 | Calendarul controalelor veterinare | PARTIAL-AUTO | VET, TASK |
| AD04.100 | Controalele efectuate | MISSING-AUTO | – |
| AD04.101 | Rezultatele consemnate de personalul autorizat | MISSING-AUTO | – |
| AD04.102 | Tratamentele administrate și documentate | PARTIAL-AUTO | VET, DOC |
| AD04.103 | Documentele justificative ale tratamentelor | PARTIAL-AUTO | VET, DOC |
| AD04.104 | Perioadele de așteptare aplicabile | MISSING-AUTO | – |
| AD04.105 | Alertele privind perioadele de așteptare | PARTIAL-AUTO | NOTIF |
| AD04.106 | Restricțiile sanitar-veterinare ale lotului | PARTIAL-AUTO | LOT, VET |
| AD04.107 | Dovezile remedierii neconformităților | PARTIAL-AUTO | LOG, INC |
| AD04.108 | Verificarea condițiilor pentru sacrificare | PARTIAL-AUTO | SLAUGHTER |
| AD04.109 | Confirmările necesare înainte de sacrificare | PARTIAL-AUTO | SLAUGHTER |
| AD04.110 | Istoricul sanitar-veterinar complet al lotului | PARTIAL-AUTO | LOT, VET |
| AD04.111 | Calendarul sacrificării în gospodărie | PARTIAL-AUTO | GOSP, SLAUGHTER, TASK |
| AD04.112 | Efectivul eligibil pentru sacrificare | PARTIAL-AUTO | SLAUGHTER |
| AD04.113 | Personalul operațional responsabil | MISSING-AUTO | – |
| AD04.114 | Confirmarea pregătirii gospodăriei | MISSING-AUTO | doar context: GOSP |
| AD04.115 | Verificarea condițiilor aprobate pentru sacrificare | PARTIAL-AUTO | SLAUGHTER |
| AD04.116 | Numărul efectiv de păsări sacrificate | PARTIAL-AUTO | SLAUGHTER |
| AD04.117 | Greutățile reale înregistrate după sacrificare | PARTIAL-AUTO | WEIGH, SLAUGHTER |
| AD04.118 | Greutatea medie după sacrificare | PARTIAL-AUTO | WEIGH, SLAUGHTER |
| AD04.119 | Cantitatea totală de carne rezultată | MISSING-AUTO | – |
| AD04.120 | Cantitatea eligibilă pentru livrare | PARTIAL-AUTO | DELIV |
| AD04.121 | Produsele declarate neconforme | PARTIAL-AUTO | INC |
| AD04.122 | Diferențele dintre producția estimată și cea reală | MISSING-AUTO | – |
| AD04.123 | Randamentul de sacrificare când există măsurătorile necesare | PARTIAL-AUTO | WEIGH, SLAUGHTER |
| AD04.124 | Asocierea produselor rezultate cu comenzile | MISSING-AUTO | – |
| AD04.125 | Confirmarea finalizării sacrificării | PARTIAL-AUTO | SLAUGHTER |
| AD04.126 | Trasabilitatea produselor rezultate din lot | PARTIAL-AUTO | LOT, AUDIT |
| AD04.127 | Reconcilierea efectivului inițial cu efectivul final | MISSING-AUTO | – |
| AD04.128 | Reconcilierea pierderilor înregistrate | PARTIAL-AUTO | MORT |
| AD04.129 | Reconcilierea cantităților produse și livrate | MISSING-AUTO | – |
| AD04.130 | Centralizarea costurilor reale | MISSING-AUTO | doar context: ECON |
| AD04.131 | Conversia costurilor în lei/kg | PARTIAL-AUTO | PRICE, ECON, NOTIF |
| AD04.132 | Veniturile aferente lotului | MISSING-AUTO | doar context: LOT, ECON |
| AD04.133 | Remunerațiile calculate conform schemelor aprobate | MISSING-AUTO | doar context: ECON |
| AD04.134 | Rambursările investițiilor aferente lotului | PARTIAL-AUTO | LOT, INV |
| AD04.135 | Regularizarea avansurilor clienților | PARTIAL-AUTO | ORD, PAY |
| AD04.136 | Rezultatul economic al lotului | MISSING-AUTO | doar context: LOT, ECON |
| AD04.137 | Verificarea obligațiilor restante | MISSING-AUTO | – |
| AD04.138 | Confirmarea închiderii operaționale | MISSING-AUTO | – |
| AD04.139 | Confirmarea închiderii financiare | MISSING-AUTO | doar context: ECON |
| AD04.140 | Confirmarea pregătirii țarcului pentru următorul ciclu | PARTIAL-AUTO | LOT, TARC |
| AD04.141 | Arhivarea dosarului lotului | PARTIAL-AUTO | LOT, DOC |
| AD04.142 | Exportul raportului complet al lotului | MISSING-AUTO | doar context: LOT, KPI |
| AD04.143 | Comparația loturilor active | MISSING-AUTO | doar context: LOT |
| AD04.144 | Comparația loturilor finalizate | MISSING-AUTO | doar context: LOT |
| AD04.145 | Comparația producției între gospodării | MISSING-AUTO | doar context: GOSP |
| AD04.146 | Comparația producției de vară și de iarnă | MISSING-AUTO | – |
| AD04.147 | Evoluția istorică a randamentelor | MISSING-AUTO | – |
| AD04.148 | Evoluția istorică a mortalității | PARTIAL-AUTO | MORT |
| AD04.149 | Evoluția istorică a costurilor per kilogram | PARTIAL-AUTO | PRICE, ECON |
| AD04.150 | Identificarea anomaliilor operaționale | MISSING-AUTO | – |
| AD04.151 | Identificarea diferențelor dintre estimări și rezultate | MISSING-AUTO | – |
| AD04.152 | Registrul corecțiilor de date | MISSING-AUTO | – |
| AD04.153 | Trasabilitatea intervențiilor administrative | PARTIAL-AUTO | INC, AUDIT |
| AD04.154 | Auditul complet al ciclului de producție | PARTIAL-AUTO | LOT, AUDIT |
