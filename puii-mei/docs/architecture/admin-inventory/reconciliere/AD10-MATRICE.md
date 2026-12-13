# AD10 — matricea de reconciliere (pre-clasificare)

Generat de `scripts/docs/reconciliere-ad.mjs` din `../AD10.md` (711 ID-uri, text original). Codurile din coloana „Componente” sunt definite în `CATALOG.md`. **Pre-clasificare**: `PARTIAL-AUTO` înseamnă că o componentă din cod atinge funcționalitatea, nu că o acoperă; `IMPLEMENTED` se acordă doar la verificarea manuală. Permisiunea pentru toate rândurile: rol `admin` (`requireUser`), fără capabilitate VAMA per funcție.

| Status | Număr |
|---|---:|
| PARTIAL-AUTO | 330 |
| MISSING-AUTO | 380 |
| MISSING (confirmat) | 1 |
| **Total** | **711** |

## ID-uri

| ID | Funcționalitate | Status | Componente / motiv |
|---|---|---|---|
| AD10.001 | Situația sanitar-veterinară consolidată a rețelei | PARTIAL-AUTO | VET |
| AD10.002 | Harta gospodăriilor conforme | PARTIAL-AUTO | GOSP, GEO |
| AD10.003 | Harta gospodăriilor cu neconformități | PARTIAL-AUTO | GOSP, INC, GEO |
| AD10.004 | Harta gospodăriilor cu restricții active | PARTIAL-AUTO | GOSP, GEO |
| AD10.005 | Numărul gospodăriilor conforme | MISSING-AUTO | doar context: GOSP |
| AD10.006 | Numărul gospodăriilor în curs de verificare | MISSING-AUTO | doar context: GOSP |
| AD10.007 | Numărul gospodăriilor cu documente incomplete | PARTIAL-AUTO | GOSP, DOC |
| AD10.008 | Numărul gospodăriilor suspendate | PARTIAL-AUTO | GOSP, USER |
| AD10.009 | Numărul loturilor active conforme | MISSING-AUTO | doar context: LOT |
| AD10.010 | Numărul loturilor aflate sub supraveghere | MISSING-AUTO | doar context: LOT |
| AD10.011 | Numărul loturilor restricționate | MISSING-AUTO | doar context: LOT |
| AD10.012 | Numărul incidentelor sanitare active | PARTIAL-AUTO | VET, INC |
| AD10.013 | Numărul incidentelor soluționate | PARTIAL-AUTO | INC |
| AD10.014 | Calendarul central al controalelor | MISSING-AUTO | doar context: TASK |
| AD10.015 | Controalele programate pentru ziua curentă | MISSING-AUTO | – |
| AD10.016 | Controalele restante | MISSING-AUTO | – |
| AD10.017 | Măsurile corective restante | MISSING-AUTO | – |
| AD10.018 | Documentele apropiate de expirare | PARTIAL-AUTO | DOC |
| AD10.019 | Alertele sanitar-veterinare active | PARTIAL-AUTO | VET, NOTIF |
| AD10.020 | Situația conformității pe teritorii | PARTIAL-AUTO | GEO |
| AD10.021 | Situația conformității pe gospodării | MISSING-AUTO | doar context: GOSP |
| AD10.022 | Situația conformității pe loturi | MISSING-AUTO | doar context: LOT |
| AD10.023 | Filtrarea datelor după perioadă și responsabilitate | PARTIAL-AUTO | FILTER |
| AD10.024 | Navigarea din alertă către dosarul operațional asociat | PARTIAL-AUTO | DOC, NOTIF |
| AD10.025 | Registrul medicilor veterinari colaboratori | PARTIAL-AUTO | VET |
| AD10.026 | Identificatorul unic al medicului veterinar | PARTIAL-AUTO | VET |
| AD10.027 | Profilul individual | MISSING-AUTO | – |
| AD10.028 | Datele de identificare profesională | MISSING-AUTO | – |
| AD10.029 | Datele de contact | MISSING-AUTO | – |
| AD10.030 | Documentele profesionale aplicabile | PARTIAL-AUTO | DOC |
| AD10.031 | Statutul verificării dreptului de practică | MISSING-AUTO | – |
| AD10.032 | Valabilitatea documentelor | PARTIAL-AUTO | DOC |
| AD10.033 | Contractele de colaborare | PARTIAL-AUTO | CONTR |
| AD10.034 | Aria teritorială deservită | PARTIAL-AUTO | GEO |
| AD10.035 | Gospodăriile repartizate | MISSING-AUTO | doar context: GOSP |
| AD10.036 | Loturile aflate sub supraveghere | MISSING-AUTO | doar context: LOT |
| AD10.037 | Disponibilitatea comunicată | MISSING-AUTO | – |
| AD10.038 | Calendarul vizitelor | MISSING-AUTO | doar context: TASK |
| AD10.039 | Vizitele efectuate | MISSING-AUTO | – |
| AD10.040 | Vizitele restante | MISSING-AUTO | – |
| AD10.041 | Controalele și constatările înregistrate | MISSING-AUTO | – |
| AD10.042 | Documentele emise | PARTIAL-AUTO | DOC |
| AD10.043 | Intervențiile efectuate | PARTIAL-AUTO | INC |
| AD10.044 | Serviciile facturate | PARTIAL-AUTO | LEGAL |
| AD10.045 | Reconcilierea serviciilor prin AD06 | MISSING-AUTO | – |
| AD10.046 | Statutul colaborării | MISSING-AUTO | – |
| AD10.047 | Dosarul individual al medicului veterinar | PARTIAL-AUTO | VET, DOC |
| AD10.048 | Registrul cerințelor aplicabile aprobate de Master | MISSING-AUTO | – |
| AD10.049 | Versiunea cerințelor aplicabile gospodăriei | MISSING-AUTO | doar context: GOSP |
| AD10.050 | Registrul documentelor sanitar-veterinare | PARTIAL-AUTO | VET, DOC |
| AD10.051 | Identificatorul documentului | PARTIAL-AUTO | DOC |
| AD10.052 | Tipul documentului conform catalogului aprobat | PARTIAL-AUTO | DOC |
| AD10.053 | Gospodăria titulară | MISSING-AUTO | doar context: GOSP |
| AD10.054 | Autoritatea sau emitentul documentului | PARTIAL-AUTO | DOC |
| AD10.055 | Numărul oficial al documentului | PARTIAL-AUTO | DOC |
| AD10.056 | Data emiterii | MISSING-AUTO | – |
| AD10.057 | Data intrării în vigoare | MISSING-AUTO | – |
| AD10.058 | Data expirării unde este aplicabilă | PARTIAL-AUTO | DOC |
| AD10.059 | Documentul digital original | PARTIAL-AUTO | DOC |
| AD10.060 | Statutul verificării documentului | PARTIAL-AUTO | DOC |
| AD10.061 | Documentele obligatorii lipsă | PARTIAL-AUTO | DOC |
| AD10.062 | Documentele incomplete | PARTIAL-AUTO | DOC |
| AD10.063 | Documentele expirate | PARTIAL-AUTO | DOC |
| AD10.064 | Documentele suspendate sau retrase | PARTIAL-AUTO | DOC, USER |
| AD10.065 | Condițiile specifice înscrise în documente | PARTIAL-AUTO | DOC |
| AD10.066 | Restricțiile derivate din documente | PARTIAL-AUTO | DOC |
| AD10.067 | Alertele înainte de expirare | PARTIAL-AUTO | DOC, NOTIF |
| AD10.068 | Solicitarea completării documentației | PARTIAL-AUTO | DOC |
| AD10.069 | Confirmarea reînnoirii documentelor | PARTIAL-AUTO | DOC |
| AD10.070 | Istoricul documentelor înlocuite | PARTIAL-AUTO | DOC |
| AD10.071 | Prevenirea activării neautorizate a gospodăriei | MISSING-AUTO | doar context: GOSP |
| AD10.072 | Prevenirea continuării activităților restricționate | MISSING-AUTO | – |
| AD10.073 | Escaladarea neclarităților către specialiști | MISSING-AUTO | – |
| AD10.074 | Istoricul verificărilor documentare | PARTIAL-AUTO | DOC |
| AD10.075 | Dosarul sanitar-veterinar al gospodăriei | PARTIAL-AUTO | GOSP, VET, DOC |
| AD10.076 | Lista gospodăriilor candidate pentru verificare | MISSING-AUTO | doar context: GOSP |
| AD10.077 | Lista condițiilor aprobate pentru activare | MISSING-AUTO | – |
| AD10.078 | Versiunea checklistului aplicabil | MISSING-AUTO | – |
| AD10.079 | Verificarea infrastructurii existente | PARTIAL-AUTO | EQUIP |
| AD10.080 | Verificarea țarcurilor disponibile | PARTIAL-AUTO | TARC |
| AD10.081 | Verificarea spațiilor interioare | MISSING-AUTO | – |
| AD10.082 | Verificarea spațiului de depozitare a furajelor | PARTIAL-AUTO | FEED, DEPOT |
| AD10.083 | Verificarea sursei de apă conform procedurii aplicabile | MISSING-AUTO | – |
| AD10.084 | Verificarea echipamentelor de adăpare | PARTIAL-AUTO | EQUIP |
| AD10.085 | Verificarea echipamentelor de furajare | PARTIAL-AUTO | FEED, EQUIP |
| AD10.086 | Verificarea condițiilor de încălzire | MISSING-AUTO | – |
| AD10.087 | Verificarea condițiilor de ventilație | MISSING-AUTO | – |
| AD10.088 | Verificarea posibilității de igienizare | MISSING-AUTO | – |
| AD10.089 | Verificarea măsurilor de biosecuritate | PARTIAL-AUTO | VET |
| AD10.090 | Verificarea gestionării deșeurilor | MISSING-AUTO | – |
| AD10.091 | Verificarea condițiilor aplicabile sacrificării în gospodărie | PARTIAL-AUTO | GOSP, SLAUGHTER |
| AD10.092 | Verificarea documentației obligatorii | PARTIAL-AUTO | DOC |
| AD10.093 | Confirmarea managerului local | MISSING-AUTO | doar context: MGR |
| AD10.094 | Confirmarea verificării independente unde este necesară | MISSING-AUTO | – |
| AD10.095 | Confirmarea personalului competent | MISSING-AUTO | – |
| AD10.096 | Identificarea condițiilor neîndeplinite | MISSING-AUTO | – |
| AD10.097 | Generarea sarcinilor de remediere | MISSING-AUTO | doar context: TASK |
| AD10.098 | Confirmarea remedierii | MISSING-AUTO | – |
| AD10.099 | Confirmarea eligibilității înainte de activare | MISSING-AUTO | – |
| AD10.100 | Activarea operațională prin AD02 | MISSING-AUTO | – |
| AD10.101 | Istoricul deciziilor de eligibilitate | MISSING-AUTO | – |
| AD10.102 | Planul de biosecuritate aplicabil gospodăriei | PARTIAL-AUTO | GOSP, VET |
| AD10.103 | Versiunea planului aprobat | MISSING-AUTO | – |
| AD10.104 | Identificarea zonelor operaționale | PARTIAL-AUTO | GEO |
| AD10.105 | Identificarea căilor de acces | MISSING-AUTO | – |
| AD10.106 | Evidența punctelor de igienizare | MISSING-AUTO | – |
| AD10.107 | Evidența echipamentelor de protecție | PARTIAL-AUTO | EQUIP |
| AD10.108 | Disponibilitatea materialelor de biosecuritate | PARTIAL-AUTO | VET |
| AD10.109 | Registrul persoanelor care intră în zonele controlate | MISSING-AUTO | – |
| AD10.110 | Data și ora accesului unde este necesar | MISSING-AUTO | – |
| AD10.111 | Motivul accesului | MISSING-AUTO | – |
| AD10.112 | Responsabilul care confirmă accesul | MISSING-AUTO | – |
| AD10.113 | Evidența vizitelor managerilor | MISSING-AUTO | doar context: MGR |
| AD10.114 | Evidența vizitelor medicilor veterinari | PARTIAL-AUTO | VET |
| AD10.115 | Evidența accesului furnizorilor în zonele autorizate | PARTIAL-AUTO | FEED |
| AD10.116 | Verificarea respectării procedurilor de acces | MISSING-AUTO | – |
| AD10.117 | Confirmarea igienizării conform programului | MISSING-AUTO | – |
| AD10.118 | Evidența dezinfecțiilor programate | MISSING-AUTO | – |
| AD10.119 | Evidența dezinfecțiilor efectuate | MISSING-AUTO | – |
| AD10.120 | Produsele utilizate conform procedurilor aprobate | MISSING-AUTO | – |
| AD10.121 | Documentele justificative ale produselor | PARTIAL-AUTO | DOC |
| AD10.122 | Măsurile de control al dăunătorilor | PARTIAL-AUTO | USER |
| AD10.123 | Evidența intervențiilor de combatere a dăunătorilor | PARTIAL-AUTO | INC |
| AD10.124 | Identificarea accesului animalelor neautorizate | MISSING-AUTO | – |
| AD10.125 | Identificarea riscurilor de contaminare | MISSING-AUTO | – |
| AD10.126 | Identificarea încălcărilor procedurilor | MISSING-AUTO | – |
| AD10.127 | Dovezile foto și video autorizate | PARTIAL-AUTO | LOG |
| AD10.128 | Sarcinile corective de biosecuritate | PARTIAL-AUTO | VET, TASK |
| AD10.129 | Verificarea măsurilor aplicate | MISSING-AUTO | – |
| AD10.130 | Restricțiile de acces active | MISSING-AUTO | – |
| AD10.131 | Istoricul complet al evenimentelor de biosecuritate | PARTIAL-AUTO | VET |
| AD10.132 | Suprafața utilă verificată per țarc | PARTIAL-AUTO | TARC |
| AD10.133 | Capacitatea maximă aprobată per țarc | PARTIAL-AUTO | TARC, CAP |
| AD10.134 | Efectivul real actualizat | MISSING-AUTO | – |
| AD10.135 | Greutatea medie estimată | PARTIAL-AUTO | WEIGH |
| AD10.136 | Biomasa estimată | PARTIAL-AUTO | WEIGH |
| AD10.137 | Densitatea estimată exprimată în kg/mp | PARTIAL-AUTO | TARC |
| AD10.138 | Verificarea limitei interne de 22 kg/mp la maturitate | MISSING-AUTO | – |
| AD10.139 | Identificarea depășirilor estimate | MISSING-AUTO | – |
| AD10.140 | Identificarea depășirilor constatate | MISSING-AUTO | – |
| AD10.141 | Verificarea disponibilității spațiului pe etape de creștere | MISSING-AUTO | – |
| AD10.142 | Confirmarea condițiilor din etapa inițială | MISSING-AUTO | – |
| AD10.143 | Confirmarea condițiilor din etapa ulterioară | MISSING-AUTO | – |
| AD10.144 | Verificarea condițiilor specifice exploatării de vară | MISSING-AUTO | – |
| AD10.145 | Verificarea condițiilor specifice exploatării de iarnă | MISSING-AUTO | – |
| AD10.146 | Verificarea accesului la apă | MISSING-AUTO | – |
| AD10.147 | Verificarea accesului la furaje | PARTIAL-AUTO | FEED |
| AD10.148 | Verificarea stării echipamentelor | PARTIAL-AUTO | EQUIP |
| AD10.149 | Evidența temperaturilor măsurate | PARTIAL-AUTO | COLD |
| AD10.150 | Evidența parametrilor de mediu disponibili | MISSING-AUTO | – |
| AD10.151 | Identificarea abaterilor de la parametrii aprobați | MISSING-AUTO | – |
| AD10.152 | Verificarea stării așternutului | MISSING-AUTO | – |
| AD10.153 | Identificarea riscurilor privind bunăstarea păsărilor | PARTIAL-AUTO | VET |
| AD10.154 | Solicitarea verificărilor în teren | MISSING-AUTO | – |
| AD10.155 | Confirmarea măsurilor corective | MISSING-AUTO | – |
| AD10.156 | Istoricul conformității condițiilor de creștere | MISSING-AUTO | – |
| AD10.157 | Planul aprobat al celor 14 poziții de rotație | PARTIAL-AUTO | TARC |
| AD10.158 | Identificarea poziției curente a țarcului mobil | PARTIAL-AUTO | TARC |
| AD10.159 | Poziția programată pentru ziua curentă | MISSING-AUTO | – |
| AD10.160 | Confirmarea mutării zilnice în perioada aplicabilă | PARTIAL-AUTO | LOG |
| AD10.161 | Data și ora mutării | MISSING-AUTO | – |
| AD10.162 | Localizarea confirmată a mutării | PARTIAL-AUTO | COLD |
| AD10.163 | Dovada fotografică a mutării | PARTIAL-AUTO | LOG, KPI |
| AD10.164 | Verificarea respectării succesiunii pozițiilor | PARTIAL-AUTO | TARC |
| AD10.165 | Confirmarea revenirii de la poziția 14 la poziția 1 | MISSING-AUTO | – |
| AD10.166 | Identificarea mutărilor neconfirmate | MISSING-AUTO | – |
| AD10.167 | Identificarea abaterilor de la traseul aprobat | PARTIAL-AUTO | DELIV |
| AD10.168 | Starea suprafețelor utilizate | MISSING-AUTO | – |
| AD10.169 | Restricțiile temporare privind utilizarea suprafețelor | MISSING-AUTO | – |
| AD10.170 | Confirmarea întreținerii țarcului | PARTIAL-AUTO | TARC |
| AD10.171 | Confirmarea igienizării echipamentelor | PARTIAL-AUTO | EQUIP |
| AD10.172 | Confirmarea activităților zilnice privind așternutul de iarnă | PARTIAL-AUTO | LOG |
| AD10.173 | Identificarea activităților obligatorii restante | MISSING-AUTO | – |
| AD10.174 | Solicitarea intervenției managerului local | PARTIAL-AUTO | MGR, INC |
| AD10.175 | Verificarea remedierii | MISSING-AUTO | – |
| AD10.176 | Istoricul rotației și igienei zilnice | PARTIAL-AUTO | TARC, LOG |
| AD10.177 | Țarcurile programate pentru populare | PARTIAL-AUTO | TARC |
| AD10.178 | Loturile programate pentru activare | MISSING-AUTO | doar context: LOT |
| AD10.179 | Confirmarea finalizării ciclului anterior | MISSING-AUTO | doar context: LOT |
| AD10.180 | Confirmarea depopulării țarcului | PARTIAL-AUTO | TARC |
| AD10.181 | Confirmarea îndepărtării materialelor reziduale | MISSING-AUTO | – |
| AD10.182 | Confirmarea curățării | MISSING-AUTO | – |
| AD10.183 | Confirmarea dezinfecției | MISSING-AUTO | – |
| AD10.184 | Documentarea operațiunilor efectuate | PARTIAL-AUTO | DOC |
| AD10.185 | Data începerii repausului sanitar | PARTIAL-AUTO | VET |
| AD10.186 | Durata repausului conform procedurii aplicabile | MISSING-AUTO | – |
| AD10.187 | Data estimată a finalizării repausului | MISSING-AUTO | – |
| AD10.188 | Numărul de zile rămase | MISSING-AUTO | – |
| AD10.189 | Confirmarea finalizării repausului sanitar | PARTIAL-AUTO | VET |
| AD10.190 | Verificarea restricțiilor epidemiologice active | MISSING-AUTO | – |
| AD10.191 | Verificarea echipamentelor înainte de populare | PARTIAL-AUTO | EQUIP |
| AD10.192 | Verificarea disponibilității apei | MISSING-AUTO | – |
| AD10.193 | Verificarea aprovizionării integrale cu furaje prin AD09 | PARTIAL-AUTO | FEED |
| AD10.194 | Verificarea documentelor puilor de o zi | PARTIAL-AUTO | DOC |
| AD10.195 | Confirmarea condițiilor obligatorii înainte de recepție | MISSING-AUTO | – |
| AD10.196 | Confirmarea personalului competent unde este necesară | MISSING-AUTO | – |
| AD10.197 | Blocarea repopulării în cazul condițiilor neîndeplinite | MISSING-AUTO | – |
| AD10.198 | Confirmarea autorizată a disponibilității țarcului | PARTIAL-AUTO | TARC |
| AD10.199 | Istoricul pregătirilor sanitare | PARTIAL-AUTO | VET |
| AD10.200 | Identificarea furnizorului | PARTIAL-AUTO | FEED |
| AD10.201 | Identificarea lotului de proveniență | MISSING-AUTO | doar context: LOT |
| AD10.202 | Documentele de proveniență | PARTIAL-AUTO | DOC |
| AD10.203 | Documentele sanitar-veterinare aplicabile | PARTIAL-AUTO | VET, DOC |
| AD10.204 | Data și ora recepției | MISSING-AUTO | – |
| AD10.205 | Condițiile de transport documentate | PARTIAL-AUTO | DELIV, DOC |
| AD10.206 | Efectivul comandat | MISSING-AUTO | doar context: ORD |
| AD10.207 | Efectivul recepționat | MISSING-AUTO | – |
| AD10.208 | Efectivul acceptat | PARTIAL-AUTO | CONTR |
| AD10.209 | Efectivul respins | MISSING-AUTO | – |
| AD10.210 | Mortalitatea constatată la recepție | PARTIAL-AUTO | MORT |
| AD10.211 | Neconformitățile observate la recepție | PARTIAL-AUTO | INC |
| AD10.212 | Dovezile fotografice | PARTIAL-AUTO | LOG, KPI |
| AD10.213 | Confirmarea gospodarului | MISSING-AUTO | doar context: GOSP |
| AD10.214 | Confirmarea managerului local | MISSING-AUTO | doar context: MGR |
| AD10.215 | Evaluarea personalului competent dacă este necesară | MISSING-AUTO | – |
| AD10.216 | Restricțiile aplicate lotului recepționat | MISSING-AUTO | doar context: LOT |
| AD10.217 | Confirmarea măsurilor corective | MISSING-AUTO | – |
| AD10.218 | Asocierea recepției cu AD09 | MISSING-AUTO | – |
| AD10.219 | Dosarul de conformitate al recepției | PARTIAL-AUTO | DOC |
| AD10.220 | Calendarul operațional pentru ciclul de 60 de zile | MISSING-AUTO | doar context: LOT, TASK |
| AD10.221 | Identificarea zilei curente de creștere | MISSING-AUTO | – |
| AD10.222 | Programul controalelor aprobat | MISSING-AUTO | – |
| AD10.223 | Versiunea programului aplicabil | MISSING-AUTO | – |
| AD10.224 | Controalele obligatorii programate | MISSING-AUTO | – |
| AD10.225 | Vizitele suplimentare solicitate | MISSING-AUTO | – |
| AD10.226 | Identificarea responsabilului fiecărui control | PARTIAL-AUTO | USER |
| AD10.227 | Gospodăria vizată | MISSING-AUTO | doar context: GOSP |
| AD10.228 | Țarcul vizat | PARTIAL-AUTO | TARC |
| AD10.229 | Lotul vizat | MISSING-AUTO | doar context: LOT |
| AD10.230 | Data programată | MISSING-AUTO | – |
| AD10.231 | Intervalul orar confirmat | MISSING-AUTO | – |
| AD10.232 | Confirmarea disponibilității gospodarului | MISSING-AUTO | doar context: GOSP |
| AD10.233 | Confirmarea disponibilității medicului veterinar | PARTIAL-AUTO | VET |
| AD10.234 | Notificarea managerului responsabil | PARTIAL-AUTO | MGR, NOTIF |
| AD10.235 | Confirmarea efectuării controlului | MISSING-AUTO | – |
| AD10.236 | Identificarea controalelor neefectuate | MISSING-AUTO | – |
| AD10.237 | Identificarea întârzierilor | MISSING-AUTO | – |
| AD10.238 | Reprogramarea conform procedurii | MISSING-AUTO | doar context: TASK |
| AD10.239 | Escaladarea controalelor restante | MISSING-AUTO | – |
| AD10.240 | Calendarul integrat cu AD03 și AD04 | MISSING-AUTO | doar context: TASK |
| AD10.241 | Istoricul modificărilor programării | MISSING-AUTO | doar context: TASK |
| AD10.242 | Registrul central al controalelor | MISSING-AUTO | – |
| AD10.243 | Identificatorul unic al controlului | MISSING-AUTO | – |
| AD10.244 | Tipul controlului conform catalogului existent | MISSING-AUTO | – |
| AD10.245 | Controlul programat | PARTIAL-AUTO | USER |
| AD10.246 | Controlul suplimentar | PARTIAL-AUTO | USER |
| AD10.247 | Controlul independent sau inopinat | PARTIAL-AUTO | USER |
| AD10.248 | Medicul veterinar sau inspectorul responsabil | PARTIAL-AUTO | VET |
| AD10.249 | Managerul participant | MISSING-AUTO | doar context: MGR |
| AD10.250 | Gospodarul participant | MISSING-AUTO | doar context: GOSP |
| AD10.251 | Data și ora începerii | MISSING-AUTO | – |
| AD10.252 | Data și ora finalizării | MISSING-AUTO | – |
| AD10.253 | Localizarea controlului când este autorizată | PARTIAL-AUTO | COLD |
| AD10.254 | Gospodăria verificată | MISSING-AUTO | doar context: GOSP |
| AD10.255 | Țarcurile verificate | PARTIAL-AUTO | TARC |
| AD10.256 | Loturile verificate | MISSING-AUTO | doar context: LOT |
| AD10.257 | Checklistul aplicabil | MISSING-AUTO | – |
| AD10.258 | Versiunea checklistului | MISSING-AUTO | – |
| AD10.259 | Constatările consemnate | MISSING-AUTO | – |
| AD10.260 | Rezultatele evaluării efectivului | MISSING-AUTO | – |
| AD10.261 | Rezultatele verificării infrastructurii | PARTIAL-AUTO | EQUIP |
| AD10.262 | Rezultatele verificării biosecurității | PARTIAL-AUTO | VET |
| AD10.263 | Rezultatele verificării furajelor | PARTIAL-AUTO | FEED |
| AD10.264 | Rezultatele verificării apei | MISSING-AUTO | – |
| AD10.265 | Rezultatele verificării documentelor | PARTIAL-AUTO | DOC |
| AD10.266 | Neconformitățile identificate | PARTIAL-AUTO | INC |
| AD10.267 | Clasificarea neconformităților conform procedurii | PARTIAL-AUTO | INC |
| AD10.268 | Dovezile foto și video | PARTIAL-AUTO | LOG |
| AD10.269 | Documentele emise de personalul competent | PARTIAL-AUTO | DOC |
| AD10.270 | Măsurile recomandate | MISSING-AUTO | doar context: ORD |
| AD10.271 | Măsurile obligatorii consemnate | MISSING-AUTO | – |
| AD10.272 | Termenele de remediere | MISSING-AUTO | doar context: TASK |
| AD10.273 | Restricțiile rezultate | MISSING-AUTO | – |
| AD10.274 | Confirmarea raportului de control | PARTIAL-AUTO | USER, KPI |
| AD10.275 | Prevenirea modificării directe a raportului confirmat | MISSING-AUTO | doar context: KPI |
| AD10.276 | Corecțiile documentate și autorizate | PARTIAL-AUTO | DOC |
| AD10.277 | Istoricul controalelor | MISSING-AUTO | – |
| AD10.278 | Exportul raportului individual | MISSING-AUTO | doar context: KPI |
| AD10.279 | Registrul observațiilor zilnice | PARTIAL-AUTO | LOG |
| AD10.280 | Gospodăria asociată | MISSING-AUTO | doar context: GOSP |
| AD10.281 | Țarcul asociat | PARTIAL-AUTO | TARC |
| AD10.282 | Lotul asociat | MISSING-AUTO | doar context: LOT |
| AD10.283 | Ziua curentă a ciclului | MISSING-AUTO | doar context: LOT |
| AD10.284 | Efectivul real | MISSING-AUTO | – |
| AD10.285 | Starea generală raportată | MISSING-AUTO | doar context: KPI |
| AD10.286 | Comportamentul neobișnuit raportat | MISSING-AUTO | doar context: KPI |
| AD10.287 | Modificările apetitului raportate | MISSING-AUTO | doar context: KPI |
| AD10.288 | Modificările consumului de apă raportate | MISSING-AUTO | doar context: KPI |
| AD10.289 | Abaterile de creștere observate | MISSING-AUTO | – |
| AD10.290 | Semnele clinice raportate fără diagnostic automat | MISSING-AUTO | doar context: KPI |
| AD10.291 | Fotografiile și înregistrările video disponibile | PARTIAL-AUTO | LOG |
| AD10.292 | Observațiile gospodarului | MISSING-AUTO | doar context: GOSP |
| AD10.293 | Observațiile managerului local | MISSING-AUTO | doar context: MGR |
| AD10.294 | Observațiile medicului veterinar | PARTIAL-AUTO | VET |
| AD10.295 | Confirmarea completării jurnalului | PARTIAL-AUTO | LOG |
| AD10.296 | Identificarea înregistrărilor lipsă | MISSING-AUTO | – |
| AD10.297 | Identificarea abaterilor față de referințele aprobate | MISSING-AUTO | – |
| AD10.298 | Alertele generate conform pragurilor aprobate | PARTIAL-AUTO | NOTIF |
| AD10.299 | Solicitarea evaluării medicale autorizate | MISSING-AUTO | – |
| AD10.300 | Separarea suspiciunilor de constatările confirmate | MISSING-AUTO | – |
| AD10.301 | Istoricul evoluției stării lotului | MISSING-AUTO | doar context: LOT |
| AD10.302 | Interzicerea diagnosticului automat neconfirmat | MISSING-AUTO | – |
| AD10.303 | Registrul central al mortalității | PARTIAL-AUTO | MORT |
| AD10.304 | Evenimentele individuale de mortalitate | PARTIAL-AUTO | MORT |
| AD10.305 | Data și ora raportării | MISSING-AUTO | doar context: KPI |
| AD10.306 | Gospodăria afectată | MISSING-AUTO | doar context: GOSP |
| AD10.307 | Țarcul afectat | PARTIAL-AUTO | TARC |
| AD10.308 | Lotul afectat | MISSING-AUTO | doar context: LOT |
| AD10.309 | Numărul păsărilor decedate | MISSING-AUTO | – |
| AD10.310 | Mortalitatea zilnică | PARTIAL-AUTO | LOG, MORT |
| AD10.311 | Mortalitatea cumulată | PARTIAL-AUTO | MORT |
| AD10.312 | Rata mortalității conform formulei aprobate | PARTIAL-AUTO | MORT |
| AD10.313 | Efectivul rămas | MISSING-AUTO | – |
| AD10.314 | Cauza declarată de gospodar | MISSING-AUTO | doar context: GOSP |
| AD10.315 | Cauza suspectată distinct de cea confirmată | MISSING-AUTO | – |
| AD10.316 | Cauza confirmată de personalul competent | MISSING-AUTO | – |
| AD10.317 | Dovezile asociate evenimentului | PARTIAL-AUTO | LOG |
| AD10.318 | Solicitarea evaluării veterinare | PARTIAL-AUTO | VET |
| AD10.319 | Evidența investigațiilor efectuate | PARTIAL-AUTO | INV |
| AD10.320 | Identificarea depășirii pragurilor aprobate | MISSING-AUTO | – |
| AD10.321 | Alertele privind mortalitatea neobișnuită | PARTIAL-AUTO | MORT, NOTIF |
| AD10.322 | Identificarea incidentelor similare din alte gospodării | PARTIAL-AUTO | GOSP, INC |
| AD10.323 | Evidența gestionării păsărilor decedate conform procedurii | MISSING-AUTO | – |
| AD10.324 | Documentele justificative ale gestionării | PARTIAL-AUTO | DOC |
| AD10.325 | Confirmarea îndepărtării conform procedurii | MISSING-AUTO | – |
| AD10.326 | Restricțiile aplicate lotului | MISSING-AUTO | doar context: LOT |
| AD10.327 | Actualizarea efectivului în AD04 | MISSING-AUTO | – |
| AD10.328 | Actualizarea impactului comercial în AD05 | MISSING-AUTO | – |
| AD10.329 | Separarea mortalității de rezerva temporară financiară | PARTIAL-AUTO | ECON, MORT |
| AD10.330 | Istoricul mortalității pe lot | PARTIAL-AUTO | LOT, MORT |
| AD10.331 | Registrul suspiciunilor epidemiologice | MISSING-AUTO | – |
| AD10.332 | Identificatorul unic al cazului | MISSING-AUTO | – |
| AD10.333 | Data și ora identificării | MISSING-AUTO | – |
| AD10.334 | Persoana care a raportat | MISSING-AUTO | doar context: KPI |
| AD10.335 | Gospodăria afectată | MISSING-AUTO | doar context: GOSP |
| AD10.336 | Loturile potențial afectate | MISSING-AUTO | doar context: LOT |
| AD10.337 | Simptomele și observațiile raportate | MISSING-AUTO | doar context: KPI |
| AD10.338 | Rezultatele evaluărilor autorizate | MISSING-AUTO | – |
| AD10.339 | Diferențierea cazurilor suspecte de cele confirmate | MISSING-AUTO | – |
| AD10.340 | Identificarea furnizorilor comuni | PARTIAL-AUTO | FEED |
| AD10.341 | Identificarea loturilor comune de pui de o zi | PARTIAL-AUTO | LOT, PUI, GEO |
| AD10.342 | Identificarea loturilor comune de furaje | PARTIAL-AUTO | LOT, FEED, GEO |
| AD10.343 | Identificarea transporturilor comune relevante | PARTIAL-AUTO | DELIV, GEO |
| AD10.344 | Identificarea vizitelor operaționale comune relevante | PARTIAL-AUTO | GEO |
| AD10.345 | Identificarea gospodăriilor potențial asociate | MISSING-AUTO | doar context: GOSP |
| AD10.346 | Reprezentarea geografică a cazurilor | PARTIAL-AUTO | GEO, KPI |
| AD10.347 | Evidența probelor recoltate de personal autorizat | MISSING-AUTO | – |
| AD10.348 | Identificatorul probei | MISSING-AUTO | – |
| AD10.349 | Data recoltării | MISSING-AUTO | – |
| AD10.350 | Laboratorul desemnat | MISSING-AUTO | – |
| AD10.351 | Statutul investigației | PARTIAL-AUTO | INV |
| AD10.352 | Rezultatele oficiale ale analizelor | MISSING-AUTO | doar context: KPI |
| AD10.353 | Documentele emise | PARTIAL-AUTO | DOC |
| AD10.354 | Măsurile dispuse de personalul competent | MISSING-AUTO | – |
| AD10.355 | Evidența notificărilor către autorități unde sunt necesare | PARTIAL-AUTO | NOTIF |
| AD10.356 | Dovezile transmiterii notificărilor | PARTIAL-AUTO | LOG, NOTIF |
| AD10.357 | Restricțiile aplicate | MISSING-AUTO | – |
| AD10.358 | Supravegherea măsurilor dispuse | MISSING-AUTO | – |
| AD10.359 | Confirmarea ridicării restricțiilor de către personalul competent | MISSING-AUTO | – |
| AD10.360 | Istoricul dosarului epidemiologic | PARTIAL-AUTO | DOC |
| AD10.361 | Registrul intervențiilor veterinare | PARTIAL-AUTO | VET, INC |
| AD10.362 | Identificatorul intervenției | PARTIAL-AUTO | INC |
| AD10.363 | Medicul veterinar responsabil | PARTIAL-AUTO | VET |
| AD10.364 | Gospodăria responsabilă | MISSING-AUTO | doar context: GOSP |
| AD10.365 | Lotul tratat | MISSING-AUTO | doar context: LOT |
| AD10.366 | Țarcul asociat | PARTIAL-AUTO | TARC |
| AD10.367 | Tipul intervenției consemnat de personal autorizat | PARTIAL-AUTO | INC |
| AD10.368 | Programul vaccinărilor aplicabil dacă există | PARTIAL-AUTO | VET |
| AD10.369 | Vaccinările programate | PARTIAL-AUTO | VET |
| AD10.370 | Vaccinările efectuate | PARTIAL-AUTO | VET |
| AD10.371 | Intervențiile programate | PARTIAL-AUTO | INC |
| AD10.372 | Intervențiile efectuate | PARTIAL-AUTO | INC |
| AD10.373 | Indicația veterinară documentată | PARTIAL-AUTO | VET, DOC |
| AD10.374 | Identificarea produsului administrat | MISSING-AUTO | – |
| AD10.375 | Identificarea lotului produsului | MISSING-AUTO | doar context: LOT |
| AD10.376 | Termenul de utilizare al produsului | MISSING-AUTO | doar context: TASK |
| AD10.377 | Cantitatea prescrisă consemnată | MISSING-AUTO | – |
| AD10.378 | Cantitatea administrată consemnată | MISSING-AUTO | – |
| AD10.379 | Calea de administrare consemnată | MISSING-AUTO | – |
| AD10.380 | Data și ora administrării | MISSING-AUTO | – |
| AD10.381 | Durata documentată a tratamentului | PARTIAL-AUTO | VET, DOC |
| AD10.382 | Numărul păsărilor vizate | MISSING-AUTO | – |
| AD10.383 | Persoana autorizată sau responsabilă de administrare | MISSING-AUTO | – |
| AD10.384 | Confirmarea executării indicației | MISSING-AUTO | – |
| AD10.385 | Documentele de prescripție aplicabile | PARTIAL-AUTO | DOC |
| AD10.386 | Documentele justificative ale produselor | PARTIAL-AUTO | DOC |
| AD10.387 | Reconcilierea stocurilor prin AD09 | PARTIAL-AUTO | FEED |
| AD10.388 | Reacțiile adverse raportate | MISSING-AUTO | doar context: KPI |
| AD10.389 | Evaluările ulterioare documentate | PARTIAL-AUTO | DOC |
| AD10.390 | Rezultatele intervenției consemnate | PARTIAL-AUTO | INC |
| AD10.391 | Perioada de așteptare stabilită de personalul competent | MISSING-AUTO | – |
| AD10.392 | Istoricul complet al intervențiilor | PARTIAL-AUTO | INC |
| AD10.393 | Interzicerea modificării indicațiilor medicale de către Admin | MISSING-AUTO | – |
| AD10.394 | Registrul perioadelor de așteptare aplicabile | MISSING-AUTO | – |
| AD10.395 | Lotul vizat de restricție | MISSING-AUTO | doar context: LOT |
| AD10.396 | Produsul veterinar asociat | PARTIAL-AUTO | VET |
| AD10.397 | Documentul care stabilește perioada | PARTIAL-AUTO | DOC |
| AD10.398 | Data și ora ultimei administrări | MISSING-AUTO | – |
| AD10.399 | Durata aplicabilă consemnată | MISSING-AUTO | – |
| AD10.400 | Data calculată a expirării perioadei | PARTIAL-AUTO | DOC |
| AD10.401 | Confirmarea calculului conform datelor autorizate | MISSING-AUTO | – |
| AD10.402 | Numărul de zile rămase | MISSING-AUTO | – |
| AD10.403 | Identificarea perioadelor de așteptare suprapuse | MISSING-AUTO | – |
| AD10.404 | Determinarea datei restrictive aplicabile lotului | MISSING-AUTO | doar context: LOT |
| AD10.405 | Identificarea datelor insuficiente pentru validare | MISSING-AUTO | – |
| AD10.406 | Alertele privind perioadele active | PARTIAL-AUTO | NOTIF |
| AD10.407 | Blocarea programării neeligibile pentru sacrificare | PARTIAL-AUTO | SLAUGHTER, TASK |
| AD10.408 | Blocarea confirmării sacrificării în timpul restricției | PARTIAL-AUTO | SLAUGHTER |
| AD10.409 | Informarea managerului responsabil | MISSING-AUTO | doar context: MGR |
| AD10.410 | Identificarea comenzilor afectate | MISSING-AUTO | – |
| AD10.411 | Reprogramarea operațională prin AD04 și AD05 | MISSING-AUTO | doar context: TASK |
| AD10.412 | Confirmarea expirării perioadei aplicabile | PARTIAL-AUTO | DOC |
| AD10.413 | Verificarea celorlalte restricții înaintea eliberării lotului | MISSING-AUTO | doar context: LOT |
| AD10.414 | Confirmarea eligibilității de către personalul competent | MISSING-AUTO | – |
| AD10.415 | Istoricul perioadelor de așteptare | MISSING-AUTO | – |
| AD10.416 | Registrul documentelor de conformitate ale furajelor | PARTIAL-AUTO | FEED, DOC |
| AD10.417 | Trasabilitatea loturilor de furaje prin AD09 | PARTIAL-AUTO | LOT, FEED, AUDIT |
| AD10.418 | Verificarea documentelor asociate recepției | PARTIAL-AUTO | DOC |
| AD10.419 | Verificarea termenelor de utilizare | MISSING-AUTO | doar context: TASK |
| AD10.420 | Verificarea condițiilor de depozitare | PARTIAL-AUTO | DEPOT |
| AD10.421 | Verificarea capacității depozitului propriu | PARTIAL-AUTO | CAP, DEPOT |
| AD10.422 | Verificarea separării furajelor atribuite țarcurilor | PARTIAL-AUTO | TARC, FEED |
| AD10.423 | Identificarea furajelor suspecte | PARTIAL-AUTO | FEED |
| AD10.424 | Identificarea furajelor deteriorate | PARTIAL-AUTO | FEED |
| AD10.425 | Identificarea furajelor restricționate | PARTIAL-AUTO | FEED |
| AD10.426 | Blocarea utilizării resurselor declarate neeligibile | MISSING-AUTO | – |
| AD10.427 | Evidența surselor de apă utilizate | MISSING-AUTO | – |
| AD10.428 | Evidența verificărilor aplicabile apei | MISSING-AUTO | – |
| AD10.429 | Evidența analizelor de apă unde sunt necesare | MISSING-AUTO | doar context: KPI |
| AD10.430 | Rezultatele documentate ale analizelor | PARTIAL-AUTO | DOC, KPI |
| AD10.431 | Evidența curățării instalațiilor de adăpare | PARTIAL-AUTO | EQUIP |
| AD10.432 | Identificarea incidentelor privind apa | PARTIAL-AUTO | INC |
| AD10.433 | Identificarea loturilor de pui potențial afectate | MISSING-AUTO | doar context: LOT |
| AD10.434 | Identificarea gospodăriilor afectate de furnizori comuni | PARTIAL-AUTO | GOSP, FEED |
| AD10.435 | Confirmarea măsurilor corective | MISSING-AUTO | – |
| AD10.436 | Istoricul incidentelor și verificărilor | PARTIAL-AUTO | INC |
| AD10.437 | Registrul loturilor programate pentru sacrificare | PARTIAL-AUTO | LOT, SLAUGHTER |
| AD10.438 | Data estimată a finalizării ciclului de 60 de zile | MISSING-AUTO | doar context: LOT |
| AD10.439 | Efectivul disponibil | MISSING-AUTO | – |
| AD10.440 | Efectivul eligibil pentru sacrificare | PARTIAL-AUTO | SLAUGHTER |
| AD10.441 | Statutul sanitar-veterinar al lotului | PARTIAL-AUTO | LOT, VET |
| AD10.442 | Verificarea controalelor obligatorii efectuate | MISSING-AUTO | – |
| AD10.443 | Verificarea documentelor aplicabile | PARTIAL-AUTO | DOC |
| AD10.444 | Verificarea perioadelor de așteptare | MISSING-AUTO | – |
| AD10.445 | Verificarea restricțiilor epidemiologice | MISSING-AUTO | – |
| AD10.446 | Verificarea neconformităților deschise | PARTIAL-AUTO | INC |
| AD10.447 | Verificarea condițiilor aprobate de sacrificare | PARTIAL-AUTO | SLAUGHTER |
| AD10.448 | Verificarea disponibilității echipamentelor | PARTIAL-AUTO | EQUIP |
| AD10.449 | Verificarea igienizării spațiilor | MISSING-AUTO | – |
| AD10.450 | Verificarea disponibilității materialelor necesare | MISSING-AUTO | – |
| AD10.451 | Verificarea personalului responsabil | MISSING-AUTO | – |
| AD10.452 | Confirmarea condițiilor de bunăstare aplicabile | PARTIAL-AUTO | VET |
| AD10.453 | Confirmarea personalului competent unde este necesară | MISSING-AUTO | – |
| AD10.454 | Documentele aferente eligibilității | PARTIAL-AUTO | DOC |
| AD10.455 | Identificarea condițiilor neîndeplinite | MISSING-AUTO | – |
| AD10.456 | Blocarea sacrificării neeligibile | PARTIAL-AUTO | SLAUGHTER |
| AD10.457 | Comunicarea restricției către manager | PARTIAL-AUTO | MGR, NOTIF |
| AD10.458 | Actualizarea calendarului operațional | MISSING-AUTO | doar context: TASK |
| AD10.459 | Confirmarea eligibilității înainte de sacrificare | PARTIAL-AUTO | SLAUGHTER |
| AD10.460 | Istoricul verificărilor înainte de sacrificare | PARTIAL-AUTO | SLAUGHTER |
| AD10.461 | Identificatorul evenimentului de sacrificare | PARTIAL-AUTO | SLAUGHTER |
| AD10.462 | Gospodăria responsabilă | MISSING-AUTO | doar context: GOSP |
| AD10.463 | Lotul de proveniență | MISSING-AUTO | doar context: LOT |
| AD10.464 | Data și ora evenimentului | MISSING-AUTO | – |
| AD10.465 | Identificarea personalului responsabil | MISSING-AUTO | – |
| AD10.466 | Confirmarea checklistului de pregătire | MISSING-AUTO | – |
| AD10.467 | Confirmarea procedurii aprobate aplicabile | MISSING-AUTO | – |
| AD10.468 | Documentarea condițiilor de igienă | PARTIAL-AUTO | DOC |
| AD10.469 | Documentarea condițiilor operaționale relevante | PARTIAL-AUTO | DOC |
| AD10.470 | Efectivul prezentat pentru sacrificare | PARTIAL-AUTO | SLAUGHTER |
| AD10.471 | Efectivul efectiv sacrificat | PARTIAL-AUTO | SLAUGHTER |
| AD10.472 | Constatările personalului competent | MISSING-AUTO | – |
| AD10.473 | Produsele conforme consemnate | MISSING-AUTO | – |
| AD10.474 | Produsele neconforme consemnate | PARTIAL-AUTO | INC |
| AD10.475 | Cantitățile restricționate | MISSING-AUTO | – |
| AD10.476 | Motivele restricționării consemnate | MISSING-AUTO | – |
| AD10.477 | Dovezile aferente neconformităților | PARTIAL-AUTO | LOG, INC |
| AD10.478 | Deciziile personalului competent | MISSING-AUTO | – |
| AD10.479 | Evidența subproduselor rezultate | MISSING-AUTO | – |
| AD10.480 | Gestionarea documentată a subproduselor conform procedurilor aplicabile | PARTIAL-AUTO | DOC |
| AD10.481 | Verificarea igienizării după finalizarea activității | MISSING-AUTO | – |
| AD10.482 | Identificarea unităților de produs eligibile | MISSING-AUTO | – |
| AD10.483 | Asocierea produselor cu lotul și comenzile | MISSING-AUTO | doar context: LOT |
| AD10.484 | Confirmarea finalizării sacrificării | PARTIAL-AUTO | SLAUGHTER |
| AD10.485 | Dosarul de conformitate al sacrificării | PARTIAL-AUTO | SLAUGHTER, DOC |
| AD10.486 | Registrul produselor eligibile pentru livrare | PARTIAL-AUTO | DELIV |
| AD10.487 | Identificarea produsului și lotului de proveniență | MISSING-AUTO | doar context: LOT |
| AD10.488 | Identificarea comenzii asociate | MISSING-AUTO | – |
| AD10.489 | Verificarea integrității ambalajului | MISSING-AUTO | – |
| AD10.490 | Verificarea etichetării și trasabilității aplicabile | PARTIAL-AUTO | AUDIT |
| AD10.491 | Verificarea condițiilor înainte de predare | PARTIAL-AUTO | DELIV |
| AD10.492 | Verificarea conformității vehiculului frigorific | PARTIAL-AUTO | COLD |
| AD10.493 | Verificarea igienizării vehiculului | MISSING-AUTO | – |
| AD10.494 | Înregistrarea temperaturii la ridicare | PARTIAL-AUTO | COLD |
| AD10.495 | Înregistrarea temperaturilor disponibile pe durata transportului | PARTIAL-AUTO | DELIV, COLD |
| AD10.496 | Înregistrarea temperaturii la fiecare predare | PARTIAL-AUTO | DELIV, COLD |
| AD10.497 | Identificarea dispozitivului de măsurare | PARTIAL-AUTO | USER |
| AD10.498 | Identificarea responsabilului măsurătorii | PARTIAL-AUTO | WEIGH |
| AD10.499 | Identificarea temperaturilor lipsă | PARTIAL-AUTO | COLD |
| AD10.500 | Identificarea abaterilor față de limitele aprobate | MISSING-AUTO | – |
| AD10.501 | Identificarea întreruperii lanțului frigorific | PARTIAL-AUTO | COLD |
| AD10.502 | Identificarea produselor potențial afectate | MISSING-AUTO | – |
| AD10.503 | Blocarea livrării produselor restricționate | PARTIAL-AUTO | DELIV |
| AD10.504 | Verificarea livrării directe către client | PARTIAL-AUTO | ORD, DELIV |
| AD10.505 | Interzicerea depozitării temporare intermediare a cărnii | PARTIAL-AUTO | DEPOT |
| AD10.506 | Evaluarea incidentelor de către personal competent | PARTIAL-AUTO | INC |
| AD10.507 | Deciziile privind destinația produselor afectate | MISSING-AUTO | – |
| AD10.508 | Dovezile asociate incidentelor | PARTIAL-AUTO | LOG, INC |
| AD10.509 | Reconcilierea cu evenimentele logistice AD08 | MISSING-AUTO | – |
| AD10.510 | Istoricul conformității produsului până la recepție | MISSING-AUTO | – |
| AD10.511 | Registrul incidentelor care pot necesita retragere | PARTIAL-AUTO | INC |
| AD10.512 | Identificatorul dosarului de retragere | PARTIAL-AUTO | DOC |
| AD10.513 | Motivul inițierii evaluării | MISSING-AUTO | – |
| AD10.514 | Identificarea persoanei competente care dispune măsura | MISSING-AUTO | – |
| AD10.515 | Identificarea loturilor de producție afectate | MISSING-AUTO | doar context: LOT |
| AD10.516 | Identificarea produselor individuale afectate | MISSING-AUTO | – |
| AD10.517 | Identificarea coletelor afectate | PARTIAL-AUTO | DELIV |
| AD10.518 | Identificarea comenzilor afectate | MISSING-AUTO | – |
| AD10.519 | Identificarea clienților destinatari | MISSING-AUTO | doar context: ORD |
| AD10.520 | Identificarea curierilor asociați | PARTIAL-AUTO | DELIV |
| AD10.521 | Identificarea produselor încă nelivrate | MISSING-AUTO | – |
| AD10.522 | Blocarea expedierii produselor restricționate | MISSING-AUTO | – |
| AD10.523 | Evidența notificărilor către clienții afectați | PARTIAL-AUTO | ORD, NOTIF |
| AD10.524 | Evidența comunicărilor către autorități unde sunt necesare | PARTIAL-AUTO | NOTIF |
| AD10.525 | Dovezile notificărilor efectuate | PARTIAL-AUTO | LOG, NOTIF |
| AD10.526 | Confirmarea recepției comunicărilor | PARTIAL-AUTO | NOTIF |
| AD10.527 | Evidența produselor recuperate | MISSING-AUTO | – |
| AD10.528 | Evidența produselor nerecuperate | MISSING-AUTO | – |
| AD10.529 | Reconcilierea cantităților afectate | MISSING-AUTO | – |
| AD10.530 | Deciziile privind destinația produselor recuperate | MISSING-AUTO | – |
| AD10.531 | Impactul financiar prin AD06 | MISSING-AUTO | doar context: ECON |
| AD10.532 | Impactul comercial prin AD05 | MISSING-AUTO | – |
| AD10.533 | Istoricul măsurilor aplicate | MISSING-AUTO | – |
| AD10.534 | Confirmarea închiderii autorizate a cazului | MISSING-AUTO | – |
| AD10.535 | Exportul dosarului complet de retragere | PARTIAL-AUTO | DOC |
| AD10.536 | Registrul central al neconformităților | PARTIAL-AUTO | INC |
| AD10.537 | Identificatorul unic al neconformității | PARTIAL-AUTO | INC |
| AD10.538 | Categoria conform catalogului aprobat | MISSING-AUTO | – |
| AD10.539 | Nivelul de severitate conform procedurii existente | MISSING-AUTO | – |
| AD10.540 | Sursa identificării | MISSING-AUTO | – |
| AD10.541 | Gospodăria afectată | MISSING-AUTO | doar context: GOSP |
| AD10.542 | Țarcul afectat | PARTIAL-AUTO | TARC |
| AD10.543 | Lotul afectat | MISSING-AUTO | doar context: LOT |
| AD10.544 | Documentele și dovezile asociate | PARTIAL-AUTO | LOG, DOC |
| AD10.545 | Descrierea constatării | MISSING-AUTO | – |
| AD10.546 | Persoana care a identificat neconformitatea | PARTIAL-AUTO | INC |
| AD10.547 | Data și ora constatării | MISSING-AUTO | – |
| AD10.548 | Responsabilul desemnat | MISSING-AUTO | – |
| AD10.549 | Termenul de remediere | MISSING-AUTO | doar context: TASK |
| AD10.550 | Măsurile corective stabilite | MISSING-AUTO | – |
| AD10.551 | Sarcinile operaționale generate | MISSING-AUTO | doar context: TASK |
| AD10.552 | Confirmarea executării măsurilor | MISSING-AUTO | – |
| AD10.553 | Dovezile remedierii | PARTIAL-AUTO | LOG |
| AD10.554 | Verificarea independentă a remedierii unde este necesară | MISSING-AUTO | – |
| AD10.555 | Confirmarea autorității competente unde este necesară | MISSING-AUTO | – |
| AD10.556 | Neconformitățile recurente | PARTIAL-AUTO | INC |
| AD10.557 | Neconformitățile restante | PARTIAL-AUTO | INC |
| AD10.558 | Neconformitățile cu termen depășit | PARTIAL-AUTO | INC, TASK |
| AD10.559 | Escaladarea către Master | MISSING-AUTO | – |
| AD10.560 | Confirmarea închiderii motivate | MISSING-AUTO | – |
| AD10.561 | Redeschiderea motivată conform procedurii | MISSING-AUTO | – |
| AD10.562 | Istoricul tuturor intervențiilor | PARTIAL-AUTO | INC |
| AD10.563 | Registrul central al restricțiilor active | MISSING-AUTO | – |
| AD10.564 | Identificatorul restricției | MISSING-AUTO | – |
| AD10.565 | Sursa juridică sau procedurală documentată | PARTIAL-AUTO | DOC |
| AD10.566 | Persoana competentă care dispune restricția | MISSING-AUTO | – |
| AD10.567 | Gospodăria vizată | MISSING-AUTO | doar context: GOSP |
| AD10.568 | Țarcul vizat | PARTIAL-AUTO | TARC |
| AD10.569 | Lotul vizat | MISSING-AUTO | doar context: LOT |
| AD10.570 | Resursele vizate | MISSING-AUTO | – |
| AD10.571 | Produsele vizate | MISSING-AUTO | – |
| AD10.572 | Motivul documentat | PARTIAL-AUTO | DOC |
| AD10.573 | Data începerii restricției | MISSING-AUTO | – |
| AD10.574 | Durata stabilită unde există | MISSING-AUTO | – |
| AD10.575 | Condițiile necesare pentru ridicarea restricției | MISSING-AUTO | – |
| AD10.576 | Restricționarea activării gospodăriei | MISSING-AUTO | doar context: GOSP |
| AD10.577 | Restricționarea repopulării țarcului | PARTIAL-AUTO | TARC |
| AD10.578 | Restricționarea utilizării resurselor | MISSING-AUTO | – |
| AD10.579 | Restricționarea sacrificării | PARTIAL-AUTO | SLAUGHTER |
| AD10.580 | Restricționarea expedierii produselor | MISSING-AUTO | – |
| AD10.581 | Restricționarea livrării | PARTIAL-AUTO | DELIV |
| AD10.582 | Identificarea comenzilor afectate | MISSING-AUTO | – |
| AD10.583 | Identificarea impactului asupra capacității disponibile | PARTIAL-AUTO | CAP |
| AD10.584 | Comunicarea restricției către rolurile autorizate | PARTIAL-AUTO | NOTIF |
| AD10.585 | Monitorizarea condițiilor de remediere | PARTIAL-AUTO | LOG |
| AD10.586 | Verificarea documentelor de ridicare a restricției | PARTIAL-AUTO | DOC |
| AD10.587 | Confirmarea ridicării de către personalul competent | MISSING-AUTO | – |
| AD10.588 | Reactivarea operațională în limitele mandatului | PARTIAL-AUTO | CONTR |
| AD10.589 | Prevenirea anulării arbitrare a unei restricții | MISSING-AUTO | – |
| AD10.590 | Istoricul restricțiilor și reactivărilor | MISSING-AUTO | – |
| AD10.591 | Notificarea managerului local responsabil | PARTIAL-AUTO | MGR, NOTIF |
| AD10.592 | Notificarea managerului zonal responsabil | PARTIAL-AUTO | MGR, NOTIF |
| AD10.593 | Notificarea medicului veterinar desemnat | PARTIAL-AUTO | VET, NOTIF |
| AD10.594 | Notificarea gospodarului | PARTIAL-AUTO | GOSP, NOTIF |
| AD10.595 | Notificarea Masterului pentru cazurile relevante | PARTIAL-AUTO | NOTIF |
| AD10.596 | Notificarea curierului privind produsele restricționate | PARTIAL-AUTO | DELIV, NOTIF |
| AD10.597 | Notificarea clienților afectați conform procedurii | PARTIAL-AUTO | ORD, NOTIF |
| AD10.598 | Comunicările către autorități efectuate de persoana responsabilă | PARTIAL-AUTO | NOTIF |
| AD10.599 | Registrul comunicărilor oficiale | PARTIAL-AUTO | NOTIF |
| AD10.600 | Confirmarea transmiterii comunicărilor | PARTIAL-AUTO | NOTIF |
| AD10.601 | Confirmarea recepției comunicărilor unde este disponibilă | PARTIAL-AUTO | NOTIF |
| AD10.602 | Termenele de răspuns aplicabile | MISSING-AUTO | doar context: TASK |
| AD10.603 | Solicitările de clarificare | MISSING-AUTO | – |
| AD10.604 | Sarcinile generate din incidente | PARTIAL-AUTO | INC, TASK |
| AD10.605 | Prioritatea incidentelor conform procedurii | PARTIAL-AUTO | INC |
| AD10.606 | Escaladarea incidentelor nesoluționate | PARTIAL-AUTO | INC |
| AD10.607 | Escaladarea suspiciunilor sanitare urgente | PARTIAL-AUTO | VET |
| AD10.608 | Accesul asistentului AI la informațiile autorizate | MISSING | Nu există asistent AI în cod. |
| AD10.609 | Transferul către operator sau specialist uman | MISSING-AUTO | – |
| AD10.610 | Istoricul comunicărilor și escaladărilor | PARTIAL-AUTO | NOTIF |
| AD10.611 | Registrul procedurilor operaționale aprobate | MISSING-AUTO | – |
| AD10.612 | Versiunea curentă a fiecărei proceduri | MISSING-AUTO | – |
| AD10.613 | Data intrării în vigoare | MISSING-AUTO | – |
| AD10.614 | Lista rolurilor cărora li se aplică procedura | MISSING-AUTO | – |
| AD10.615 | Materialele de instruire existente | MISSING-AUTO | – |
| AD10.616 | Instruirile programate pentru gospodari | MISSING-AUTO | doar context: GOSP |
| AD10.617 | Instruirile programate pentru manageri | MISSING-AUTO | doar context: MGR |
| AD10.618 | Instruirile efectuate | MISSING-AUTO | – |
| AD10.619 | Confirmarea parcurgerii materialelor | MISSING-AUTO | – |
| AD10.620 | Confirmarea înțelegerii procedurilor | MISSING-AUTO | – |
| AD10.621 | Rezultatele evaluărilor existente | MISSING-AUTO | – |
| AD10.622 | Identificarea instruirilor restante | MISSING-AUTO | – |
| AD10.623 | Identificarea necesarului de reinstruire | MISSING-AUTO | – |
| AD10.624 | Evidența actualizărilor comunicate | MISSING-AUTO | – |
| AD10.625 | Confirmarea luării la cunoștință a modificărilor | MISSING-AUTO | – |
| AD10.626 | Corelarea neconformităților recurente cu necesarul de instruire | PARTIAL-AUTO | INC |
| AD10.627 | Sarcinile individuale de instruire | MISSING-AUTO | doar context: TASK |
| AD10.628 | Istoricul instruirii fiecărui participant | MISSING-AUTO | – |
| AD10.629 | Registrul loturilor pregătite pentru închidere | MISSING-AUTO | doar context: LOT |
| AD10.630 | Verificarea efectivului final | MISSING-AUTO | – |
| AD10.631 | Reconcilierea mortalității | PARTIAL-AUTO | MORT |
| AD10.632 | Verificarea incidentelor sanitare deschise | PARTIAL-AUTO | VET, INC |
| AD10.633 | Verificarea tratamentelor documentate | PARTIAL-AUTO | VET, DOC |
| AD10.634 | Verificarea perioadelor de așteptare aplicabile | MISSING-AUTO | – |
| AD10.635 | Verificarea documentelor restante | PARTIAL-AUTO | DOC |
| AD10.636 | Verificarea rezultatelor sacrificării | PARTIAL-AUTO | SLAUGHTER |
| AD10.637 | Verificarea produselor restricționate | MISSING-AUTO | – |
| AD10.638 | Verificarea gestionării subproduselor | MISSING-AUTO | – |
| AD10.639 | Verificarea gestionării păsărilor decedate | MISSING-AUTO | – |
| AD10.640 | Verificarea măsurilor corective restante | MISSING-AUTO | – |
| AD10.641 | Confirmarea destinației produselor neeligibile | MISSING-AUTO | – |
| AD10.642 | Confirmarea curățării țarcului | PARTIAL-AUTO | TARC |
| AD10.643 | Confirmarea dezinfecției | MISSING-AUTO | – |
| AD10.644 | Înregistrarea începerii repausului sanitar | PARTIAL-AUTO | VET |
| AD10.645 | Confirmarea închiderii dosarului sanitar-veterinar | PARTIAL-AUTO | VET, DOC |
| AD10.646 | Asocierea închiderii cu AD04 | MISSING-AUTO | – |
| AD10.647 | Arhivarea dosarului complet al ciclului | PARTIAL-AUTO | LOT, DOC |
| AD10.648 | Pregătirea verificărilor pentru următoarea populare | MISSING-AUTO | – |
| AD10.649 | Procentul gospodăriilor conforme | MISSING-AUTO | doar context: GOSP |
| AD10.650 | Procentul loturilor conforme | MISSING-AUTO | doar context: LOT |
| AD10.651 | Rata controalelor efectuate la termen | MISSING-AUTO | doar context: TASK |
| AD10.652 | Rata controalelor restante | MISSING-AUTO | – |
| AD10.653 | Rata neconformităților pe gospodărie | PARTIAL-AUTO | GOSP, INC |
| AD10.654 | Rata neconformităților pe lot | PARTIAL-AUTO | LOT, INC |
| AD10.655 | Numărul incidentelor sanitar-veterinare | PARTIAL-AUTO | VET, INC |
| AD10.656 | Numărul incidentelor epidemiologice suspectate | PARTIAL-AUTO | INC |
| AD10.657 | Numărul incidentelor confirmate de personal competent | PARTIAL-AUTO | INC |
| AD10.658 | Rata mortalității pe lot | PARTIAL-AUTO | LOT, MORT |
| AD10.659 | Rata mortalității pe gospodărie | PARTIAL-AUTO | GOSP, MORT |
| AD10.660 | Rata mortalității pe teritoriu | PARTIAL-AUTO | MORT, GEO |
| AD10.661 | Comparația mortalității sezoniere | PARTIAL-AUTO | MORT |
| AD10.662 | Evoluția istorică a mortalității | PARTIAL-AUTO | MORT |
| AD10.663 | Numărul intervențiilor veterinare efectuate | PARTIAL-AUTO | VET, INC |
| AD10.664 | Costurile serviciilor veterinare | PARTIAL-AUTO | ECON, VET |
| AD10.665 | Costurile produselor veterinare | PARTIAL-AUTO | ECON, VET |
| AD10.666 | Costul veterinar per kilogram conform formulei aprobate | PARTIAL-AUTO | PRICE, ECON, VET |
| AD10.667 | Numărul loturilor restricționate | MISSING-AUTO | doar context: LOT |
| AD10.668 | Durata medie a restricțiilor | MISSING-AUTO | – |
| AD10.669 | Timpul mediu de răspuns la incidente | PARTIAL-AUTO | INC |
| AD10.670 | Timpul mediu de remediere a neconformităților | PARTIAL-AUTO | INC |
| AD10.671 | Rata remedierilor efectuate la termen | MISSING-AUTO | doar context: TASK |
| AD10.672 | Rata neconformităților recurente | PARTIAL-AUTO | INC |
| AD10.673 | Rata conformității lanțului frigorific | PARTIAL-AUTO | COLD |
| AD10.674 | Rata conformității furnizorilor privind documentele aplicabile | PARTIAL-AUTO | FEED, DOC |
| AD10.675 | Comparația conformității între gospodării | MISSING-AUTO | doar context: GOSP |
| AD10.676 | Comparația conformității între teritorii | PARTIAL-AUTO | GEO |
| AD10.677 | Identificarea tendințelor și anomaliilor | MISSING-AUTO | – |
| AD10.678 | Identificarea punctelor de risc operațional | MISSING-AUTO | – |
| AD10.679 | Identificarea necesarului de instruire suplimentară | MISSING-AUTO | – |
| AD10.680 | Furnizarea indicatorilor autorizați către Master | MISSING-AUTO | doar context: KPI |
| AD10.681 | Indicatorii eligibili pentru transparența publică | MISSING-AUTO | doar context: KPI |
| AD10.682 | Separarea datelor confirmate de estimări și suspiciuni | MISSING-AUTO | – |
| AD10.683 | Jurnalul accesului la documentele sensibile | PARTIAL-AUTO | LOG, DOC |
| AD10.684 | Jurnalul acțiunilor Adminului | PARTIAL-AUTO | LOG |
| AD10.685 | Jurnalul acțiunilor managerilor | PARTIAL-AUTO | MGR, LOG |
| AD10.686 | Jurnalul confirmărilor gospodarilor | PARTIAL-AUTO | GOSP, LOG |
| AD10.687 | Jurnalul înregistrărilor personalului veterinar | PARTIAL-AUTO | LOG, VET |
| AD10.688 | Jurnalul modificărilor documentare | PARTIAL-AUTO | LOG, DOC |
| AD10.689 | Jurnalul corecțiilor autorizate | PARTIAL-AUTO | LOG |
| AD10.690 | Jurnalul instituirii restricțiilor | PARTIAL-AUTO | LOG |
| AD10.691 | Jurnalul ridicării restricțiilor | PARTIAL-AUTO | LOG |
| AD10.692 | Trasabilitatea versiunilor procedurilor | PARTIAL-AUTO | AUDIT |
| AD10.693 | Trasabilitatea versiunilor checklisturilor | PARTIAL-AUTO | AUDIT |
| AD10.694 | Trasabilitatea aprobărilor | PARTIAL-AUTO | AUDIT |
| AD10.695 | Verificarea permisiunilor prin VAMA | PARTIAL-AUTO | VAMA |
| AD10.696 | Limitarea accesului la datele medicale și profesionale sensibile | MISSING-AUTO | – |
| AD10.697 | Interzicerea modificării regulilor Master de către Admin | MISSING-AUTO | – |
| AD10.698 | Interzicerea prescrierii tratamentelor de către Admin | PARTIAL-AUTO | VET |
| AD10.699 | Interzicerea modificării constatărilor medicale confirmate de către Admin | MISSING-AUTO | – |
| AD10.700 | Interzicerea ridicării restricțiilor oficiale fără confirmare competentă | MISSING-AUTO | – |
| AD10.701 | Prevenirea ștergerii neautorizate a istoricului | MISSING-AUTO | – |
| AD10.702 | Exportul dosarului sanitar-veterinar al gospodăriei | PARTIAL-AUTO | GOSP, VET, DOC |
| AD10.703 | Exportul dosarului sanitar-veterinar al lotului | PARTIAL-AUTO | LOT, VET, DOC |
| AD10.704 | Exportul dosarului individual de control | PARTIAL-AUTO | DOC, USER |
| AD10.705 | Exportul dosarului incidentului epidemiologic | PARTIAL-AUTO | DOC, INC |
| AD10.706 | Exportul registrului tratamentelor | PARTIAL-AUTO | VET |
| AD10.707 | Exportul registrului mortalității | PARTIAL-AUTO | MORT |
| AD10.708 | Exportul registrului restricțiilor | MISSING-AUTO | – |
| AD10.709 | Exportul dosarului de retragere | PARTIAL-AUTO | DOC |
| AD10.710 | Exportul documentelor pentru specialiști și autorități conform permisiunilor | PARTIAL-AUTO | DOC, VAMA |
| AD10.711 | Exportul raportului consolidat de conformitate | MISSING-AUTO | doar context: KPI |
