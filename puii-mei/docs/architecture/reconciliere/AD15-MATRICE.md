# AD15 — matricea de reconciliere (Admin, pre-clasificare 14.12.2026)

Generat de `scripts/docs/reconciliere.mjs` din `../admin-inventory/AD15.md` (1149 funcționalități, text original). Suprafața evaluată: **Admin** — contează doar componentele disponibile acestui rol. Codurile din coloana „Componente” sunt în `CATALOG.md`. `PARTIAL-AUTO` = o componentă atinge funcționalitatea, nu că o acoperă integral.

| Status | Număr |
|---|---:|
| PARTIAL-AUTO (atinsă în cod) | 659 (57%) |
| MISSING-AUTO | 483 |
| MISSING (confirmat) | 7 |
| **Total** | **1149** |

## Pe secțiuni

| Secțiune | Funcționalități | Atinse în cod |
|---|---:|---:|
| Panou analitic general | 30 | 9 (30%) |
| Filtrare și segmentare | 28 | 27 (96%) |
| Analiză temporală | 20 | 12 (60%) |
| Analiza geografică și teritorială | 27 | 25 (93%) |
| Capacitate de producție | 23 | 23 (100%) |
| Analiza efectivelor și ciclurilor | 23 | 9 (39%) |
| Analiza creșterii și biomasei | 22 | 13 (59%) |
| Analiza furajării | 32 | 19 (59%) |
| Analiza mortalității | 26 | 18 (69%) |
| Analiza sacrificării și producției reale | 25 | 13 (52%) |
| Analiza gospodăriilor | 33 | 14 (42%) |
| Analiza managerilor locali | 31 | 8 (26%) |
| Analiza managerilor zonali | 26 | 8 (31%) |
| Analiza cererii și precomenzilor | 25 | 12 (48%) |
| Analiza comenzilor și clienților | 30 | 11 (37%) |
| Analiza financiară consolidată | 27 | 10 (37%) |
| Analiza costurilor de producție | 33 | 17 (52%) |
| Analiza prețului și rezultatului economic per kilogram | 26 | 19 (73%) |
| Analiza veniturilor și profitului gospodăriilor | 23 | 11 (48%) |
| Analiza economică proprie a companiei | 25 | 13 (52%) |
| Analiza investițiilor | 33 | 16 (48%) |
| Analiza rambursării investițiilor | 24 | 22 (92%) |
| Analiza aprovizionării și furnizorilor | 26 | 23 (88%) |
| Analiza logisticii de livrare | 35 | 21 (60%) |
| Analiza conformității sanitar-veterinare | 29 | 14 (48%) |
| Analiza sarcinilor și automatizărilor | 29 | 23 (79%) |
| Analiza incidentelor și reclamațiilor | 32 | 28 (88%) |
| Analiza documentației și conformității contractuale | 24 | 22 (92%) |
| Analiza comunicării și asistenței AI | 25 | 4 (16%) |
| Analiza infrastructurii și echipamentelor | 21 | 14 (67%) |
| Comparații și evaluarea performanței | 28 | 12 (43%) |
| Obiective și monitorizarea rezultatelor | 24 | 5 (21%) |
| Prognoze operaționale | 28 | 12 (43%) |
| Identificarea anomaliilor | 24 | 13 (54%) |
| Calitatea și integritatea datelor analitice | 28 | 9 (32%) |
| Vizualizarea informațiilor | 25 | 12 (48%) |
| Rapoarte operaționale | 25 | 25 (100%) |
| Rapoarte economice și comerciale | 26 | 26 (100%) |
| Generarea și distribuirea rapoartelor | 27 | 20 (74%) |
| Transparență publică | 27 | 11 (41%) |
| Asistent AI analitic | 27 | 10 (37%) |
| Integrarea cu Master Simulation Center | 19 | 7 (37%) |
| VAMA, audit și trasabilitate analitică | 28 | 19 (68%) |

## Funcționalități

