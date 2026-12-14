# AD16 — matricea de reconciliere (Admin, pre-clasificare 14.12.2026)

Generat de `scripts/docs/reconciliere.mjs` din `../admin-inventory/AD16.md` (594 funcționalități, text original). Suprafața evaluată: **Admin** — contează doar componentele disponibile acestui rol. Codurile din coloana „Componente” sunt în `CATALOG.md`. `PARTIAL-AUTO` = o componentă atinge funcționalitatea, nu că o acoperă integral.

| Status | Număr |
|---|---:|
| PARTIAL-AUTO (atinsă în cod) | 341 (57%) |
| MISSING-AUTO | 251 |
| MISSING (confirmat) | 2 |
| **Total** | **594** |

## Pe secțiuni

| Secțiune | Funcționalități | Atinse în cod |
|---|---:|---:|
| Panoul central de securitate | 18 | 16 (89%) |
| Identitatea utilizatorilor | 20 | 9 (45%) |
| Activarea conturilor | 17 | 8 (47%) |
| Rolurile existente | 17 | 12 (71%) |
| Controlul VAMA | 24 | 6 (25%) |
| Cartonașele informaționale ICA | 18 | 9 (50%) |
| Contextul individual al utilizatorului | 17 | 9 (53%) |
| Autentificare | 17 | 12 (71%) |
| Sesiuni și dispozitive | 18 | 14 (78%) |
| Accesul clientului | 16 | 8 (50%) |
| Accesul curierului | 20 | 10 (50%) |
| Accesul gospodarului | 17 | 11 (65%) |
| Accesul managerilor locali | 16 | 9 (56%) |
| Accesul managerilor zonali | 15 | 8 (53%) |
| Accesul specialiștilor și colaboratorilor | 16 | 13 (81%) |
| Autoritatea Adminului | 18 | 10 (56%) |
| Solicitările și aprobările de acces | 18 | 6 (33%) |
| Suspendarea și încetarea accesului | 18 | 13 (72%) |
| Protecția documentelor și dovezilor | 18 | 11 (61%) |
| Protecția operațiunilor financiare | 18 | 10 (56%) |
| Securitatea codurilor QR și PIN | 16 | 9 (56%) |
| Protecția datelor personale | 17 | 8 (47%) |
| Localizare și confidențialitate | 14 | 12 (86%) |
| Incidente de securitate | 21 | 15 (71%) |
| Detecția anomaliilor | 16 | 6 (38%) |
| Auditul operațional | 21 | 9 (43%) |
| Intervenții și corecții | 16 | 8 (50%) |
| Interfețele mobile și desktop | 15 | 6 (40%) |
| Integrări și acces tehnic | 16 | 5 (31%) |
| Asistenții AI și controlul accesului | 20 | 12 (60%) |
| Separarea mediilor DEMO și PRODUCTION | 14 | 7 (50%) |
| Notificări și escaladări | 16 | 14 (88%) |
| Rapoarte și indicatori | 18 | 13 (72%) |
| Exporturi și trasabilitate | 18 | 13 (72%) |

## Funcționalități

