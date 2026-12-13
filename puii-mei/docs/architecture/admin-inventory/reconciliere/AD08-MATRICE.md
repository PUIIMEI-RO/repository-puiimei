# AD08 — matricea de reconciliere (pre-clasificare)

Generat de `scripts/docs/reconciliere-ad.mjs` din `../AD08.md` (456 ID-uri, text original). Codurile din coloana „Componente” sunt definite în `CATALOG.md`. **Pre-clasificare**: `PARTIAL-AUTO` înseamnă că o componentă din cod atinge funcționalitatea, nu că o acoperă; `IMPLEMENTED` se acordă doar la verificarea manuală. Permisiunea pentru toate rândurile: rol `admin` (`requireUser`), fără capabilitate VAMA per funcție.

| Status | Număr |
|---|---:|
| PARTIAL-AUTO | 236 |
| MISSING-AUTO | 153 |
| MISSING (confirmat) | 0 |
| RETRAS (nu se implementează) | 67 |
| **Total** | **456** |

## ID-uri

| ID | Funcționalitate | Status | Componente / motiv |
|---|---|---|---|
| AD08.001 | Harta centrală a operațiunilor logistice | PARTIAL-AUTO | GEO |
| AD08.002 | Gospodăriile pregătite pentru expediere | MISSING-AUTO | doar context: GOSP |
| AD08.003 | Punctele de livrare confirmate | PARTIAL-AUTO | DELIV |
| AD08.004 | Depozitele temporare contractate | RETRAS | Retras la 13.12.2026 (carnea nu trece prin depozit) |
| AD08.005 | Rutele planificate | PARTIAL-AUTO | SIM |
| AD08.006 | Rutele aflate în desfășurare | MISSING-AUTO | – |
| AD08.007 | Rutele finalizate | MISSING-AUTO | – |
| AD08.008 | Curierii disponibili | PARTIAL-AUTO | DELIV |
| AD08.009 | Curierii aflați în misiune | PARTIAL-AUTO | DELIV |
| AD08.010 | Vehiculele disponibile | MISSING-AUTO | – |
| AD08.011 | Vehiculele aflate în misiune | MISSING-AUTO | – |
| AD08.012 | Comenzile pregătite pentru transport | PARTIAL-AUTO | DELIV |
| AD08.013 | Comenzile aflate în transport | PARTIAL-AUTO | DELIV |
| AD08.014 | Comenzile depozitate temporar | RETRAS | Retras la 13.12.2026 (carnea nu trece prin depozit) |
| AD08.015 | Comenzile livrate | MISSING-AUTO | – |
| AD08.016 | Comenzile cu incidente logistice | PARTIAL-AUTO | INC |
| AD08.017 | Cantitatea totală programată pentru transport | PARTIAL-AUTO | DELIV |
| AD08.018 | Cantitatea totală aflată în transport | PARTIAL-AUTO | DELIV |
| AD08.019 | Capacitatea logistică disponibilă | PARTIAL-AUTO | CAP |
| AD08.020 | Deficitul de capacitate logistică | PARTIAL-AUTO | CAP |
| AD08.021 | Calendarul central al livrărilor | PARTIAL-AUTO | DELIV, TASK |
| AD08.022 | Alertele logistice active | PARTIAL-AUTO | NOTIF |
| AD08.023 | Registrul central al curierilor | PARTIAL-AUTO | DELIV |
| AD08.024 | Identificatorul unic al curierului | PARTIAL-AUTO | DELIV |
| AD08.025 | Profilul individual al curierului | PARTIAL-AUTO | DELIV |
| AD08.026 | Datele de identificare | MISSING-AUTO | – |
| AD08.027 | Datele de contact | MISSING-AUTO | – |
| AD08.028 | Documentele necesare colaborării | PARTIAL-AUTO | DOC |
| AD08.029 | Contractul de colaborare | PARTIAL-AUTO | CONTR |
| AD08.030 | Valabilitatea documentelor | PARTIAL-AUTO | DOC |
| AD08.031 | Statutul verificării documentelor | PARTIAL-AUTO | DOC |
| AD08.032 | Regiunile autorizate pentru activitate | MISSING-AUTO | – |
| AD08.033 | Disponibilitatea declarată | MISSING-AUTO | – |
| AD08.034 | Vehiculele asociate curierului | PARTIAL-AUTO | DELIV |
| AD08.035 | Statutul operațional | MISSING-AUTO | – |
| AD08.036 | Misiunile atribuite | MISSING-AUTO | – |
| AD08.037 | Misiunile acceptate | PARTIAL-AUTO | CONTR |
| AD08.038 | Misiunile refuzate | MISSING-AUTO | – |
| AD08.039 | Misiunile finalizate | MISSING-AUTO | – |
| AD08.040 | Misiunile cu incidente | PARTIAL-AUTO | INC |
| AD08.041 | Istoricul activității curierului | PARTIAL-AUTO | DELIV |
| AD08.042 | Suspendarea motivată conform procedurii | PARTIAL-AUTO | USER |
| AD08.043 | Reactivarea conform condițiilor aprobate | MISSING-AUTO | – |
| AD08.044 | Dosarul individual al curierului | PARTIAL-AUTO | DELIV, DOC |
| AD08.045 | Registrul vehiculelor disponibile | MISSING-AUTO | – |
| AD08.046 | Identificatorul unic al vehiculului | MISSING-AUTO | – |
| AD08.047 | Numărul de înmatriculare | MISSING-AUTO | – |
| AD08.048 | Titularul sau operatorul vehiculului | MISSING-AUTO | – |
| AD08.049 | Tipul vehiculului conform catalogului existent | MISSING-AUTO | – |
| AD08.050 | Capacitatea utilă de transport exprimată în kilograme | PARTIAL-AUTO | CAP, DELIV |
| AD08.051 | Capacitatea volumetrică disponibilă | PARTIAL-AUTO | CAP |
| AD08.052 | Caracteristicile instalației frigorifice | PARTIAL-AUTO | COLD, EQUIP |
| AD08.053 | Documentele vehiculului | PARTIAL-AUTO | DOC |
| AD08.054 | Documentele aplicabile transportului alimentar | PARTIAL-AUTO | DELIV, DOC |
| AD08.055 | Valabilitatea documentelor | PARTIAL-AUTO | DOC |
| AD08.056 | Statutul conformității vehiculului | MISSING-AUTO | – |
| AD08.057 | Echipamentele de monitorizare a temperaturii | PARTIAL-AUTO | COLD, LOG, EQUIP |
| AD08.058 | Statutul funcționării instalației frigorifice | PARTIAL-AUTO | COLD, EQUIP |
| AD08.059 | Verificarea igienizării înainte de încărcare | MISSING-AUTO | – |
| AD08.060 | Dovada igienizării vehiculului | MISSING-AUTO | – |
| AD08.061 | Calendarul mentenanței | PARTIAL-AUTO | EQUIP, TASK |
| AD08.062 | Istoricul mentenanței | PARTIAL-AUTO | EQUIP |
| AD08.063 | Contractele de închiriere a vehiculelor | PARTIAL-AUTO | CONTR |
| AD08.064 | Costurile contractuale de utilizare | PARTIAL-AUTO | CONTR, ECON |
| AD08.065 | Vehiculele indisponibile | MISSING-AUTO | – |
| AD08.066 | Restricționarea utilizării vehiculelor neconforme | PARTIAL-AUTO | INC |
| AD08.067 | Confirmarea disponibilității pentru o misiune | MISSING-AUTO | – |
| AD08.068 | Istoricul misiunilor efectuate de vehicul | MISSING-AUTO | – |
| AD08.069 | Registrul depozitelor temporare contractate | RETRAS | Retras la 13.12.2026 (carnea nu trece prin depozit) |
| AD08.070 | Identificatorul unic al depozitului | RETRAS | Retras la 13.12.2026 (carnea nu trece prin depozit) |
| AD08.071 | Operatorul depozitului | RETRAS | Retras la 13.12.2026 (carnea nu trece prin depozit) |
| AD08.072 | Localizarea geografică | RETRAS | Retras la 13.12.2026 (carnea nu trece prin depozit) |
| AD08.073 | Datele de contact ale responsabilului | RETRAS | Retras la 13.12.2026 (carnea nu trece prin depozit) |
| AD08.074 | Contractul aferent depozitării temporare | RETRAS | Retras la 13.12.2026 (carnea nu trece prin depozit) |
| AD08.075 | Documentele și autorizările aplicabile | RETRAS | Retras la 13.12.2026 (carnea nu trece prin depozit) |
| AD08.076 | Valabilitatea documentelor | RETRAS | Retras la 13.12.2026 (carnea nu trece prin depozit) |
| AD08.077 | Capacitatea frigorifică aprobată | RETRAS | Retras la 13.12.2026 (carnea nu trece prin depozit) |
| AD08.078 | Capacitatea rezervată | RETRAS | Retras la 13.12.2026 (carnea nu trece prin depozit) |
| AD08.079 | Capacitatea ocupată | RETRAS | Retras la 13.12.2026 (carnea nu trece prin depozit) |
| AD08.080 | Capacitatea disponibilă | RETRAS | Retras la 13.12.2026 (carnea nu trece prin depozit) |
| AD08.081 | Condițiile contractuale de depozitare | RETRAS | Retras la 13.12.2026 (carnea nu trece prin depozit) |
| AD08.082 | Limitele de temperatură aplicabile conform procedurii aprobate | RETRAS | Retras la 13.12.2026 (carnea nu trece prin depozit) |
| AD08.083 | Durata maximă de depozitare conform condițiilor aplicabile | RETRAS | Retras la 13.12.2026 (carnea nu trece prin depozit) |
| AD08.084 | Tariful contractual de depozitare | RETRAS | Retras la 13.12.2026 (carnea nu trece prin depozit) |
| AD08.085 | Intervalele de recepție și expediere | RETRAS | Retras la 13.12.2026 (carnea nu trece prin depozit) |
| AD08.086 | Comenzile programate pentru recepție | RETRAS | Retras la 13.12.2026 (carnea nu trece prin depozit) |
| AD08.087 | Comenzile recepționate | RETRAS | Retras la 13.12.2026 (carnea nu trece prin depozit) |
| AD08.088 | Comenzile aflate în depozit | RETRAS | Retras la 13.12.2026 (carnea nu trece prin depozit) |
| AD08.089 | Comenzile pregătite pentru expediere | RETRAS | Retras la 13.12.2026 (carnea nu trece prin depozit) |
| AD08.090 | Identificarea produselor și loturilor depozitate | RETRAS | Retras la 13.12.2026 (carnea nu trece prin depozit) |
| AD08.091 | Jurnalul temperaturilor înregistrate | RETRAS | Retras la 13.12.2026 (carnea nu trece prin depozit) |
| AD08.092 | Jurnalul intrărilor și ieșirilor | RETRAS | Retras la 13.12.2026 (carnea nu trece prin depozit) |
| AD08.093 | Incidentele aferente depozitului | RETRAS | Retras la 13.12.2026 (carnea nu trece prin depozit) |
| AD08.094 | Statutul operațional al depozitului | RETRAS | Retras la 13.12.2026 (carnea nu trece prin depozit) |
| AD08.095 | Restricțiile de utilizare active | RETRAS | Retras la 13.12.2026 (carnea nu trece prin depozit) |
| AD08.096 | Istoricul utilizării depozitului | RETRAS | Retras la 13.12.2026 (carnea nu trece prin depozit) |
| AD08.097 | Calendarul sacrificărilor programate | PARTIAL-AUTO | SLAUGHTER, TASK |
| AD08.098 | Calendarul disponibilității produselor | MISSING-AUTO | doar context: TASK |
| AD08.099 | Calendarul livrărilor solicitate | PARTIAL-AUTO | DELIV, TASK |
| AD08.100 | Calendarul livrărilor confirmate | PARTIAL-AUTO | DELIV, TASK |
| AD08.101 | Comenzile eligibile pentru planificare | PARTIAL-AUTO | SIM |
| AD08.102 | Gruparea comenzilor după gospodăria producătoare | MISSING-AUTO | doar context: GOSP |
| AD08.103 | Gruparea comenzilor după punctele de livrare | PARTIAL-AUTO | DELIV |
| AD08.104 | Gruparea comenzilor după intervalele de predare | PARTIAL-AUTO | DELIV |
| AD08.105 | Cantitatea estimată pentru fiecare livrare | PARTIAL-AUTO | DELIV |
| AD08.106 | Cantitatea reală confirmată pentru fiecare livrare | PARTIAL-AUTO | DELIV |
| AD08.107 | Numărul coletelor aferente fiecărei livrări | PARTIAL-AUTO | DELIV |
| AD08.108 | Punctele de ridicare | MISSING-AUTO | – |
| AD08.109 | Punctele de destinație | MISSING-AUTO | – |
| AD08.110 | Verificarea limitei geografice interne de 80 km | PARTIAL-AUTO | GEO, KPI |
| AD08.111 | Verificarea capacității disponibile de transport | PARTIAL-AUTO | CAP, DELIV |
| AD08.112 | Verificarea disponibilității curierilor | PARTIAL-AUTO | DELIV |
| AD08.113 | Verificarea disponibilității vehiculelor conforme | MISSING-AUTO | – |
| AD08.114 | Verificarea disponibilității depozitelor contractate | RETRAS | Retras la 13.12.2026 (carnea nu trece prin depozit) |
| AD08.115 | Identificarea conflictelor de programare | MISSING-AUTO | doar context: TASK |
| AD08.116 | Identificarea comenzilor fără soluție logistică | MISSING-AUTO | – |
| AD08.117 | Planificarea transportului direct | PARTIAL-AUTO | DELIV, SIM |
| AD08.118 | Planificarea transportului cu depozitare temporară | RETRAS | Retras la 13.12.2026 (carnea nu trece prin depozit) |
| AD08.119 | Planificarea livrărilor multiple | PARTIAL-AUTO | DELIV, SIM |
| AD08.120 | Estimarea duratei operațiunilor logistice | MISSING-AUTO | – |
| AD08.121 | Confirmarea planului logistic | MISSING-AUTO | – |
| AD08.122 | Istoricul versiunilor planului logistic | MISSING-AUTO | – |
| AD08.123 | Registrul rutelor logistice | MISSING-AUTO | – |
| AD08.124 | Identificatorul unic al rutei | MISSING-AUTO | – |
| AD08.125 | Punctul de plecare al rutei | MISSING-AUTO | – |
| AD08.126 | Punctele intermediare aprobate | MISSING-AUTO | – |
| AD08.127 | Punctele finale de livrare | PARTIAL-AUTO | DELIV |
| AD08.128 | Ordinea planificată a opririlor | PARTIAL-AUTO | SIM |
| AD08.129 | Distanța rutieră estimată | PARTIAL-AUTO | GEO |
| AD08.130 | Durata estimată a traseului | PARTIAL-AUTO | DELIV |
| AD08.131 | Intervalele de ridicare planificate | PARTIAL-AUTO | SIM |
| AD08.132 | Intervalele de predare planificate | PARTIAL-AUTO | DELIV, SIM |
| AD08.133 | Curierul desemnat | PARTIAL-AUTO | DELIV |
| AD08.134 | Vehiculul desemnat | MISSING-AUTO | – |
| AD08.135 | Comenzile asociate rutei | MISSING-AUTO | – |
| AD08.136 | Cantitatea totală alocată rutei | MISSING-AUTO | – |
| AD08.137 | Gradul de utilizare a capacității vehiculului | PARTIAL-AUTO | CAP |
| AD08.138 | Estimarea consumului de combustibil | MISSING-AUTO | – |
| AD08.139 | Estimarea costului total al rutei | MISSING-AUTO | doar context: ECON |
| AD08.140 | Estimarea costului logistic per kilogram | PARTIAL-AUTO | PRICE, ECON |
| AD08.141 | Compararea variantelor de traseu | PARTIAL-AUTO | DELIV |
| AD08.142 | Optimizarea ordinii opririlor | MISSING-AUTO | – |
| AD08.143 | Verificarea încadrării în intervalele de livrare | PARTIAL-AUTO | DELIV |
| AD08.144 | Verificarea restricțiilor operaționale aplicabile | MISSING-AUTO | – |
| AD08.145 | Confirmarea rutei finale | MISSING-AUTO | – |
| AD08.146 | Replanificarea autorizată a rutei | PARTIAL-AUTO | SIM |
| AD08.147 | Distanța efectiv parcursă când există date disponibile | PARTIAL-AUTO | GEO |
| AD08.148 | Durata efectivă a rutei | MISSING-AUTO | – |
| AD08.149 | Diferențele dintre traseul planificat și cel realizat | PARTIAL-AUTO | DELIV, SIM |
| AD08.150 | Istoricul modificărilor rutei | MISSING-AUTO | – |
| AD08.151 | Registrul misiunilor logistice | MISSING-AUTO | – |
| AD08.152 | Identificatorul unic al misiunii | MISSING-AUTO | – |
| AD08.153 | Curierul responsabil | PARTIAL-AUTO | DELIV |
| AD08.154 | Vehiculul alocat | MISSING-AUTO | – |
| AD08.155 | Ruta asociată | MISSING-AUTO | – |
| AD08.156 | Data și ora programată pentru începere | MISSING-AUTO | – |
| AD08.157 | Lista gospodăriilor de ridicare | MISSING-AUTO | doar context: GOSP |
| AD08.158 | Lista depozitelor intermediare | RETRAS | Retras la 13.12.2026 (carnea nu trece prin depozit) |
| AD08.159 | Lista punctelor de livrare | PARTIAL-AUTO | DELIV |
| AD08.160 | Lista comenzilor atribuite | MISSING-AUTO | – |
| AD08.161 | Lista coletelor așteptate | PARTIAL-AUTO | DELIV |
| AD08.162 | Greutatea totală a încărcăturii | PARTIAL-AUTO | WEIGH |
| AD08.163 | Instrucțiunile operaționale ale misiunii | MISSING-AUTO | – |
| AD08.164 | Comunicarea misiunii către curier | PARTIAL-AUTO | DELIV, NOTIF |
| AD08.165 | Confirmarea acceptării misiunii | PARTIAL-AUTO | CONTR |
| AD08.166 | Confirmarea începerii misiunii | MISSING-AUTO | – |
| AD08.167 | Progresul misiunii | MISSING-AUTO | – |
| AD08.168 | Opririle finalizate | MISSING-AUTO | – |
| AD08.169 | Opririle restante | MISSING-AUTO | – |
| AD08.170 | Opririle cu incidente | PARTIAL-AUTO | INC |
| AD08.171 | Identificarea întârzierilor | MISSING-AUTO | – |
| AD08.172 | Solicitările de intervenție | PARTIAL-AUTO | INC |
| AD08.173 | Realocarea autorizată a misiunii | MISSING-AUTO | – |
| AD08.174 | Confirmarea finalizării misiunii | MISSING-AUTO | – |
| AD08.175 | Statutul accesului curierului la misiunea atribuită | PARTIAL-AUTO | DELIV |
| AD08.176 | Accesul prin browser fără instalarea unei aplicații | MISSING-AUTO | doar context: TECH |
| AD08.177 | Validarea codului QR utilizat pentru acces | PARTIAL-AUTO | QR |
| AD08.178 | Statutul autentificării prin PIN | PARTIAL-AUTO | QR, USER |
| AD08.179 | Statutul expirării sesiunii | PARTIAL-AUTO | DOC, USER |
| AD08.180 | Lista comenzilor autorizate pentru curier | PARTIAL-AUTO | DELIV |
| AD08.181 | Lista coletelor așteptate la fiecare ridicare | PARTIAL-AUTO | DELIV |
| AD08.182 | Informațiile de contact necesare livrării | PARTIAL-AUTO | DELIV |
| AD08.183 | Instrucțiunile pentru fiecare oprire | MISSING-AUTO | – |
| AD08.184 | Accesul la navigația către punctul următor | MISSING-AUTO | – |
| AD08.185 | Statutul confirmărilor efectuate prin interfața mobilă | MISSING-AUTO | – |
| AD08.186 | Statutul încărcării dovezilor fotografice | PARTIAL-AUTO | LOG, KPI |
| AD08.187 | Identificarea operațiunilor nesincronizate | MISSING-AUTO | – |
| AD08.188 | Prevenirea accesului la comenzile neatribuite | MISSING-AUTO | – |
| AD08.189 | Revocarea accesului după încheierea misiunii | MISSING-AUTO | – |
| AD08.190 | Reautorizarea accesului conform procedurii | MISSING-AUTO | – |
| AD08.191 | Jurnalul accesului curierului | PARTIAL-AUTO | DELIV, LOG |
| AD08.192 | Previzualizarea interfeței curierului de către Admin | PARTIAL-AUTO | DELIV |
| AD08.193 | Registrul coletelor pregătite pentru transport | PARTIAL-AUTO | DELIV |
| AD08.194 | Identificatorul unic al coletului | PARTIAL-AUTO | DELIV |
| AD08.195 | Comanda asociată coletului | PARTIAL-AUTO | ORD, DELIV |
| AD08.196 | Gospodăria producătoare | MISSING-AUTO | doar context: GOSP |
| AD08.197 | Lotul de proveniență | MISSING-AUTO | doar context: LOT |
| AD08.198 | Identificatorii produselor din colet | PARTIAL-AUTO | DELIV |
| AD08.199 | Numărul produselor din colet | PARTIAL-AUTO | DELIV |
| AD08.200 | Greutatea netă a produselor | PARTIAL-AUTO | WEIGH |
| AD08.201 | Greutatea totală a coletului când este necesară | PARTIAL-AUTO | DELIV, WEIGH |
| AD08.202 | Documentele și etichetele de trasabilitate | PARTIAL-AUTO | DOC, AUDIT |
| AD08.203 | Statutul ambalării | PARTIAL-AUTO | SLAUGHTER |
| AD08.204 | Statutul conformității produselor | MISSING-AUTO | – |
| AD08.205 | Verificarea integrității ambalajului | MISSING-AUTO | – |
| AD08.206 | Confirmarea condițiilor înainte de expediere | MISSING-AUTO | – |
| AD08.207 | Dovada fotografică disponibilă a coletului pregătit | PARTIAL-AUTO | DELIV, LOG, KPI |
| AD08.208 | Responsabilul pregătirii coletului | PARTIAL-AUTO | DELIV |
| AD08.209 | Data și ora pregătirii | MISSING-AUTO | – |
| AD08.210 | Confirmarea eligibilității pentru transport | PARTIAL-AUTO | DELIV |
| AD08.211 | Prevenirea alocării duplicate a coletelor | PARTIAL-AUTO | DELIV |
| AD08.212 | Identificarea coletelor incomplete | PARTIAL-AUTO | DELIV |
| AD08.213 | Identificarea coletelor neconforme | PARTIAL-AUTO | DELIV, INC |
| AD08.214 | Blocarea expedierii coletelor restricționate | PARTIAL-AUTO | DELIV |
| AD08.215 | Asocierea coletelor cu misiunea curierului | PARTIAL-AUTO | DELIV |
| AD08.216 | Istoricul pregătirii coletului | PARTIAL-AUTO | DELIV |
| AD08.217 | Identificarea punctului de ridicare autorizat | MISSING-AUTO | – |
| AD08.218 | Confirmarea sosirii curierului | PARTIAL-AUTO | DELIV |
| AD08.219 | Data și ora efectivă a sosirii | MISSING-AUTO | – |
| AD08.220 | Identificarea gospodarului care predă | MISSING-AUTO | doar context: GOSP |
| AD08.221 | Verificarea identității curierului autorizat | PARTIAL-AUTO | DELIV, USER |
| AD08.222 | Verificarea misiunii active | MISSING-AUTO | – |
| AD08.223 | Verificarea codului QR al gospodarului | PARTIAL-AUTO | GOSP, QR |
| AD08.224 | Verificarea codului QR al curierului | PARTIAL-AUTO | DELIV, QR |
| AD08.225 | Lista coletelor așteptate la ridicare | PARTIAL-AUTO | DELIV |
| AD08.226 | Lista coletelor efectiv prezentate | PARTIAL-AUTO | DELIV |
| AD08.227 | Verificarea numărului coletelor | PARTIAL-AUTO | DELIV |
| AD08.228 | Verificarea identificatorilor coletelor | PARTIAL-AUTO | DELIV |
| AD08.229 | Verificarea integrității coletelor la predare | PARTIAL-AUTO | DELIV |
| AD08.230 | Înregistrarea temperaturii la transfer conform procedurii | PARTIAL-AUTO | COLD |
| AD08.231 | Identificarea coletelor lipsă | PARTIAL-AUTO | DELIV |
| AD08.232 | Identificarea coletelor suplimentare neautorizate | PARTIAL-AUTO | DELIV |
| AD08.233 | Identificarea coletelor deteriorate | PARTIAL-AUTO | DELIV |
| AD08.234 | Dovada fotografică obligatorie realizată de curier | PARTIAL-AUTO | DELIV, LOG, KPI |
| AD08.235 | Confirmarea predării de către gospodar | PARTIAL-AUTO | GOSP, DELIV |
| AD08.236 | Confirmarea preluării de către curier | PARTIAL-AUTO | DELIV |
| AD08.237 | Data și ora transferului de responsabilitate | MISSING-AUTO | – |
| AD08.238 | Înregistrarea localizării evenimentului autorizat | PARTIAL-AUTO | COLD |
| AD08.239 | Actualizarea statutului comenzilor în transport | PARTIAL-AUTO | DELIV |
| AD08.240 | Jurnalul complet al ridicării | PARTIAL-AUTO | LOG |
| AD08.241 | Condițiile de temperatură aplicabile produselor | PARTIAL-AUTO | DELIV, COLD |
| AD08.242 | Versiunea procedurii aplicabile transportului | PARTIAL-AUTO | DELIV |
| AD08.243 | Temperatura înregistrată înainte de încărcare | PARTIAL-AUTO | DELIV, COLD |
| AD08.244 | Temperatura înregistrată la ridicare | PARTIAL-AUTO | DELIV, COLD |
| AD08.245 | Temperaturile înregistrate pe durata transportului | PARTIAL-AUTO | DELIV, COLD |
| AD08.246 | Temperatura înregistrată la intrarea în depozit | RETRAS | Retras la 13.12.2026 (carnea nu trece prin depozit) |
| AD08.247 | Temperaturile înregistrate în depozit | RETRAS | Retras la 13.12.2026 (carnea nu trece prin depozit) |
| AD08.248 | Temperatura înregistrată la ieșirea din depozit | RETRAS | Retras la 13.12.2026 (carnea nu trece prin depozit) |
| AD08.249 | Temperatura înregistrată la predarea finală | PARTIAL-AUTO | DELIV, COLD |
| AD08.250 | Identificarea echipamentului de măsurare | PARTIAL-AUTO | EQUIP |
| AD08.251 | Data și ora fiecărei măsurători | PARTIAL-AUTO | WEIGH |
| AD08.252 | Responsabilul înregistrării măsurătorii | PARTIAL-AUTO | WEIGH |
| AD08.253 | Proveniența manuală sau automată a măsurătorii | PARTIAL-AUTO | WEIGH |
| AD08.254 | Identificarea măsurătorilor lipsă | PARTIAL-AUTO | WEIGH |
| AD08.255 | Identificarea abaterilor de temperatură | PARTIAL-AUTO | DELIV, COLD |
| AD08.256 | Durata abaterilor detectate | MISSING-AUTO | – |
| AD08.257 | Alertele privind întreruperea lanțului frigorific | PARTIAL-AUTO | COLD, NOTIF |
| AD08.258 | Alertele privind defecțiunea instalației frigorifice | PARTIAL-AUTO | COLD, EQUIP, NOTIF |
| AD08.259 | Dovezile aferente incidentelor de temperatură | PARTIAL-AUTO | DELIV, COLD, LOG, INC |
| AD08.260 | Identificarea produselor potențial afectate | MISSING-AUTO | – |
| AD08.261 | Marcarea produselor pentru evaluarea conformității | MISSING-AUTO | – |
| AD08.262 | Blocarea livrării produselor restricționate | PARTIAL-AUTO | DELIV |
| AD08.263 | Decizia personalului competent privind produsele afectate | MISSING-AUTO | – |
| AD08.264 | Istoricul complet al lanțului frigorific | PARTIAL-AUTO | COLD |
| AD08.265 | Comenzile programate pentru transfer în depozit | RETRAS | Retras la 13.12.2026 (carnea nu trece prin depozit) |
| AD08.266 | Curierul care efectuează predarea | RETRAS | Retras la 13.12.2026 (carnea nu trece prin depozit) |
| AD08.267 | Responsabilul depozitului care recepționează | RETRAS | Retras la 13.12.2026 (carnea nu trece prin depozit) |
| AD08.268 | Lista coletelor așteptate la recepție | RETRAS | Retras la 13.12.2026 (carnea nu trece prin depozit) |
| AD08.269 | Lista coletelor efectiv recepționate | RETRAS | Retras la 13.12.2026 (carnea nu trece prin depozit) |
| AD08.270 | Verificarea identificatorilor coletelor | RETRAS | Retras la 13.12.2026 (carnea nu trece prin depozit) |
| AD08.271 | Verificarea integrității coletelor | RETRAS | Retras la 13.12.2026 (carnea nu trece prin depozit) |
| AD08.272 | Înregistrarea condițiilor de recepție | RETRAS | Retras la 13.12.2026 (carnea nu trece prin depozit) |
| AD08.273 | Dovada fotografică a transferului conform procedurii | RETRAS | Retras la 13.12.2026 (carnea nu trece prin depozit) |
| AD08.274 | Confirmarea predării către depozit | RETRAS | Retras la 13.12.2026 (carnea nu trece prin depozit) |
| AD08.275 | Confirmarea recepției în depozit | RETRAS | Retras la 13.12.2026 (carnea nu trece prin depozit) |
| AD08.276 | Data și ora intrării în depozit | RETRAS | Retras la 13.12.2026 (carnea nu trece prin depozit) |
| AD08.277 | Intervalul de păstrare în depozit | RETRAS | Retras la 13.12.2026 (carnea nu trece prin depozit) |
| AD08.278 | Termenul maxim aplicabil produselor depozitate | RETRAS | Retras la 13.12.2026 (carnea nu trece prin depozit) |
| AD08.279 | Alertele privind expirarea perioadei admise | RETRAS | Retras la 13.12.2026 (carnea nu trece prin depozit) |
| AD08.280 | Localizarea internă a coletului unde este disponibilă | RETRAS | Retras la 13.12.2026 (carnea nu trece prin depozit) |
| AD08.281 | Identificarea coletelor pregătite pentru expediere | RETRAS | Retras la 13.12.2026 (carnea nu trece prin depozit) |
| AD08.282 | Curierul desemnat pentru continuarea transportului | RETRAS | Retras la 13.12.2026 (carnea nu trece prin depozit) |
| AD08.283 | Confirmarea predării din depozit | RETRAS | Retras la 13.12.2026 (carnea nu trece prin depozit) |
| AD08.284 | Confirmarea preluării de către următorul curier | RETRAS | Retras la 13.12.2026 (carnea nu trece prin depozit) |
| AD08.285 | Data și ora ieșirii din depozit | RETRAS | Retras la 13.12.2026 (carnea nu trece prin depozit) |
| AD08.286 | Reconcilierea stocului fizic cu evidența digitală | RETRAS | Retras la 13.12.2026 (carnea nu trece prin depozit) |
| AD08.287 | Identificarea diferențelor de inventar | RETRAS | Retras la 13.12.2026 (carnea nu trece prin depozit) |
| AD08.288 | Jurnalul transferurilor succesive de responsabilitate | RETRAS | Retras la 13.12.2026 (carnea nu trece prin depozit) |
| AD08.289 | Comenzile programate pentru predare | PARTIAL-AUTO | DELIV |
| AD08.290 | Punctul de livrare confirmat | PARTIAL-AUTO | DELIV |
| AD08.291 | Intervalul de livrare confirmat | PARTIAL-AUTO | DELIV |
| AD08.292 | Notificarea clientului privind apropierea livrării | PARTIAL-AUTO | ORD, DELIV, NOTIF |
| AD08.293 | Confirmarea sosirii curierului | PARTIAL-AUTO | DELIV |
| AD08.294 | Identificarea comenzii la predare | PARTIAL-AUTO | DELIV |
| AD08.295 | Verificarea codului QR aferent comenzii | PARTIAL-AUTO | QR |
| AD08.296 | Validarea accesului clientului la pagina propriei comenzi | MISSING-AUTO | doar context: ORD |
| AD08.297 | Identificarea coletelor efectiv predate | PARTIAL-AUTO | DELIV |
| AD08.298 | Confirmarea integrității coletelor la predare | PARTIAL-AUTO | DELIV |
| AD08.299 | Înregistrarea condițiilor de predare conform procedurii | PARTIAL-AUTO | DELIV |
| AD08.300 | Confirmarea predării de către curier | PARTIAL-AUTO | DELIV |
| AD08.301 | Confirmarea recepției de către client | MISSING-AUTO | doar context: ORD |
| AD08.302 | Dovada fotografică încărcată de client | PARTIAL-AUTO | ORD, LOG, KPI |
| AD08.303 | Înregistrarea datei și orei predării | PARTIAL-AUTO | DELIV |
| AD08.304 | Înregistrarea localizării evenimentului autorizat | PARTIAL-AUTO | COLD |
| AD08.305 | Diferențele cantitative raportate | MISSING-AUTO | doar context: KPI |
| AD08.306 | Neconformitățile raportate la recepție | PARTIAL-AUTO | INC, KPI |
| AD08.307 | Predarea parțială a unei comenzi | PARTIAL-AUTO | DELIV |
| AD08.308 | Statutul coletelor rămase nelivrate | PARTIAL-AUTO | DELIV |
| AD08.309 | Confirmarea finalizării livrării | PARTIAL-AUTO | DELIV |
| AD08.310 | Actualizarea automată a statutului comenzii | MISSING-AUTO | – |
| AD08.311 | Inițierea unei sesizări din evenimentul de recepție | PARTIAL-AUTO | INC |
| AD08.312 | Istoricul complet al predării finale | PARTIAL-AUTO | DELIV |
| AD08.313 | Registrul incidentelor logistice | PARTIAL-AUTO | INC |
| AD08.314 | Clasificarea incidentului conform procedurii existente | PARTIAL-AUTO | INC |
| AD08.315 | Identificarea misiunii afectate | MISSING-AUTO | – |
| AD08.316 | Identificarea comenzilor afectate | MISSING-AUTO | – |
| AD08.317 | Identificarea coletelor afectate | PARTIAL-AUTO | DELIV |
| AD08.318 | Responsabilul raportării incidentului | PARTIAL-AUTO | INC, KPI |
| AD08.319 | Data și ora incidentului | PARTIAL-AUTO | INC |
| AD08.320 | Localizarea asociată incidentului | PARTIAL-AUTO | COLD, INC |
| AD08.321 | Clientul indisponibil la predare | PARTIAL-AUTO | ORD, DELIV |
| AD08.322 | Adresa de livrare incorectă | PARTIAL-AUTO | DELIV |
| AD08.323 | Imposibilitatea accesului la punctul de livrare | PARTIAL-AUTO | DELIV |
| AD08.324 | Refuzul recepției produselor | MISSING-AUTO | – |
| AD08.325 | Defecțiunea vehiculului | MISSING-AUTO | – |
| AD08.326 | Accidentul sau întreruperea transportului | PARTIAL-AUTO | DELIV |
| AD08.327 | Defecțiunea instalației frigorifice | PARTIAL-AUTO | COLD, EQUIP |
| AD08.328 | Deteriorarea ambalajelor | MISSING-AUTO | – |
| AD08.329 | Pierderea coletelor | PARTIAL-AUTO | DELIV |
| AD08.330 | Diferențele de cantitate | MISSING-AUTO | – |
| AD08.331 | Scanarea nevalidă a codurilor QR | PARTIAL-AUTO | QR |
| AD08.332 | Indisponibilitatea interfeței digitale | MISSING-AUTO | – |
| AD08.333 | Dovezile foto și documentele incidentului | PARTIAL-AUTO | LOG, DOC, INC |
| AD08.334 | Identificarea responsabilului curent pentru produse | MISSING-AUTO | – |
| AD08.335 | Informarea managerului responsabil | MISSING-AUTO | doar context: MGR |
| AD08.336 | Informarea Adminului | MISSING-AUTO | – |
| AD08.337 | Informarea clientului conform procedurii | MISSING-AUTO | doar context: ORD |
| AD08.338 | Solicitarea unui vehicul de înlocuire | MISSING-AUTO | – |
| AD08.339 | Realocarea autorizată către alt curier | PARTIAL-AUTO | DELIV |
| AD08.340 | Utilizarea unui depozit temporar eligibil conform procedurii | RETRAS | Retras la 13.12.2026 (carnea nu trece prin depozit) |
| AD08.341 | Reprogramarea livrării dacă produsele rămân conforme | PARTIAL-AUTO | DELIV, TASK |
| AD08.342 | Returul fizic autorizat conform procedurii | MISSING-AUTO | – |
| AD08.343 | Blocarea redistribuirii produselor neconforme | PARTIAL-AUTO | INC |
| AD08.344 | Decizia competentă privind destinația produselor afectate | MISSING-AUTO | – |
| AD08.345 | Evaluarea impactului financiar al incidentului | PARTIAL-AUTO | ECON, INC |
| AD08.346 | Confirmarea soluționării incidentului | PARTIAL-AUTO | INC |
| AD08.347 | Istoricul intervențiilor și deciziilor | PARTIAL-AUTO | INC |
| AD08.348 | Exportul dosarului incidentului logistic | PARTIAL-AUTO | DOC, INC |
| AD08.349 | Schema aprobată de calcul al costurilor logistice | MISSING-AUTO | doar context: ECON |
| AD08.350 | Versiunea schemei aplicabile misiunii | MISSING-AUTO | – |
| AD08.351 | Contractul aplicabil serviciilor de transport | PARTIAL-AUTO | CONTR, DELIV |
| AD08.352 | Costul estimat al misiunii | MISSING-AUTO | doar context: ECON |
| AD08.353 | Costul real al misiunii | MISSING-AUTO | doar context: ECON |
| AD08.354 | Costul utilizării vehiculului | MISSING-AUTO | doar context: ECON |
| AD08.355 | Costul închirierii vehiculului | MISSING-AUTO | doar context: ECON |
| AD08.356 | Costul combustibilului | MISSING-AUTO | doar context: ECON |
| AD08.357 | Costul serviciilor curierului | PARTIAL-AUTO | ECON, DELIV |
| AD08.358 | Costurile rutiere documentate | PARTIAL-AUTO | ECON, DOC |
| AD08.359 | Costul depozitării temporare | RETRAS | Retras la 13.12.2026 (carnea nu trece prin depozit) |
| AD08.360 | Costurile logistice suplimentare autorizate | MISSING-AUTO | doar context: ECON |
| AD08.361 | Documentele justificative ale costurilor | PARTIAL-AUTO | ECON, DOC |
| AD08.362 | Cantitatea efectiv transportată | PARTIAL-AUTO | DELIV |
| AD08.363 | Cantitatea efectiv livrată | MISSING-AUTO | – |
| AD08.364 | Costul logistic per kilogram conform formulei aprobate | PARTIAL-AUTO | PRICE, ECON |
| AD08.365 | Repartizarea costurilor între gospodării | MISSING-AUTO | doar context: GOSP, ECON |
| AD08.366 | Repartizarea costurilor între loturi | MISSING-AUTO | doar context: LOT, ECON |
| AD08.367 | Repartizarea costurilor între comenzi conform schemei aprobate | MISSING-AUTO | doar context: ECON |
| AD08.368 | Verificarea evitării dublei alocări a costurilor | MISSING-AUTO | doar context: ECON |
| AD08.369 | Remunerația contractuală a curierului | PARTIAL-AUTO | CONTR, ECON, DELIV |
| AD08.370 | Statutul obligației de plată | PARTIAL-AUTO | PAY |
| AD08.371 | Statutul decontării curierului | PARTIAL-AUTO | PAY, DELIV |
| AD08.372 | Statutul decontării operatorului de transport | PARTIAL-AUTO | PAY, DELIV |
| AD08.373 | Statutul decontării operatorului de depozit | RETRAS | Retras la 13.12.2026 (carnea nu trece prin depozit) |
| AD08.374 | Diferențele dintre costurile estimate și reale | MISSING-AUTO | doar context: ECON |
| AD08.375 | Reconcilierea cu registrul financiar AD06 | MISSING-AUTO | doar context: ECON |
| AD08.376 | Raportul economic al misiunii logistice | MISSING-AUTO | doar context: ECON, KPI |
| AD08.377 | Cronologia completă a deplasării fiecărui colet | PARTIAL-AUTO | DELIV |
| AD08.378 | Identificarea producătorului inițial | MISSING-AUTO | – |
| AD08.379 | Identificarea lotului de proveniență | MISSING-AUTO | doar context: LOT |
| AD08.380 | Identificarea responsabilului inițial al coletului | PARTIAL-AUTO | DELIV |
| AD08.381 | Identificarea responsabilului curent al coletului | PARTIAL-AUTO | DELIV |
| AD08.382 | Identificarea fiecărui transfer de responsabilitate | MISSING-AUTO | – |
| AD08.383 | Identificarea persoanei care predă la fiecare transfer | MISSING-AUTO | – |
| AD08.384 | Identificarea persoanei care recepționează la fiecare transfer | MISSING-AUTO | – |
| AD08.385 | Data și ora fiecărui transfer | MISSING-AUTO | – |
| AD08.386 | Localizarea autorizată a fiecărui transfer | PARTIAL-AUTO | COLD |
| AD08.387 | Identificarea vehiculului la fiecare etapă | MISSING-AUTO | – |
| AD08.388 | Identificarea depozitului la fiecare etapă | RETRAS | Retras la 13.12.2026 (carnea nu trece prin depozit) |
| AD08.389 | Codurile QR asociate transferurilor prevăzute | PARTIAL-AUTO | QR |
| AD08.390 | Statutul validării fiecărui cod QR | PARTIAL-AUTO | QR |
| AD08.391 | Dovezile fotografice asociate transferurilor | PARTIAL-AUTO | LOG, KPI |
| AD08.392 | Condițiile frigorifice asociate fiecărei etape | PARTIAL-AUTO | COLD |
| AD08.393 | Identificarea întreruperilor de trasabilitate | PARTIAL-AUTO | AUDIT |
| AD08.394 | Identificarea transferurilor neconfirmate | MISSING-AUTO | – |
| AD08.395 | Identificarea scanărilor duplicate | MISSING-AUTO | – |
| AD08.396 | Identificarea transferurilor efectuate în ordine nevalidă | MISSING-AUTO | – |
| AD08.397 | Blocarea modificării directe a evenimentelor confirmate | MISSING-AUTO | – |
| AD08.398 | Corectarea documentată și autorizată a erorilor | PARTIAL-AUTO | DOC |
| AD08.399 | Trasabilitatea inversă de la client la lotul producător | PARTIAL-AUTO | LOT, ORD, AUDIT |
| AD08.400 | Identificarea tuturor destinatarilor unui lot afectat | MISSING-AUTO | doar context: LOT |
| AD08.401 | Identificarea coletelor potențial afectate de un incident comun | PARTIAL-AUTO | DELIV, INC |
| AD08.402 | Exportul dosarului complet de trasabilitate logistică | PARTIAL-AUTO | DOC, AUDIT |
| AD08.403 | Numărul total de misiuni logistice | MISSING-AUTO | – |
| AD08.404 | Numărul misiunilor finalizate | MISSING-AUTO | – |
| AD08.405 | Numărul misiunilor cu incidente | PARTIAL-AUTO | INC |
| AD08.406 | Numărul total de comenzi transportate | PARTIAL-AUTO | DELIV |
| AD08.407 | Numărul total de comenzi livrate | MISSING-AUTO | – |
| AD08.408 | Numărul total de colete transportate | PARTIAL-AUTO | DELIV |
| AD08.409 | Cantitatea totală transportată | PARTIAL-AUTO | DELIV |
| AD08.410 | Cantitatea totală livrată | MISSING-AUTO | – |
| AD08.411 | Cantitatea rămasă nelivrată | MISSING-AUTO | – |
| AD08.412 | Rata livrărilor finalizate | PARTIAL-AUTO | DELIV |
| AD08.413 | Rata livrărilor la termen | PARTIAL-AUTO | DELIV, TASK |
| AD08.414 | Rata livrărilor nereușite | PARTIAL-AUTO | DELIV |
| AD08.415 | Rata incidentelor logistice | PARTIAL-AUTO | INC |
| AD08.416 | Durata medie a transportului | PARTIAL-AUTO | DELIV |
| AD08.417 | Durata medie a opririlor | MISSING-AUTO | – |
| AD08.418 | Durata medie de depozitare temporară | RETRAS | Retras la 13.12.2026 (carnea nu trece prin depozit) |
| AD08.419 | Distanța totală parcursă | PARTIAL-AUTO | GEO |
| AD08.420 | Gradul mediu de utilizare a vehiculelor | MISSING-AUTO | – |
| AD08.421 | Costul logistic total | MISSING-AUTO | doar context: ECON |
| AD08.422 | Costul logistic mediu per kilogram | PARTIAL-AUTO | PRICE, ECON |
| AD08.423 | Costul logistic mediu per comandă | MISSING-AUTO | doar context: ORD, ECON |
| AD08.424 | Comparația costurilor între rute | MISSING-AUTO | doar context: ECON |
| AD08.425 | Comparația costurilor între teritorii | PARTIAL-AUTO | ECON, GEO |
| AD08.426 | Comparația transportului direct cu transportul prin depozit | RETRAS | Retras la 13.12.2026 (carnea nu trece prin depozit) |
| AD08.427 | Evaluarea performanței curierilor | PARTIAL-AUTO | DELIV |
| AD08.428 | Evaluarea performanței operatorilor logistici | MISSING-AUTO | – |
| AD08.429 | Evoluția istorică a incidentelor | PARTIAL-AUTO | INC |
| AD08.430 | Evoluția istorică a costurilor logistice | MISSING-AUTO | doar context: ECON |
| AD08.431 | Identificarea rutelor ineficiente | MISSING-AUTO | – |
| AD08.432 | Identificarea capacității logistice neutilizate | PARTIAL-AUTO | CAP |
| AD08.433 | Identificarea necesarului de capacitate suplimentară | PARTIAL-AUTO | CAP |
| AD08.434 | Prognoza volumului logistic pentru ciclurile următoare | PARTIAL-AUTO | LOT, SIM |
| AD08.435 | Registrul restricțiilor logistice active | MISSING-AUTO | – |
| AD08.436 | Registrul aprobărilor operaționale | MISSING-AUTO | – |
| AD08.437 | Registrul intervențiilor Adminului | PARTIAL-AUTO | INC |
| AD08.438 | Jurnalul modificărilor planificării | PARTIAL-AUTO | LOG, SIM |
| AD08.439 | Jurnalul accesului la datele logistice sensibile | PARTIAL-AUTO | LOG |
| AD08.440 | Jurnalul modificărilor responsabilităților | PARTIAL-AUTO | LOG |
| AD08.441 | Jurnalul modificărilor rutelor | PARTIAL-AUTO | LOG |
| AD08.442 | Jurnalul modificărilor misiunilor | PARTIAL-AUTO | LOG |
| AD08.443 | Jurnalul validărilor codurilor QR | PARTIAL-AUTO | QR, LOG |
| AD08.444 | Reconcilierea coletelor expediate cu cele recepționate | PARTIAL-AUTO | DELIV |
| AD08.445 | Reconcilierea cantităților produse cu cele transportate | PARTIAL-AUTO | DELIV |
| AD08.446 | Reconcilierea cantităților transportate cu cele livrate | PARTIAL-AUTO | DELIV |
| AD08.447 | Verificarea obligațiilor logistice restante | MISSING-AUTO | – |
| AD08.448 | Verificarea completitudinii dovezilor de livrare | PARTIAL-AUTO | DELIV, LOG |
| AD08.449 | Confirmarea închiderii operaționale a misiunii | MISSING-AUTO | – |
| AD08.450 | Confirmarea închiderii financiare prin AD06 | MISSING-AUTO | doar context: ECON |
| AD08.451 | Arhivarea dosarului misiunii | PARTIAL-AUTO | DOC |
| AD08.452 | Exportul dosarului individual al curierului | PARTIAL-AUTO | DELIV, DOC |
| AD08.453 | Exportul dosarului vehiculului | PARTIAL-AUTO | DOC |
| AD08.454 | Exportul dosarului depozitului temporar | RETRAS | Retras la 13.12.2026 (carnea nu trece prin depozit) |
| AD08.455 | Exportul dosarului rutei logistice | PARTIAL-AUTO | DOC |
| AD08.456 | Exportul raportului logistic consolidat | MISSING-AUTO | doar context: KPI |