| ID | Funcționalitate | Status | Componente / motiv |
|---|---|---|---|
| AD15.001 | Situația consolidată a întregii rețele | MISSING-AUTO | – |
| AD15.002 | Numărul gospodăriilor existente | MISSING-AUTO | doar context: GOSP |
| AD15.003 | Numărul gospodăriilor active | MISSING-AUTO | doar context: GOSP |
| AD15.004 | Numărul gospodăriilor în curs de activare | MISSING-AUTO | doar context: GOSP |
| AD15.005 | Numărul gospodăriilor temporar suspendate | PARTIAL-AUTO | GOSP, USER |
| AD15.006 | Numărul țarcurilor existente | PARTIAL-AUTO | TARC |
| AD15.007 | Numărul țarcurilor active | PARTIAL-AUTO | TARC |
| AD15.008 | Numărul loturilor active | MISSING-AUTO | doar context: LOT |
| AD15.009 | Numărul loturilor finalizate | MISSING-AUTO | doar context: LOT |
| AD15.010 | Efectivul total de pui | MISSING-AUTO | doar context: LOT |
| AD15.011 | Cantitatea totală estimată pentru producție | MISSING-AUTO | – |
| AD15.012 | Cantitatea totală confirmată produsă | MISSING-AUTO | – |
| AD15.013 | Cantitatea totală livrată | MISSING-AUTO | – |
| AD15.014 | Numărul clienților existenți | MISSING-AUTO | doar context: ORD |
| AD15.015 | Numărul clienților activi | MISSING-AUTO | doar context: ORD |
| AD15.016 | Numărul comenzilor confirmate | MISSING-AUTO | – |
| AD15.017 | Numărul comenzilor finalizate | MISSING-AUTO | – |
| AD15.018 | Valoarea producției gospodăriilor | MISSING-AUTO | doar context: GOSP |
| AD15.019 | Valoarea veniturilor proprii ale companiei | MISSING-AUTO | doar context: ECON |
| AD15.020 | Valoarea investițiilor confirmate | PARTIAL-AUTO | INV |
| AD15.021 | Valoarea rambursărilor efectuate | PARTIAL-AUTO | INV |
| AD15.022 | Profitul net confirmat al gospodăriilor | MISSING-AUTO | doar context: GOSP, ECON |
| AD15.023 | Rezultatul economic propriu al companiei | MISSING-AUTO | doar context: ECON |
| AD15.024 | Numărul participanților operaționali | MISSING-AUTO | – |
| AD15.025 | Situația indicatorilor de conformitate | PARTIAL-AUTO | ANALYT |
| AD15.026 | Situația indicatorilor de performanță | PARTIAL-AUTO | ANALYT |
| AD15.027 | Situația incidentelor active | PARTIAL-AUTO | INC |
| AD15.028 | Comparația rezultatelor cu obiectivele aprobate | MISSING-AUTO | – |
| AD15.029 | Data ultimei actualizări a indicatorilor | PARTIAL-AUTO | ANALYT |
| AD15.030 | Accesul către datele originale | MISSING-AUTO | – |
| AD15.031 | Filtrarea la nivel național | PARTIAL-AUTO | FILTER |
| AD15.032 | Filtrarea după regiune | PARTIAL-AUTO | FILTER |
| AD15.033 | Filtrarea după zonă | PARTIAL-AUTO | TERR, FILTER |
| AD15.034 | Filtrarea după teritoriu | PARTIAL-AUTO | TERR, FILTER |
| AD15.035 | Filtrarea după gospodărie | PARTIAL-AUTO | GOSP, FILTER |
| AD15.036 | Filtrarea după manager zonal | PARTIAL-AUTO | MGR, FILTER |
| AD15.037 | Filtrarea după manager local | PARTIAL-AUTO | MGR, FILTER |
| AD15.038 | Filtrarea după țarc | PARTIAL-AUTO | TARC, FILTER |
| AD15.039 | Filtrarea după lot | PARTIAL-AUTO | LOT, FILTER |
| AD15.040 | Filtrarea după client | PARTIAL-AUTO | ORD, FILTER |
| AD15.041 | Filtrarea după comandă | PARTIAL-AUTO | ORD, FILTER |
| AD15.042 | Filtrarea după investiție | PARTIAL-AUTO | INV, FILTER |
| AD15.043 | Filtrarea după investitor | PARTIAL-AUTO | INV, FILTER |
| AD15.044 | Filtrarea după furnizor | PARTIAL-AUTO | SUPPLY, FILTER |
| AD15.045 | Filtrarea după curier | PARTIAL-AUTO | DELIV, FILTER |
| AD15.046 | Filtrarea după vehicul | PARTIAL-AUTO | FILTER |
| AD15.047 | Filtrarea după tipul de produs | PARTIAL-AUTO | FILTER |
| AD15.048 | Filtrarea după exploatarea sezonieră | PARTIAL-AUTO | FILTER |
| AD15.049 | Filtrarea după statutul operațional | PARTIAL-AUTO | FILTER |
| AD15.050 | Filtrarea după statutul financiar | PARTIAL-AUTO | ECON, FILTER |
| AD15.051 | Filtrarea după statutul de conformitate | PARTIAL-AUTO | FILTER |
| AD15.052 | Filtrarea după categoria de cost | PARTIAL-AUTO | ECON, FILTER |
| AD15.053 | Filtrarea după tipul incidentului | PARTIAL-AUTO | INC, FILTER |
| AD15.054 | Combinarea mai multor filtre | PARTIAL-AUTO | FILTER |
| AD15.055 | Resetarea filtrelor | PARTIAL-AUTO | FILTER |
| AD15.056 | Salvarea perspectivelor analitice personale autorizate | PARTIAL-AUTO | DOC |
| AD15.057 | Reutilizarea perspectivelor salvate | MISSING-AUTO | – |
| AD15.058 | Verificarea permisiunilor asupra rezultatelor filtrate | PARTIAL-AUTO | VAMA, FILTER |
| AD15.059 | Analiza pe zi | PARTIAL-AUTO | ANALYT |
| AD15.060 | Analiza pe săptămână | PARTIAL-AUTO | ANALYT |
| AD15.061 | Analiza pe lună | PARTIAL-AUTO | ANALYT |
| AD15.062 | Analiza pe trimestru | PARTIAL-AUTO | ANALYT |
| AD15.063 | Analiza pe an | PARTIAL-AUTO | ANALYT |
| AD15.064 | Analiza pe interval personalizat | PARTIAL-AUTO | ANALYT |
| AD15.065 | Analiza pe ciclu de 60 de zile | PARTIAL-AUTO | LOT, ANALYT |
| AD15.066 | Analiza pe sezon de exploatare | PARTIAL-AUTO | ANALYT |
| AD15.067 | Analiza cumulată de la începutul proiectului | PARTIAL-AUTO | ANALYT |
| AD15.068 | Comparația cu perioada anterioară | MISSING-AUTO | – |
| AD15.069 | Comparația cu perioada similară din anul anterior | MISSING-AUTO | – |
| AD15.070 | Comparația între două intervale selectate | MISSING-AUTO | – |
| AD15.071 | Comparația între cicluri succesive | MISSING-AUTO | doar context: LOT |
| AD15.072 | Evoluția indicatorilor în timp | PARTIAL-AUTO | ANALYT |
| AD15.073 | Separarea perioadelor închise de cele deschise | MISSING-AUTO | – |
| AD15.074 | Identificarea perioadelor cu date incomplete | MISSING-AUTO | – |
| AD15.075 | Identificarea modificărilor de metodologie între perioade | MISSING-AUTO | – |
| AD15.076 | Păstrarea comparabilității indicatorilor | PARTIAL-AUTO | ANALYT |
| AD15.077 | Afișarea intervalului temporal utilizat în fiecare raport | PARTIAL-AUTO | ANALYT |
| AD15.078 | Separarea datei operaționale de data înregistrării | MISSING-AUTO | – |
| AD15.079 | Harta distribuției gospodăriilor | PARTIAL-AUTO | GOSP, DELIV, MAP |
| AD15.080 | Harta gospodăriilor active | PARTIAL-AUTO | GOSP, MAP |
| AD15.081 | Harta gospodăriilor în pregătire | PARTIAL-AUTO | GOSP, MAP |
| AD15.082 | Harta capacității disponibile | PARTIAL-AUTO | CAP, MAP |
| AD15.083 | Harta capacității ocupate | PARTIAL-AUTO | CAP, MAP |
| AD15.084 | Harta capacității neutilizate | PARTIAL-AUTO | CAP, MAP |
| AD15.085 | Harta efectivelor de pui | PARTIAL-AUTO | LOT, MAP |
| AD15.086 | Harta producției confirmate | PARTIAL-AUTO | MAP |
| AD15.087 | Harta cantităților livrate | PARTIAL-AUTO | MAP |
| AD15.088 | Harta distribuției cererii | PARTIAL-AUTO | ORD, DELIV, MAP |
| AD15.089 | Harta punctelor de livrare | PARTIAL-AUTO | DELIV, MAP |
| AD15.090 | Harta densității geografice a comenzilor | PARTIAL-AUTO | TARC, MAP, ANALYT |
| AD15.091 | Harta conexiunilor dintre gospodării și clienți | PARTIAL-AUTO | GOSP, ORD, MAP |
| AD15.092 | Harta depozitelor temporare exclusiv pentru furaje | PARTIAL-AUTO | FEED, DEPOT, MAP |
| AD15.093 | Harta furnizorilor existenți | PARTIAL-AUTO | SUPPLY, MAP |
| AD15.094 | Harta acoperirii managerilor locali | PARTIAL-AUTO | MGR, MAP |
| AD15.095 | Harta acoperirii managerilor zonali | PARTIAL-AUTO | MGR, MAP |
| AD15.096 | Harta teritoriilor fără acoperire | PARTIAL-AUTO | TERR, MAP |
| AD15.097 | Harta incidentelor relevante | PARTIAL-AUTO | INC, MAP |
| AD15.098 | Harta restricțiilor active | PARTIAL-AUTO | MAP |
| AD15.099 | Harta investițiilor implementate | PARTIAL-AUTO | INV, MAP |
| AD15.100 | Harta performanței economice a gospodăriilor | PARTIAL-AUTO | GOSP, ECON, MAP |
| AD15.101 | Comparația cererii cu oferta disponibilă pe teritorii | MISSING-AUTO | doar context: TERR, ORD |
| AD15.102 | Identificarea zonelor cu deficit de producție | MISSING-AUTO | doar context: TERR |
| AD15.103 | Identificarea zonelor cu surplus de capacitate | PARTIAL-AUTO | TERR, CAP |
| AD15.104 | Identificarea zonelor cu cerere neacoperită în limita internă de 80 km | PARTIAL-AUTO | TERR, ORD, GEO |
| AD15.105 | Navigarea de la nivel național la gospodărie și țarc | PARTIAL-AUTO | GOSP, TARC |
| AD15.106 | Capacitatea totală aprobată a rețelei | PARTIAL-AUTO | CAP |
| AD15.107 | Capacitatea aprobată pe gospodărie | PARTIAL-AUTO | GOSP, CAP |
| AD15.108 | Capacitatea aprobată pe țarc | PARTIAL-AUTO | TARC, CAP |
| AD15.109 | Capacitatea aferentă exploatării de vară | PARTIAL-AUTO | CAP |
| AD15.110 | Capacitatea aferentă exploatării de iarnă | PARTIAL-AUTO | CAP |
| AD15.111 | Capacitatea ocupată | PARTIAL-AUTO | CAP |
| AD15.112 | Capacitatea disponibilă | PARTIAL-AUTO | CAP |
| AD15.113 | Capacitatea rezervată prin precomenzi | PARTIAL-AUTO | CAP |
| AD15.114 | Capacitatea blocată de restricții | PARTIAL-AUTO | CAP |
| AD15.115 | Capacitatea indisponibilă în repaus sanitar | PARTIAL-AUTO | CAP, VET |
| AD15.116 | Capacitatea suplimentară rezultată din investiții | PARTIAL-AUTO | CAP, INV |
| AD15.117 | Gradul de utilizare a capacității | PARTIAL-AUTO | CAP |
| AD15.118 | Gradul de neutilizare a capacității | PARTIAL-AUTO | CAP |
| AD15.119 | Gradul de acoperire a capacității prin comenzi | PARTIAL-AUTO | CAP |
| AD15.120 | Evoluția istorică a capacității | PARTIAL-AUTO | CAP |
| AD15.121 | Prognoza disponibilității țarcurilor | PARTIAL-AUTO | TARC |
| AD15.122 | Identificarea deficitului de capacitate | PARTIAL-AUTO | CAP |
| AD15.123 | Identificarea capacității neutilizate | PARTIAL-AUTO | CAP |
| AD15.124 | Comparația capacității estimate cu cea confirmată | PARTIAL-AUTO | CAP |
| AD15.125 | Analiza capacității per teritoriu | PARTIAL-AUTO | TERR, CAP, ANALYT |
| AD15.126 | Analiza capacității per sezon | PARTIAL-AUTO | CAP, ANALYT |
| AD15.127 | Analiza capacității planificate pentru ciclurile următoare | PARTIAL-AUTO | LOT, CAP, ANALYT |
| AD15.128 | Separarea capacității fizice de capacitatea eligibilă operațional | PARTIAL-AUTO | CAP, GEO |
| AD15.129 | Numărul total de pui planificați | MISSING-AUTO | – |
| AD15.130 | Numărul total de pui recepționați | MISSING-AUTO | – |
| AD15.131 | Numărul total de pui acceptați la recepție | PARTIAL-AUTO | SUPPLY |
| AD15.132 | Efectivul inițial confirmat | MISSING-AUTO | doar context: LOT |
| AD15.133 | Efectivul real actualizat | MISSING-AUTO | doar context: LOT |
| AD15.134 | Efectivul rămas disponibil | MISSING-AUTO | doar context: LOT |
| AD15.135 | Numărul puilor sacrificați | PARTIAL-AUTO | SLAUGHTER |
| AD15.136 | Numărul puilor eligibili pentru livrare | PARTIAL-AUTO | DELIV, GEO |
| AD15.137 | Numărul puilor livrați | MISSING-AUTO | – |
| AD15.138 | Efectivul pierdut prin mortalitate | PARTIAL-AUTO | LOT, MORT |
| AD15.139 | Efectivul afectat de alte evenimente documentate | PARTIAL-AUTO | LOT, DOC |
| AD15.140 | Distribuția loturilor pe zilele ciclului | PARTIAL-AUTO | LOT, DELIV |
| AD15.141 | Distribuția loturilor pe etapele aprobate de creștere | PARTIAL-AUTO | LOT, DELIV |
| AD15.142 | Durata standard de 60 de zile | MISSING-AUTO | – |
| AD15.143 | Durata efectivă a ciclurilor finalizate | MISSING-AUTO | doar context: LOT |
| AD15.144 | Identificarea ciclurilor decalate | MISSING-AUTO | doar context: LOT |
| AD15.145 | Comparația efectivelor planificate cu efectivele reale | MISSING-AUTO | doar context: LOT |
| AD15.146 | Reconcilierea efectivului inițial cu cel final | MISSING-AUTO | doar context: LOT |
| AD15.147 | Numărul ciclurilor finalizate per gospodărie | MISSING-AUTO | doar context: GOSP, LOT |
| AD15.148 | Numărul ciclurilor finalizate per țarc | PARTIAL-AUTO | LOT, TARC |
| AD15.149 | Intervalul dintre cicluri | MISSING-AUTO | doar context: LOT |
| AD15.150 | Durata repausului sanitar efectiv | PARTIAL-AUTO | LOT, VET |
| AD15.151 | Identificarea diferențelor de efectiv nereconciliate | MISSING-AUTO | doar context: LOT |
| AD15.152 | Greutatea medie măsurată prin eșantionare | PARTIAL-AUTO | WEIGH |
| AD15.153 | Greutatea medie estimată a lotului | PARTIAL-AUTO | LOT, WEIGH |
| AD15.154 | Evoluția greutății medii pe parcursul ciclului | PARTIAL-AUTO | LOT, WEIGH |
| AD15.155 | Curba de creștere aprobată de Master | MISSING-AUTO | – |
| AD15.156 | Comparația greutății reale estimate cu referința aprobată | PARTIAL-AUTO | WEIGH |
| AD15.157 | Biomasa vie estimată | PARTIAL-AUTO | WEIGH |
| AD15.158 | Câștigul estimat de greutate | PARTIAL-AUTO | WEIGH |
| AD15.159 | Distribuția greutăților măsurate | PARTIAL-AUTO | WEIGH, DELIV |
| AD15.160 | Gradul de uniformitate unde există măsurători suficiente | MISSING-AUTO | – |
| AD15.161 | Numărul eșantioanelor utilizate | MISSING-AUTO | – |
| AD15.162 | Data ultimei cântăriri | PARTIAL-AUTO | WEIGH |
| AD15.163 | Identificarea cântăririlor lipsă | PARTIAL-AUTO | WEIGH |
| AD15.164 | Identificarea abaterilor semnificative de la referință | PARTIAL-AUTO | INC |
| AD15.165 | Comparația curbelor de creștere între loturi | MISSING-AUTO | doar context: LOT |
| AD15.166 | Comparația curbelor de creștere între gospodării | MISSING-AUTO | doar context: GOSP |
| AD15.167 | Comparația exploatării de vară și iarnă | MISSING-AUTO | – |
| AD15.168 | Densitatea estimată curentă în kg/mp | PARTIAL-AUTO | TARC |
| AD15.169 | Densitatea estimată la maturitate | PARTIAL-AUTO | TARC |
| AD15.170 | Comparația cu limita internă de 22 kg/mp | MISSING-AUTO | – |
| AD15.171 | Prognoza biomasei la finalul ciclului | PARTIAL-AUTO | LOT, WEIGH |
| AD15.172 | Separarea estimărilor de măsurătorile efective | MISSING-AUTO | doar context: LOT |
| AD15.173 | Transmiterea datelor istorice către Master pentru calibrare | MISSING-AUTO | – |
| AD15.174 | Necesarul standard de furaje pentru 60 de zile per pui | PARTIAL-AUTO | FEED |
| AD15.175 | Necesarul exact de furaje per țarc | PARTIAL-AUTO | TARC, FEED |
| AD15.176 | Cantitatea totală planificată | MISSING-AUTO | – |
| AD15.177 | Cantitatea totală recepționată | MISSING-AUTO | – |
| AD15.178 | Cantitatea alocată fiecărui țarc | PARTIAL-AUTO | TARC, ALLOC |
| AD15.179 | Cantitatea scoasă din stoc | PARTIAL-AUTO | STOCK |
| AD15.180 | Cantitatea introdusă în hrănitoare | PARTIAL-AUTO | FEED |
| AD15.181 | Cantitatea rămasă în depozit | PARTIAL-AUTO | DEPOT |
| AD15.182 | Cantitatea rămasă în hrănitoare când este măsurabilă | PARTIAL-AUTO | FEED |
| AD15.183 | Cantitatea aruncată și cântărită | PARTIAL-AUTO | WEIGH |
| AD15.184 | Cantitatea pierdută documentat | PARTIAL-AUTO | DOC |
| AD15.185 | Consumul biologic estimat | MISSING-AUTO | – |
| AD15.186 | Consumul zilnic înregistrat | MISSING-AUTO | – |
| AD15.187 | Consumul cumulat al lotului | MISSING-AUTO | doar context: LOT |
| AD15.188 | Consumul mediu per pui | MISSING-AUTO | – |
| AD15.189 | Consumul raportat la efectivul real aplicabil | PARTIAL-AUTO | LOT, ANALYT |
| AD15.190 | Consumul standard până în ziua curentă | MISSING-AUTO | – |
| AD15.191 | Diferența dintre consumul real și cel standard | MISSING-AUTO | – |
| AD15.192 | Curba consumului pe parcursul celor 60 de zile | MISSING-AUTO | – |
| AD15.193 | Randamentul furajării conform formulei aprobate | PARTIAL-AUTO | FEED |
| AD15.194 | Evoluția randamentului pe ciclu | MISSING-AUTO | doar context: LOT |
| AD15.195 | Costul mediu al furajelor per kilogram | PARTIAL-AUTO | FEED, PRICE, ECON |
| AD15.196 | Costul furajelor per pui | PARTIAL-AUTO | FEED, ECON |
| AD15.197 | Costul furajelor per kilogram de carne eligibilă | PARTIAL-AUTO | FEED, PRICE, ECON, GEO |
| AD15.198 | Comparația consumurilor între țarcuri | PARTIAL-AUTO | TARC |
| AD15.199 | Comparația consumurilor între loturi | MISSING-AUTO | doar context: LOT |
| AD15.200 | Comparația consumurilor sezoniere | MISSING-AUTO | – |
| AD15.201 | Rata pierderilor de furaje | PARTIAL-AUTO | MORT, FEED |
| AD15.202 | Cantitatea reziduală la închiderea ciclului | MISSING-AUTO | doar context: LOT |
| AD15.203 | Rata aprovizionărilor suplimentare excepționale | PARTIAL-AUTO | SUPPLY |
| AD15.204 | Identificarea riscului de epuizare a stocului | PARTIAL-AUTO | STOCK |
| AD15.205 | Identificarea abaterilor recurente de consum | PARTIAL-AUTO | INC |
| AD15.206 | Mortalitatea zilnică | PARTIAL-AUTO | MORT |
| AD15.207 | Mortalitatea cumulată | PARTIAL-AUTO | MORT |
| AD15.208 | Mortalitatea la recepție distinctă de mortalitatea din creștere | PARTIAL-AUTO | MORT, SUPPLY |
| AD15.209 | Mortalitatea pe țarc | PARTIAL-AUTO | TARC, MORT |
| AD15.210 | Mortalitatea pe lot | PARTIAL-AUTO | LOT, MORT |
| AD15.211 | Mortalitatea pe gospodărie | PARTIAL-AUTO | GOSP, MORT |
| AD15.212 | Mortalitatea pe teritoriu | PARTIAL-AUTO | TERR, MORT |
| AD15.213 | Mortalitatea pe sezon | PARTIAL-AUTO | MORT |
| AD15.214 | Rata mortalității pe baza efectivului inițial eligibil | PARTIAL-AUTO | LOT, MORT, GEO |
| AD15.215 | Evoluția mortalității pe parcursul ciclului | PARTIAL-AUTO | LOT, MORT |
| AD15.216 | Distribuția evenimentelor de mortalitate pe zilele ciclului | PARTIAL-AUTO | LOT, MORT, DELIV |
| AD15.217 | Comparația cu pragurile aprobate | MISSING-AUTO | – |
| AD15.218 | Cauzele raportate | PARTIAL-AUTO | ANALYT |
| AD15.219 | Cauzele suspectate | MISSING-AUTO | – |
| AD15.220 | Cauzele confirmate de personal competent | MISSING-AUTO | – |
| AD15.221 | Proporția cazurilor cu cauză neconfirmată | MISSING-AUTO | – |
| AD15.222 | Comparația mortalității între furnizorii puilor de o zi | PARTIAL-AUTO | MORT, SUPPLY |
| AD15.223 | Comparația mortalității între gospodării | PARTIAL-AUTO | GOSP, MORT |
| AD15.224 | Comparația mortalității între loturi | PARTIAL-AUTO | LOT, MORT |
| AD15.225 | Comparația mortalității între sezoane | PARTIAL-AUTO | MORT |
| AD15.226 | Identificarea grupărilor neobișnuite de evenimente | MISSING-AUTO | – |
| AD15.227 | Impactul asupra efectivului disponibil | MISSING-AUTO | doar context: LOT |
| AD15.228 | Impactul asupra producției estimate | MISSING-AUTO | – |
| AD15.229 | Impactul asupra comenzilor confirmate | MISSING-AUTO | – |
| AD15.230 | Impactul economic documentat | PARTIAL-AUTO | ECON, DOC |
| AD15.231 | Separarea mortalității biologice de rezerva temporară financiară | PARTIAL-AUTO | MORT, ECON |
| AD15.232 | Numărul sacrificărilor programate | PARTIAL-AUTO | SLAUGHTER |
| AD15.233 | Numărul sacrificărilor efectuate | PARTIAL-AUTO | SLAUGHTER |
| AD15.234 | Numărul sacrificărilor decalate | PARTIAL-AUTO | SLAUGHTER |
| AD15.235 | Efectivul eligibil pentru sacrificare | PARTIAL-AUTO | LOT, SLAUGHTER, GEO |
| AD15.236 | Efectivul efectiv sacrificat | PARTIAL-AUTO | LOT, SLAUGHTER |
| AD15.237 | Greutatea vie măsurată unde este disponibilă | PARTIAL-AUTO | WEIGH |
| AD15.238 | Greutatea individuală după sacrificare | PARTIAL-AUTO | WEIGH, SLAUGHTER |
| AD15.239 | Greutatea medie după sacrificare | PARTIAL-AUTO | WEIGH, SLAUGHTER |
| AD15.240 | Distribuția greutăților reale ale produselor | PARTIAL-AUTO | WEIGH, DELIV |
| AD15.241 | Cantitatea totală de carne rezultată | MISSING-AUTO | – |
| AD15.242 | Cantitatea eligibilă pentru livrare | PARTIAL-AUTO | DELIV, GEO |
| AD15.243 | Cantitatea declarată neconformă | PARTIAL-AUTO | INC |
| AD15.244 | Cantitatea restricționată | MISSING-AUTO | – |
| AD15.245 | Randamentul de sacrificare când există măsurători suficiente | PARTIAL-AUTO | SLAUGHTER |
| AD15.246 | Diferența dintre producția estimată și cea reală | MISSING-AUTO | – |
| AD15.247 | Producția reală per pui recepționat | MISSING-AUTO | – |
| AD15.248 | Producția reală per țarc | PARTIAL-AUTO | TARC |
| AD15.249 | Producția reală per gospodărie | MISSING-AUTO | doar context: GOSP |
| AD15.250 | Producția per metru pătrat aprobat | MISSING-AUTO | – |
| AD15.251 | Producția per ciclu finalizat | MISSING-AUTO | doar context: LOT |
| AD15.252 | Comparația producției între loturi | MISSING-AUTO | doar context: LOT |
| AD15.253 | Comparația producției între gospodării | MISSING-AUTO | doar context: GOSP |
| AD15.254 | Comparația producției între sezoane | MISSING-AUTO | – |
| AD15.255 | Reconcilierea cantităților produse cu cele livrate | MISSING-AUTO | – |
| AD15.256 | Identificarea diferențelor cantitative nereconciliate | MISSING-AUTO | – |
| AD15.257 | Profilul analitic individual al gospodăriei | MISSING-AUTO | doar context: GOSP |
| AD15.258 | Data activării gospodăriei | MISSING-AUTO | doar context: GOSP |
| AD15.259 | Capacitatea aprobată | PARTIAL-AUTO | CAP |
| AD15.260 | Capacitatea utilizată | PARTIAL-AUTO | CAP |
| AD15.261 | Efectivul total crescut | MISSING-AUTO | doar context: LOT |
| AD15.262 | Efectivul curent | MISSING-AUTO | doar context: LOT |
| AD15.263 | Numărul loturilor finalizate | MISSING-AUTO | doar context: LOT |
| AD15.264 | Cantitatea totală de carne produsă | MISSING-AUTO | – |
| AD15.265 | Cantitatea totală livrată | MISSING-AUTO | – |
| AD15.266 | Numărul comenzilor onorate | MISSING-AUTO | – |
| AD15.267 | Rata mortalității | PARTIAL-AUTO | MORT |
| AD15.268 | Randamentul furajării | PARTIAL-AUTO | FEED |
| AD15.269 | Gradul de îndeplinire a sarcinilor | PARTIAL-AUTO | TASK |
| AD15.270 | Rata conformității operaționale | MISSING-AUTO | – |
| AD15.271 | Numărul incidentelor | PARTIAL-AUTO | INC |
| AD15.272 | Numărul reclamațiilor asociate | PARTIAL-AUTO | INC |
| AD15.273 | Timpul mediu de remediere a incidentelor | PARTIAL-AUTO | INC |
| AD15.274 | Valoarea totală a producției valorificate | MISSING-AUTO | – |
| AD15.275 | Cheltuielile operaționale confirmate | PARTIAL-AUTO | ECON, EXPENSE |
| AD15.276 | Investițiile implementate | PARTIAL-AUTO | INV |
| AD15.277 | Rambursările efectuate | PARTIAL-AUTO | INV |
| AD15.278 | Obligațiile financiare restante | MISSING-AUTO | doar context: ECON |
| AD15.279 | Rezultatul economic contabil confirmat | PARTIAL-AUTO | ECON, LEGAL |
| AD15.280 | Fluxul de numerar disponibil | MISSING-AUTO | – |
| AD15.281 | Profitul net confirmat | MISSING-AUTO | doar context: ECON |
| AD15.282 | Rezultatul economic per kilogram | PARTIAL-AUTO | PRICE, ECON |
| AD15.283 | Evoluția performanței pe cicluri | MISSING-AUTO | doar context: LOT |
| AD15.284 | Comparația cu gospodării similare | MISSING-AUTO | doar context: GOSP |
| AD15.285 | Identificarea punctelor forte | MISSING-AUTO | – |
| AD15.286 | Identificarea abaterilor care necesită intervenție | PARTIAL-AUTO | INC |
| AD15.287 | Identificarea necesarului de instruire | MISSING-AUTO | – |
| AD15.288 | Identificarea potențialului de îmbunătățire | MISSING-AUTO | – |
| AD15.289 | Exportul fișei analitice a gospodăriei | MISSING-AUTO | doar context: GOSP |
| AD15.290 | Profilul analitic individual al managerului local | MISSING-AUTO | doar context: MGR |
| AD15.291 | Numărul gospodăriilor repartizate | PARTIAL-AUTO | GOSP, ALLOC |
| AD15.292 | Numărul gospodăriilor active gestionate | MISSING-AUTO | doar context: GOSP |
| AD15.293 | Numărul gospodăriilor în curs de activare | MISSING-AUTO | doar context: GOSP |
| AD15.294 | Numărul loturilor gestionate | MISSING-AUTO | doar context: LOT |
| AD15.295 | Efectivul total gestionat | MISSING-AUTO | doar context: LOT |
| AD15.296 | Cantitatea totală livrată din responsabilitate | MISSING-AUTO | – |
| AD15.297 | Numărul vizitelor programate | MISSING-AUTO | – |
| AD15.298 | Numărul vizitelor efectuate | MISSING-AUTO | – |
| AD15.299 | Rata vizitelor efectuate la termen | MISSING-AUTO | – |
| AD15.300 | Numărul verificărilor efectuate | MISSING-AUTO | – |
| AD15.301 | Gradul de îndeplinire a sarcinilor proprii | PARTIAL-AUTO | TASK |
| AD15.302 | Gradul de îndeplinire a sarcinilor gospodarilor gestionați | PARTIAL-AUTO | GOSP, TASK |
| AD15.303 | Numărul incidentelor gestionate | PARTIAL-AUTO | INC |
| AD15.304 | Rata incidentelor soluționate | PARTIAL-AUTO | INC |
| AD15.305 | Timpul mediu de răspuns | MISSING-AUTO | – |
| AD15.306 | Timpul mediu de remediere | MISSING-AUTO | – |
| AD15.307 | Rata mortalității loturilor gestionate | PARTIAL-AUTO | LOT, MORT |
| AD15.308 | Rata conformității gospodăriilor gestionate | MISSING-AUTO | doar context: GOSP |
| AD15.309 | Calitatea documentației conform criteriilor aprobate | PARTIAL-AUTO | DOC |
| AD15.310 | Numărul reclamațiilor asociate activității | PARTIAL-AUTO | INC |
| AD15.311 | Volumul de muncă operațional | MISSING-AUTO | – |
| AD15.312 | Identificarea supraîncărcării | MISSING-AUTO | – |
| AD15.313 | Remunerațiile calculate | MISSING-AUTO | – |
| AD15.314 | Remunerațiile confirmate | MISSING-AUTO | – |
| AD15.315 | Remunerațiile achitate | MISSING-AUTO | – |
| AD15.316 | Remunerațiile restante | MISSING-AUTO | – |
| AD15.317 | Evoluția performanței individuale | MISSING-AUTO | – |
| AD15.318 | Comparația cu manageri având responsabilități comparabile | MISSING-AUTO | doar context: MGR |
| AD15.319 | Identificarea necesarului de instruire | MISSING-AUTO | – |
| AD15.320 | Exportul fișei analitice a managerului local | MISSING-AUTO | doar context: MGR |
| AD15.321 | Profilul analitic individual al managerului zonal | MISSING-AUTO | doar context: MGR |
| AD15.322 | Numărul managerilor locali coordonați | PARTIAL-AUTO | MGR, MAP |
| AD15.323 | Numărul gospodăriilor din responsabilitate | MISSING-AUTO | doar context: GOSP |
| AD15.324 | Capacitatea totală gestionată | PARTIAL-AUTO | CAP |
| AD15.325 | Efectivul total gestionat | MISSING-AUTO | doar context: LOT |
| AD15.326 | Cantitatea totală livrată din zonă | MISSING-AUTO | doar context: TERR |
| AD15.327 | Gradul de acoperire operațională a teritoriului | MISSING-AUTO | doar context: TERR |
| AD15.328 | Numărul controalelor independente programate | MISSING-AUTO | – |
| AD15.329 | Numărul controalelor independente efectuate | MISSING-AUTO | – |
| AD15.330 | Rata controalelor efectuate la termen | MISSING-AUTO | – |
| AD15.331 | Gradul de îndeplinire a sarcinilor zonale | PARTIAL-AUTO | TASK |
| AD15.332 | Gradul de îndeplinire a sarcinilor managerilor locali | PARTIAL-AUTO | MGR, TASK |
| AD15.333 | Numărul incidentelor escaladate către zonă | PARTIAL-AUTO | TERR, INC |
| AD15.334 | Rata incidentelor soluționate | PARTIAL-AUTO | INC |
| AD15.335 | Timpul mediu de soluționare | MISSING-AUTO | – |
| AD15.336 | Numărul neconformităților recurente | PARTIAL-AUTO | INC |
| AD15.337 | Gradul de conformitate al zonei | MISSING-AUTO | doar context: TERR |
| AD15.338 | Distribuția volumului de muncă între managerii locali | PARTIAL-AUTO | MGR, DELIV |
| AD15.339 | Identificarea teritoriilor insuficient acoperite | MISSING-AUTO | doar context: TERR |
| AD15.340 | Remunerațiile calculate | MISSING-AUTO | – |
| AD15.341 | Remunerațiile confirmate | MISSING-AUTO | – |
| AD15.342 | Remunerațiile achitate | MISSING-AUTO | – |
| AD15.343 | Evoluția performanței zonale | MISSING-AUTO | – |
| AD15.344 | Comparația zonelor cu caracteristici comparabile | MISSING-AUTO | doar context: TERR |
| AD15.345 | Identificarea necesarului de resurse și instruire | MISSING-AUTO | – |
| AD15.346 | Exportul fișei analitice a managerului zonal | MISSING-AUTO | doar context: MGR |
| AD15.347 | Numărul total de vizitatori unde există date autorizate | PARTIAL-AUTO | DOC |
| AD15.348 | Numărul solicitărilor de precomandă | MISSING-AUTO | doar context: ORD |
| AD15.349 | Numărul precomenzilor înregistrate | MISSING-AUTO | – |
| AD15.350 | Numărul precomenzilor confirmate | MISSING-AUTO | – |
| AD15.351 | Numărul precomenzilor expirate | PARTIAL-AUTO | DOC |
| AD15.352 | Numărul precomenzilor anulate | MISSING-AUTO | – |
| AD15.353 | Numărul precomenzilor neeligibile geografic | PARTIAL-AUTO | MAP, GEO, ANALYT |
| AD15.354 | Numărul solicitărilor neacoperite de capacitate | PARTIAL-AUTO | CAP |
| AD15.355 | Conversia solicitărilor în precomenzi | MISSING-AUTO | – |
| AD15.356 | Conversia precomenzilor în comenzi confirmate | MISSING-AUTO | – |
| AD15.357 | Cantitatea totală solicitată în număr de pui | MISSING-AUTO | – |
| AD15.358 | Cantitatea totală estimată în kilograme | MISSING-AUTO | – |
| AD15.359 | Distribuția cererii pe tipuri de produs | PARTIAL-AUTO | ORD, DELIV |
| AD15.360 | Distribuția cererii pe sezoane | PARTIAL-AUTO | ORD, DELIV |
| AD15.361 | Distribuția cererii pe gospodării | PARTIAL-AUTO | GOSP, ORD, DELIV |
| AD15.362 | Distribuția geografică a cererii | PARTIAL-AUTO | ORD, DELIV, MAP, ANALYT |
| AD15.363 | Distribuția cererii pe intervale de livrare | PARTIAL-AUTO | ORD, DELIV |
| AD15.364 | Identificarea perioadelor de cerere ridicată | MISSING-AUTO | doar context: ORD |
| AD15.365 | Identificarea perioadelor de cerere redusă | MISSING-AUTO | doar context: ORD |
| AD15.366 | Raportul dintre cerere și capacitate disponibilă | PARTIAL-AUTO | CAP, ORD, ANALYT |
| AD15.367 | Volumul cererii neacoperite | MISSING-AUTO | doar context: ORD |
| AD15.368 | Identificarea rezervărilor expirate | PARTIAL-AUTO | CART, DOC |
| AD15.369 | Evoluția istorică a cererii | MISSING-AUTO | doar context: ORD |
| AD15.370 | Prognoza cererii pe baza datelor disponibile | MISSING-AUTO | doar context: ORD; există în alt panou: SIM |
| AD15.371 | Separarea interesului exprimat de comenzile contractuale confirmate | PARTIAL-AUTO | CONTR |
| AD15.372 | Numărul total de comenzi confirmate | MISSING-AUTO | – |
| AD15.373 | Numărul comenzilor în producție | MISSING-AUTO | – |
| AD15.374 | Numărul comenzilor pregătite pentru livrare | PARTIAL-AUTO | DELIV |
| AD15.375 | Numărul comenzilor livrate integral | MISSING-AUTO | – |
| AD15.376 | Numărul comenzilor livrate parțial | MISSING-AUTO | – |
| AD15.377 | Numărul comenzilor decalate | MISSING-AUTO | – |
| AD15.378 | Numărul comenzilor anulate | MISSING-AUTO | – |
| AD15.379 | Numărul comenzilor cu incidente | PARTIAL-AUTO | INC |
| AD15.380 | Rata comenzilor onorate integral | MISSING-AUTO | – |
| AD15.381 | Rata comenzilor onorate la termen | MISSING-AUTO | – |
| AD15.382 | Numărul clienților unici | MISSING-AUTO | doar context: ORD |
| AD15.383 | Numărul clienților noi | MISSING-AUTO | doar context: ORD |
| AD15.384 | Numărul clienților recurenți | MISSING-AUTO | doar context: ORD |
| AD15.385 | Rata clienților recurenți | MISSING-AUTO | doar context: ORD |
| AD15.386 | Frecvența comenzilor per client | MISSING-AUTO | doar context: ORD |
| AD15.387 | Valoarea medie a comenzii | MISSING-AUTO | – |
| AD15.388 | Cantitatea medie comandată | MISSING-AUTO | doar context: ORD |
| AD15.389 | Cantitatea medie livrată | MISSING-AUTO | – |
| AD15.390 | Valoarea totală a comenzilor finalizate | MISSING-AUTO | – |
| AD15.391 | Valoarea totală a avansurilor înregistrate pentru gospodării | PARTIAL-AUTO | GOSP, PAY |
| AD15.392 | Diferența dintre greutatea estimată și cea reală | PARTIAL-AUTO | WEIGH |
| AD15.393 | Rata anulărilor | PARTIAL-AUTO | CANCEL |
| AD15.394 | Distribuția motivelor de anulare | PARTIAL-AUTO | CANCEL, DELIV |
| AD15.395 | Rata reclamațiilor raportată la comenzile eligibile | PARTIAL-AUTO | INC, GEO, ANALYT |
| AD15.396 | Rata compensațiilor autorizate | PARTIAL-AUTO | PAY, DOC |
| AD15.397 | Distribuția clienților pe teritorii | PARTIAL-AUTO | TERR, ORD, DELIV |
| AD15.398 | Evoluția numărului de clienți | MISSING-AUTO | doar context: ORD |
| AD15.399 | Evoluția valorii comenzilor | MISSING-AUTO | – |
| AD15.400 | Analiza comenzilor repetate | PARTIAL-AUTO | ANALYT |
| AD15.401 | Exportul raportului comercial | PARTIAL-AUTO | ANALYT |
| AD15.402 | Valoarea totală a încasărilor gospodăriilor | PARTIAL-AUTO | GOSP, PAY |
| AD15.403 | Valoarea totală a avansurilor neregularizate | PARTIAL-AUTO | PAY |
| AD15.404 | Valoarea totală a încasărilor finale | PARTIAL-AUTO | PAY |
| AD15.405 | Valoarea totală a restituirilor | MISSING-AUTO | – |
| AD15.406 | Totalul cheltuielilor operaționale ale gospodăriilor | PARTIAL-AUTO | GOSP, ECON, EXPENSE |
| AD15.407 | Totalul remunerațiilor datorate colaboratorilor | MISSING-AUTO | – |
| AD15.408 | Totalul remunerațiilor achitate | MISSING-AUTO | – |
| AD15.409 | Totalul rambursărilor datorate investitorilor | PARTIAL-AUTO | INV |
| AD15.410 | Totalul rambursărilor efectuate | PARTIAL-AUTO | INV |
| AD15.411 | Totalul obligațiilor fiscale confirmate | PARTIAL-AUTO | LEGAL |
| AD15.412 | Totalul contribuțiilor confirmate către stat | MISSING-AUTO | – |
| AD15.413 | Totalul creanțelor | MISSING-AUTO | – |
| AD15.414 | Totalul obligațiilor de plată | PARTIAL-AUTO | PAY |
| AD15.415 | Disponibilitățile bănești confirmate per entitate | MISSING-AUTO | – |
| AD15.416 | Sumele rezervate pentru obligații | MISSING-AUTO | – |
| AD15.417 | Fluxul de numerar consolidat cu eliminarea transferurilor interne relevante | MISSING-AUTO | – |
| AD15.418 | Fluxul de numerar per gospodărie | MISSING-AUTO | doar context: GOSP |
| AD15.419 | Deficitele de lichiditate identificate | MISSING-AUTO | – |
| AD15.420 | Obligațiile financiare scadente | MISSING-AUTO | doar context: ECON |
| AD15.421 | Obligațiile restante | MISSING-AUTO | – |
| AD15.422 | Valoarea tranzacțiilor nereconciliate | MISSING-AUTO | – |
| AD15.423 | Numărul diferențelor financiare deschise | MISSING-AUTO | doar context: ECON |
| AD15.424 | Comparația valorilor estimate cu cele confirmate | MISSING-AUTO | – |
| AD15.425 | Identificarea variațiilor financiare semnificative | MISSING-AUTO | doar context: ECON |
| AD15.426 | Separarea fondurilor gospodăriilor de fondurile proprii ale companiei | MISSING-AUTO | doar context: GOSP |
| AD15.427 | Separarea valorilor contabile de fluxurile de numerar | PARTIAL-AUTO | LEGAL |
| AD15.428 | Exportul situației financiare consolidate autorizate | PARTIAL-AUTO | ECON, DOC |
| AD15.429 | Costul puilor de o zi per lot | MISSING-AUTO | doar context: LOT, ECON |
| AD15.430 | Costul furajelor per lot | PARTIAL-AUTO | LOT, FEED, ECON |
| AD15.431 | Costul serviciilor veterinare per lot | PARTIAL-AUTO | LOT, ECON, VET |
| AD15.432 | Costul produselor veterinare per lot | PARTIAL-AUTO | LOT, ECON, VET |
| AD15.433 | Costul apei per lot | MISSING-AUTO | doar context: LOT, ECON |
| AD15.434 | Costul energiei electrice per lot | MISSING-AUTO | doar context: LOT, ECON |
| AD15.435 | Costul încălzirii per lot | MISSING-AUTO | doar context: LOT, ECON |
| AD15.436 | Costul materialelor pentru așternut | PARTIAL-AUTO | STOCK, ECON |
| AD15.437 | Costul materialelor consumabile | PARTIAL-AUTO | STOCK, ECON |
| AD15.438 | Costul sacrificării | PARTIAL-AUTO | SLAUGHTER, ECON |
| AD15.439 | Costul ambalării | PARTIAL-AUTO | SLAUGHTER, ECON |
| AD15.440 | Costul transportului de aprovizionare | PARTIAL-AUTO | SUPPLY, ECON, DELIV |
| AD15.441 | Costul depozitării temporare a furajelor | PARTIAL-AUTO | FEED, DEPOT, ECON |
| AD15.442 | Costul livrării directe către clienți | PARTIAL-AUTO | ORD, ECON, DELIV |
| AD15.443 | Costul mentenanței atribuit conform regulilor aprobate | PARTIAL-AUTO | ECON, EQUIP |
| AD15.444 | Costul serviciilor managerilor | MISSING-AUTO | doar context: MGR, ECON |
| AD15.445 | Costul serviciilor PUII MEI | MISSING-AUTO | doar context: ECON |
| AD15.446 | Costul serviciilor contabile | PARTIAL-AUTO | ECON, LEGAL |
| AD15.447 | Costurile excepționale documentate | PARTIAL-AUTO | ECON, DOC |
| AD15.448 | Celelalte costuri aprobate | MISSING-AUTO | doar context: ECON |
| AD15.449 | Costul total real de producție | MISSING-AUTO | doar context: ECON |
| AD15.450 | Costul estimat de producție | MISSING-AUTO | doar context: ECON |
| AD15.451 | Diferența dintre costul estimat și cel real | MISSING-AUTO | doar context: ECON |
| AD15.452 | Structura procentuală a costurilor eligibile | PARTIAL-AUTO | ECON, DELIV, GEO |
| AD15.453 | Costul fiecărei categorii per pui | MISSING-AUTO | doar context: ECON |
| AD15.454 | Costul fiecărei categorii per kilogram eligibil | PARTIAL-AUTO | PRICE, ECON, GEO |
| AD15.455 | Costul total de producție per kilogram | PARTIAL-AUTO | PRICE, ECON |
| AD15.456 | Evoluția istorică a costurilor | MISSING-AUTO | doar context: ECON |
| AD15.457 | Comparația costurilor între loturi | MISSING-AUTO | doar context: LOT, ECON |
| AD15.458 | Comparația costurilor între gospodării | MISSING-AUTO | doar context: GOSP, ECON |
| AD15.459 | Comparația costurilor sezoniere | MISSING-AUTO | doar context: ECON |
| AD15.460 | Identificarea categoriilor cu creșteri semnificative | MISSING-AUTO | – |
| AD15.461 | Verificarea evitării dublei alocări a costurilor | PARTIAL-AUTO | ALLOC, ECON |
| AD15.462 | Prețul estimativ per kilogram conform schemei aplicabile | PARTIAL-AUTO | PRICE |
| AD15.463 | Costul real eligibil per kilogram | PARTIAL-AUTO | PRICE, ECON, GEO |
| AD15.464 | Componentele aprobate ale prețului final | PARTIAL-AUTO | PRICE |
| AD15.465 | Remunerația managerului local per kilogram | PARTIAL-AUTO | MGR, PRICE |
| AD15.466 | Remunerația managerului zonal conform schemei aprobate | MISSING-AUTO | doar context: MGR |
| AD15.467 | Remunerația companiei per kilogram | PARTIAL-AUTO | PRICE |
| AD15.468 | Costul logistic per kilogram | PARTIAL-AUTO | PRICE, ECON |
| AD15.469 | Rambursarea investiției per kilogram | PARTIAL-AUTO | PRICE, INV |
| AD15.470 | Celelalte componente contractuale aprobate | PARTIAL-AUTO | CONTR |
| AD15.471 | Prețul final per kilogram | PARTIAL-AUTO | PRICE |
| AD15.472 | Diferența dintre prețul estimativ și cel final | PARTIAL-AUTO | PRICE |
| AD15.473 | Valoarea totală a produselor livrate | MISSING-AUTO | – |
| AD15.474 | Valoarea integrală a avansurilor achitate | PARTIAL-AUTO | PAY |
| AD15.475 | Evidențierea distinctă a rezervei temporare de mortalitate | PARTIAL-AUTO | MORT |
| AD15.476 | Verificarea excluderii rezervei de mortalitate din prețul final | PARTIAL-AUTO | MORT, PRICE |
| AD15.477 | Diferențele rămase de achitat | MISSING-AUTO | – |
| AD15.478 | Diferențele de restituit clienților | MISSING-AUTO | doar context: ORD |
| AD15.479 | Rezultatul economic per kilogram înainte de impozitare | PARTIAL-AUTO | PRICE, ECON |
| AD15.480 | Profitul net confirmat per kilogram | PARTIAL-AUTO | PRICE, ECON |
| AD15.481 | Fluxul de numerar disponibil per kilogram unde este relevant | PARTIAL-AUTO | PRICE |
| AD15.482 | Comparația marjelor între loturi | MISSING-AUTO | doar context: LOT, ECON |
| AD15.483 | Comparația prețurilor finale între gospodării | PARTIAL-AUTO | GOSP, PRICE |
| AD15.484 | Comparația prețurilor finale între sezoane | PARTIAL-AUTO | PRICE |
| AD15.485 | Evoluția costurilor și prețurilor în timp | PARTIAL-AUTO | PRICE, ECON |
| AD15.486 | Identificarea diferențelor economice neexplicate | MISSING-AUTO | doar context: ECON |
| AD15.487 | Verificarea versiunii formulei aplicabile | MISSING-AUTO | – |
| AD15.488 | Veniturile estimate ale gospodăriei | MISSING-AUTO | doar context: GOSP, ECON |
| AD15.489 | Veniturile confirmate ale gospodăriei | MISSING-AUTO | doar context: GOSP, ECON |
| AD15.490 | Cheltuielile operaționale confirmate | PARTIAL-AUTO | ECON, EXPENSE |
| AD15.491 | Rezultatul economic înainte de impozitare | MISSING-AUTO | doar context: ECON |
| AD15.492 | Obligațiile fiscale confirmate | PARTIAL-AUTO | LEGAL |
| AD15.493 | Rezultatul contabil net confirmat | PARTIAL-AUTO | LEGAL |
| AD15.494 | Rambursările investițiilor evidențiate separat conform tratamentului aprobat | PARTIAL-AUTO | INV, VET |
| AD15.495 | Fluxul de numerar aferent activității | MISSING-AUTO | – |
| AD15.496 | Soldurile obligațiilor restante | PARTIAL-AUTO | PAY |
| AD15.497 | Disponibilul distribuibil conform regimului aplicabil | MISSING-AUTO | – |
| AD15.498 | Transferurile efectuate către gospodar | MISSING-AUTO | doar context: GOSP |
| AD15.499 | Disponibilul rămas în conturile gospodăriei | PARTIAL-AUTO | GOSP, USER |
| AD15.500 | Profitul net per lot | MISSING-AUTO | doar context: LOT, ECON |
| AD15.501 | Profitul net per țarc conform regulilor de alocare | PARTIAL-AUTO | TARC, ALLOC, ECON |
| AD15.502 | Profitul net per kilogram | PARTIAL-AUTO | PRICE, ECON |
| AD15.503 | Profitul net per gospodărie | MISSING-AUTO | doar context: GOSP, ECON |
| AD15.504 | Evoluția profitului pe cicluri succesive | MISSING-AUTO | doar context: LOT, ECON |
| AD15.505 | Comparația profitabilității între gospodării comparabile | MISSING-AUTO | doar context: GOSP, ECON |
| AD15.506 | Comparația profitabilității între sezoane | MISSING-AUTO | doar context: ECON |
| AD15.507 | Identificarea gospodăriilor cu rezultat economic negativ | MISSING-AUTO | doar context: GOSP, ECON |
| AD15.508 | Identificarea factorilor documentați care afectează profitabilitatea | PARTIAL-AUTO | ECON, DOC |
| AD15.509 | Separarea rezultatelor estimate de cele confirmate contabil | PARTIAL-AUTO | LEGAL |
| AD15.510 | Exportul raportului economic al gospodăriei | PARTIAL-AUTO | GOSP, ECON, ANALYT |
| AD15.511 | Veniturile proprii din serviciile prestate gospodăriilor | MISSING-AUTO | doar context: GOSP, ECON |
| AD15.512 | Veniturile estimate aferente loturilor active | MISSING-AUTO | doar context: LOT, ECON |
| AD15.513 | Veniturile confirmate aferente loturilor finalizate | MISSING-AUTO | doar context: LOT, ECON |
| AD15.514 | Valoarea serviciilor facturate | PARTIAL-AUTO | FEE |
| AD15.515 | Valoarea serviciilor încasate | MISSING-AUTO | – |
| AD15.516 | Creanțele proprii ale companiei | MISSING-AUTO | – |
| AD15.517 | Creanțele proprii restante | MISSING-AUTO | – |
| AD15.518 | Cheltuielile proprii ale companiei | PARTIAL-AUTO | ECON, EXPENSE |
| AD15.519 | Cheltuielile cu personalul și colaboratorii conform evidenței aplicabile | PARTIAL-AUTO | ECON, EXPENSE |
| AD15.520 | Cheltuielile administrative proprii | PARTIAL-AUTO | ECON, EXPENSE |
| AD15.521 | Cheltuielile tehnice proprii | PARTIAL-AUTO | ECON, EXPENSE |
| AD15.522 | Cheltuielile cu comunicațiile și AI | MISSING | Nu există asistent / agent AI în cod. |
| AD15.523 | Celelalte cheltuieli proprii aprobate | PARTIAL-AUTO | ECON, EXPENSE |
| AD15.524 | Rezultatul economic propriu înainte de impozitare | MISSING-AUTO | doar context: ECON |
| AD15.525 | Obligațiile fiscale proprii confirmate | PARTIAL-AUTO | LEGAL |
| AD15.526 | Profitul propriu confirmat contabil | PARTIAL-AUTO | ECON, LEGAL |
| AD15.527 | Fluxul de numerar propriu | MISSING-AUTO | – |
| AD15.528 | Venitul propriu per kilogram eligibil | PARTIAL-AUTO | PRICE, ECON, GEO |
| AD15.529 | Costul propriu per kilogram eligibil | PARTIAL-AUTO | PRICE, ECON, GEO |
| AD15.530 | Evoluția veniturilor companiei | MISSING-AUTO | doar context: ECON |
| AD15.531 | Evoluția cheltuielilor companiei | PARTIAL-AUTO | ECON, EXPENSE |
| AD15.532 | Evoluția rezultatului economic propriu | MISSING-AUTO | doar context: ECON |
| AD15.533 | Analiza sustenabilității operaționale a companiei | PARTIAL-AUTO | ANALYT |
| AD15.534 | Separarea strictă de fondurile administrate pentru gospodării | MISSING-AUTO | doar context: GOSP |
| AD15.535 | Exportul raportului economic propriu al companiei | PARTIAL-AUTO | ECON, ANALYT |
| AD15.536 | Numărul proiectelor de investiții propuse | PARTIAL-AUTO | INV |
| AD15.537 | Numărul proiectelor aprobate | MISSING-AUTO | – |
| AD15.538 | Numărul proiectelor aflate în implementare | MISSING-AUTO | – |
| AD15.539 | Numărul proiectelor finalizate | MISSING-AUTO | – |
| AD15.540 | Valoarea necesarului total de investiții | PARTIAL-AUTO | INV |
| AD15.541 | Valoarea investițiilor aprobate | PARTIAL-AUTO | INV |
| AD15.542 | Valoarea contribuțiilor proprii ale gospodăriilor | MISSING-AUTO | doar context: GOSP |
| AD15.543 | Valoarea capitalului extern angajat | MISSING-AUTO | – |
| AD15.544 | Valoarea capitalului efectiv transferat | MISSING-AUTO | doar context: LOT |
| AD15.545 | Valoarea capitalului utilizat | MISSING-AUTO | – |
| AD15.546 | Valoarea capitalului rămas disponibil | MISSING-AUTO | – |
| AD15.547 | Gradul de finanțare al investițiilor | PARTIAL-AUTO | INV |
| AD15.548 | Gradul de implementare fizică | MISSING-AUTO | – |
| AD15.549 | Gradul de implementare financiară | MISSING-AUTO | doar context: ECON |
| AD15.550 | Costul estimat per proiect | MISSING-AUTO | doar context: ECON |
| AD15.551 | Costul real per proiect | MISSING-AUTO | doar context: ECON |
| AD15.552 | Diferențele față de bugetul aprobat | MISSING-AUTO | doar context: ECON |
| AD15.553 | Durata medie de implementare | MISSING-AUTO | – |
| AD15.554 | Investiția medie per gospodărie | PARTIAL-AUTO | GOSP, INV |
| AD15.555 | Investiția medie per țarc | PARTIAL-AUTO | TARC, INV |
| AD15.556 | Investiția per unitate de capacitate rezultată | PARTIAL-AUTO | CAP, INV |
| AD15.557 | Investiția per kilogram de capacitate estimată pe ciclu | PARTIAL-AUTO | LOT, CAP, PRICE, INV |
| AD15.558 | Ponderea costului spațiului propriu de depozitare a furajelor | PARTIAL-AUTO | FEED, DEPOT, ECON |
| AD15.559 | Capacitatea suplimentară estimată | PARTIAL-AUTO | CAP |
| AD15.560 | Capacitatea suplimentară confirmată | PARTIAL-AUTO | CAP |
| AD15.561 | Comparația capacității estimate cu cea realizată | PARTIAL-AUTO | CAP |
| AD15.562 | Rata proiectelor finalizate la termen | MISSING-AUTO | – |
| AD15.563 | Identificarea capitalului neutilizat | MISSING-AUTO | – |
| AD15.564 | Identificarea proiectelor cu întârzieri | MISSING-AUTO | – |
| AD15.565 | Distribuția investițiilor pe teritorii | PARTIAL-AUTO | TERR, INV, DELIV |
| AD15.566 | Distribuția investițiilor pe categorii | PARTIAL-AUTO | INV, DELIV |
| AD15.567 | Evoluția istorică a investițiilor | PARTIAL-AUTO | INV |
| AD15.568 | Exportul raportului analitic al investițiilor | PARTIAL-AUTO | INV, ANALYT |
| AD15.569 | Capitalul inițial finanțat | MISSING-AUTO | – |
| AD15.570 | Valoarea contractuală totală de rambursat | PARTIAL-AUTO | CONTR |
| AD15.571 | Cantitatea eligibilă pentru rambursare | PARTIAL-AUTO | INV, GEO |
| AD15.572 | Rambursările estimate | PARTIAL-AUTO | INV |
| AD15.573 | Rambursările calculate | PARTIAL-AUTO | INV |
| AD15.574 | Rambursările confirmate | PARTIAL-AUTO | INV |
| AD15.575 | Rambursările scadente | PARTIAL-AUTO | INV |
| AD15.576 | Rambursările efectiv achitate | PARTIAL-AUTO | LOT, INV |
| AD15.577 | Rambursările restante | PARTIAL-AUTO | INV |
| AD15.578 | Soldul contractual rămas | PARTIAL-AUTO | CONTR, PAY |
| AD15.579 | Procentul contractual rambursat | PARTIAL-AUTO | CONTR |
| AD15.580 | Durata efectivă de rambursare a contractelor finalizate | PARTIAL-AUTO | LOT, CONTR, INV |
| AD15.581 | Durata estimată rămasă pentru contractele active | PARTIAL-AUTO | CONTR |
| AD15.582 | Comparația rambursării reale cu prognoza inițială | PARTIAL-AUTO | INV |
| AD15.583 | Impactul producției reale asupra duratei rambursării | PARTIAL-AUTO | INV |
| AD15.584 | Identificarea investițiilor cu întârzieri de rambursare | PARTIAL-AUTO | INV |
| AD15.585 | Distribuția rambursărilor per investitor | PARTIAL-AUTO | INV, DELIV |
| AD15.586 | Distribuția rambursărilor per gospodărie | PARTIAL-AUTO | GOSP, INV, DELIV |
| AD15.587 | Distribuția rambursărilor per lot | PARTIAL-AUTO | LOT, INV, DELIV |
| AD15.588 | Evoluția istorică a recuperării capitalului | PARTIAL-AUTO | BACKUP |
| AD15.589 | Verificarea limitării rambursării la soldul contractual | PARTIAL-AUTO | CONTR, PAY, INV |
| AD15.590 | Identificarea contractelor integral rambursate | PARTIAL-AUTO | CONTR |
| AD15.591 | Separarea prognozelor de sumele confirmate | MISSING-AUTO | există în alt panou: SIM |
| AD15.592 | Exportul raportului analitic individual autorizat | PARTIAL-AUTO | DOC, ANALYT |
| AD15.593 | Cantitatea totală de pui de o zi achiziționată | PARTIAL-AUTO | PUI, SUPPLY |
| AD15.594 | Cantitatea totală de furaje achiziționată | PARTIAL-AUTO | FEED, SUPPLY |
| AD15.595 | Cantitatea totală de consumabile achiziționată | PARTIAL-AUTO | SUPPLY, STOCK |
| AD15.596 | Valoarea totală a achizițiilor | PARTIAL-AUTO | SUPPLY |
| AD15.597 | Valoarea achizițiilor pe furnizor | PARTIAL-AUTO | SUPPLY |
| AD15.598 | Prețul mediu al puilor de o zi | PARTIAL-AUTO | PRICE |
| AD15.599 | Prețul mediu al fiecărui tip de furaj | PARTIAL-AUTO | FEED, PRICE |
| AD15.600 | Evoluția istorică a prețurilor furnizorilor | PARTIAL-AUTO | SUPPLY, PRICE |
| AD15.601 | Numărul comenzilor de aprovizionare | PARTIAL-AUTO | SUPPLY |
| AD15.602 | Numărul aprovizionărilor efectuate la termen | PARTIAL-AUTO | SUPPLY |
| AD15.603 | Rata aprovizionărilor efectuate la termen | PARTIAL-AUTO | SUPPLY |
| AD15.604 | Rata aprovizionărilor integrale per țarc | PARTIAL-AUTO | TARC, SUPPLY |
| AD15.605 | Rata diferențelor cantitative la recepție | PARTIAL-AUTO | SUPPLY |
| AD15.606 | Rata neconformităților furnizorilor | PARTIAL-AUTO | SUPPLY, INC |
| AD15.607 | Numărul incidentelor de aprovizionare | PARTIAL-AUTO | SUPPLY, INC |
| AD15.608 | Timpul mediu de soluționare a neconformităților | PARTIAL-AUTO | INC |
| AD15.609 | Costul transportului resurselor | PARTIAL-AUTO | ECON, DELIV |
| AD15.610 | Costul depozitării temporare a furajelor | PARTIAL-AUTO | FEED, DEPOT, ECON |
| AD15.611 | Gradul de utilizare a depozitelor temporare | PARTIAL-AUTO | DEPOT |
| AD15.612 | Gradul de utilizare a depozitelor proprii ale gospodăriilor | PARTIAL-AUTO | GOSP, DEPOT |
| AD15.613 | Cantitatea de resurse pierdute | MISSING-AUTO | – |
| AD15.614 | Valoarea resurselor reziduale | MISSING-AUTO | – |
| AD15.615 | Comparația furnizorilor după criterii aprobate | PARTIAL-AUTO | SUPPLY |
| AD15.616 | Identificarea furnizorilor cu incidente recurente | PARTIAL-AUTO | SUPPLY, INC |
| AD15.617 | Prognoza necesarului de resurse pentru ciclurile următoare | MISSING-AUTO | doar context: LOT; există în alt panou: SIM |
| AD15.618 | Exportul raportului analitic de aprovizionare | PARTIAL-AUTO | SUPPLY, ANALYT |
| AD15.619 | Numărul misiunilor logistice directe programate | MISSING-AUTO | – |
| AD15.620 | Numărul misiunilor finalizate | MISSING-AUTO | – |
| AD15.621 | Numărul misiunilor cu incidente | PARTIAL-AUTO | INC |
| AD15.622 | Numărul comenzilor transportate | PARTIAL-AUTO | DELIV |
| AD15.623 | Numărul comenzilor livrate integral | MISSING-AUTO | – |
| AD15.624 | Numărul comenzilor livrate parțial | MISSING-AUTO | – |
| AD15.625 | Numărul comenzilor nelivrate | MISSING-AUTO | – |
| AD15.626 | Numărul coletelor transportate | PARTIAL-AUTO | DELIV |
| AD15.627 | Cantitatea totală transportată | PARTIAL-AUTO | DELIV |
| AD15.628 | Cantitatea totală livrată | MISSING-AUTO | – |
| AD15.629 | Cantitatea medie transportată per misiune | PARTIAL-AUTO | DELIV |
| AD15.630 | Numărul mediu de opriri per rută | MISSING-AUTO | – |
| AD15.631 | Distanța rutieră planificată | PARTIAL-AUTO | GEO |
| AD15.632 | Distanța efectiv parcursă când există date | PARTIAL-AUTO | LOT, GEO |
| AD15.633 | Durata estimată a transportului | PARTIAL-AUTO | DELIV |
| AD15.634 | Durata reală a transportului | PARTIAL-AUTO | DELIV |
| AD15.635 | Diferența dintre durata planificată și cea reală | MISSING-AUTO | – |
| AD15.636 | Gradul de utilizare a capacității vehiculelor | PARTIAL-AUTO | CAP |
| AD15.637 | Rata livrărilor la termen | PARTIAL-AUTO | DELIV |
| AD15.638 | Rata livrărilor nereușite | PARTIAL-AUTO | DELIV |
| AD15.639 | Rata incidentelor logistice | PARTIAL-AUTO | INC |
| AD15.640 | Rata transferurilor confirmate prin codurile QR | PARTIAL-AUTO | QR |
| AD15.641 | Rata dovezilor fotografice complete | PARTIAL-AUTO | LOG, ANALYT |
| AD15.642 | Rata măsurătorilor de temperatură complete | PARTIAL-AUTO | DELIV, COLD |
| AD15.643 | Rata conformității lanțului frigorific | PARTIAL-AUTO | COLD |
| AD15.644 | Costul total al logisticii directe | MISSING-AUTO | doar context: ECON |
| AD15.645 | Costul logistic mediu per kilogram | PARTIAL-AUTO | PRICE, ECON |
| AD15.646 | Costul logistic mediu per comandă | MISSING-AUTO | doar context: ORD, ECON |
| AD15.647 | Costul logistic mediu per misiune | MISSING-AUTO | doar context: ECON |
| AD15.648 | Comparația costurilor între rute | MISSING-AUTO | doar context: ECON |
| AD15.649 | Comparația performanței între curieri | PARTIAL-AUTO | DELIV |
| AD15.650 | Comparația performanței între teritorii | MISSING-AUTO | doar context: TERR |
| AD15.651 | Identificarea rutelor ineficiente | MISSING-AUTO | – |
| AD15.652 | Identificarea necesarului suplimentar de capacitate logistică | PARTIAL-AUTO | CAP |
| AD15.653 | Exportul raportului analitic de livrare | PARTIAL-AUTO | DELIV, ANALYT |
| AD15.654 | Numărul gospodăriilor conforme | MISSING-AUTO | doar context: GOSP |
| AD15.655 | Numărul gospodăriilor restricționate | MISSING-AUTO | doar context: GOSP |
| AD15.656 | Numărul loturilor conforme | MISSING-AUTO | doar context: LOT |
| AD15.657 | Numărul loturilor restricționate | MISSING-AUTO | doar context: LOT |
| AD15.658 | Numărul controalelor programate | MISSING-AUTO | – |
| AD15.659 | Numărul controalelor efectuate | MISSING-AUTO | – |
| AD15.660 | Rata controalelor efectuate la termen | MISSING-AUTO | – |
| AD15.661 | Numărul controalelor suplimentare | MISSING-AUTO | – |
| AD15.662 | Numărul controalelor independente | MISSING-AUTO | – |
| AD15.663 | Numărul neconformităților constatate | PARTIAL-AUTO | INC |
| AD15.664 | Distribuția neconformităților pe categorii | PARTIAL-AUTO | DELIV, INC |
| AD15.665 | Rata neconformităților recurente | PARTIAL-AUTO | INC |
| AD15.666 | Numărul suspiciunilor epidemiologice raportate | PARTIAL-AUTO | VET, ANALYT |
| AD15.667 | Numărul incidentelor confirmate de personal competent | PARTIAL-AUTO | INC |
| AD15.668 | Numărul intervențiilor veterinare documentate | PARTIAL-AUTO | VET, INC, DOC |
| AD15.669 | Numărul loturilor cu perioade de așteptare active | MISSING-AUTO | doar context: LOT |
| AD15.670 | Numărul sacrificărilor blocate din motive de conformitate | PARTIAL-AUTO | SLAUGHTER |
| AD15.671 | Numărul documentelor obligatorii expirate | PARTIAL-AUTO | DOC |
| AD15.672 | Numărul documentelor obligatorii lipsă | PARTIAL-AUTO | DOC |
| AD15.673 | Gradul de respectare a procedurilor de biosecuritate | PARTIAL-AUTO | VET |
| AD15.674 | Rata măsurilor corective finalizate | MISSING-AUTO | – |
| AD15.675 | Rata măsurilor corective finalizate la termen | MISSING-AUTO | – |
| AD15.676 | Durata medie a restricțiilor | MISSING-AUTO | – |
| AD15.677 | Timpul mediu de remediere | MISSING-AUTO | – |
| AD15.678 | Costul serviciilor veterinare | PARTIAL-AUTO | ECON, VET |
| AD15.679 | Costul produselor veterinare | PARTIAL-AUTO | ECON, VET |
| AD15.680 | Identificarea tiparelor de neconformitate | PARTIAL-AUTO | INC |
| AD15.681 | Comparația conformității pe teritorii | MISSING-AUTO | doar context: TERR |
| AD15.682 | Exportul raportului analitic de conformitate | PARTIAL-AUTO | ANALYT |
| AD15.683 | Numărul sarcinilor generate | PARTIAL-AUTO | TASK |
| AD15.684 | Numărul sarcinilor generate automat | PARTIAL-AUTO | TASK |
| AD15.685 | Numărul sarcinilor create manual | PARTIAL-AUTO | TASK, HELP |
| AD15.686 | Numărul sarcinilor finalizate | PARTIAL-AUTO | TASK |
| AD15.687 | Numărul sarcinilor restante | PARTIAL-AUTO | TASK |
| AD15.688 | Numărul sarcinilor blocate | PARTIAL-AUTO | TASK |
| AD15.689 | Numărul sarcinilor escaladate | PARTIAL-AUTO | INC, TASK |
| AD15.690 | Numărul sarcinilor anulate motivat | PARTIAL-AUTO | TASK |
| AD15.691 | Rata sarcinilor finalizate | PARTIAL-AUTO | TASK |
| AD15.692 | Rata sarcinilor finalizate la termen | PARTIAL-AUTO | TASK |
| AD15.693 | Rata confirmărilor respinse | MISSING-AUTO | – |
| AD15.694 | Rata sarcinilor reexecutate | PARTIAL-AUTO | TASK |
| AD15.695 | Timpul mediu de executare | MISSING-AUTO | – |
| AD15.696 | Timpul mediu de verificare | MISSING-AUTO | – |
| AD15.697 | Timpul mediu de întârziere | MISSING-AUTO | – |
| AD15.698 | Timpul mediu de eliminare a blocajelor | PARTIAL-AUTO | READY |
| AD15.699 | Distribuția sarcinilor pe categorii | PARTIAL-AUTO | DELIV, TASK |
| AD15.700 | Distribuția sarcinilor pe roluri | PARTIAL-AUTO | DELIV, TASK, USER |
| AD15.701 | Distribuția sarcinilor pe gospodării | PARTIAL-AUTO | GOSP, DELIV, TASK |
| AD15.702 | Distribuția sarcinilor pe teritorii | PARTIAL-AUTO | TERR, DELIV, TASK |
| AD15.703 | Numărul execuțiilor automatizate | PARTIAL-AUTO | TASK |
| AD15.704 | Rata execuțiilor automatizate reușite | PARTIAL-AUTO | TASK |
| AD15.705 | Rata execuțiilor automatizate eșuate | PARTIAL-AUTO | TASK |
| AD15.706 | Numărul evenimentelor neprocesate | MISSING-AUTO | – |
| AD15.707 | Numărul sarcinilor duplicate detectate | PARTIAL-AUTO | TASK |
| AD15.708 | Evoluția performanței operaționale | MISSING-AUTO | – |
| AD15.709 | Identificarea blocajelor recurente | PARTIAL-AUTO | READY |
| AD15.710 | Identificarea sarcinilor cu încărcare ridicată | PARTIAL-AUTO | TASK |
| AD15.711 | Exportul raportului de performanță operațională | PARTIAL-AUTO | ANALYT |
| AD15.712 | Numărul total de incidente | PARTIAL-AUTO | INC |
| AD15.713 | Numărul incidentelor active | PARTIAL-AUTO | INC |
| AD15.714 | Numărul incidentelor critice | PARTIAL-AUTO | INC |
| AD15.715 | Numărul incidentelor urgente | PARTIAL-AUTO | INC |
| AD15.716 | Numărul incidentelor soluționate | PARTIAL-AUTO | INC |
| AD15.717 | Numărul incidentelor restante | PARTIAL-AUTO | INC |
| AD15.718 | Numărul incidentelor redeschise | PARTIAL-AUTO | INC |
| AD15.719 | Numărul incidentelor recurente | PARTIAL-AUTO | INC |
| AD15.720 | Distribuția incidentelor pe categorii | PARTIAL-AUTO | DELIV, INC |
| AD15.721 | Distribuția incidentelor pe severitate | PARTIAL-AUTO | DELIV, INC |
| AD15.722 | Distribuția incidentelor pe etape de producție | PARTIAL-AUTO | DELIV, INC |
| AD15.723 | Distribuția incidentelor pe gospodării | PARTIAL-AUTO | GOSP, DELIV, INC |
| AD15.724 | Distribuția incidentelor pe teritorii | PARTIAL-AUTO | TERR, DELIV, INC |
| AD15.725 | Distribuția incidentelor pe furnizori | PARTIAL-AUTO | SUPPLY, DELIV, INC |
| AD15.726 | Distribuția incidentelor pe echipamente | PARTIAL-AUTO | DELIV, INC, EQUIP |
| AD15.727 | Rata incidentelor soluționate | PARTIAL-AUTO | INC |
| AD15.728 | Rata incidentelor soluționate la termen | PARTIAL-AUTO | INC |
| AD15.729 | Rata incidentelor recurente | PARTIAL-AUTO | INC |
| AD15.730 | Timpul mediu de preluare | MISSING-AUTO | – |
| AD15.731 | Timpul mediu de răspuns | MISSING-AUTO | – |
| AD15.732 | Timpul mediu de remediere | MISSING-AUTO | – |
| AD15.733 | Costul total confirmat al intervențiilor | PARTIAL-AUTO | ECON, INC |
| AD15.734 | Costul mediu al intervențiilor | PARTIAL-AUTO | ECON, INC |
| AD15.735 | Impactul economic documentat al incidentelor | PARTIAL-AUTO | ECON, INC, DOC |
| AD15.736 | Numărul reclamațiilor clienților | PARTIAL-AUTO | ORD, INC |
| AD15.737 | Rata reclamațiilor | PARTIAL-AUTO | INC |
| AD15.738 | Rata reclamațiilor soluționate | PARTIAL-AUTO | INC |
| AD15.739 | Rata compensațiilor autorizate | PARTIAL-AUTO | PAY, DOC |
| AD15.740 | Cauzele confirmate ale incidentelor recurente | PARTIAL-AUTO | INC |
| AD15.741 | Evoluția istorică a incidentelor | PARTIAL-AUTO | INC |
| AD15.742 | Identificarea necesarului de măsuri preventive | MISSING-AUTO | – |
| AD15.743 | Exportul raportului analitic al incidentelor | PARTIAL-AUTO | INC, ANALYT |
| AD15.744 | Numărul documentelor existente | PARTIAL-AUTO | DOC |
| AD15.745 | Numărul documentelor verificate | PARTIAL-AUTO | DOC |
| AD15.746 | Numărul documentelor incomplete | PARTIAL-AUTO | DOC |
| AD15.747 | Numărul documentelor obligatorii lipsă | PARTIAL-AUTO | DOC |
| AD15.748 | Numărul documentelor expirate | PARTIAL-AUTO | DOC |
| AD15.749 | Numărul documentelor apropiate de expirare | PARTIAL-AUTO | DOC |
| AD15.750 | Numărul contractelor active | PARTIAL-AUTO | CONTR |
| AD15.751 | Numărul contractelor în curs de semnare | PARTIAL-AUTO | CONTR |
| AD15.752 | Numărul mandatelor active | PARTIAL-AUTO | CONTR |
| AD15.753 | Numărul mandatelor expirate | PARTIAL-AUTO | CONTR, DOC |
| AD15.754 | Gradul de completitudine al dosarelor gospodăriilor | PARTIAL-AUTO | GOSP, DOC |
| AD15.755 | Gradul de completitudine al dosarelor managerilor | PARTIAL-AUTO | MGR, DOC |
| AD15.756 | Gradul de completitudine al dosarelor comenzilor | PARTIAL-AUTO | DOC |
| AD15.757 | Gradul de completitudine al dosarelor investițiilor | PARTIAL-AUTO | INV, DOC |
| AD15.758 | Gradul de completitudine al dosarelor furnizorilor | PARTIAL-AUTO | SUPPLY, DOC |
| AD15.759 | Gradul de completitudine al dosarelor financiare | PARTIAL-AUTO | ECON, DOC |
| AD15.760 | Timpul mediu de verificare documentară | PARTIAL-AUTO | DOC |
| AD15.761 | Timpul mediu de semnare | PARTIAL-AUTO | CONTR |
| AD15.762 | Rata reînnoirilor la termen | MISSING-AUTO | – |
| AD15.763 | Numărul blocajelor documentare | PARTIAL-AUTO | DOC, READY |
| AD15.764 | Durata medie a blocajelor documentare | PARTIAL-AUTO | DOC, READY |
| AD15.765 | Identificarea neconformităților documentare recurente | PARTIAL-AUTO | INC, DOC |
| AD15.766 | Comparația completitudinii între teritorii | MISSING-AUTO | doar context: TERR |
| AD15.767 | Exportul raportului analitic documentar | PARTIAL-AUTO | DOC, ANALYT |
| AD15.768 | Numărul conversațiilor active | MISSING-AUTO | – |
| AD15.769 | Numărul solicitărilor primite | MISSING-AUTO | – |
| AD15.770 | Numărul solicitărilor soluționate | MISSING-AUTO | – |
| AD15.771 | Numărul solicitărilor restante | MISSING-AUTO | – |
| AD15.772 | Timpul mediu de răspuns | MISSING-AUTO | – |
| AD15.773 | Timpul mediu de soluționare | MISSING-AUTO | – |
| AD15.774 | Rata răspunsurilor la termen | MISSING-AUTO | – |
| AD15.775 | Numărul notificărilor generate | PARTIAL-AUTO | NOTIF |
| AD15.776 | Rata transmiterilor reușite | MISSING-AUTO | – |
| AD15.777 | Rata transmiterilor eșuate | MISSING-AUTO | – |
| AD15.778 | Rata confirmărilor obligatorii | MISSING-AUTO | – |
| AD15.779 | Numărul notificărilor critice neconfirmate | PARTIAL-AUTO | NOTIF |
| AD15.780 | Numărul solicitărilor preluate de AI | MISSING | Nu există asistent / agent AI în cod. |
| AD15.781 | Numărul solicitărilor soluționate prin AI cu evaluare confirmată | MISSING | Nu există asistent / agent AI în cod. |
| AD15.782 | Numărul solicitărilor transferate operatorilor umani | MISSING-AUTO | – |
| AD15.783 | Rata transferurilor către operatori | MISSING-AUTO | – |
| AD15.784 | Timpul mediu de răspuns al asistenților | MISSING-AUTO | – |
| AD15.785 | Numărul răspunsurilor AI raportate ca incorecte | MISSING | Nu există asistent / agent AI în cod. |
| AD15.786 | Numărul incidentelor asociate AI | MISSING | Nu există asistent / agent AI în cod. |
| AD15.787 | Nivelul satisfacției raportate de utilizatori | PARTIAL-AUTO | USER, ANALYT |
| AD15.788 | Costurile comunicațiilor | MISSING-AUTO | doar context: ECON |
| AD15.789 | Costurile serviciilor AI disponibile | MISSING | Nu există asistent / agent AI în cod. |
| AD15.790 | Identificarea solicitărilor recurente | MISSING-AUTO | – |
| AD15.791 | Identificarea necesarului de îmbunătățire | MISSING-AUTO | – |
| AD15.792 | Exportul raportului analitic al comunicării | PARTIAL-AUTO | NOTIF, ANALYT |
| AD15.793 | Numărul echipamentelor existente | PARTIAL-AUTO | EQUIP |
| AD15.794 | Numărul echipamentelor operaționale | PARTIAL-AUTO | EQUIP |
| AD15.795 | Numărul echipamentelor indisponibile | PARTIAL-AUTO | EQUIP |
| AD15.796 | Numărul echipamentelor restricționate | PARTIAL-AUTO | EQUIP |
| AD15.797 | Valoarea echipamentelor finanțate | PARTIAL-AUTO | EQUIP |
| AD15.798 | Numărul intervențiilor de mentenanță | PARTIAL-AUTO | INC, EQUIP |
| AD15.799 | Numărul defecțiunilor raportate | PARTIAL-AUTO | ANALYT |
| AD15.800 | Frecvența defecțiunilor | MISSING-AUTO | – |
| AD15.801 | Timpul mediu de remediere | MISSING-AUTO | – |
| AD15.802 | Durata cumulată de indisponibilitate | MISSING-AUTO | – |
| AD15.803 | Costul total al mentenanței | PARTIAL-AUTO | ECON, EQUIP |
| AD15.804 | Costul total al reparațiilor | PARTIAL-AUTO | ECON, EQUIP |
| AD15.805 | Costul total al înlocuirilor | MISSING-AUTO | doar context: ECON |
| AD15.806 | Evidența costurilor acoperite prin garanție | MISSING-AUTO | doar context: ECON |
| AD15.807 | Identificarea echipamentelor cu defecțiuni recurente | PARTIAL-AUTO | EQUIP |
| AD15.808 | Identificarea echipamentelor apropiate de expirarea garanției | PARTIAL-AUTO | EQUIP, DOC |
| AD15.809 | Impactul indisponibilității asupra producției | MISSING-AUTO | – |
| AD15.810 | Impactul indisponibilității asupra comenzilor | MISSING-AUTO | – |
| AD15.811 | Comparația costurilor de utilizare între echipamente comparabile | PARTIAL-AUTO | ECON, EQUIP |
| AD15.812 | Identificarea necesarului de înlocuire conform evaluărilor autorizate | PARTIAL-AUTO | DOC |
| AD15.813 | Exportul raportului analitic al infrastructurii | PARTIAL-AUTO | EQUIP, ANALYT |
| AD15.814 | Selectarea obiectelor comparabile | MISSING-AUTO | – |
| AD15.815 | Comparația între două gospodării | MISSING-AUTO | doar context: GOSP |
| AD15.816 | Comparația între mai multe gospodării | MISSING-AUTO | doar context: GOSP |
| AD15.817 | Comparația între două țarcuri | PARTIAL-AUTO | TARC |
| AD15.818 | Comparația între două loturi | MISSING-AUTO | doar context: LOT |
| AD15.819 | Comparația între mai multe cicluri | MISSING-AUTO | doar context: LOT |
| AD15.820 | Comparația între manageri locali | MISSING-AUTO | doar context: MGR |
| AD15.821 | Comparația între manageri zonali | MISSING-AUTO | doar context: MGR |
| AD15.822 | Comparația între teritorii | MISSING-AUTO | doar context: TERR |
| AD15.823 | Comparația între furnizori | PARTIAL-AUTO | SUPPLY |
| AD15.824 | Comparația între curieri | PARTIAL-AUTO | DELIV |
| AD15.825 | Comparația între proiecte de investiții | PARTIAL-AUTO | INV |
| AD15.826 | Comparația între exploatarea de vară și iarnă | MISSING-AUTO | – |
| AD15.827 | Comparația între perioade similare | MISSING-AUTO | – |
| AD15.828 | Normalizarea indicatorilor per pui | PARTIAL-AUTO | ANALYT |
| AD15.829 | Normalizarea indicatorilor per kilogram | PARTIAL-AUTO | PRICE, ANALYT |
| AD15.830 | Normalizarea indicatorilor per metru pătrat | PARTIAL-AUTO | ANALYT |
| AD15.831 | Normalizarea indicatorilor per ciclu | PARTIAL-AUTO | LOT, ANALYT |
| AD15.832 | Normalizarea indicatorilor per gospodărie activă | PARTIAL-AUTO | GOSP, ANALYT |
| AD15.833 | Normalizarea indicatorilor per comandă | PARTIAL-AUTO | ORD, ANALYT |
| AD15.834 | Normalizarea indicatorilor per misiune | PARTIAL-AUTO | ANALYT |
| AD15.835 | Normalizarea după volumul responsabilității unde formula este aprobată | MISSING-AUTO | – |
| AD15.836 | Identificarea diferențelor de context care afectează comparabilitatea | MISSING-AUTO | – |
| AD15.837 | Excluderea comparațiilor cu baze incompatibile | MISSING-AUTO | – |
| AD15.838 | Afișarea dimensiunii eșantionului | MISSING-AUTO | – |
| AD15.839 | Afișarea datelor lipsă | MISSING-AUTO | – |
| AD15.840 | Separarea corelației statistice de cauzalitatea confirmată | PARTIAL-AUTO | ANALYT |
| AD15.841 | Exportul comparațiilor selectate | MISSING-AUTO | – |
| AD15.842 | Registrul obiectivelor aprobate de Master | MISSING-AUTO | – |
| AD15.843 | Identificatorul obiectivului | MISSING-AUTO | – |
| AD15.844 | Perioada aplicabilă obiectivului | MISSING-AUTO | – |
| AD15.845 | Indicatorul asociat obiectivului | PARTIAL-AUTO | ANALYT |
| AD15.846 | Valoarea țintă aprobată | MISSING-AUTO | – |
| AD15.847 | Valoarea efectiv realizată | MISSING-AUTO | doar context: LOT |
| AD15.848 | Gradul de realizare a obiectivului | MISSING-AUTO | – |
| AD15.849 | Diferența rămasă până la atingerea obiectivului | MISSING-AUTO | – |
| AD15.850 | Obiectivele privind numărul gospodăriilor | MISSING-AUTO | doar context: GOSP |
| AD15.851 | Obiectivele privind capacitatea de producție | PARTIAL-AUTO | CAP |
| AD15.852 | Obiectivele privind efectivele | MISSING-AUTO | doar context: LOT |
| AD15.853 | Obiectivele privind cantitățile livrate | MISSING-AUTO | – |
| AD15.854 | Obiectivele privind numărul clienților | MISSING-AUTO | doar context: ORD |
| AD15.855 | Obiectivele privind investițiile | PARTIAL-AUTO | INV |
| AD15.856 | Obiectivele privind performanța economică | MISSING-AUTO | doar context: ECON |
| AD15.857 | Obiectivele privind conformitatea | MISSING-AUTO | – |
| AD15.858 | Obiectivele privind performanța operațională | MISSING-AUTO | – |
| AD15.859 | Distribuția obiectivelor pe teritorii unde este aprobată | PARTIAL-AUTO | TERR, DELIV |
| AD15.860 | Identificarea obiectivelor cu risc de neîndeplinire | MISSING-AUTO | – |
| AD15.861 | Identificarea obiectivelor depășite | MISSING-AUTO | – |
| AD15.862 | Istoricul evoluției obiectivelor | MISSING-AUTO | – |
| AD15.863 | Reprezentarea distinctă a depășirilor peste 100% când indicatorul permite | PARTIAL-AUTO | ANALYT |
| AD15.864 | Interzicerea modificării obiectivelor strategice de către Admin | MISSING-AUTO | – |
| AD15.865 | Transmiterea propunerilor de ajustare către Master | MISSING-AUTO | – |
| AD15.866 | Prognoza efectivelor la finalul ciclurilor active | MISSING-AUTO | doar context: LOT; există în alt panou: SIM |
| AD15.867 | Prognoza producției pentru loturile active | MISSING-AUTO | doar context: LOT; există în alt panou: SIM |
| AD15.868 | Prognoza cantităților eligibile pentru livrare | PARTIAL-AUTO | DELIV, GEO |
| AD15.869 | Prognoza calendarului sacrificărilor | PARTIAL-AUTO | SLAUGHTER |
| AD15.870 | Prognoza volumului livrărilor directe | PARTIAL-AUTO | DELIV |
| AD15.871 | Prognoza capacității disponibile | PARTIAL-AUTO | CAP |
| AD15.872 | Prognoza capacității rezervate | PARTIAL-AUTO | CAP |
| AD15.873 | Prognoza necesarului de pui de o zi | PARTIAL-AUTO | PUI |
| AD15.874 | Prognoza necesarului integral de furaje per țarc | PARTIAL-AUTO | TARC, FEED |
| AD15.875 | Prognoza necesarului de materiale consumabile | PARTIAL-AUTO | STOCK |
| AD15.876 | Prognoza stocului rezidual de furaje | PARTIAL-AUTO | FEED, STOCK |
| AD15.877 | Prognoza volumului sarcinilor managerilor | PARTIAL-AUTO | MGR, TASK |
| AD15.878 | Prognoza necesarului logistic | MISSING-AUTO | există în alt panou: SIM |
| AD15.879 | Prognoza necesarului de resurse operaționale | MISSING-AUTO | există în alt panou: SIM |
| AD15.880 | Prognoza cererii din date istorice | MISSING-AUTO | doar context: ORD; există în alt panou: SIM |
| AD15.881 | Prognoza încasărilor conform contractelor existente | PARTIAL-AUTO | CONTR, PAY |
| AD15.882 | Prognoza obligațiilor financiare | MISSING-AUTO | doar context: ECON; există în alt panou: SIM |
| AD15.883 | Prognoza fluxului de numerar | MISSING-AUTO | există în alt panou: SIM |
| AD15.884 | Prognoza rambursărilor investițiilor | PARTIAL-AUTO | INV |
| AD15.885 | Prognoza costurilor pe baza parametrilor aprobați | MISSING-AUTO | doar context: ECON; există în alt panou: SIM |
| AD15.886 | Prognoza rezultatului economic al loturilor active | MISSING-AUTO | doar context: LOT, ECON; există în alt panou: SIM |
| AD15.887 | Identificarea datelor utilizate în prognoză | MISSING-AUTO | există în alt panou: SIM |
| AD15.888 | Identificarea versiunii modelului de prognoză | MISSING-AUTO | există în alt panou: SIM |
| AD15.889 | Evidențierea ipotezelor | MISSING-AUTO | – |
| AD15.890 | Afișarea intervalelor de incertitudine unde există suport | MISSING-AUTO | – |
| AD15.891 | Actualizarea prognozelor după date reale noi | MISSING-AUTO | există în alt panou: SIM |
| AD15.892 | Comparația prognozelor anterioare cu rezultatele reale | MISSING-AUTO | există în alt panou: SIM |
| AD15.893 | Separarea prognozelor operaționale de simulările strategice Master | MISSING-AUTO | există în alt panou: SIM |
| AD15.894 | Identificarea valorilor lipsă | MISSING-AUTO | – |
| AD15.895 | Identificarea valorilor invalide | MISSING-AUTO | – |
| AD15.896 | Identificarea valorilor extreme | MISSING-AUTO | – |
| AD15.897 | Identificarea înregistrărilor potențial duplicate | MISSING-AUTO | – |
| AD15.898 | Identificarea neconcordanțelor cantitative | MISSING-AUTO | – |
| AD15.899 | Identificarea abaterilor de consum | PARTIAL-AUTO | INC |
| AD15.900 | Identificarea abaterilor de greutate | PARTIAL-AUTO | WEIGH, INC |
| AD15.901 | Identificarea abaterilor de mortalitate | PARTIAL-AUTO | MORT, INC |
| AD15.902 | Identificarea abaterilor de cost | PARTIAL-AUTO | ECON, INC |
| AD15.903 | Identificarea variațiilor neobișnuite de preț | PARTIAL-AUTO | PRICE |
| AD15.904 | Identificarea abaterilor de performanță logistică | PARTIAL-AUTO | INC |
| AD15.905 | Identificarea variațiilor de productivitate | MISSING-AUTO | – |
| AD15.906 | Identificarea abaterilor documentare | PARTIAL-AUTO | INC, DOC |
| AD15.907 | Identificarea diferențelor între module | MISSING-AUTO | – |
| AD15.908 | Identificarea neconcordanțelor între prognoze și rezultate | MISSING-AUTO | există în alt panou: SIM |
| AD15.909 | Identificarea modificărilor neobișnuite de capacitate | PARTIAL-AUTO | CAP |
| AD15.910 | Identificarea indicatorilor calculați din date incomplete | PARTIAL-AUTO | ANALYT |
| AD15.911 | Marcarea anomaliilor pentru verificare umană | MISSING-AUTO | – |
| AD15.912 | Indicarea regulii care a declanșat alerta | PARTIAL-AUTO | NOTIF |
| AD15.913 | Accesul direct la datele originale | MISSING-AUTO | – |
| AD15.914 | Crearea incidentului asociat prin AD12 unde este prevăzută | PARTIAL-AUTO | INC |
| AD15.915 | Generarea sarcinii de verificare prin AD11 | PARTIAL-AUTO | TASK |
| AD15.916 | Confirmarea sau respingerea anomaliei de către persoana autorizată | PARTIAL-AUTO | DOC |
| AD15.917 | Istoricul anomaliilor verificate | MISSING-AUTO | – |
| AD15.918 | Identificarea sursei originale a fiecărui indicator | PARTIAL-AUTO | ANALYT |
| AD15.919 | Identificarea datei ultimei actualizări | MISSING-AUTO | – |
| AD15.920 | Identificarea formulei aplicate | MISSING-AUTO | – |
| AD15.921 | Identificarea versiunii formulei | MISSING-AUTO | – |
| AD15.922 | Identificarea unității de măsură | MISSING-AUTO | – |
| AD15.923 | Identificarea numărătorului indicatorului | PARTIAL-AUTO | ANALYT |
| AD15.924 | Identificarea numitorului indicatorului | PARTIAL-AUTO | ANALYT |
| AD15.925 | Verificarea compatibilității unităților | MISSING-AUTO | – |
| AD15.926 | Prevenirea împărțirii la zero | MISSING-AUTO | – |
| AD15.927 | Afișarea indicatorului indisponibil când datele sunt insuficiente | PARTIAL-AUTO | ANALYT |
| AD15.928 | Prevenirea interpretării datelor lipsă drept zero | MISSING-AUTO | – |
| AD15.929 | Prevenirea agregării duplicate a înregistrărilor | MISSING-AUTO | – |
| AD15.930 | Verificarea agregărilor după identificatori unici | MISSING-AUTO | – |
| AD15.931 | Separarea datelor estimate de datele confirmate | MISSING-AUTO | – |
| AD15.932 | Separarea datelor măsurate de datele declarate | MISSING-AUTO | – |
| AD15.933 | Separarea datelor istorice de cele actuale | MISSING-AUTO | – |
| AD15.934 | Separarea datelor contabile de cele operaționale | PARTIAL-AUTO | LEGAL |
| AD15.935 | Separarea datelor DEMO de datele PRODUCTION | MISSING-AUTO | – |
| AD15.936 | Reconcilierea indicatorilor cu modulele sursă | PARTIAL-AUTO | ANALYT |
| AD15.937 | Detectarea totalurilor neconcordante | MISSING-AUTO | – |
| AD15.938 | Prevenirea dublării fondurilor prin transferuri interne | MISSING-AUTO | – |
| AD15.939 | Verificarea indicatorilor procentuali limitați între 0 și 100% | PARTIAL-AUTO | ANALYT |
| AD15.940 | Permiterea depășirii de 100% exclusiv pentru indicatorii de tip realizare față de țintă sau variație care permit matematic acest lucru | PARTIAL-AUTO | ANALYT |
| AD15.941 | Afișarea regulilor de rotunjire | MISSING-AUTO | – |
| AD15.942 | Păstrarea valorilor exacte pentru calcule | MISSING-AUTO | – |
| AD15.943 | Evidența datelor insuficiente pentru comparații | MISSING-AUTO | – |
| AD15.944 | Semnalarea indicatorilor nereconciliați | PARTIAL-AUTO | ANALYT |
| AD15.945 | Istoricul verificărilor de calitate | MISSING-AUTO | – |
| AD15.946 | Reprezentarea indicatorilor principali prin cartonașe | PARTIAL-AUTO | VAMA, ANALYT |
| AD15.947 | Reprezentarea evoluției prin grafice liniare | PARTIAL-AUTO | ANALYT |
| AD15.948 | Reprezentarea comparațiilor prin grafice cu bare | PARTIAL-AUTO | ANALYT |
| AD15.949 | Reprezentarea structurii prin grafice procentuale | PARTIAL-AUTO | ANALYT |
| AD15.950 | Reprezentarea distribuțiilor de valori | PARTIAL-AUTO | DELIV |
| AD15.951 | Reprezentarea variațiilor prin grafice adecvate | PARTIAL-AUTO | ANALYT |
| AD15.952 | Reprezentarea datelor geografice pe hartă | PARTIAL-AUTO | MAP, ANALYT |
| AD15.953 | Reprezentarea progresului ciclului prin countdown | MISSING-AUTO | doar context: LOT |
| AD15.954 | Reprezentarea gradului de îndeplinire a obiectivelor | MISSING-AUTO | – |
| AD15.955 | Reprezentarea gradului de utilizare a capacității | PARTIAL-AUTO | CAP |
| AD15.956 | Reprezentarea diferențelor dintre estimări și rezultate | MISSING-AUTO | – |
| AD15.957 | Reprezentarea separată a valorilor negative | MISSING-AUTO | – |
| AD15.958 | Reprezentarea distinctă a datelor estimate | MISSING-AUTO | – |
| AD15.959 | Reprezentarea distinctă a datelor incomplete | MISSING-AUTO | – |
| AD15.960 | Afișarea unităților de măsură | MISSING-AUTO | – |
| AD15.961 | Afișarea intervalului temporal | MISSING-AUTO | – |
| AD15.962 | Afișarea legendelor explicite | MISSING-AUTO | – |
| AD15.963 | Afișarea valorilor exacte la selectarea unui element | MISSING-AUTO | – |
| AD15.964 | Extinderea graficului pentru analiză detaliată | PARTIAL-AUTO | ANALYT |
| AD15.965 | Navigarea din grafic către datele sursă | PARTIAL-AUTO | ANALYT |
| AD15.966 | Selectarea seriilor afișate | MISSING-AUTO | – |
| AD15.967 | Compararea simultană a mai multor serii autorizate | PARTIAL-AUTO | DOC |
| AD15.968 | Adaptarea vizualizărilor la interfața mobilă | MISSING-AUTO | – |
| AD15.969 | Prevenirea scalelor grafice înșelătoare | PARTIAL-AUTO | ANALYT |
| AD15.970 | Prevenirea utilizării exclusiv a culorilor pentru indicarea statutului | MISSING-AUTO | – |
| AD15.971 | Raportul zilnic al rețelei | PARTIAL-AUTO | ANALYT |
| AD15.972 | Raportul săptămânal al rețelei | PARTIAL-AUTO | ANALYT |
| AD15.973 | Raportul lunar al rețelei | PARTIAL-AUTO | ANALYT |
| AD15.974 | Raportul anual al rețelei | PARTIAL-AUTO | ANALYT |
| AD15.975 | Raportul individual al gospodăriei | PARTIAL-AUTO | GOSP, ANALYT |
| AD15.976 | Raportul individual al țarcului | PARTIAL-AUTO | TARC, ANALYT |
| AD15.977 | Raportul complet al lotului de producție | PARTIAL-AUTO | LOT, ANALYT |
| AD15.978 | Raportul efectivelor active | PARTIAL-AUTO | LOT, ANALYT |
| AD15.979 | Raportul capacității disponibile | PARTIAL-AUTO | CAP, ANALYT |
| AD15.980 | Raportul producției realizate | PARTIAL-AUTO | ANALYT |
| AD15.981 | Raportul furajării și consumurilor | PARTIAL-AUTO | FEED, ANALYT |
| AD15.982 | Raportul mortalității | PARTIAL-AUTO | MORT, ANALYT |
| AD15.983 | Raportul activităților managerilor locali | PARTIAL-AUTO | MGR, ANALYT |
| AD15.984 | Raportul activităților managerilor zonali | PARTIAL-AUTO | MGR, ANALYT |
| AD15.985 | Raportul sarcinilor restante | PARTIAL-AUTO | TASK, ANALYT |
| AD15.986 | Raportul aprovizionărilor | PARTIAL-AUTO | SUPPLY, ANALYT |
| AD15.987 | Raportul furnizorilor | PARTIAL-AUTO | SUPPLY, ANALYT |
| AD15.988 | Raportul sacrificărilor | PARTIAL-AUTO | SLAUGHTER, ANALYT |
| AD15.989 | Raportul livrărilor directe | PARTIAL-AUTO | DELIV, ANALYT |
| AD15.990 | Raportul conformității sanitar-veterinare | PARTIAL-AUTO | VET, ANALYT |
| AD15.991 | Raportul incidentelor și intervențiilor | PARTIAL-AUTO | INC, ANALYT |
| AD15.992 | Raportul investițiilor aflate în implementare | PARTIAL-AUTO | INV, ANALYT |
| AD15.993 | Raportul infrastructurii și echipamentelor | PARTIAL-AUTO | EQUIP, ANALYT |
| AD15.994 | Raportul documentației obligatorii | PARTIAL-AUTO | DOC, ANALYT |
| AD15.995 | Raportul consolidat de performanță operațională | PARTIAL-AUTO | ANALYT |
| AD15.996 | Raportul economic per lot | PARTIAL-AUTO | LOT, ECON, ANALYT |
| AD15.997 | Raportul economic per gospodărie | PARTIAL-AUTO | GOSP, ECON, ANALYT |
| AD15.998 | Raportul economic per teritoriu | PARTIAL-AUTO | TERR, ECON, ANALYT |
| AD15.999 | Raportul economic per tip de exploatare | PARTIAL-AUTO | ECON, ANALYT |
| AD15.1000 | Raportul financiar consolidat al gospodăriilor | PARTIAL-AUTO | GOSP, ECON, ANALYT |
| AD15.1001 | Raportul financiar propriu al companiei | PARTIAL-AUTO | ECON, ANALYT |
| AD15.1002 | Raportul structurii costurilor de producție | PARTIAL-AUTO | ECON, ANALYT |
| AD15.1003 | Raportul costurilor per kilogram | PARTIAL-AUTO | PRICE, ECON, ANALYT |
| AD15.1004 | Raportul prețurilor finale per kilogram | PARTIAL-AUTO | PRICE, ANALYT |
| AD15.1005 | Raportul avansurilor clienților | PARTIAL-AUTO | ORD, PAY, ANALYT |
| AD15.1006 | Raportul regularizărilor comenzilor | PARTIAL-AUTO | PAY, ANALYT |
| AD15.1007 | Raportul remunerațiilor managerilor | PARTIAL-AUTO | MGR, ANALYT |
| AD15.1008 | Raportul serviciilor companiei | PARTIAL-AUTO | ANALYT |
| AD15.1009 | Raportul investițiilor finanțate | PARTIAL-AUTO | INV, ANALYT |
| AD15.1010 | Raportul rambursărilor investițiilor | PARTIAL-AUTO | INV, ANALYT |
| AD15.1011 | Raportul obligațiilor financiare restante | PARTIAL-AUTO | ECON, ANALYT |
| AD15.1012 | Raportul obligațiilor fiscale confirmate | PARTIAL-AUTO | ANALYT, LEGAL |
| AD15.1013 | Raportul profitului net al gospodăriilor | PARTIAL-AUTO | GOSP, ECON, ANALYT |
| AD15.1014 | Raportul fluxurilor de numerar | PARTIAL-AUTO | ANALYT |
| AD15.1015 | Raportul cererii comerciale | PARTIAL-AUTO | ORD, ANALYT |
| AD15.1016 | Raportul precomenzilor | PARTIAL-AUTO | ANALYT |
| AD15.1017 | Raportul comenzilor finalizate | PARTIAL-AUTO | ANALYT |
| AD15.1018 | Raportul clienților recurenți | PARTIAL-AUTO | ORD, ANALYT |
| AD15.1019 | Raportul reclamațiilor și compensațiilor | PARTIAL-AUTO | PAY, INC, ANALYT |
| AD15.1020 | Raportul diferențelor financiare nereconciliate | PARTIAL-AUTO | ECON, ANALYT |
| AD15.1021 | Raportul performanței economice sezoniere | PARTIAL-AUTO | ECON, ANALYT |
| AD15.1022 | Catalogul rapoartelor aprobat de Master | MISSING-AUTO | – |
| AD15.1023 | Selectarea tipului de raport existent | PARTIAL-AUTO | ANALYT |
| AD15.1024 | Selectarea perioadei raportului | PARTIAL-AUTO | ANALYT |
| AD15.1025 | Selectarea obiectelor incluse | MISSING-AUTO | – |
| AD15.1026 | Selectarea indicatorilor autorizați din catalog | PARTIAL-AUTO | DOC, ANALYT |
| AD15.1027 | Aplicarea filtrelor utilizatorului | PARTIAL-AUTO | USER, FILTER |
| AD15.1028 | Generarea raportului la cerere | PARTIAL-AUTO | ORD, ANALYT |
| AD15.1029 | Generarea periodică potrivit automatizărilor aprobate | PARTIAL-AUTO | TASK |
| AD15.1030 | Previzualizarea raportului | PARTIAL-AUTO | ANALYT |
| AD15.1031 | Verificarea completitudinii datelor | MISSING-AUTO | – |
| AD15.1032 | Marcarea raportului provizoriu | PARTIAL-AUTO | ANALYT |
| AD15.1033 | Marcarea raportului confirmat | PARTIAL-AUTO | ANALYT |
| AD15.1034 | Identificarea versiunii raportului | PARTIAL-AUTO | ANALYT |
| AD15.1035 | Înregistrarea datei generării | MISSING-AUTO | – |
| AD15.1036 | Înregistrarea surselor utilizate | MISSING-AUTO | – |
| AD15.1037 | Înregistrarea formulelor aplicate | MISSING-AUTO | – |
| AD15.1038 | Exportul raportului în PDF | PARTIAL-AUTO | ANALYT |
| AD15.1039 | Exportul datelor autorizate în CSV | PARTIAL-AUTO | DOC, GDPR |
| AD15.1040 | Exportul datelor autorizate în format tabelar | PARTIAL-AUTO | DOC, GDPR |
| AD15.1041 | Exportul graficelor autorizate | PARTIAL-AUTO | DOC, ANALYT |
| AD15.1042 | Distribuirea raportului către participanții autorizați | PARTIAL-AUTO | DOC, ANALYT |
| AD15.1043 | Verificarea destinatarilor prin VAMA | PARTIAL-AUTO | VAMA |
| AD15.1044 | Arhivarea raportului generat | PARTIAL-AUTO | DOC, ANALYT |
| AD15.1045 | Păstrarea versiunii istorice a raportului | PARTIAL-AUTO | ANALYT |
| AD15.1046 | Regenerarea autorizată din date actualizate | PARTIAL-AUTO | DOC |
| AD15.1047 | Identificarea diferențelor dintre versiunile raportului | PARTIAL-AUTO | ANALYT |
| AD15.1048 | Istoricul generării și distribuirii rapoartelor | MISSING-AUTO | – |
| AD15.1049 | Registrul indicatorilor autorizați pentru publicare | PARTIAL-AUTO | DOC, ANALYT |
| AD15.1050 | Numărul gospodăriilor participante publicabil | MISSING-AUTO | doar context: GOSP |
| AD15.1051 | Numărul gospodăriilor active publicabil | MISSING-AUTO | doar context: GOSP |
| AD15.1052 | Numărul puilor crescuți conform definiției aprobate | MISSING-AUTO | – |
| AD15.1053 | Cantitatea totală de carne produsă publicabilă | MISSING-AUTO | – |
| AD15.1054 | Cantitatea totală de carne livrată publicabilă | MISSING-AUTO | – |
| AD15.1055 | Numărul clienților conform definiției aprobate | MISSING-AUTO | doar context: ORD |
| AD15.1056 | Valoarea sumelor încasate de gospodării eligibilă pentru publicare | PARTIAL-AUTO | GOSP, GEO |
| AD15.1057 | Valoarea profitului net confirmat al gospodăriilor eligibilă pentru publicare | PARTIAL-AUTO | GOSP, ECON, GEO |
| AD15.1058 | Valoarea contribuțiilor confirmate către stat eligibilă pentru publicare | PARTIAL-AUTO | GEO |
| AD15.1059 | Valoarea investițiilor confirmate eligibilă pentru publicare | PARTIAL-AUTO | INV, GEO |
| AD15.1060 | Valoarea rambursărilor eligibilă pentru publicare | PARTIAL-AUTO | INV, GEO |
| AD15.1061 | Numărul participanților implicați conform definiției aprobate | MISSING-AUTO | – |
| AD15.1062 | Obiectivele publice aprobate ale proiectului | MISSING-AUTO | – |
| AD15.1063 | Progresul față de obiectivele publice | MISSING-AUTO | – |
| AD15.1064 | Evoluția istorică a indicatorilor publicabili | PARTIAL-AUTO | ANALYT |
| AD15.1065 | Distribuția geografică autorizată a gospodăriilor | PARTIAL-AUTO | GOSP, DELIV, DOC, MAP, ANALYT |
| AD15.1066 | Previzualizarea paginii publice de transparență | MISSING-AUTO | – |
| AD15.1067 | Verificarea agregării și anonimizării necesare | MISSING-AUTO | – |
| AD15.1068 | Prevenirea publicării identității clienților | PARTIAL-AUTO | ORD, USER |
| AD15.1069 | Prevenirea publicării datelor bancare | MISSING-AUTO | – |
| AD15.1070 | Prevenirea publicării contabilității proprii confidențiale a companiei | PARTIAL-AUTO | GDPR, LEGAL |
| AD15.1071 | Prevenirea publicării estimărilor drept rezultate confirmate | MISSING-AUTO | – |
| AD15.1072 | Verificarea datei ultimei actualizări publice | MISSING-AUTO | – |
| AD15.1073 | Utilizarea fluxului de publicare aprobat | MISSING-AUTO | – |
| AD15.1074 | Istoricul valorilor publicate | MISSING-AUTO | – |
| AD15.1075 | Trasabilitatea aprobărilor de publicare | PARTIAL-AUTO | TRACE, TASK |
| AD15.1076 | Interogarea indicatorilor autorizați | PARTIAL-AUTO | DOC, ANALYT |
| AD15.1077 | Explicarea formulelor aprobate | MISSING-AUTO | – |
| AD15.1078 | Explicarea unităților de măsură | MISSING-AUTO | – |
| AD15.1079 | Explicarea diferențelor între perioade | MISSING-AUTO | – |
| AD15.1080 | Explicarea diferențelor între gospodării | MISSING-AUTO | doar context: GOSP |
| AD15.1081 | Explicarea diferențelor între loturi | MISSING-AUTO | doar context: LOT |
| AD15.1082 | Explicarea diferențelor între teritorii | MISSING-AUTO | doar context: TERR |
| AD15.1083 | Explicarea variațiilor de cost documentate | PARTIAL-AUTO | ECON, DOC |
| AD15.1084 | Explicarea variațiilor de producție documentate | PARTIAL-AUTO | DOC |
| AD15.1085 | Identificarea indicatorilor cu abateri | PARTIAL-AUTO | INC, ANALYT |
| AD15.1086 | Identificarea datelor insuficiente | MISSING-AUTO | – |
| AD15.1087 | Identificarea contradicțiilor între surse | MISSING-AUTO | – |
| AD15.1088 | Generarea rezumatelor zilnice | PARTIAL-AUTO | NOTIF |
| AD15.1089 | Generarea rezumatelor săptămânale | PARTIAL-AUTO | NOTIF |
| AD15.1090 | Generarea rezumatelor lunare | PARTIAL-AUTO | NOTIF |
| AD15.1091 | Pregătirea comparațiilor solicitate de Admin | MISSING-AUTO | – |
| AD15.1092 | Pregătirea rapoartelor analitice autorizate | PARTIAL-AUTO | DOC |
| AD15.1093 | Propunerea verificărilor operaționale | MISSING-AUTO | – |
| AD15.1094 | Identificarea factorilor posibili fără prezentarea lor drept cauze confirmate | MISSING-AUTO | – |
| AD15.1095 | Indicarea sursei fiecărei valori relevante | MISSING-AUTO | – |
| AD15.1096 | Indicarea versiunii formulei utilizate | MISSING-AUTO | – |
| AD15.1097 | Separarea concluziilor AI de datele confirmate | MISSING | Nu există asistent / agent AI în cod. |
| AD15.1098 | Interzicerea inventării datelor lipsă | MISSING-AUTO | – |
| AD15.1099 | Interzicerea modificării formulelor Master | MISSING-AUTO | – |
| AD15.1100 | Interzicerea prezentării prognozelor ca rezultate garantate | MISSING-AUTO | există în alt panou: SIM |
| AD15.1101 | Verificarea permisiunilor prin VAMA | PARTIAL-AUTO | VAMA |
| AD15.1102 | Jurnalul interogărilor analitice relevante | PARTIAL-AUTO | LOG |
| AD15.1103 | Transmiterea datelor istorice autorizate către Master | PARTIAL-AUTO | DOC |
| AD15.1104 | Transmiterea costurilor reale confirmate | MISSING-AUTO | doar context: ECON |
| AD15.1105 | Transmiterea datelor de consum | MISSING-AUTO | – |
| AD15.1106 | Transmiterea datelor de mortalitate | PARTIAL-AUTO | MORT |
| AD15.1107 | Transmiterea greutăților măsurate | PARTIAL-AUTO | WEIGH |
| AD15.1108 | Transmiterea producției reale | MISSING-AUTO | – |
| AD15.1109 | Transmiterea cererii comerciale istorice | MISSING-AUTO | doar context: ORD |
| AD15.1110 | Transmiterea datelor investiționale confirmate | PARTIAL-AUTO | INV |
| AD15.1111 | Transmiterea datelor logistice confirmate | MISSING-AUTO | – |
| AD15.1112 | Transmiterea indicatorilor de performanță | PARTIAL-AUTO | ANALYT |
| AD15.1113 | Consultarea parametrilor de referință publicați de Master | MISSING-AUTO | – |
| AD15.1114 | Consultarea scenariilor aprobate pentru utilizare operațională | MISSING-AUTO | există în alt panou: SIM |
| AD15.1115 | Comparația rezultatelor reale cu simulările aprobate | MISSING-AUTO | există în alt panou: SIM |
| AD15.1116 | Identificarea diferențelor dintre ipoteze și realitate | MISSING-AUTO | – |
| AD15.1117 | Transmiterea propunerilor de recalibrare | MISSING-AUTO | – |
| AD15.1118 | Separarea calculelor operaționale de simulările strategice | MISSING-AUTO | există în alt panou: SIM |
| AD15.1119 | Interzicerea modificării parametrilor strategici de către Admin | MISSING-AUTO | – |
| AD15.1120 | Interzicerea activării scenariilor noi fără autorizația Masterului | PARTIAL-AUTO | DOC |
| AD15.1121 | Trasabilitatea versiunilor de referință utilizate | PARTIAL-AUTO | TRACE |
| AD15.1122 | Verificarea accesului la fiecare indicator | PARTIAL-AUTO | ANALYT |
| AD15.1123 | Verificarea accesului la datele sale sursă | MISSING-AUTO | – |
| AD15.1124 | Verificarea dreptului de comparare | MISSING-AUTO | – |
| AD15.1125 | Verificarea dreptului de generare a rapoartelor | MISSING-AUTO | – |
| AD15.1126 | Verificarea dreptului de export | MISSING-AUTO | – |
| AD15.1127 | Verificarea dreptului de distribuire | MISSING-AUTO | – |
| AD15.1128 | Verificarea dreptului de publicare | MISSING-AUTO | – |
| AD15.1129 | Limitarea rezultatelor pe teritorii conform rolului | MISSING-AUTO | doar context: TERR |
| AD15.1130 | Limitarea rezultatelor individuale pentru rolurile aplicabile | PARTIAL-AUTO | USER |
| AD15.1131 | Protejarea indicatorilor financiari sensibili | PARTIAL-AUTO | ECON, ANALYT |
| AD15.1132 | Protejarea datelor personale din rapoarte | PARTIAL-AUTO | GDPR |
| AD15.1133 | Prevenirea deducerii datelor neautorizate prin filtre sau agregări | PARTIAL-AUTO | DOC, FILTER |
| AD15.1134 | Interzicerea modificării formulelor aprobate de către Admin | MISSING-AUTO | – |
| AD15.1135 | Interzicerea creării indicatorilor structurali noi de business de către Admin | PARTIAL-AUTO | ANALYT |
| AD15.1136 | Jurnalul generării rapoartelor | PARTIAL-AUTO | LOG |
| AD15.1137 | Jurnalul exporturilor | PARTIAL-AUTO | LOG |
| AD15.1138 | Jurnalul distribuirilor | PARTIAL-AUTO | LOG |
| AD15.1139 | Jurnalul publicărilor | PARTIAL-AUTO | LOG |
| AD15.1140 | Jurnalul consultării datelor sensibile | PARTIAL-AUTO | LOG |
| AD15.1141 | Jurnalul verificărilor de integritate | PARTIAL-AUTO | LOG |
| AD15.1142 | Jurnalul corecțiilor autorizate în modulele sursă | PARTIAL-AUTO | LOG, DOC |
| AD15.1143 | Identificarea utilizatorului responsabil | PARTIAL-AUTO | USER |
| AD15.1144 | Înregistrarea datei și orei operațiunii | MISSING-AUTO | – |
| AD15.1145 | Trasabilitatea formulelor utilizate | PARTIAL-AUTO | TRACE |
| AD15.1146 | Trasabilitatea versiunilor datelor folosite | PARTIAL-AUTO | TRACE |
| AD15.1147 | Protejarea jurnalelor împotriva modificării neautorizate | PARTIAL-AUTO | LOG, DOC |
| AD15.1148 | Exportul raportului de audit analitic | PARTIAL-AUTO | AUDIT, ANALYT |
| AD15.1149 | Exportul raportului consolidat AD15 | PARTIAL-AUTO | ANALYT |