| ID | Funcționalitate | Status | Componente / motiv |
|---|---|---|---|
| AD16.001 | Registrul central al utilizatorilor | PARTIAL-AUTO | USER |
| AD16.002 | Numărul conturilor înregistrate | PARTIAL-AUTO | USER |
| AD16.003 | Numărul conturilor active | PARTIAL-AUTO | USER |
| AD16.004 | Numărul conturilor inactive | PARTIAL-AUTO | USER |
| AD16.005 | Numărul conturilor suspendate | PARTIAL-AUTO | USER |
| AD16.006 | Numărul conturilor arhivate | PARTIAL-AUTO | DOC, USER |
| AD16.007 | Numărul sesiunilor active | PARTIAL-AUTO | USER |
| AD16.008 | Numărul autentificărilor reușite | PARTIAL-AUTO | USER |
| AD16.009 | Numărul autentificărilor respinse | PARTIAL-AUTO | USER |
| AD16.010 | Distribuția utilizatorilor pe roluri | PARTIAL-AUTO | DELIV, USER |
| AD16.011 | Distribuția utilizatorilor pe teritorii | PARTIAL-AUTO | TERR, DELIV, USER |
| AD16.012 | Incidentele de securitate active | PARTIAL-AUTO | INC |
| AD16.013 | Alertele privind accesul neautorizat | PARTIAL-AUTO | DOC, NOTIF |
| AD16.014 | Solicitările de acces restante | MISSING-AUTO | – |
| AD16.015 | Evenimentele critice recente | MISSING-AUTO | – |
| AD16.016 | Starea operațională VAMA | PARTIAL-AUTO | VAMA |
| AD16.017 | Navigarea către dosarul incidentului | PARTIAL-AUTO | INC, DOC |
| AD16.018 | Filtrarea indicatorilor pe perioade | PARTIAL-AUTO | ANALYT, FILTER |
| AD16.019 | Identificatorul unic al utilizatorului | PARTIAL-AUTO | USER |
| AD16.020 | Profilul individual | MISSING-AUTO | – |
| AD16.021 | Datele de identificare | MISSING-AUTO | – |
| AD16.022 | Datele de contact | MISSING-AUTO | – |
| AD16.023 | Limba preferată | MISSING-AUTO | – |
| AD16.024 | Statutul verificării identității | PARTIAL-AUTO | USER |
| AD16.025 | Rolul principal aprobat | PARTIAL-AUTO | USER |
| AD16.026 | Rolurile suplimentare autorizate | PARTIAL-AUTO | DOC, USER |
| AD16.027 | Apartenența teritorială | MISSING-AUTO | doar context: TERR |
| AD16.028 | Gospodăriile asociate | MISSING-AUTO | doar context: GOSP |
| AD16.029 | Entitățile contractuale asociate | PARTIAL-AUTO | CONTR |
| AD16.030 | Documentele justificative | PARTIAL-AUTO | DOC |
| AD16.031 | Data creării contului | MISSING-AUTO | – |
| AD16.032 | Data activării contului | MISSING-AUTO | – |
| AD16.033 | Data ultimei autentificări | PARTIAL-AUTO | USER |
| AD16.034 | Statutul operațional | MISSING-AUTO | – |
| AD16.035 | Istoricul profilului | MISSING-AUTO | – |
| AD16.036 | Identificarea profilurilor duplicate | MISSING-AUTO | – |
| AD16.037 | Reconcilierea identității între interfețe | PARTIAL-AUTO | USER |
| AD16.038 | Dosarul individual al utilizatorului | PARTIAL-AUTO | DOC, USER |
| AD16.039 | Registrul solicitărilor de activare | MISSING-AUTO | – |
| AD16.040 | Identificarea solicitantului | MISSING-AUTO | – |
| AD16.041 | Verificarea rolului aprobat | MISSING-AUTO | – |
| AD16.042 | Verificarea documentației obligatorii | PARTIAL-AUTO | DOC |
| AD16.043 | Verificarea contractului aplicabil | PARTIAL-AUTO | CONTR |
| AD16.044 | Verificarea condițiilor de eligibilitate | PARTIAL-AUTO | GEO |
| AD16.045 | Verificarea identității | PARTIAL-AUTO | USER |
| AD16.046 | Verificarea datelor de contact | MISSING-AUTO | – |
| AD16.047 | Confirmarea responsabilului operațional | MISSING-AUTO | – |
| AD16.048 | Activarea contului în limitele mandatului | PARTIAL-AUTO | CONTR |
| AD16.049 | Respingerea motivată a activării | MISSING-AUTO | – |
| AD16.050 | Solicitarea completării documentelor | PARTIAL-AUTO | MORT, DOC |
| AD16.051 | Transmiterea invitației de activare | MISSING-AUTO | – |
| AD16.052 | Expirarea invitațiilor neutilizate | PARTIAL-AUTO | DOC |
| AD16.053 | Retransmiterea autorizată a invitației | PARTIAL-AUTO | DOC |
| AD16.054 | Confirmarea activării individuale | MISSING-AUTO | – |
| AD16.055 | Istoricul activărilor | MISSING-AUTO | – |
| AD16.056 | Registrul rolurilor aprobate de Master | PARTIAL-AUTO | USER |
| AD16.057 | Identificatorul fiecărui rol | PARTIAL-AUTO | USER |
| AD16.058 | Descrierea responsabilităților rolului | MISSING-AUTO | – |
| AD16.059 | Vizualizarea permisiunilor rolului | PARTIAL-AUTO | VAMA |
| AD16.060 | Vizualizarea versiunii rolului | MISSING-AUTO | – |
| AD16.061 | Identificarea utilizatorilor asociați | PARTIAL-AUTO | USER |
| AD16.062 | Identificarea interfețelor disponibile | MISSING-AUTO | – |
| AD16.063 | Identificarea incompatibilităților între roluri | PARTIAL-AUTO | USER |
| AD16.064 | Atribuirea rolurilor existente în limitele mandatului | PARTIAL-AUTO | CONTR, USER |
| AD16.065 | Retragerea rolurilor conform procedurii | PARTIAL-AUTO | USER |
| AD16.066 | Verificarea cumulului autorizat de roluri | PARTIAL-AUTO | DOC, USER |
| AD16.067 | Selectarea contextului rolului activ | MISSING-AUTO | – |
| AD16.068 | Separarea contextelor aceluiași utilizator | PARTIAL-AUTO | USER |
| AD16.069 | Istoricul atribuirii rolurilor | PARTIAL-AUTO | USER |
| AD16.070 | Transmiterea propunerilor structurale către Master | MISSING-AUTO | – |
| AD16.071 | Interzicerea creării rolurilor noi de către Admin | PARTIAL-AUTO | USER |
| AD16.072 | Interzicerea extinderii autonome a permisiunilor | PARTIAL-AUTO | VAMA |
| AD16.073 | Verificarea identității solicitantului | PARTIAL-AUTO | USER |
| AD16.074 | Verificarea rolului activ | MISSING-AUTO | – |
| AD16.075 | Verificarea dreptului de citire | MISSING-AUTO | – |
| AD16.076 | Verificarea dreptului de creare | MISSING-AUTO | – |
| AD16.077 | Verificarea dreptului de modificare | MISSING-AUTO | – |
| AD16.078 | Verificarea dreptului de confirmare | MISSING-AUTO | – |
| AD16.079 | Verificarea dreptului de verificare | MISSING-AUTO | – |
| AD16.080 | Verificarea dreptului de aprobare | PARTIAL-AUTO | TASK |
| AD16.081 | Verificarea dreptului de repartizare | PARTIAL-AUTO | ALLOC |
| AD16.082 | Verificarea dreptului de export | MISSING-AUTO | – |
| AD16.083 | Verificarea dreptului de descărcare | MISSING-AUTO | – |
| AD16.084 | Verificarea dreptului de publicare | MISSING-AUTO | – |
| AD16.085 | Verificarea apartenenței teritoriale | MISSING-AUTO | doar context: TERR |
| AD16.086 | Verificarea apartenenței gospodăriei | MISSING-AUTO | doar context: GOSP |
| AD16.087 | Verificarea responsabilității asupra lotului | MISSING-AUTO | doar context: LOT |
| AD16.088 | Verificarea proprietarului comenzii | MISSING-AUTO | – |
| AD16.089 | Verificarea titularului documentului | PARTIAL-AUTO | DOC |
| AD16.090 | Verificarea mandatului financiar | PARTIAL-AUTO | CONTR, ECON |
| AD16.091 | Verificarea restricțiilor active | MISSING-AUTO | – |
| AD16.092 | Verificarea valabilității autorizării | MISSING-AUTO | – |
| AD16.093 | Verificarea versiunii matricei de acces | MISSING-AUTO | – |
| AD16.094 | Respingerea accesului în lipsa autorizării | MISSING-AUTO | – |
| AD16.095 | Înregistrarea motivului respingerii | MISSING-AUTO | – |
| AD16.096 | Jurnalul deciziilor VAMA | PARTIAL-AUTO | LOG, VAMA |
| AD16.097 | Registrul cartonașelor existente | PARTIAL-AUTO | VAMA |
| AD16.098 | Identificatorul unic al cartonașului | PARTIAL-AUTO | VAMA |
| AD16.099 | Categoria informațională | MISSING-AUTO | – |
| AD16.100 | Sursa informației | MISSING-AUTO | – |
| AD16.101 | Entitatea proprietară | MISSING-AUTO | – |
| AD16.102 | Relațiile cu celelalte obiecte ICA | PARTIAL-AUTO | VAMA |
| AD16.103 | Rolurile autorizate | PARTIAL-AUTO | DOC, USER |
| AD16.104 | Operațiunile autorizate | PARTIAL-AUTO | DOC |
| AD16.105 | Câmpurile accesibile utilizatorului | PARTIAL-AUTO | USER |
| AD16.106 | Câmpurile sensibile restricționate | MISSING-AUTO | – |
| AD16.107 | Vizualizarea conexiunilor aprobate | MISSING-AUTO | – |
| AD16.108 | Verificarea accesului la fiecare obiect | MISSING-AUTO | – |
| AD16.109 | Verificarea accesului la fiecare câmp sensibil | MISSING-AUTO | – |
| AD16.110 | Prevenirea accesului prin identificatori modificați | MISSING-AUTO | – |
| AD16.111 | Prevenirea accesului direct neautorizat la baza de date | PARTIAL-AUTO | DOC, TECH |
| AD16.112 | Utilizarea sursei unice de informații | MISSING-AUTO | – |
| AD16.113 | Istoricul accesărilor cartonașelor | PARTIAL-AUTO | VAMA |
| AD16.114 | Escaladarea necesarului de cartonașe noi către Master | PARTIAL-AUTO | INC, VAMA |
| AD16.115 | Identificarea camerei informaționale individuale | MISSING-AUTO | – |
| AD16.116 | Obiectele ICA accesibile utilizatorului | PARTIAL-AUTO | USER, VAMA |
| AD16.117 | Interfețele desktop autorizate | PARTIAL-AUTO | DOC |
| AD16.118 | Interfețele mobile autorizate | PARTIAL-AUTO | DOC |
| AD16.119 | Funcționalitățile disponibile utilizatorului | PARTIAL-AUTO | USER |
| AD16.120 | Legăturile cu responsabilitățile active | MISSING-AUTO | – |
| AD16.121 | Gospodăriile vizibile managerului local | MISSING-AUTO | doar context: GOSP, MGR |
| AD16.122 | Managerii vizibili managerului zonal | MISSING-AUTO | doar context: MGR |
| AD16.123 | Loturile vizibile gospodarului | MISSING-AUTO | doar context: GOSP, LOT |
| AD16.124 | Comenzile proprii vizibile clientului | MISSING-AUTO | doar context: ORD |
| AD16.125 | Misiunile atribuite vizibile curierului | PARTIAL-AUTO | DELIV |
| AD16.126 | Investițiile proprii vizibile investitorului | PARTIAL-AUTO | INV |
| AD16.127 | Prevenirea amestecării contextelor | MISSING-AUTO | – |
| AD16.128 | Actualizarea contextului după schimbarea responsabilității | MISSING-AUTO | – |
| AD16.129 | Revocarea accesului la obiectele realocate | PARTIAL-AUTO | ALLOC |
| AD16.130 | Previzualizarea autorizată a contextului unui rol | PARTIAL-AUTO | DOC, USER |
| AD16.131 | Verificarea permisiunilor efective | PARTIAL-AUTO | LOT, VAMA |
| AD16.132 | Autentificarea prin metodele aprobate | PARTIAL-AUTO | USER |
| AD16.133 | Verificarea datelor de autentificare | PARTIAL-AUTO | USER |
| AD16.134 | Verificarea statutului contului | MISSING-AUTO | – |
| AD16.135 | Verificarea autentificării suplimentare unde este configurată | PARTIAL-AUTO | USER |
| AD16.136 | Registrul autentificărilor | PARTIAL-AUTO | USER |
| AD16.137 | Autentificările reușite | PARTIAL-AUTO | USER |
| AD16.138 | Autentificările eșuate | PARTIAL-AUTO | USER |
| AD16.139 | Identificarea tentativelor repetitive | MISSING-AUTO | – |
| AD16.140 | Limitarea tentativelor conform politicii Master | MISSING-AUTO | – |
| AD16.141 | Blocarea temporară conform politicii aprobate | MISSING-AUTO | – |
| AD16.142 | Verificarea solicitărilor de recuperare | PARTIAL-AUTO | BACKUP |
| AD16.143 | Resetarea securizată a parolei | PARTIAL-AUTO | USER |
| AD16.144 | Invalidarea credențialelor compromise | MISSING-AUTO | – |
| AD16.145 | Notificarea evenimentelor de autentificare relevante | PARTIAL-AUTO | NOTIF, USER |
| AD16.146 | Protejarea secretelor de autentificare împotriva afișării | PARTIAL-AUTO | USER |
| AD16.147 | Interzicerea vizualizării parolelor de către Admin | PARTIAL-AUTO | USER |
| AD16.148 | Istoricul evenimentelor de autentificare | PARTIAL-AUTO | USER |
| AD16.149 | Registrul sesiunilor active | PARTIAL-AUTO | USER |
| AD16.150 | Identificatorul sesiunii | PARTIAL-AUTO | USER |
| AD16.151 | Utilizatorul asociat | PARTIAL-AUTO | USER |
| AD16.152 | Rolul utilizat în sesiune | PARTIAL-AUTO | USER |
| AD16.153 | Data începerii sesiunii | PARTIAL-AUTO | USER |
| AD16.154 | Data ultimei activități | MISSING-AUTO | – |
| AD16.155 | Tipul dispozitivului disponibil | MISSING-AUTO | – |
| AD16.156 | Tipul interfeței utilizate | MISSING-AUTO | – |
| AD16.157 | Metadatele de conectare autorizate | PARTIAL-AUTO | DOC |
| AD16.158 | Identificarea sesiunilor expirate | PARTIAL-AUTO | DOC, USER |
| AD16.159 | Închiderea sesiunilor expirate | PARTIAL-AUTO | DOC, USER |
| AD16.160 | Revocarea autorizată a unei sesiuni | PARTIAL-AUTO | DOC, USER |
| AD16.161 | Revocarea tuturor sesiunilor unui cont | PARTIAL-AUTO | USER |
| AD16.162 | Identificarea schimbărilor relevante de context | MISSING-AUTO | – |
| AD16.163 | Verificarea accesului după schimbarea permisiunilor | PARTIAL-AUTO | VAMA |
| AD16.164 | Prevenirea reutilizării sesiunilor revocate | PARTIAL-AUTO | USER |
| AD16.165 | Notificarea utilizatorului conform procedurii | PARTIAL-AUTO | NOTIF, USER |
| AD16.166 | Istoricul sesiunilor | PARTIAL-AUTO | USER |
| AD16.167 | Asocierea identității clientului cu propria comandă | PARTIAL-AUTO | ORD, USER |
| AD16.168 | Identificarea numărului comenzii | MISSING-AUTO | – |
| AD16.169 | Verificarea cheii de acces | MISSING-AUTO | – |
| AD16.170 | Statutul activării accesului după plata precomenzii | PARTIAL-AUTO | PAY |
| AD16.171 | Verificarea dreptului de vizualizare a comenzii | MISSING-AUTO | – |
| AD16.172 | Accesul la progresul ciclului de 60 de zile | MISSING-AUTO | doar context: LOT |
| AD16.173 | Accesul la dovezile autorizate pentru client | PARTIAL-AUTO | ORD, DOC |
| AD16.174 | Accesul la documentele proprii | PARTIAL-AUTO | DOC |
| AD16.175 | Accesul la situația financiară proprie | MISSING-AUTO | doar context: ECON |
| AD16.176 | Accesul la informațiile logistice autorizate | PARTIAL-AUTO | DOC |
| AD16.177 | Verificarea solicitărilor de recuperare a accesului | PARTIAL-AUTO | BACKUP |
| AD16.178 | Resetarea securizată a cheii | MISSING-AUTO | – |
| AD16.179 | Prevenirea enumerării comenzilor altor clienți | MISSING-AUTO | doar context: ORD |
| AD16.180 | Prevenirea accesului la datele bancare ale gospodăriei | PARTIAL-AUTO | GOSP, IBAN |
| AD16.181 | Prevenirea accesului la informațiile interne nepublicabile | MISSING-AUTO | – |
| AD16.182 | Jurnalul accesului clientului | PARTIAL-AUTO | LOG, ORD |
| AD16.183 | Identificarea misiunii logistice atribuite | MISSING-AUTO | – |
| AD16.184 | Accesul exclusiv prin browser când este aplicabil | MISSING-AUTO | – |
| AD16.185 | Validarea codului QR de acces | PARTIAL-AUTO | QR |
| AD16.186 | Validarea PIN-ului | PARTIAL-AUTO | QR |
| AD16.187 | Limitarea accesului la durata misiunii | MISSING-AUTO | – |
| AD16.188 | Verificarea statutului misiunii | MISSING-AUTO | – |
| AD16.189 | Accesul la comenzile atribuite | MISSING-AUTO | – |
| AD16.190 | Accesul la punctele de ridicare | MISSING-AUTO | – |
| AD16.191 | Accesul la punctele de predare | PARTIAL-AUTO | DELIV |
| AD16.192 | Accesul la datele de contact strict necesare | MISSING-AUTO | – |
| AD16.193 | Accesul la instrucțiunile misiunii | MISSING-AUTO | – |
| AD16.194 | Confirmarea autorizată a ridicării | PARTIAL-AUTO | DOC |
| AD16.195 | Confirmarea autorizată a predării | PARTIAL-AUTO | DELIV, DOC |
| AD16.196 | Încărcarea dovezilor fotografice | PARTIAL-AUTO | LOG, ANALYT |
| AD16.197 | Înregistrarea temperaturilor aplicabile | PARTIAL-AUTO | COLD |
| AD16.198 | Înregistrarea localizării evenimentelor autorizate | PARTIAL-AUTO | COLD, DOC |
| AD16.199 | Revocarea accesului după finalizarea misiunii | MISSING-AUTO | – |
| AD16.200 | Revocarea accesului după realocarea misiunii | PARTIAL-AUTO | ALLOC |
| AD16.201 | Prevenirea accesului la datele financiare neesențiale | MISSING-AUTO | doar context: ECON |
| AD16.202 | Auditul accesului curierului | PARTIAL-AUTO | DELIV, AUDIT |
| AD16.203 | Identificarea gospodăriei proprii | MISSING-AUTO | doar context: GOSP |
| AD16.204 | Accesul la țarcurile proprii | PARTIAL-AUTO | TARC |
| AD16.205 | Accesul la loturile proprii | MISSING-AUTO | doar context: LOT |
| AD16.206 | Accesul la sarcinile proprii | PARTIAL-AUTO | TASK |
| AD16.207 | Accesul la jurnalele proprii | PARTIAL-AUTO | LOG |
| AD16.208 | Accesul la aprovizionarea proprie | PARTIAL-AUTO | SUPPLY |
| AD16.209 | Accesul la stocurile proprii | PARTIAL-AUTO | STOCK |
| AD16.210 | Accesul la documentele proprii | PARTIAL-AUTO | DOC |
| AD16.211 | Accesul la investițiile proprii | PARTIAL-AUTO | INV |
| AD16.212 | Accesul la situația financiară proprie | MISSING-AUTO | doar context: ECON |
| AD16.213 | Accesul la obligațiile contractuale proprii | PARTIAL-AUTO | CONTR |
| AD16.214 | Accesul la investitorii asociați conform permisiunilor | PARTIAL-AUTO | INV, VAMA |
| AD16.215 | Accesul la comenzile aferente producției proprii | MISSING-AUTO | – |
| AD16.216 | Confirmarea operațiunilor autorizate | PARTIAL-AUTO | DOC |
| AD16.217 | Prevenirea accesului la gospodăriile neasociate | MISSING-AUTO | doar context: GOSP |
| AD16.218 | Prevenirea modificării referințelor Master | MISSING-AUTO | – |
| AD16.219 | Auditul accesului gospodarului | PARTIAL-AUTO | GOSP, AUDIT |
| AD16.220 | Verificarea statutului managerului | MISSING-AUTO | doar context: MGR |
| AD16.221 | Verificarea teritoriului atribuit | MISSING-AUTO | doar context: TERR |
| AD16.222 | Accesul la gospodăriile repartizate | PARTIAL-AUTO | GOSP, ALLOC |
| AD16.223 | Accesul la dosarele de înrolare repartizate | PARTIAL-AUTO | ENROL, ALLOC, DOC |
| AD16.224 | Accesul la măsurătorile din teren | MISSING-AUTO | – |
| AD16.225 | Accesul la loturile gestionate | MISSING-AUTO | doar context: LOT |
| AD16.226 | Accesul la sarcinile gospodarilor repartizați | PARTIAL-AUTO | GOSP, ALLOC, TASK |
| AD16.227 | Accesul la jurnalele operaționale | PARTIAL-AUTO | LOG |
| AD16.228 | Accesul la dovezile necesare verificărilor | MISSING-AUTO | – |
| AD16.229 | Accesul la incidentele din responsabilitate | PARTIAL-AUTO | INC |
| AD16.230 | Accesul la calendarul operațional | MISSING-AUTO | – |
| AD16.231 | Accesul la documentele autorizate | PARTIAL-AUTO | DOC |
| AD16.232 | Accesul la remunerația proprie | MISSING-AUTO | – |
| AD16.233 | Realocarea accesului odată cu responsabilitatea | PARTIAL-AUTO | ALLOC |
| AD16.234 | Prevenirea accesului extraterritorial neautorizat | PARTIAL-AUTO | DOC |
| AD16.235 | Auditul acțiunilor managerului local | PARTIAL-AUTO | MGR, AUDIT |
| AD16.236 | Verificarea statutului managerului zonal | MISSING-AUTO | doar context: MGR |
| AD16.237 | Verificarea zonei repartizate | PARTIAL-AUTO | TERR, ALLOC |
| AD16.238 | Accesul la managerii locali subordonați | MISSING-AUTO | doar context: MGR |
| AD16.239 | Accesul la gospodăriile din zonă | MISSING-AUTO | doar context: GOSP, TERR |
| AD16.240 | Accesul la indicatorii zonei | PARTIAL-AUTO | TERR, ANALYT |
| AD16.241 | Accesul la dosarele operaționale autorizate | PARTIAL-AUTO | DOC |
| AD16.242 | Accesul la incidentele escaladate | PARTIAL-AUTO | INC |
| AD16.243 | Accesul la verificările independente | MISSING-AUTO | – |
| AD16.244 | Accesul la controalele inopinate | MISSING-AUTO | – |
| AD16.245 | Accesul la neconformitățile zonei | PARTIAL-AUTO | TERR, INC |
| AD16.246 | Accesul la repartizările teritoriale existente | PARTIAL-AUTO | TERR, ALLOC |
| AD16.247 | Accesul la remunerația proprie | MISSING-AUTO | – |
| AD16.248 | Verificarea dreptului de realocare autorizată | PARTIAL-AUTO | ALLOC, DOC |
| AD16.249 | Prevenirea accesului în zone neatribuite | MISSING-AUTO | doar context: TERR |
| AD16.250 | Auditul acțiunilor managerului zonal | PARTIAL-AUTO | MGR, AUDIT |
| AD16.251 | Identificarea specialistului autorizat | PARTIAL-AUTO | DOC |
| AD16.252 | Verificarea documentelor profesionale | PARTIAL-AUTO | DOC |
| AD16.253 | Verificarea contractului aplicabil | PARTIAL-AUTO | CONTR |
| AD16.254 | Verificarea perioadei mandatului | PARTIAL-AUTO | CONTR |
| AD16.255 | Accesul medicului veterinar la loturile repartizate | PARTIAL-AUTO | LOT, ALLOC, VET |
| AD16.256 | Accesul medicului veterinar la documentele necesare | PARTIAL-AUTO | VET, DOC |
| AD16.257 | Înregistrarea constatărilor de către personal competent | MISSING-AUTO | – |
| AD16.258 | Protejarea constatărilor medicale confirmate | MISSING-AUTO | – |
| AD16.259 | Accesul contabilului la entitățile repartizate | PARTIAL-AUTO | ALLOC, LEGAL |
| AD16.260 | Accesul contabilului la documentele financiare autorizate | PARTIAL-AUTO | ECON, DOC, LEGAL |
| AD16.261 | Accesul investitorului la contractele proprii | PARTIAL-AUTO | CONTR, INV |
| AD16.262 | Accesul investitorului la rambursările proprii | PARTIAL-AUTO | INV |
| AD16.263 | Accesul furnizorului la operațiunile autorizate dacă există | PARTIAL-AUTO | SUPPLY, DOC |
| AD16.264 | Accesul reprezentantului operațional conform mandatului | PARTIAL-AUTO | CONTR |
| AD16.265 | Revocarea accesului la expirarea mandatului | PARTIAL-AUTO | CONTR, DOC |
| AD16.266 | Istoricul accesului specialiștilor | MISSING-AUTO | – |
| AD16.267 | Accesul la businessul existent conform mandatului | PARTIAL-AUTO | CONTR |
| AD16.268 | Supravegherea operațiunilor autorizate | PARTIAL-AUTO | DOC |
| AD16.269 | Administrarea conturilor existente | PARTIAL-AUTO | USER |
| AD16.270 | Activarea utilizatorilor eligibili | PARTIAL-AUTO | USER, GEO |
| AD16.271 | Suspendarea motivată a conturilor | PARTIAL-AUTO | USER |
| AD16.272 | Reactivarea conform procedurii | MISSING-AUTO | – |
| AD16.273 | Monitorizarea accesului operațional | MISSING-AUTO | – |
| AD16.274 | Verificarea incidentelor | PARTIAL-AUTO | INC |
| AD16.275 | Inițierea măsurilor corective autorizate | PARTIAL-AUTO | DOC |
| AD16.276 | Solicitarea intervenției Masterului | PARTIAL-AUTO | INC |
| AD16.277 | Accesul la propria comandă în contextul de client | MISSING-AUTO | doar context: ORD |
| AD16.278 | Separarea contextului personal de cel administrativ | MISSING-AUTO | – |
| AD16.279 | Interzicerea modificării matricei VAMA | PARTIAL-AUTO | VAMA |
| AD16.280 | Interzicerea creării componentelor structurale | MISSING-AUTO | – |
| AD16.281 | Interzicerea modificării formulelor economice | MISSING-AUTO | doar context: ECON |
| AD16.282 | Interzicerea modificării regulilor de business | MISSING-AUTO | – |
| AD16.283 | Interzicerea acordării privilegiilor proprii suplimentare | MISSING-AUTO | – |
| AD16.284 | Interzicerea alterării jurnalelor de audit | PARTIAL-AUTO | LOG, AUDIT |
| AD16.285 | Registrul solicitărilor de acces | MISSING-AUTO | – |
| AD16.286 | Identificatorul solicitării | MISSING-AUTO | – |
| AD16.287 | Identificarea solicitantului | MISSING-AUTO | – |
| AD16.288 | Identificarea resursei solicitate | MISSING-AUTO | – |
| AD16.289 | Identificarea operațiunii solicitate | MISSING-AUTO | – |
| AD16.290 | Motivul solicitării | MISSING-AUTO | – |
| AD16.291 | Durata autorizării solicitate | MISSING-AUTO | – |
| AD16.292 | Documentele justificative | PARTIAL-AUTO | DOC |
| AD16.293 | Verificarea eligibilității | PARTIAL-AUTO | GEO |
| AD16.294 | Verificarea autorității aprobatorului | MISSING-AUTO | – |
| AD16.295 | Aprobarea în limitele mandatului | PARTIAL-AUTO | CONTR, TASK |
| AD16.296 | Respingerea motivată | MISSING-AUTO | – |
| AD16.297 | Escaladarea către Master | PARTIAL-AUTO | INC |
| AD16.298 | Confirmarea activării accesului aprobat | MISSING-AUTO | – |
| AD16.299 | Aplicarea termenului de expirare | PARTIAL-AUTO | DOC |
| AD16.300 | Revocarea accesului temporar | MISSING-AUTO | – |
| AD16.301 | Prevenirea autoaprobării neautorizate | PARTIAL-AUTO | DOC |
| AD16.302 | Istoricul deciziilor de acces | MISSING-AUTO | – |
| AD16.303 | Registrul conturilor suspendate | PARTIAL-AUTO | USER |
| AD16.304 | Identificarea motivului suspendării | PARTIAL-AUTO | USER |
| AD16.305 | Identificarea persoanei care dispune suspendarea | PARTIAL-AUTO | USER |
| AD16.306 | Data și ora suspendării | PARTIAL-AUTO | USER |
| AD16.307 | Durata suspendării unde este stabilită | PARTIAL-AUTO | USER |
| AD16.308 | Revocarea sesiunilor active | PARTIAL-AUTO | USER |
| AD16.309 | Blocarea autentificărilor neeligibile | PARTIAL-AUTO | USER, GEO |
| AD16.310 | Blocarea operațiunilor restricționate | MISSING-AUTO | – |
| AD16.311 | Conservarea documentelor utilizatorului | PARTIAL-AUTO | DOC, USER |
| AD16.312 | Conservarea istoricului operațional | MISSING-AUTO | – |
| AD16.313 | Verificarea sarcinilor restante | PARTIAL-AUTO | TASK |
| AD16.314 | Realocarea responsabilităților autorizate | PARTIAL-AUTO | ALLOC, DOC |
| AD16.315 | Verificarea obligațiilor contractuale restante | PARTIAL-AUTO | CONTR |
| AD16.316 | Solicitarea reactivării | MISSING-AUTO | – |
| AD16.317 | Confirmarea îndeplinirii condițiilor de reactivare | MISSING-AUTO | – |
| AD16.318 | Reactivarea autorizată | PARTIAL-AUTO | DOC |
| AD16.319 | Retragerea definitivă a accesului conform procedurii | MISSING-AUTO | – |
| AD16.320 | Arhivarea identității fără alterarea istoricului | PARTIAL-AUTO | DOC, USER |
| AD16.321 | Registrul documentelor sensibile | PARTIAL-AUTO | DOC |
| AD16.322 | Clasificarea conform catalogului aprobat | MISSING-AUTO | – |
| AD16.323 | Verificarea dreptului de vizualizare | MISSING-AUTO | – |
| AD16.324 | Verificarea dreptului de descărcare | MISSING-AUTO | – |
| AD16.325 | Verificarea dreptului de distribuire | MISSING-AUTO | – |
| AD16.326 | Verificarea dreptului de înlocuire | MISSING-AUTO | – |
| AD16.327 | Protejarea documentelor originale | PARTIAL-AUTO | DOC |
| AD16.328 | Identificarea versiunii documentului | PARTIAL-AUTO | DOC |
| AD16.329 | Separarea documentelor publice de cele interne | PARTIAL-AUTO | DOC |
| AD16.330 | Controlul accesului la fotografii | PARTIAL-AUTO | LOG |
| AD16.331 | Controlul accesului la înregistrări video | MISSING-AUTO | – |
| AD16.332 | Controlul accesului la coordonate geografice | PARTIAL-AUTO | MAP, ANALYT |
| AD16.333 | Controlul accesului la documente de identitate | PARTIAL-AUTO | DOC, USER |
| AD16.334 | Controlul accesului la contracte | PARTIAL-AUTO | CONTR |
| AD16.335 | Controlul accesului la documente bancare | PARTIAL-AUTO | DOC |
| AD16.336 | Controlul accesului la documente veterinare | PARTIAL-AUTO | VET, DOC |
| AD16.337 | Revocarea legăturilor de acces temporar | MISSING-AUTO | – |
| AD16.338 | Jurnalul accesării documentelor | PARTIAL-AUTO | LOG, DOC |
| AD16.339 | Verificarea entității economice proprietare | MISSING-AUTO | doar context: ECON |
| AD16.340 | Verificarea mandatului de operare | PARTIAL-AUTO | CONTR |
| AD16.341 | Verificarea limitelor de autorizare | MISSING-AUTO | – |
| AD16.342 | Separarea fondurilor gospodăriilor de fondurile companiei | MISSING-AUTO | doar context: GOSP |
| AD16.343 | Verificarea dreptului de inițiere a plăților | PARTIAL-AUTO | PAY |
| AD16.344 | Verificarea dreptului de aprobare a plăților | PARTIAL-AUTO | PAY, TASK |
| AD16.345 | Verificarea dreptului de executare a plăților | PARTIAL-AUTO | PAY |
| AD16.346 | Verificarea separării responsabilităților conform procedurii | MISSING-AUTO | – |
| AD16.347 | Verificarea modificărilor conturilor bancare | PARTIAL-AUTO | USER |
| AD16.348 | Verificarea independentă a beneficiarilor modificați | MISSING-AUTO | – |
| AD16.349 | Identificarea solicitărilor financiare neobișnuite | MISSING-AUTO | doar context: ECON |
| AD16.350 | Blocarea operațiunilor neautorizate | PARTIAL-AUTO | DOC |
| AD16.351 | Monitorizarea încercărilor de plată duplicată | PARTIAL-AUTO | PAY |
| AD16.352 | Protejarea documentelor bancare | PARTIAL-AUTO | DOC |
| AD16.353 | Protejarea secretelor integrărilor financiare | MISSING-AUTO | doar context: ECON, TECH |
| AD16.354 | Escaladarea incidentelor către responsabili | PARTIAL-AUTO | INC |
| AD16.355 | Reconcilierea evenimentelor cu AD06 | MISSING-AUTO | – |
| AD16.356 | Auditul operațiunilor financiare sensibile | PARTIAL-AUTO | ECON, AUDIT |
| AD16.357 | Registrul codurilor QR active | PARTIAL-AUTO | QR |
| AD16.358 | Identificarea scopului fiecărui cod | MISSING-AUTO | – |
| AD16.359 | Asocierea codului gospodarului cu predarea autorizată | PARTIAL-AUTO | GOSP, DELIV, DOC |
| AD16.360 | Asocierea codului curierului cu misiunea autorizată | PARTIAL-AUTO | DELIV, DOC |
| AD16.361 | Asocierea codului clientului cu propria comandă | MISSING-AUTO | doar context: ORD |
| AD16.362 | Verificarea valabilității codului | MISSING-AUTO | – |
| AD16.363 | Verificarea contextului de utilizare | MISSING-AUTO | – |
| AD16.364 | Verificarea ordinii transferurilor | MISSING-AUTO | – |
| AD16.365 | Prevenirea reutilizărilor neautorizate | PARTIAL-AUTO | DOC |
| AD16.366 | Identificarea scanărilor duplicate | MISSING-AUTO | – |
| AD16.367 | Identificarea codurilor expirate | PARTIAL-AUTO | DOC |
| AD16.368 | Revocarea codurilor compromise | MISSING-AUTO | – |
| AD16.369 | Regenerarea autorizată a codurilor | PARTIAL-AUTO | DOC |
| AD16.370 | Protejarea PIN-ului curierului | PARTIAL-AUTO | DELIV, QR |
| AD16.371 | Limitarea tentativelor de introducere a PIN-ului | PARTIAL-AUTO | QR |
| AD16.372 | Jurnalul validărilor QR și PIN | PARTIAL-AUTO | LOG, QR |
| AD16.373 | Registrul categoriilor de date personale | PARTIAL-AUTO | GDPR |
| AD16.374 | Identificarea scopurilor aprobate de prelucrare | MISSING-AUTO | – |
| AD16.375 | Identificarea temeiurilor înregistrate | MISSING-AUTO | – |
| AD16.376 | Registrul consimțămintelor aplicabile | PARTIAL-AUTO | GDPR |
| AD16.377 | Istoricul modificărilor consimțămintelor | PARTIAL-AUTO | AUDIT, GDPR |
| AD16.378 | Registrul solicitărilor persoanelor vizate | MISSING-AUTO | – |
| AD16.379 | Verificarea identității solicitantului | PARTIAL-AUTO | USER |
| AD16.380 | Solicitările de acces la date | MISSING-AUTO | – |
| AD16.381 | Solicitările de rectificare | MISSING-AUTO | – |
| AD16.382 | Solicitările de ștergere | MISSING-AUTO | – |
| AD16.383 | Solicitările de restricționare | MISSING-AUTO | – |
| AD16.384 | Solicitările de portabilitate unde sunt aplicabile | MISSING-AUTO | – |
| AD16.385 | Solicitările de opoziție unde sunt aplicabile | MISSING-AUTO | – |
| AD16.386 | Verificarea obligațiilor de păstrare a documentelor | PARTIAL-AUTO | DOC |
| AD16.387 | Escaladarea solicitărilor către responsabilul competent | PARTIAL-AUTO | INC |
| AD16.388 | Aplicarea deciziilor autorizate | PARTIAL-AUTO | DOC |
| AD16.389 | Jurnalul soluționării solicitărilor | PARTIAL-AUTO | LOG |
| AD16.390 | Verificarea autorizării fiecărui eveniment geografic | PARTIAL-AUTO | MAP, ANALYT |
| AD16.391 | Localizarea confirmărilor din teren | PARTIAL-AUTO | COLD |
| AD16.392 | Localizarea verificărilor gospodăriilor | PARTIAL-AUTO | GOSP, COLD |
| AD16.393 | Localizarea mutării țarcului mobil | PARTIAL-AUTO | TARC, COLD |
| AD16.394 | Localizarea ridicării coletelor | PARTIAL-AUTO | DELIV, COLD |
| AD16.395 | Localizarea predării coletelor | PARTIAL-AUTO | DELIV, COLD |
| AD16.396 | Interogarea autorizată a poziției curierului | PARTIAL-AUTO | DELIV, DOC |
| AD16.397 | Verificarea scopului interogării | MISSING-AUTO | – |
| AD16.398 | Verificarea existenței misiunii active | MISSING-AUTO | – |
| AD16.399 | Limitarea accesului la coordonatele exacte | PARTIAL-AUTO | MAP |
| AD16.400 | Separarea localizărilor publicabile de cele interne | PARTIAL-AUTO | COLD |
| AD16.401 | Interzicerea urmăririi permanente neautorizate | PARTIAL-AUTO | DOC |
| AD16.402 | Jurnalul interogărilor geografice | PARTIAL-AUTO | LOG, MAP, ANALYT |
| AD16.403 | Raportarea accesărilor nejustificate | PARTIAL-AUTO | ANALYT |
| AD16.404 | Registrul incidentelor de securitate | PARTIAL-AUTO | INC |
| AD16.405 | Identificatorul incidentului | PARTIAL-AUTO | INC |
| AD16.406 | Clasificarea conform procedurii aprobate | MISSING-AUTO | – |
| AD16.407 | Data și ora identificării | MISSING-AUTO | – |
| AD16.408 | Sursa raportării | PARTIAL-AUTO | ANALYT |
| AD16.409 | Utilizatorii potențial afectați | PARTIAL-AUTO | USER |
| AD16.410 | Conturile potențial compromise | PARTIAL-AUTO | USER |
| AD16.411 | Sesiunile asociate | PARTIAL-AUTO | USER |
| AD16.412 | Obiectele ICA potențial afectate | PARTIAL-AUTO | VAMA |
| AD16.413 | Documentele potențial afectate | PARTIAL-AUTO | DOC |
| AD16.414 | Evenimentele asociate incidentului | PARTIAL-AUTO | INC |
| AD16.415 | Colectarea dovezilor | MISSING-AUTO | – |
| AD16.416 | Desemnarea responsabilului competent | PARTIAL-AUTO | CONTR |
| AD16.417 | Aplicarea restricțiilor autorizate | PARTIAL-AUTO | DOC |
| AD16.418 | Revocarea accesului compromis | MISSING-AUTO | – |
| AD16.419 | Monitorizarea măsurilor de remediere | MISSING-AUTO | – |
| AD16.420 | Escaladarea incidentelor critice către Master | PARTIAL-AUTO | INC |
| AD16.421 | Evidența comunicărilor obligatorii aplicabile | PARTIAL-AUTO | NOTIF |
| AD16.422 | Confirmarea remedierii | MISSING-AUTO | – |
| AD16.423 | Confirmarea închiderii incidentului | PARTIAL-AUTO | INC |
| AD16.424 | Istoricul complet al incidentului | PARTIAL-AUTO | INC |
| AD16.425 | Identificarea autentificărilor repetitive eșuate | PARTIAL-AUTO | USER |
| AD16.426 | Identificarea accesărilor repetitive respinse | MISSING-AUTO | – |
| AD16.427 | Identificarea tentativelor de acces extraterritorial | MISSING-AUTO | – |
| AD16.428 | Identificarea accesărilor neobișnuite de documente | PARTIAL-AUTO | DOC |
| AD16.429 | Identificarea exporturilor neobișnuite | MISSING-AUTO | – |
| AD16.430 | Identificarea tentativelor de acces la alte comenzi | MISSING-AUTO | – |
| AD16.431 | Identificarea tentativelor de extindere a privilegiilor | MISSING-AUTO | – |
| AD16.432 | Identificarea tentativelor de modificare a permisiunilor | PARTIAL-AUTO | VAMA |
| AD16.433 | Identificarea utilizării credențialelor revocate | MISSING-AUTO | – |
| AD16.434 | Identificarea solicitărilor duplicate | MISSING-AUTO | – |
| AD16.435 | Identificarea anomaliilor în validarea codurilor QR | PARTIAL-AUTO | QR |
| AD16.436 | Identificarea modificărilor bancare suspecte | MISSING-AUTO | – |
| AD16.437 | Corelarea evenimentelor asociate | MISSING-AUTO | – |
| AD16.438 | Separarea suspiciunilor de incidentele confirmate | PARTIAL-AUTO | VET, INC |
| AD16.439 | Solicitarea verificării umane | MISSING-AUTO | – |
| AD16.440 | Istoricul alertelor generate | PARTIAL-AUTO | NOTIF |
| AD16.441 | Identificatorul unic al evenimentului | MISSING-AUTO | – |
| AD16.442 | Identificarea autorului acțiunii | MISSING-AUTO | – |
| AD16.443 | Identificarea rolului activ | MISSING-AUTO | – |
| AD16.444 | Identificarea sesiunii | PARTIAL-AUTO | USER |
| AD16.445 | Identificarea modulului accesat | MISSING-AUTO | – |
| AD16.446 | Identificarea cartonașului ICA | PARTIAL-AUTO | VAMA |
| AD16.447 | Identificarea obiectului afectat | MISSING-AUTO | – |
| AD16.448 | Identificarea operațiunii efectuate | MISSING-AUTO | – |
| AD16.449 | Data și ora evenimentului | MISSING-AUTO | – |
| AD16.450 | Identificarea valorii anterioare unde este relevantă | MISSING-AUTO | – |
| AD16.451 | Identificarea valorii noi unde este relevantă | MISSING-AUTO | – |
| AD16.452 | Identificarea motivului modificării | MISSING-AUTO | – |
| AD16.453 | Identificarea aprobării asociate | PARTIAL-AUTO | TASK |
| AD16.454 | Identificarea versiunii regulii aplicabile | MISSING-AUTO | – |
| AD16.455 | Identificarea rezultatului verificării VAMA | PARTIAL-AUTO | VAMA |
| AD16.456 | Identificarea sursei manuale sau automate | MISSING-AUTO | – |
| AD16.457 | Localizarea autorizată unde este relevantă | PARTIAL-AUTO | COLD, DOC |
| AD16.458 | Legătura cu documentele justificative | PARTIAL-AUTO | DELIV, DOC |
| AD16.459 | Prevenirea înregistrării secretelor în jurnale | PARTIAL-AUTO | LOG |
| AD16.460 | Prevenirea modificării neautorizate a jurnalelor | PARTIAL-AUTO | LOG, DOC |
| AD16.461 | Prevenirea ștergerii neautorizate a istoricului | PARTIAL-AUTO | DOC |
| AD16.462 | Registrul intervențiilor administrative | PARTIAL-AUTO | INC |
| AD16.463 | Identificarea obiectului corectat | MISSING-AUTO | – |
| AD16.464 | Identificarea erorii raportate | PARTIAL-AUTO | ANALYT |
| AD16.465 | Identificarea autorului raportării | PARTIAL-AUTO | ANALYT |
| AD16.466 | Verificarea datelor originale | MISSING-AUTO | – |
| AD16.467 | Documentarea motivului corecției | PARTIAL-AUTO | DOC |
| AD16.468 | Solicitarea aprobării necesare | PARTIAL-AUTO | TASK |
| AD16.469 | Verificarea autorității aprobatorului | MISSING-AUTO | – |
| AD16.470 | Aplicarea corecției autorizate | PARTIAL-AUTO | DOC |
| AD16.471 | Păstrarea valorii originale | MISSING-AUTO | – |
| AD16.472 | Înregistrarea valorii corectate | MISSING-AUTO | – |
| AD16.473 | Identificarea efectelor asupra obiectelor asociate | MISSING-AUTO | – |
| AD16.474 | Reconcilierea obiectelor afectate | MISSING-AUTO | – |
| AD16.475 | Verificarea rezultatului intervenției | PARTIAL-AUTO | INC |
| AD16.476 | Prevenirea rescrierii evenimentelor istorice | MISSING-AUTO | – |
| AD16.477 | Auditul corecțiilor autorizate | PARTIAL-AUTO | DOC, AUDIT |
| AD16.478 | Registrul interfețelor autorizate | PARTIAL-AUTO | DOC |
| AD16.479 | Identificarea interfeței utilizate | MISSING-AUTO | – |
| AD16.480 | Verificarea permisiunilor la fiecare solicitare | PARTIAL-AUTO | VAMA |
| AD16.481 | Separarea funcționalităților desktop de comenzile mobile | MISSING-AUTO | – |
| AD16.482 | Accesul mobil la datele operaționale necesare | MISSING-AUTO | – |
| AD16.483 | Interogarea suplimentară a datelor desktop la cerere | MISSING-AUTO | doar context: ORD |
| AD16.484 | Verificarea automată a autorizării interogării | MISSING-AUTO | – |
| AD16.485 | Limitarea volumului de informații transferate | MISSING-AUTO | – |
| AD16.486 | Protejarea datelor păstrate temporar local | MISSING-AUTO | – |
| AD16.487 | Sincronizarea confirmărilor autorizate | PARTIAL-AUTO | DOC |
| AD16.488 | Verificarea permisiunilor la resincronizare | PARTIAL-AUTO | VAMA |
| AD16.489 | Prevenirea sincronizării duplicate | MISSING-AUTO | – |
| AD16.490 | Identificarea conflictelor de sincronizare | MISSING-AUTO | – |
| AD16.491 | Informarea utilizatorului privind accesul revocat | PARTIAL-AUTO | USER |
| AD16.492 | Auditul operațiunilor mobile | PARTIAL-AUTO | AUDIT |
| AD16.493 | Registrul integrărilor aprobate | MISSING-AUTO | doar context: TECH |
| AD16.494 | Identificarea serviciului integrat | MISSING-AUTO | – |
| AD16.495 | Vizualizarea scopului integrării | MISSING-AUTO | doar context: TECH |
| AD16.496 | Vizualizarea statutului conexiunii | MISSING-AUTO | – |
| AD16.497 | Vizualizarea domeniului autorizat al accesului | PARTIAL-AUTO | DOC |
| AD16.498 | Identificarea ultimei sincronizări | MISSING-AUTO | – |
| AD16.499 | Identificarea sincronizărilor eșuate | MISSING-AUTO | – |
| AD16.500 | Identificarea încercărilor neautorizate | PARTIAL-AUTO | DOC |
| AD16.501 | Identificarea cheilor expirate fără expunerea secretelor | PARTIAL-AUTO | DOC |
| AD16.502 | Monitorizarea conturilor tehnice aprobate | PARTIAL-AUTO | USER |
| AD16.503 | Monitorizarea utilizării interfețelor API | MISSING-AUTO | doar context: TECH |
| AD16.504 | Verificarea autorizării operațiunilor automate | MISSING-AUTO | – |
| AD16.505 | Escaladarea defecțiunilor către administratorul tehnic | PARTIAL-AUTO | INC |
| AD16.506 | Interzicerea creării integrărilor structurale autonome | MISSING-AUTO | doar context: TECH |
| AD16.507 | Interzicerea afișării secretelor tehnice | MISSING-AUTO | – |
| AD16.508 | Istoricul evenimentelor de integrare | MISSING-AUTO | doar context: TECH |
| AD16.509 | Identificarea asistentului asociat interfeței | MISSING-AUTO | – |
| AD16.510 | Identificarea utilizatorului care solicită informația | PARTIAL-AUTO | USER |
| AD16.511 | Verificarea contextului rolului activ | MISSING-AUTO | – |
| AD16.512 | Verificarea accesului prin VAMA | PARTIAL-AUTO | VAMA |
| AD16.513 | Limitarea contextului la informațiile autorizate | PARTIAL-AUTO | DOC |
| AD16.514 | Verificarea permisiunilor înaintea consultării ICA | PARTIAL-AUTO | VAMA |
| AD16.515 | Separarea datelor între utilizatori | PARTIAL-AUTO | USER |
| AD16.516 | Protejarea documentelor sensibile | PARTIAL-AUTO | DOC |
| AD16.517 | Protejarea secretelor de autentificare | PARTIAL-AUTO | USER |
| AD16.518 | Prevenirea divulgării informațiilor neautorizate | PARTIAL-AUTO | DOC |
| AD16.519 | Identificarea solicitărilor incompatibile cu mandatul | PARTIAL-AUTO | CONTR |
| AD16.520 | Solicitarea confirmării umane unde este necesară | MISSING-AUTO | – |
| AD16.521 | Separarea recomandărilor de acțiunile executate | MISSING-AUTO | doar context: ORD |
| AD16.522 | Interzicerea modificării autonome a permisiunilor | PARTIAL-AUTO | VAMA |
| AD16.523 | Interzicerea acordării autonome de acces | MISSING-AUTO | – |
| AD16.524 | Interzicerea aprobărilor financiare neautorizate | PARTIAL-AUTO | ECON, TASK, DOC |
| AD16.525 | Interzicerea aprobărilor medicale neautorizate | PARTIAL-AUTO | TASK, DOC |
| AD16.526 | Indicarea sursei informațiilor | MISSING-AUTO | – |
| AD16.527 | Transferul către operator uman | MISSING-AUTO | – |
| AD16.528 | Jurnalul solicitărilor și acțiunilor AI | MISSING | Nu există asistent / agent AI în cod. |
| AD16.529 | Identificarea mediului curent | MISSING-AUTO | – |
| AD16.530 | Marcarea vizibilă a mediului demonstrativ | MISSING-AUTO | – |
| AD16.531 | Registrul conturilor demonstrative | PARTIAL-AUTO | USER |
| AD16.532 | Separarea identităților demonstrative | PARTIAL-AUTO | USER |
| AD16.533 | Separarea datelor operaționale demonstrative | MISSING-AUTO | – |
| AD16.534 | Separarea datelor financiare demonstrative | MISSING-AUTO | doar context: ECON |
| AD16.535 | Separarea codurilor QR demonstrative | PARTIAL-AUTO | QR |
| AD16.536 | Prevenirea utilizării credențialelor demo în producție | MISSING-AUTO | – |
| AD16.537 | Prevenirea plăților reale din mediul demo | PARTIAL-AUTO | PAY |
| AD16.538 | Prevenirea notificărilor reale generate de simulări | PARTIAL-AUTO | NOTIF |
| AD16.539 | Prevenirea includerii datelor demo în rapoartele reale | MISSING-AUTO | – |
| AD16.540 | Verificarea izolării mediilor | MISSING-AUTO | – |
| AD16.541 | Raportarea contaminării datelor între medii | PARTIAL-AUTO | ANALYT |
| AD16.542 | Auditul operațiunilor demonstrative | PARTIAL-AUTO | AUDIT |
| AD16.543 | Notificarea activării contului | PARTIAL-AUTO | NOTIF |
| AD16.544 | Notificarea modificării rolului | PARTIAL-AUTO | NOTIF |
| AD16.545 | Notificarea revocării accesului | PARTIAL-AUTO | NOTIF |
| AD16.546 | Notificarea autentificărilor relevante | PARTIAL-AUTO | NOTIF, USER |
| AD16.547 | Notificarea resetării credențialelor | PARTIAL-AUTO | NOTIF |
| AD16.548 | Notificarea blocării contului | PARTIAL-AUTO | NOTIF |
| AD16.549 | Notificarea incidentelor de securitate | PARTIAL-AUTO | INC, NOTIF |
| AD16.550 | Notificarea accesului temporar expirat | PARTIAL-AUTO | DOC, NOTIF |
| AD16.551 | Notificarea solicitărilor de aprobare | PARTIAL-AUTO | TASK, NOTIF |
| AD16.552 | Notificarea administratorului responsabil | PARTIAL-AUTO | NOTIF |
| AD16.553 | Escaladarea către Master | PARTIAL-AUTO | INC |
| AD16.554 | Utilizarea canalelor aprobate | MISSING-AUTO | – |
| AD16.555 | Utilizarea șabloanelor română și engleză | MISSING-AUTO | – |
| AD16.556 | Verificarea destinatarilor autorizați | PARTIAL-AUTO | DOC |
| AD16.557 | Prevenirea divulgării datelor sensibile prin notificări | PARTIAL-AUTO | NOTIF |
| AD16.558 | Istoricul transmiterii notificărilor | PARTIAL-AUTO | NOTIF |
| AD16.559 | Numărul utilizatorilor activi pe roluri | PARTIAL-AUTO | USER |
| AD16.560 | Numărul activărilor pe perioadă | MISSING-AUTO | – |
| AD16.561 | Numărul suspendărilor pe perioadă | PARTIAL-AUTO | USER |
| AD16.562 | Numărul solicitărilor de acces | MISSING-AUTO | – |
| AD16.563 | Rata solicitărilor aprobate | MISSING-AUTO | – |
| AD16.564 | Rata autentificărilor reușite | PARTIAL-AUTO | USER |
| AD16.565 | Rata autentificărilor respinse | PARTIAL-AUTO | USER |
| AD16.566 | Numărul accesărilor neautorizate blocate | PARTIAL-AUTO | DOC |
| AD16.567 | Numărul sesiunilor revocate | PARTIAL-AUTO | USER |
| AD16.568 | Numărul incidentelor confirmate | PARTIAL-AUTO | INC |
| AD16.569 | Numărul alertelor neconfirmate | PARTIAL-AUTO | NOTIF |
| AD16.570 | Timpul mediu de răspuns la incidente | PARTIAL-AUTO | INC |
| AD16.571 | Timpul mediu de remediere | MISSING-AUTO | – |
| AD16.572 | Numărul incidentelor recurente | PARTIAL-AUTO | INC |
| AD16.573 | Evoluția istorică a incidentelor | PARTIAL-AUTO | INC |
| AD16.574 | Identificarea rolurilor cu riscuri recurente | PARTIAL-AUTO | USER |
| AD16.575 | Identificarea necesarului de instruire | MISSING-AUTO | – |
| AD16.576 | Furnizarea indicatorilor autorizați către Master | PARTIAL-AUTO | DOC, ANALYT |
| AD16.577 | Exportul dosarului individual al utilizatorului | PARTIAL-AUTO | DOC, USER |
| AD16.578 | Exportul registrului utilizatorilor autorizați | PARTIAL-AUTO | DOC, USER |
| AD16.579 | Exportul istoricului rolurilor atribuite | PARTIAL-AUTO | USER |
| AD16.580 | Exportul istoricului autentificărilor | PARTIAL-AUTO | USER |
| AD16.581 | Exportul istoricului sesiunilor | PARTIAL-AUTO | USER |
| AD16.582 | Exportul solicitărilor de acces | MISSING-AUTO | – |
| AD16.583 | Exportul deciziilor VAMA autorizate | PARTIAL-AUTO | DOC, VAMA |
| AD16.584 | Exportul incidentelor de securitate | PARTIAL-AUTO | INC |
| AD16.585 | Exportul intervențiilor administrative | PARTIAL-AUTO | INC |
| AD16.586 | Exportul istoricului accesării documentelor | PARTIAL-AUTO | DOC |
| AD16.587 | Exportul jurnalului financiar sensibil conform permisiunilor | PARTIAL-AUTO | LOG, ECON, VAMA |
| AD16.588 | Exportul jurnalului acțiunilor AI | MISSING | Nu există asistent / agent AI în cod. |
| AD16.589 | Exportul raportului de conformitate a accesului | PARTIAL-AUTO | ANALYT |
| AD16.590 | Exportul raportului consolidat AD16 | PARTIAL-AUTO | ANALYT |
| AD16.591 | Verificarea dreptului de export | MISSING-AUTO | – |
| AD16.592 | Înregistrarea autorului exportului | MISSING-AUTO | – |
| AD16.593 | Înregistrarea datei și scopului exportului | MISSING-AUTO | – |
| AD16.594 | Trasabilitatea versiunilor politicilor aplicate | PARTIAL-AUTO | TRACE |
