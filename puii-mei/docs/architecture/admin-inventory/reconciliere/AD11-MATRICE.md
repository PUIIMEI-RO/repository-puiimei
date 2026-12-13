# AD11 — matricea de reconciliere (pre-clasificare)

Generat de `scripts/docs/reconciliere-ad.mjs` din `../AD11.md` (712 ID-uri, text original). Codurile din coloana „Componente” sunt definite în `CATALOG.md`. **Pre-clasificare**: `PARTIAL-AUTO` înseamnă că o componentă din cod atinge funcționalitatea, nu că o acoperă; `IMPLEMENTED` se acordă doar la verificarea manuală. Permisiunea pentru toate rândurile: rol `admin` (`requireUser`), fără capabilitate VAMA per funcție.

| Status | Număr |
|---|---:|
| PARTIAL-AUTO | 289 |
| MISSING-AUTO | 422 |
| MISSING (confirmat) | 1 |
| **Total** | **712** |

## ID-uri

| ID | Funcționalitate | Status | Componente / motiv |
|---|---|---|---|
| AD11.001 | Panoul central al activităților operaționale | MISSING-AUTO | doar context: KPI |
| AD11.002 | Situația activităților din ziua curentă | MISSING-AUTO | – |
| AD11.003 | Situația activităților din următoarele 24 de ore | MISSING-AUTO | – |
| AD11.004 | Situația activităților din următoarele 7 zile | MISSING-AUTO | – |
| AD11.005 | Situația activităților din următoarele 30 de zile | MISSING-AUTO | – |
| AD11.006 | Calendarul activităților viitoare | MISSING-AUTO | doar context: TASK |
| AD11.007 | Numărul sarcinilor active | MISSING-AUTO | doar context: TASK |
| AD11.008 | Numărul sarcinilor programate | MISSING-AUTO | doar context: TASK |
| AD11.009 | Numărul sarcinilor în desfășurare | MISSING-AUTO | doar context: TASK |
| AD11.010 | Numărul sarcinilor finalizate | MISSING-AUTO | doar context: TASK |
| AD11.011 | Numărul sarcinilor restante | MISSING-AUTO | doar context: TASK |
| AD11.012 | Numărul sarcinilor urgente | MISSING-AUTO | doar context: TASK |
| AD11.013 | Numărul sarcinilor blocate | MISSING-AUTO | doar context: TASK |
| AD11.014 | Numărul sarcinilor în așteptarea verificării | MISSING-AUTO | doar context: TASK |
| AD11.015 | Numărul sarcinilor escaladate | MISSING-AUTO | doar context: TASK |
| AD11.016 | Gradul general de îndeplinire a sarcinilor | MISSING-AUTO | doar context: TASK |
| AD11.017 | Distribuția sarcinilor pe teritorii | PARTIAL-AUTO | DELIV, GEO, TASK |
| AD11.018 | Distribuția sarcinilor pe gospodării | PARTIAL-AUTO | GOSP, DELIV, TASK |
| AD11.019 | Distribuția sarcinilor pe roluri | PARTIAL-AUTO | DELIV, USER, TASK |
| AD11.020 | Distribuția sarcinilor pe categorii | PARTIAL-AUTO | DELIV, TASK |
| AD11.021 | Harta activităților operaționale | PARTIAL-AUTO | GEO |
| AD11.022 | Harta sarcinilor urgente | PARTIAL-AUTO | GEO, TASK |
| AD11.023 | Harta activităților restante | PARTIAL-AUTO | GEO |
| AD11.024 | Identificarea zonelor cu blocaje operaționale | PARTIAL-AUTO | GEO |
| AD11.025 | Accesul direct la obiectul asociat fiecărei sarcini | MISSING-AUTO | doar context: TASK |
| AD11.026 | Identificatorul unic al sarcinii | MISSING-AUTO | doar context: TASK |
| AD11.027 | Titlul sarcinii | MISSING-AUTO | doar context: TASK |
| AD11.028 | Descrierea sarcinii | MISSING-AUTO | doar context: TASK |
| AD11.029 | Categoria conform catalogului aprobat | MISSING-AUTO | – |
| AD11.030 | Sursa generării sarcinii | MISSING-AUTO | doar context: TASK |
| AD11.031 | Modulul de business asociat | MISSING-AUTO | – |
| AD11.032 | Prioritatea aplicabilă | MISSING-AUTO | – |
| AD11.033 | Statutul curent | MISSING-AUTO | – |
| AD11.034 | Data creării | MISSING-AUTO | – |
| AD11.035 | Data începerii planificate | PARTIAL-AUTO | SIM |
| AD11.036 | Data și ora termenului de finalizare | MISSING-AUTO | doar context: TASK |
| AD11.037 | Data începerii efective | MISSING-AUTO | – |
| AD11.038 | Data finalizării efective | MISSING-AUTO | – |
| AD11.039 | Responsabilul principal | MISSING-AUTO | – |
| AD11.040 | Rolul responsabil | PARTIAL-AUTO | USER |
| AD11.041 | Persoanele participante | MISSING-AUTO | – |
| AD11.042 | Persoana desemnată pentru verificare | MISSING-AUTO | – |
| AD11.043 | Gospodăria asociată | MISSING-AUTO | doar context: GOSP |
| AD11.044 | Țarcul asociat | PARTIAL-AUTO | TARC |
| AD11.045 | Lotul asociat | MISSING-AUTO | doar context: LOT |
| AD11.046 | Comanda asociată | MISSING-AUTO | doar context: ORD |
| AD11.047 | Investiția asociată | PARTIAL-AUTO | INV |
| AD11.048 | Incidentul asociat | PARTIAL-AUTO | INC |
| AD11.049 | Misiunea logistică asociată | MISSING-AUTO | – |
| AD11.050 | Documentele de referință | PARTIAL-AUTO | DOC |
| AD11.051 | Procedura aplicabilă | MISSING-AUTO | – |
| AD11.052 | Versiunea procedurii | MISSING-AUTO | – |
| AD11.053 | Instrucțiunile de executare | MISSING-AUTO | – |
| AD11.054 | Checklistul obligatoriu | MISSING-AUTO | – |
| AD11.055 | Dovezile necesare confirmării | PARTIAL-AUTO | LOG |
| AD11.056 | Condițiile necesare finalizării | MISSING-AUTO | – |
| AD11.057 | Consecințele neexecutării | MISSING-AUTO | – |
| AD11.058 | Istoricul complet al sarcinii | MISSING-AUTO | doar context: TASK |
| AD11.059 | Catalogul sarcinilor aprobat de Master | MISSING-AUTO | doar context: TASK |
| AD11.060 | Registrul șabloanelor existente | MISSING-AUTO | – |
| AD11.061 | Identificatorul șablonului | MISSING-AUTO | – |
| AD11.062 | Categoria șablonului | MISSING-AUTO | – |
| AD11.063 | Rolul căruia îi este destinat | PARTIAL-AUTO | USER |
| AD11.064 | Descrierea standard | MISSING-AUTO | – |
| AD11.065 | Checklistul standard | MISSING-AUTO | – |
| AD11.066 | Dovezile obligatorii | PARTIAL-AUTO | LOG |
| AD11.067 | Termenul standard aplicabil | MISSING-AUTO | doar context: TASK |
| AD11.068 | Prioritatea standard | MISSING-AUTO | – |
| AD11.069 | Regulile de recurență | MISSING-AUTO | – |
| AD11.070 | Regulile de escaladare | MISSING-AUTO | – |
| AD11.071 | Dependențele standard | MISSING-AUTO | – |
| AD11.072 | Condițiile de verificare | MISSING-AUTO | – |
| AD11.073 | Versiunea șablonului | MISSING-AUTO | – |
| AD11.074 | Data intrării în vigoare | MISSING-AUTO | – |
| AD11.075 | Statutul operațional al șablonului | MISSING-AUTO | – |
| AD11.076 | Utilizarea șabloanelor existente de către Admin | MISSING-AUTO | – |
| AD11.077 | Previzualizarea sarcinilor generate | MISSING-AUTO | doar context: TASK |
| AD11.078 | Transmiterea propunerilor de modificare către Master | MISSING-AUTO | – |
| AD11.079 | Interzicerea modificării structurale a șabloanelor de către Admin | MISSING-AUTO | – |
| AD11.080 | Generarea sarcinilor din activarea unei gospodării | MISSING-AUTO | doar context: GOSP, TASK |
| AD11.081 | Generarea sarcinilor din aprobarea unei investiții | PARTIAL-AUTO | INV, TASK |
| AD11.082 | Generarea sarcinilor din planificarea unui lot | PARTIAL-AUTO | LOT, SIM, TASK |
| AD11.083 | Generarea sarcinilor din pregătirea țarcului | PARTIAL-AUTO | TARC, TASK |
| AD11.084 | Generarea sarcinilor din activarea ciclului de producție | MISSING-AUTO | doar context: LOT, TASK |
| AD11.085 | Generarea sarcinilor din calendarul celor 60 de zile | MISSING-AUTO | doar context: TASK |
| AD11.086 | Generarea sarcinilor din comenzile confirmate | MISSING-AUTO | doar context: TASK |
| AD11.087 | Generarea sarcinilor din aprovizionările programate | PARTIAL-AUTO | FEED, TASK |
| AD11.088 | Generarea sarcinilor din controalele veterinare programate | PARTIAL-AUTO | VET, TASK |
| AD11.089 | Generarea sarcinilor din calendarul sacrificărilor | PARTIAL-AUTO | SLAUGHTER, TASK |
| AD11.090 | Generarea sarcinilor din programarea livrărilor | PARTIAL-AUTO | DELIV, TASK |
| AD11.091 | Generarea sarcinilor din expirarea documentelor | PARTIAL-AUTO | DOC, TASK |
| AD11.092 | Generarea sarcinilor din incidente | PARTIAL-AUTO | INC, TASK |
| AD11.093 | Generarea sarcinilor din neconformități | PARTIAL-AUTO | INC, TASK |
| AD11.094 | Generarea sarcinilor din abaterile de consum | MISSING-AUTO | doar context: TASK |
| AD11.095 | Generarea sarcinilor din defecțiunile raportate | MISSING-AUTO | doar context: KPI, TASK |
| AD11.096 | Generarea sarcinilor din diferențele financiare | MISSING-AUTO | doar context: ECON, TASK |
| AD11.097 | Generarea sarcinilor din obligațiile contractuale | PARTIAL-AUTO | CONTR, TASK |
| AD11.098 | Generarea sarcinilor din solicitările clienților | MISSING-AUTO | doar context: ORD, TASK |
| AD11.099 | Generarea sarcinilor din sesizările managerilor | PARTIAL-AUTO | MGR, INC, TASK |
| AD11.100 | Identificarea evenimentului declanșator | MISSING-AUTO | – |
| AD11.101 | Aplicarea versiunii regulii Master | MISSING-AUTO | – |
| AD11.102 | Prevenirea generării duplicate | MISSING-AUTO | – |
| AD11.103 | Verificarea rezultatului generării automate | MISSING-AUTO | – |
| AD11.104 | Jurnalul generărilor automate | PARTIAL-AUTO | LOG |
| AD11.105 | Crearea unei sarcini operaționale din catalogul aprobat | MISSING-AUTO | doar context: TASK |
| AD11.106 | Crearea unei sarcini asociate unei gospodării | MISSING-AUTO | doar context: GOSP, TASK |
| AD11.107 | Crearea unei sarcini asociate unui lot | MISSING-AUTO | doar context: LOT, TASK |
| AD11.108 | Crearea unei sarcini asociate unui incident | PARTIAL-AUTO | INC, TASK |
| AD11.109 | Crearea unei sarcini asociate unei comenzi | MISSING-AUTO | doar context: TASK |
| AD11.110 | Desemnarea responsabilului autorizat | PARTIAL-AUTO | CONTR |
| AD11.111 | Desemnarea persoanei care verifică | PARTIAL-AUTO | CONTR |
| AD11.112 | Stabilirea termenului în limitele procedurii | MISSING-AUTO | doar context: TASK |
| AD11.113 | Stabilirea priorității conform regulilor existente | MISSING-AUTO | – |
| AD11.114 | Atașarea instrucțiunilor suplimentare | MISSING-AUTO | – |
| AD11.115 | Atașarea documentelor justificative | PARTIAL-AUTO | DOC |
| AD11.116 | Selectarea checklistului aprobat | MISSING-AUTO | – |
| AD11.117 | Repartizarea individuală | MISSING-AUTO | – |
| AD11.118 | Repartizarea către mai mulți participanți | MISSING-AUTO | – |
| AD11.119 | Verificarea disponibilității responsabilului | MISSING-AUTO | – |
| AD11.120 | Verificarea apartenenței teritoriale | PARTIAL-AUTO | GEO |
| AD11.121 | Verificarea drepturilor prin VAMA | PARTIAL-AUTO | VAMA |
| AD11.122 | Confirmarea repartizării | MISSING-AUTO | – |
| AD11.123 | Realocarea motivată a sarcinii | MISSING-AUTO | doar context: TASK |
| AD11.124 | Delegarea autorizată a sarcinii | MISSING-AUTO | doar context: TASK |
| AD11.125 | Anularea motivată conform procedurii | MISSING-AUTO | – |
| AD11.126 | Istoricul modificărilor de responsabilitate | MISSING-AUTO | – |
| AD11.127 | Calendarul zilnic | PARTIAL-AUTO | LOG, TASK |
| AD11.128 | Calendarul săptămânal | MISSING-AUTO | doar context: TASK |
| AD11.129 | Calendarul lunar | MISSING-AUTO | doar context: TASK |
| AD11.130 | Calendarul anual | MISSING-AUTO | doar context: TASK |
| AD11.131 | Calendarul fiecărei gospodării | MISSING-AUTO | doar context: GOSP, TASK |
| AD11.132 | Calendarul fiecărui țarc | PARTIAL-AUTO | TARC, TASK |
| AD11.133 | Calendarul ciclurilor de producție | MISSING-AUTO | doar context: LOT, TASK |
| AD11.134 | Calendarul aprovizionărilor | PARTIAL-AUTO | FEED, TASK |
| AD11.135 | Calendarul vizitelor managerilor | MISSING-AUTO | doar context: MGR, TASK |
| AD11.136 | Calendarul controalelor veterinare | PARTIAL-AUTO | VET, TASK |
| AD11.137 | Calendarul investițiilor | PARTIAL-AUTO | INV, TASK |
| AD11.138 | Calendarul sacrificărilor | PARTIAL-AUTO | SLAUGHTER, TASK |
| AD11.139 | Calendarul livrărilor | PARTIAL-AUTO | DELIV, TASK |
| AD11.140 | Calendarul obligațiilor financiare | MISSING-AUTO | doar context: ECON, TASK |
| AD11.141 | Calendarul expirării documentelor | PARTIAL-AUTO | DOC, TASK |
| AD11.142 | Calendarul instruirilor | MISSING-AUTO | doar context: TASK |
| AD11.143 | Calendarul mentenanței | PARTIAL-AUTO | EQUIP, TASK |
| AD11.144 | Calendarul repausului sanitar | PARTIAL-AUTO | VET, TASK |
| AD11.145 | Filtrarea pe categorii | PARTIAL-AUTO | FILTER |
| AD11.146 | Filtrarea pe teritorii | PARTIAL-AUTO | GEO, FILTER |
| AD11.147 | Filtrarea pe responsabili | PARTIAL-AUTO | FILTER |
| AD11.148 | Filtrarea pe gospodării | PARTIAL-AUTO | GOSP, FILTER |
| AD11.149 | Identificarea suprapunerilor de activități | MISSING-AUTO | – |
| AD11.150 | Identificarea conflictelor de programare | MISSING-AUTO | doar context: TASK |
| AD11.151 | Navigarea din calendar către sarcină | MISSING-AUTO | doar context: TASK |
| AD11.152 | Reprogramarea autorizată | MISSING-AUTO | doar context: TASK |
| AD11.153 | Istoricul reprogramărilor | MISSING-AUTO | doar context: TASK |
| AD11.154 | Identificarea sarcinilor predecesoare | MISSING-AUTO | doar context: TASK |
| AD11.155 | Identificarea sarcinilor succesoare | MISSING-AUTO | doar context: TASK |
| AD11.156 | Identificarea activităților care pot fi executate în paralel | MISSING-AUTO | – |
| AD11.157 | Identificarea activităților care trebuie executate succesiv | MISSING-AUTO | – |
| AD11.158 | Reprezentarea grafică a dependențelor | MISSING-AUTO | doar context: KPI |
| AD11.159 | Verificarea condițiilor preliminare | MISSING-AUTO | – |
| AD11.160 | Blocarea sarcinilor cu condiții neîndeplinite | MISSING-AUTO | doar context: TASK |
| AD11.161 | Identificarea cauzei blocajului | MISSING-AUTO | – |
| AD11.162 | Identificarea responsabilului care poate elimina blocajul | MISSING-AUTO | – |
| AD11.163 | Identificarea sarcinilor afectate de întârziere | MISSING-AUTO | doar context: TASK |
| AD11.164 | Identificarea comenzilor afectate | MISSING-AUTO | – |
| AD11.165 | Identificarea loturilor afectate | MISSING-AUTO | doar context: LOT |
| AD11.166 | Estimarea impactului asupra calendarului | MISSING-AUTO | doar context: TASK |
| AD11.167 | Actualizarea sarcinilor dependente după finalizare | MISSING-AUTO | doar context: TASK |
| AD11.168 | Aplicarea restricțiilor sanitar-veterinare cu prioritate | PARTIAL-AUTO | VET |
| AD11.169 | Prevenirea ocolirii condițiilor obligatorii | MISSING-AUTO | – |
| AD11.170 | Prevenirea închiderii premature a fluxului | PARTIAL-AUTO | DELIV |
| AD11.171 | Semnalarea dependențelor circulare | MISSING-AUTO | – |
| AD11.172 | Istoricul tranzițiilor fluxului | MISSING-AUTO | – |
| AD11.173 | Verificarea dosarului inițial | PARTIAL-AUTO | DOC |
| AD11.174 | Programarea vizitei în teren | MISSING-AUTO | doar context: TASK |
| AD11.175 | Verificarea identității gospodarului | PARTIAL-AUTO | GOSP, USER |
| AD11.176 | Verificarea coordonatelor geografice | PARTIAL-AUTO | GEO, KPI |
| AD11.177 | Verificarea măsurătorilor | PARTIAL-AUTO | WEIGH |
| AD11.178 | Verificarea planului topografic | MISSING-AUTO | doar context: KPI |
| AD11.179 | Verificarea suprafețelor disponibile | MISSING-AUTO | – |
| AD11.180 | Verificarea infrastructurii existente | PARTIAL-AUTO | EQUIP |
| AD11.181 | Verificarea capacității propuse | PARTIAL-AUTO | CAP |
| AD11.182 | Verificarea spațiului de depozitare a furajelor | PARTIAL-AUTO | FEED, DEPOT |
| AD11.183 | Verificarea echipamentelor | PARTIAL-AUTO | EQUIP |
| AD11.184 | Verificarea documentației obligatorii | PARTIAL-AUTO | DOC |
| AD11.185 | Identificarea documentelor lipsă | PARTIAL-AUTO | DOC |
| AD11.186 | Solicitarea completării documentelor | PARTIAL-AUTO | DOC |
| AD11.187 | Programarea verificărilor de conformitate | MISSING-AUTO | doar context: TASK |
| AD11.188 | Verificarea îndeplinirii criteriilor de eligibilitate | MISSING-AUTO | – |
| AD11.189 | Verificarea necesarului de investiții | PARTIAL-AUTO | INV |
| AD11.190 | Confirmarea îndeplinirii condițiilor de activare | MISSING-AUTO | – |
| AD11.191 | Escaladarea excepțiilor către Master | MISSING-AUTO | – |
| AD11.192 | Închiderea fluxului de înrolare prin AD02 | PARTIAL-AUTO | ENROL |
| AD11.193 | Verificarea dosarului de investiții | PARTIAL-AUTO | INV, DOC |
| AD11.194 | Confirmarea bugetului aprobat | MISSING-AUTO | doar context: ECON |
| AD11.195 | Verificarea condițiilor de finanțare | PARTIAL-AUTO | INV |
| AD11.196 | Verificarea disponibilității capitalului | MISSING-AUTO | – |
| AD11.197 | Verificarea documentelor contractuale | PARTIAL-AUTO | CONTR, DOC |
| AD11.198 | Confirmarea finanțării efective | PARTIAL-AUTO | INV |
| AD11.199 | Planificarea achizițiilor aprobate | PARTIAL-AUTO | FEED, SIM |
| AD11.200 | Confirmarea comenzilor de echipamente | PARTIAL-AUTO | EQUIP |
| AD11.201 | Monitorizarea livrării echipamentelor | PARTIAL-AUTO | DELIV, LOG, EQUIP |
| AD11.202 | Confirmarea recepției echipamentelor | PARTIAL-AUTO | EQUIP |
| AD11.203 | Confirmarea instalării echipamentelor | PARTIAL-AUTO | EQUIP |
| AD11.204 | Verificarea amenajării țarcurilor | PARTIAL-AUTO | TARC |
| AD11.205 | Verificarea amenajării spațiilor interioare | MISSING-AUTO | – |
| AD11.206 | Verificarea amenajării depozitului propriu de furaje | PARTIAL-AUTO | FEED, DEPOT |
| AD11.207 | Verificarea stadiului fizic al investiției | PARTIAL-AUTO | INV |
| AD11.208 | Verificarea documentelor justificative | PARTIAL-AUTO | DOC |
| AD11.209 | Identificarea întârzierilor | MISSING-AUTO | – |
| AD11.210 | Identificarea depășirilor de buget | MISSING-AUTO | doar context: ECON |
| AD11.211 | Generarea sarcinilor de remediere | MISSING-AUTO | doar context: TASK |
| AD11.212 | Programarea verificării finale | MISSING-AUTO | doar context: TASK |
| AD11.213 | Confirmarea condițiilor de închidere prin AD07 | MISSING-AUTO | – |
| AD11.214 | Verificarea capacității țarcului | PARTIAL-AUTO | TARC, CAP |
| AD11.215 | Verificarea închiderii ciclului anterior | MISSING-AUTO | doar context: LOT |
| AD11.216 | Verificarea curățării și dezinfecției | MISSING-AUTO | – |
| AD11.217 | Verificarea repausului sanitar aplicabil | PARTIAL-AUTO | VET |
| AD11.218 | Verificarea restricțiilor active | MISSING-AUTO | – |
| AD11.219 | Verificarea documentelor gospodăriei | PARTIAL-AUTO | GOSP, DOC |
| AD11.220 | Verificarea echipamentelor | PARTIAL-AUTO | EQUIP |
| AD11.221 | Verificarea disponibilității apei | MISSING-AUTO | – |
| AD11.222 | Verificarea condițiilor de încălzire | MISSING-AUTO | – |
| AD11.223 | Verificarea disponibilității materialelor consumabile | MISSING-AUTO | – |
| AD11.224 | Confirmarea efectivului planificat | PARTIAL-AUTO | SIM |
| AD11.225 | Verificarea comenzilor asociate | MISSING-AUTO | – |
| AD11.226 | Confirmarea furnizorului de pui de o zi | PARTIAL-AUTO | FEED, PUI |
| AD11.227 | Confirmarea aprovizionării integrale cu furaje pentru 60 de zile | PARTIAL-AUTO | FEED |
| AD11.228 | Verificarea alocării exacte a furajelor per țarc | PARTIAL-AUTO | TARC, FEED |
| AD11.229 | Confirmarea disponibilității spațiului de depozitare | PARTIAL-AUTO | DEPOT |
| AD11.230 | Recepția puilor de o zi | MISSING-AUTO | – |
| AD11.231 | Confirmarea efectivului real | MISSING-AUTO | – |
| AD11.232 | Reconcilierea diferențelor de recepție | MISSING-AUTO | – |
| AD11.233 | Confirmarea condițiilor de activare | MISSING-AUTO | – |
| AD11.234 | Generarea calendarului individual al lotului | MISSING-AUTO | doar context: LOT, TASK |
| AD11.235 | Activarea prin AD04 | MISSING-AUTO | – |
| AD11.236 | Generarea sarcinilor pentru fiecare zi a ciclului | MISSING-AUTO | doar context: LOT, TASK |
| AD11.237 | Verificarea efectivului zilnic | PARTIAL-AUTO | LOG |
| AD11.238 | Verificarea stării generale a păsărilor | MISSING-AUTO | – |
| AD11.239 | Confirmarea activităților de furajare | PARTIAL-AUTO | FEED |
| AD11.240 | Înregistrarea cântăririi furajelor | PARTIAL-AUTO | FEED, WEIGH |
| AD11.241 | Confirmarea disponibilității apei | MISSING-AUTO | – |
| AD11.242 | Confirmarea verificării instalațiilor de adăpare | PARTIAL-AUTO | EQUIP |
| AD11.243 | Confirmarea verificării hrănitoarelor | PARTIAL-AUTO | FEED |
| AD11.244 | Confirmarea operațiunilor de curățare | MISSING-AUTO | – |
| AD11.245 | Înregistrarea furajelor aruncate | PARTIAL-AUTO | FEED |
| AD11.246 | Înregistrarea consumurilor disponibile | MISSING-AUTO | – |
| AD11.247 | Confirmarea condițiilor de mediu conform procedurii | MISSING-AUTO | – |
| AD11.248 | Înregistrarea temperaturilor unde sunt necesare | PARTIAL-AUTO | COLD |
| AD11.249 | Raportarea mortalității | PARTIAL-AUTO | MORT, KPI |
| AD11.250 | Raportarea incidentelor | PARTIAL-AUTO | INC, KPI |
| AD11.251 | Încărcarea fotografiilor obligatorii | PARTIAL-AUTO | LOG |
| AD11.252 | Completarea jurnalului zilnic | PARTIAL-AUTO | LOG |
| AD11.253 | Verificarea completitudinii jurnalului | PARTIAL-AUTO | LOG |
| AD11.254 | Confirmarea activităților specifice etapei inițiale | MISSING-AUTO | – |
| AD11.255 | Confirmarea activităților specifice etapei ulterioare | MISSING-AUTO | – |
| AD11.256 | Identificarea sarcinilor zilnice neefectuate | PARTIAL-AUTO | LOG, TASK |
| AD11.257 | Generarea alertelor pentru sarcinile restante | PARTIAL-AUTO | NOTIF, TASK |
| AD11.258 | Escaladarea către managerul local | MISSING-AUTO | doar context: MGR |
| AD11.259 | Istoricul activităților zilnice | PARTIAL-AUTO | LOG |
| AD11.260 | Activarea sarcinilor de rotație în etapa aplicabilă | PARTIAL-AUTO | TARC, TASK |
| AD11.261 | Identificarea poziției curente a țarcului | PARTIAL-AUTO | TARC |
| AD11.262 | Identificarea următoarei poziții aprobate | PARTIAL-AUTO | TARC |
| AD11.263 | Confirmarea mutării zilnice | PARTIAL-AUTO | LOG |
| AD11.264 | Înregistrarea datei și orei mutării | MISSING-AUTO | – |
| AD11.265 | Înregistrarea coordonatelor autorizate | MISSING-AUTO | – |
| AD11.266 | Încărcarea fotografiei de confirmare | PARTIAL-AUTO | LOG |
| AD11.267 | Verificarea traseului celor 14 poziții | PARTIAL-AUTO | TARC, DELIV |
| AD11.268 | Verificarea revenirii de la poziția 14 la poziția 1 | MISSING-AUTO | – |
| AD11.269 | Identificarea mutărilor omise | MISSING-AUTO | – |
| AD11.270 | Identificarea mutărilor neconforme | PARTIAL-AUTO | INC |
| AD11.271 | Confirmarea stării suprafețelor | MISSING-AUTO | – |
| AD11.272 | Verificarea echipamentelor țarcului exterior | PARTIAL-AUTO | TARC, EQUIP |
| AD11.273 | Raportarea condițiilor care împiedică mutarea | MISSING-AUTO | doar context: KPI |
| AD11.274 | Solicitarea intervenției managerului | PARTIAL-AUTO | MGR, INC |
| AD11.275 | Confirmarea remedierii abaterilor | MISSING-AUTO | – |
| AD11.276 | Activarea checklistului sezonier aprobat | MISSING-AUTO | – |
| AD11.277 | Confirmarea verificării spațiilor interioare | MISSING-AUTO | – |
| AD11.278 | Confirmarea verificării încălzirii | MISSING-AUTO | – |
| AD11.279 | Confirmarea verificării ventilației | MISSING-AUTO | – |
| AD11.280 | Confirmarea verificării suprafeței disponibile | MISSING-AUTO | – |
| AD11.281 | Confirmarea activităților zilnice privind așternutul | PARTIAL-AUTO | LOG |
| AD11.282 | Înregistrarea materialelor utilizate | MISSING-AUTO | – |
| AD11.283 | Verificarea necesarului de materiale consumabile | MISSING-AUTO | – |
| AD11.284 | Confirmarea igienizării spațiilor | MISSING-AUTO | – |
| AD11.285 | Raportarea problemelor de mediu | MISSING-AUTO | doar context: KPI |
| AD11.286 | Raportarea defecțiunilor instalațiilor | PARTIAL-AUTO | EQUIP, KPI |
| AD11.287 | Generarea sarcinilor corective | MISSING-AUTO | doar context: TASK |
| AD11.288 | Confirmarea remedierii | MISSING-AUTO | – |
| AD11.289 | Istoricul activităților sezoniere | MISSING-AUTO | – |
| AD11.290 | Generarea sarcinilor de cântărire săptămânală | PARTIAL-AUTO | WEIGH, TASK |
| AD11.291 | Identificarea lotului care trebuie cântărit | PARTIAL-AUTO | LOT, WEIGH |
| AD11.292 | Confirmarea eșantionării conform procedurii | MISSING-AUTO | – |
| AD11.293 | Înregistrarea greutăților măsurate | PARTIAL-AUTO | WEIGH |
| AD11.294 | Încărcarea dovezilor fotografice | PARTIAL-AUTO | LOG, KPI |
| AD11.295 | Actualizarea greutății medii estimate | PARTIAL-AUTO | WEIGH |
| AD11.296 | Actualizarea biomasei estimate | PARTIAL-AUTO | WEIGH |
| AD11.297 | Verificarea densității estimate | PARTIAL-AUTO | TARC |
| AD11.298 | Identificarea abaterilor de creștere | MISSING-AUTO | – |
| AD11.299 | Verificarea consumurilor cumulate | MISSING-AUTO | – |
| AD11.300 | Verificarea randamentului furajării | PARTIAL-AUTO | FEED |
| AD11.301 | Verificarea stocurilor reziduale estimate | PARTIAL-AUTO | FEED |
| AD11.302 | Prognoza stocului până la finalul ciclului | PARTIAL-AUTO | LOT, FEED, SIM |
| AD11.303 | Verificarea stării infrastructurii | PARTIAL-AUTO | EQUIP |
| AD11.304 | Verificarea stării echipamentelor | PARTIAL-AUTO | EQUIP |
| AD11.305 | Programarea intervențiilor necesare | PARTIAL-AUTO | INC, TASK |
| AD11.306 | Confirmarea efectuării verificărilor | MISSING-AUTO | – |
| AD11.307 | Istoricul monitorizărilor periodice | PARTIAL-AUTO | LOG |
| AD11.308 | Calculul necesarului conform AD09 | MISSING-AUTO | – |
| AD11.309 | Confirmarea necesarului pe țarc | PARTIAL-AUTO | TARC |
| AD11.310 | Centralizarea necesarului gospodăriilor | MISSING-AUTO | doar context: GOSP |
| AD11.311 | Verificarea disponibilității financiare | MISSING-AUTO | doar context: ECON |
| AD11.312 | Confirmarea comenzii de achiziție | PARTIAL-AUTO | FEED |
| AD11.313 | Confirmarea disponibilității furnizorului | PARTIAL-AUTO | FEED |
| AD11.314 | Planificarea transportului resurselor | PARTIAL-AUTO | DELIV, SIM |
| AD11.315 | Programarea recepției în gospodărie | MISSING-AUTO | doar context: GOSP, TASK |
| AD11.316 | Confirmarea recepției puilor de o zi | MISSING-AUTO | – |
| AD11.317 | Confirmarea recepției furajelor | PARTIAL-AUTO | FEED |
| AD11.318 | Confirmarea cântăririi cantităților | PARTIAL-AUTO | WEIGH |
| AD11.319 | Verificarea documentelor furnizorului | PARTIAL-AUTO | FEED, DOC |
| AD11.320 | Verificarea loturilor de fabricație | MISSING-AUTO | doar context: LOT |
| AD11.321 | Confirmarea alocării per țarc | PARTIAL-AUTO | TARC |
| AD11.322 | Verificarea acoperirii integrale a necesarului pentru 60 de zile | MISSING-AUTO | – |
| AD11.323 | Reconcilierea cantităților recepționate | MISSING-AUTO | – |
| AD11.324 | Raportarea diferențelor | MISSING-AUTO | doar context: KPI |
| AD11.325 | Generarea sarcinilor pentru remedierea diferențelor | MISSING-AUTO | doar context: TASK |
| AD11.326 | Reconcilierea documentelor cu AD06 | PARTIAL-AUTO | DOC |
| AD11.327 | Confirmarea închiderii aprovizionării | PARTIAL-AUTO | FEED |
| AD11.328 | Generarea sarcinilor din calendarul veterinar | PARTIAL-AUTO | VET, TASK |
| AD11.329 | Confirmarea programării controlului | MISSING-AUTO | doar context: TASK |
| AD11.330 | Confirmarea disponibilității participanților | MISSING-AUTO | – |
| AD11.331 | Pregătirea documentelor pentru control | PARTIAL-AUTO | DOC, USER |
| AD11.332 | Confirmarea efectuării controlului | MISSING-AUTO | – |
| AD11.333 | Încărcarea raportului emis | MISSING-AUTO | doar context: KPI |
| AD11.334 | Înregistrarea măsurilor dispuse | MISSING-AUTO | – |
| AD11.335 | Generarea sarcinilor corective | MISSING-AUTO | doar context: TASK |
| AD11.336 | Confirmarea executării indicațiilor autorizate | MISSING-AUTO | – |
| AD11.337 | Confirmarea intervențiilor veterinare consemnate | PARTIAL-AUTO | VET, INC |
| AD11.338 | Monitorizarea perioadelor de așteptare | PARTIAL-AUTO | LOG |
| AD11.339 | Verificarea restricțiilor sanitare active | PARTIAL-AUTO | VET |
| AD11.340 | Escaladarea suspiciunilor către personal competent | MISSING-AUTO | – |
| AD11.341 | Verificarea remedierilor | MISSING-AUTO | – |
| AD11.342 | Solicitarea verificărilor independente | MISSING-AUTO | – |
| AD11.343 | Confirmarea competentă a ridicării restricțiilor | MISSING-AUTO | – |
| AD11.344 | Verificarea eligibilității înainte de sacrificare | PARTIAL-AUTO | SLAUGHTER |
| AD11.345 | Reconcilierea sarcinilor prin AD10 | MISSING-AUTO | doar context: TASK |
| AD11.346 | Identificarea loturilor apropiate de ziua 60 | MISSING-AUTO | doar context: LOT |
| AD11.347 | Verificarea calendarului de sacrificare | PARTIAL-AUTO | SLAUGHTER, TASK |
| AD11.348 | Verificarea efectivului disponibil | MISSING-AUTO | – |
| AD11.349 | Verificarea efectivului eligibil | MISSING-AUTO | – |
| AD11.350 | Verificarea comenzilor confirmate | MISSING-AUTO | – |
| AD11.351 | Verificarea restricțiilor active | MISSING-AUTO | – |
| AD11.352 | Verificarea perioadelor de așteptare | MISSING-AUTO | – |
| AD11.353 | Confirmarea verificărilor sanitar-veterinare aplicabile | PARTIAL-AUTO | VET |
| AD11.354 | Verificarea personalului necesar | MISSING-AUTO | – |
| AD11.355 | Verificarea disponibilității echipamentelor | PARTIAL-AUTO | EQUIP |
| AD11.356 | Verificarea igienizării spațiilor | MISSING-AUTO | – |
| AD11.357 | Verificarea materialelor consumabile | MISSING-AUTO | – |
| AD11.358 | Verificarea ambalajelor | MISSING-AUTO | – |
| AD11.359 | Verificarea echipamentelor de cântărire | PARTIAL-AUTO | WEIGH, EQUIP |
| AD11.360 | Verificarea capacității logistice | PARTIAL-AUTO | CAP |
| AD11.361 | Confirmarea calendarului curierilor | PARTIAL-AUTO | DELIV, TASK |
| AD11.362 | Confirmarea checklistului de pregătire | MISSING-AUTO | – |
| AD11.363 | Identificarea condițiilor neîndeplinite | MISSING-AUTO | – |
| AD11.364 | Blocarea activităților neeligibile | MISSING-AUTO | – |
| AD11.365 | Confirmarea autorizată a pregătirii | MISSING-AUTO | – |
| AD11.366 | Confirmarea începerii activității | MISSING-AUTO | – |
| AD11.367 | Confirmarea personalului responsabil | MISSING-AUTO | – |
| AD11.368 | Confirmarea checklistului obligatoriu | MISSING-AUTO | – |
| AD11.369 | Înregistrarea efectivului sacrificat | PARTIAL-AUTO | SLAUGHTER |
| AD11.370 | Înregistrarea greutăților individuale | PARTIAL-AUTO | WEIGH |
| AD11.371 | Înregistrarea cantității totale rezultate | MISSING-AUTO | – |
| AD11.372 | Înregistrarea produselor neconforme | PARTIAL-AUTO | INC |
| AD11.373 | Confirmarea cantităților eligibile pentru livrare | PARTIAL-AUTO | DELIV |
| AD11.374 | Confirmarea identificatorilor produselor | MISSING-AUTO | – |
| AD11.375 | Confirmarea alocării produselor către comenzi | MISSING-AUTO | – |
| AD11.376 | Confirmarea ambalării | PARTIAL-AUTO | SLAUGHTER |
| AD11.377 | Confirmarea etichetării aplicabile | MISSING-AUTO | – |
| AD11.378 | Confirmarea gestionării subproduselor | MISSING-AUTO | – |
| AD11.379 | Confirmarea igienizării după activitate | MISSING-AUTO | – |
| AD11.380 | Transmiterea cantităților reale către AD05 | MISSING-AUTO | – |
| AD11.381 | Declanșarea calculului economic prin AD06 | MISSING-AUTO | doar context: ECON |
| AD11.382 | Confirmarea pregătirii produselor pentru predare | PARTIAL-AUTO | DELIV |
| AD11.383 | Confirmarea finalizării sarcinilor de sacrificare | PARTIAL-AUTO | SLAUGHTER, TASK |
| AD11.384 | Generarea sarcinilor din comenzile pregătite | MISSING-AUTO | doar context: TASK |
| AD11.385 | Confirmarea rutei directe de livrare | PARTIAL-AUTO | DELIV |
| AD11.386 | Confirmarea curierului desemnat | PARTIAL-AUTO | DELIV |
| AD11.387 | Confirmarea disponibilității vehiculului frigorific | PARTIAL-AUTO | COLD |
| AD11.388 | Verificarea igienizării vehiculului | MISSING-AUTO | – |
| AD11.389 | Confirmarea misiunii logistice | MISSING-AUTO | – |
| AD11.390 | Confirmarea pregătirii coletelor | PARTIAL-AUTO | DELIV |
| AD11.391 | Confirmarea sosirii curierului | PARTIAL-AUTO | DELIV |
| AD11.392 | Validarea codurilor QR aplicabile la ridicare | PARTIAL-AUTO | QR |
| AD11.393 | Confirmarea predării de către gospodar | PARTIAL-AUTO | GOSP, DELIV |
| AD11.394 | Confirmarea fotografiei realizate la ridicare | PARTIAL-AUTO | LOG |
| AD11.395 | Confirmarea temperaturii la ridicare | PARTIAL-AUTO | COLD |
| AD11.396 | Confirmarea localizării evenimentului | PARTIAL-AUTO | COLD |
| AD11.397 | Monitorizarea progresului misiunii | PARTIAL-AUTO | LOG |
| AD11.398 | Confirmarea temperaturii la fiecare predare | PARTIAL-AUTO | DELIV, COLD |
| AD11.399 | Validarea codurilor QR aplicabile la destinație | PARTIAL-AUTO | QR |
| AD11.400 | Confirmarea predării de către curier | PARTIAL-AUTO | DELIV |
| AD11.401 | Confirmarea recepției de către client | MISSING-AUTO | doar context: ORD |
| AD11.402 | Verificarea dovezii fotografice de recepție | PARTIAL-AUTO | LOG, KPI |
| AD11.403 | Identificarea comenzilor nelivrate | MISSING-AUTO | – |
| AD11.404 | Generarea sarcinilor din incidente logistice | PARTIAL-AUTO | INC, TASK |
| AD11.405 | Confirmarea închiderii misiunii prin AD08 | MISSING-AUTO | – |
| AD11.406 | Prevenirea programării depozitării intermediare a cărnii | PARTIAL-AUTO | DEPOT, TASK |
| AD11.407 | Verificarea avansurilor clienților | PARTIAL-AUTO | ORD, PAY |
| AD11.408 | Verificarea încasărilor nealocate | PARTIAL-AUTO | PAY |
| AD11.409 | Verificarea facturilor furnizorilor | PARTIAL-AUTO | FEED, LEGAL |
| AD11.410 | Verificarea documentelor justificative | PARTIAL-AUTO | DOC |
| AD11.411 | Verificarea obligațiilor scadente | MISSING-AUTO | – |
| AD11.412 | Generarea sarcinilor pentru solicitările de plată | PARTIAL-AUTO | PAY, TASK |
| AD11.413 | Verificarea aprobărilor financiare necesare | MISSING-AUTO | doar context: ECON |
| AD11.414 | Verificarea statutului plăților | PARTIAL-AUTO | PAY |
| AD11.415 | Reconcilierea diferențelor financiare | MISSING-AUTO | doar context: ECON |
| AD11.416 | Verificarea calculelor economice per lot | MISSING-AUTO | doar context: LOT, ECON |
| AD11.417 | Verificarea regularizărilor comenzilor | PARTIAL-AUTO | PAY |
| AD11.418 | Verificarea sumelor de restituit clienților | PARTIAL-AUTO | ORD, PAY |
| AD11.419 | Verificarea remunerațiilor colaboratorilor | MISSING-AUTO | doar context: ECON |
| AD11.420 | Verificarea rambursărilor investițiilor | PARTIAL-AUTO | INV |
| AD11.421 | Verificarea obligațiilor fiscale confirmate | PARTIAL-AUTO | LEGAL |
| AD11.422 | Transmiterea documentelor către contabil | PARTIAL-AUTO | DOC, LEGAL |
| AD11.423 | Urmărirea solicitărilor contabilului | PARTIAL-AUTO | LEGAL |
| AD11.424 | Verificarea obligațiilor financiare restante | MISSING-AUTO | doar context: ECON |
| AD11.425 | Confirmarea închiderii financiare prin AD06 | MISSING-AUTO | doar context: ECON |
| AD11.426 | Panoul central al sarcinilor managerilor locali | MISSING-AUTO | doar context: MGR, KPI, TASK |
| AD11.427 | Lista gospodăriilor care necesită vizită | MISSING-AUTO | doar context: GOSP |
| AD11.428 | Calendarul vizitelor planificate | PARTIAL-AUTO | SIM, TASK |
| AD11.429 | Programarea vizitelor din teren | MISSING-AUTO | doar context: TASK |
| AD11.430 | Verificarea sarcinilor zilnice ale gospodarilor | PARTIAL-AUTO | GOSP, LOG, TASK |
| AD11.431 | Verificarea jurnalelor incomplete | PARTIAL-AUTO | LOG |
| AD11.432 | Verificarea dovezilor de executare | PARTIAL-AUTO | LOG |
| AD11.433 | Verificarea abaterilor de consum | MISSING-AUTO | – |
| AD11.434 | Verificarea incidentelor raportate | PARTIAL-AUTO | INC, KPI |
| AD11.435 | Confirmarea recepției resurselor | MISSING-AUTO | – |
| AD11.436 | Verificarea condițiilor de creștere | MISSING-AUTO | – |
| AD11.437 | Verificarea infrastructurii | PARTIAL-AUTO | EQUIP |
| AD11.438 | Verificarea măsurilor corective | MISSING-AUTO | – |
| AD11.439 | Supravegherea controalelor programate | MISSING-AUTO | – |
| AD11.440 | Pregătirea operațională a sacrificărilor | PARTIAL-AUTO | SLAUGHTER |
| AD11.441 | Supravegherea predării comenzilor | PARTIAL-AUTO | DELIV |
| AD11.442 | Raportarea rezultatelor vizitelor | MISSING-AUTO | doar context: KPI |
| AD11.443 | Identificarea sarcinilor managerului restante | MISSING-AUTO | doar context: MGR, TASK |
| AD11.444 | Identificarea supraîncărcării managerului | MISSING-AUTO | doar context: MGR |
| AD11.445 | Realocarea autorizată a sarcinilor | MISSING-AUTO | doar context: TASK |
| AD11.446 | Escaladarea către managerul zonal | MISSING-AUTO | doar context: MGR |
| AD11.447 | Istoricul sarcinilor managerului local | MISSING-AUTO | doar context: MGR, TASK |
| AD11.448 | Panoul central al sarcinilor managerilor zonali | MISSING-AUTO | doar context: MGR, KPI, TASK |
| AD11.449 | Monitorizarea sarcinilor managerilor locali | PARTIAL-AUTO | MGR, LOG, TASK |
| AD11.450 | Identificarea managerilor locali supraîncărcați | MISSING-AUTO | doar context: MGR |
| AD11.451 | Identificarea gospodăriilor fără supraveghere | MISSING-AUTO | doar context: GOSP |
| AD11.452 | Repartizarea activităților zonale autorizate | MISSING-AUTO | – |
| AD11.453 | Programarea controalelor independente | MISSING-AUTO | doar context: TASK |
| AD11.454 | Programarea controalelor inopinate | MISSING-AUTO | doar context: TASK |
| AD11.455 | Verificarea rezultatelor controalelor | MISSING-AUTO | – |
| AD11.456 | Verificarea incidentelor escaladate | PARTIAL-AUTO | INC |
| AD11.457 | Verificarea neconformităților recurente | PARTIAL-AUTO | INC |
| AD11.458 | Coordonarea intervențiilor între teritorii | PARTIAL-AUTO | INC, GEO |
| AD11.459 | Verificarea disponibilității resurselor zonale | MISSING-AUTO | – |
| AD11.460 | Verificarea activităților critice planificate | PARTIAL-AUTO | SIM |
| AD11.461 | Verificarea termenelor operaționale | MISSING-AUTO | doar context: TASK |
| AD11.462 | Coordonarea măsurilor corective | MISSING-AUTO | – |
| AD11.463 | Confirmarea verificărilor independente | MISSING-AUTO | – |
| AD11.464 | Escaladarea către Admin | MISSING-AUTO | – |
| AD11.465 | Istoricul sarcinilor managerului zonal | MISSING-AUTO | doar context: MGR, TASK |
| AD11.466 | Confirmarea individuală a sarcinii | MISSING-AUTO | doar context: TASK |
| AD11.467 | Confirmarea fiecărui punct din checklist | MISSING-AUTO | – |
| AD11.468 | Identificarea persoanei care confirmă | MISSING-AUTO | – |
| AD11.469 | Data și ora confirmării | MISSING-AUTO | – |
| AD11.470 | Localizarea confirmării când este autorizată | PARTIAL-AUTO | COLD |
| AD11.471 | Încărcarea fotografiilor | PARTIAL-AUTO | LOG |
| AD11.472 | Încărcarea înregistrărilor video autorizate | MISSING-AUTO | – |
| AD11.473 | Încărcarea documentelor justificative | PARTIAL-AUTO | DOC |
| AD11.474 | Înregistrarea măsurătorilor necesare | PARTIAL-AUTO | WEIGH |
| AD11.475 | Înregistrarea observațiilor executantului | MISSING-AUTO | – |
| AD11.476 | Verificarea completitudinii checklistului | MISSING-AUTO | – |
| AD11.477 | Verificarea existenței dovezilor obligatorii | PARTIAL-AUTO | LOG |
| AD11.478 | Identificarea dovezilor lipsă | PARTIAL-AUTO | LOG |
| AD11.479 | Identificarea dovezilor potențial duplicate | PARTIAL-AUTO | LOG |
| AD11.480 | Marcarea dovezilor pentru verificare umană | PARTIAL-AUTO | LOG |
| AD11.481 | Confirmarea sarcinii de către verificator | MISSING-AUTO | doar context: TASK |
| AD11.482 | Respingerea motivată a confirmării | MISSING-AUTO | – |
| AD11.483 | Solicitarea completării dovezilor | PARTIAL-AUTO | LOG |
| AD11.484 | Reexecutarea documentată a sarcinii | PARTIAL-AUTO | DOC, TASK |
| AD11.485 | Prevenirea modificării directe a confirmărilor validate | MISSING-AUTO | – |
| AD11.486 | Corectarea documentată conform procedurii | PARTIAL-AUTO | DOC |
| AD11.487 | Istoricul confirmărilor și verificărilor | MISSING-AUTO | – |
| AD11.488 | Aplicarea priorității conform regulilor aprobate | MISSING-AUTO | – |
| AD11.489 | Identificarea sarcinilor critice | MISSING-AUTO | doar context: TASK |
| AD11.490 | Identificarea sarcinilor urgente | MISSING-AUTO | doar context: TASK |
| AD11.491 | Identificarea sarcinilor apropiate de termen | MISSING-AUTO | doar context: TASK |
| AD11.492 | Identificarea sarcinilor cu termen depășit | MISSING-AUTO | doar context: TASK |
| AD11.493 | Calculul duratei întârzierii | MISSING-AUTO | – |
| AD11.494 | Identificarea responsabilului curent | MISSING-AUTO | – |
| AD11.495 | Identificarea cauzei întârzierii | MISSING-AUTO | – |
| AD11.496 | Estimarea impactului operațional | MISSING-AUTO | – |
| AD11.497 | Identificarea activităților dependente afectate | MISSING-AUTO | – |
| AD11.498 | Notificarea executantului | PARTIAL-AUTO | NOTIF |
| AD11.499 | Notificarea managerului local | PARTIAL-AUTO | MGR, NOTIF |
| AD11.500 | Escaladarea către managerul zonal | MISSING-AUTO | doar context: MGR |
| AD11.501 | Escaladarea către Admin | MISSING-AUTO | – |
| AD11.502 | Escaladarea către Master | MISSING-AUTO | – |
| AD11.503 | Aplicarea termenelor de răspuns aprobate | MISSING-AUTO | doar context: TASK |
| AD11.504 | Confirmarea preluării escaladării | PARTIAL-AUTO | DELIV |
| AD11.505 | Monitorizarea soluționării | PARTIAL-AUTO | LOG |
| AD11.506 | Reprogramarea autorizată | MISSING-AUTO | doar context: TASK |
| AD11.507 | Interzicerea ignorării restricțiilor critice | MISSING-AUTO | – |
| AD11.508 | Confirmarea închiderii escaladării | MISSING-AUTO | – |
| AD11.509 | Istoricul întârzierilor | MISSING-AUTO | – |
| AD11.510 | Generarea sarcinii din incidentul raportat | PARTIAL-AUTO | INC, KPI, TASK |
| AD11.511 | Identificarea incidentului sursă | PARTIAL-AUTO | INC |
| AD11.512 | Identificarea obiectelor afectate | MISSING-AUTO | – |
| AD11.513 | Desemnarea responsabilului pentru evaluare | PARTIAL-AUTO | CONTR |
| AD11.514 | Solicitarea verificării în teren | MISSING-AUTO | – |
| AD11.515 | Colectarea dovezilor | PARTIAL-AUTO | LOG |
| AD11.516 | Confirmarea evaluării autorizate | MISSING-AUTO | – |
| AD11.517 | Generarea măsurilor corective aprobate | MISSING-AUTO | – |
| AD11.518 | Repartizarea sarcinilor de remediere | MISSING-AUTO | doar context: TASK |
| AD11.519 | Stabilirea termenelor conform procedurii | MISSING-AUTO | doar context: TASK |
| AD11.520 | Monitorizarea remedierii | PARTIAL-AUTO | LOG |
| AD11.521 | Identificarea sarcinilor corective restante | MISSING-AUTO | doar context: TASK |
| AD11.522 | Verificarea eficacității remedierii | MISSING-AUTO | – |
| AD11.523 | Solicitarea unei verificări independente | MISSING-AUTO | – |
| AD11.524 | Confirmarea condițiilor pentru închiderea incidentului | PARTIAL-AUTO | INC |
| AD11.525 | Redeschiderea motivată a sarcinii | MISSING-AUTO | doar context: TASK |
| AD11.526 | Corelarea incidentelor recurente | PARTIAL-AUTO | INC |
| AD11.527 | Istoricul sarcinilor corective | MISSING-AUTO | doar context: TASK |
| AD11.528 | Registrul automatizărilor aprobate de Master | MISSING-AUTO | doar context: TASK |
| AD11.529 | Statutul fiecărei automatizări | MISSING-AUTO | doar context: TASK |
| AD11.530 | Identificatorul automatizării | MISSING-AUTO | doar context: TASK |
| AD11.531 | Versiunea regulii aplicabile | MISSING-AUTO | – |
| AD11.532 | Evenimentul declanșator | MISSING-AUTO | – |
| AD11.533 | Condițiile de executare aprobate | MISSING-AUTO | – |
| AD11.534 | Data ultimei executări | MISSING-AUTO | – |
| AD11.535 | Data următoarei executări programate | MISSING-AUTO | – |
| AD11.536 | Rezultatul ultimei executări | MISSING-AUTO | – |
| AD11.537 | Numărul executărilor reușite | MISSING-AUTO | – |
| AD11.538 | Numărul executărilor eșuate | MISSING-AUTO | – |
| AD11.539 | Execuțiile aflate în așteptare | MISSING-AUTO | – |
| AD11.540 | Execuțiile întrerupte | MISSING-AUTO | – |
| AD11.541 | Identificarea erorilor de automatizare | MISSING-AUTO | doar context: TASK |
| AD11.542 | Identificarea evenimentelor neprocesate | MISSING-AUTO | – |
| AD11.543 | Identificarea sarcinilor care nu au fost generate | MISSING-AUTO | doar context: TASK |
| AD11.544 | Detectarea execuțiilor duplicate | MISSING-AUTO | – |
| AD11.545 | Reluarea autorizată a execuțiilor eșuate | MISSING-AUTO | – |
| AD11.546 | Prevenirea efectelor duplicate la reluare | MISSING-AUTO | – |
| AD11.547 | Solicitarea intervenției tehnice | PARTIAL-AUTO | INC |
| AD11.548 | Escaladarea erorilor critice către Master | MISSING-AUTO | – |
| AD11.549 | Previzualizarea efectelor automatizărilor | MISSING-AUTO | doar context: TASK |
| AD11.550 | Interzicerea modificării regulilor structurale de către Admin | MISSING-AUTO | – |
| AD11.551 | Jurnalul complet al execuțiilor | PARTIAL-AUTO | LOG |
| AD11.552 | Verificarea finalizării activităților de creștere | MISSING-AUTO | – |
| AD11.553 | Verificarea activităților de sacrificare | PARTIAL-AUTO | SLAUGHTER |
| AD11.554 | Verificarea reconcilierii efectivului | MISSING-AUTO | – |
| AD11.555 | Verificarea reconcilierii mortalității | PARTIAL-AUTO | MORT |
| AD11.556 | Verificarea comenzilor onorate | MISSING-AUTO | – |
| AD11.557 | Verificarea livrărilor restante | PARTIAL-AUTO | DELIV |
| AD11.558 | Verificarea incidentelor nerezolvate | PARTIAL-AUTO | INC |
| AD11.559 | Verificarea regularizărilor financiare | PARTIAL-AUTO | PAY, ECON |
| AD11.560 | Verificarea documentelor restante | PARTIAL-AUTO | DOC |
| AD11.561 | Inventarierea furajelor reziduale | PARTIAL-AUTO | FEED |
| AD11.562 | Confirmarea destinației stocurilor reziduale | PARTIAL-AUTO | FEED |
| AD11.563 | Confirmarea curățării țarcului | PARTIAL-AUTO | TARC |
| AD11.564 | Confirmarea dezinfecției | MISSING-AUTO | – |
| AD11.565 | Confirmarea începerii repausului sanitar | PARTIAL-AUTO | VET |
| AD11.566 | Verificarea obligațiilor restante | MISSING-AUTO | – |
| AD11.567 | Confirmarea închiderii operaționale | MISSING-AUTO | – |
| AD11.568 | Confirmarea închiderii financiare | MISSING-AUTO | doar context: ECON |
| AD11.569 | Arhivarea sarcinilor ciclului | PARTIAL-AUTO | LOT, DOC, TASK |
| AD11.570 | Pregătirea condiționată a ciclului următor | MISSING-AUTO | doar context: LOT |
| AD11.571 | Registrul notificărilor aferente sarcinilor | PARTIAL-AUTO | NOTIF, TASK |
| AD11.572 | Notificarea repartizării unei sarcini | PARTIAL-AUTO | NOTIF, TASK |
| AD11.573 | Notificarea modificării termenului | PARTIAL-AUTO | NOTIF, TASK |
| AD11.574 | Notificarea modificării responsabilului | PARTIAL-AUTO | NOTIF |
| AD11.575 | Notificarea apropierii termenului | PARTIAL-AUTO | NOTIF, TASK |
| AD11.576 | Notificarea depășirii termenului | PARTIAL-AUTO | NOTIF, TASK |
| AD11.577 | Notificarea blocării unei sarcini | PARTIAL-AUTO | NOTIF, TASK |
| AD11.578 | Notificarea deblocării unei sarcini | PARTIAL-AUTO | NOTIF, TASK |
| AD11.579 | Notificarea necesarului de verificare | PARTIAL-AUTO | NOTIF |
| AD11.580 | Notificarea respingerii unei confirmări | PARTIAL-AUTO | NOTIF |
| AD11.581 | Notificarea completării dovezilor | PARTIAL-AUTO | LOG, NOTIF |
| AD11.582 | Notificarea escaladării | PARTIAL-AUTO | NOTIF |
| AD11.583 | Notificarea finalizării | PARTIAL-AUTO | NOTIF |
| AD11.584 | Utilizarea canalelor aprobate | MISSING-AUTO | – |
| AD11.585 | Utilizarea șabloanelor aprobate în română și engleză | MISSING-AUTO | – |
| AD11.586 | Verificarea destinatarilor autorizați | MISSING-AUTO | – |
| AD11.587 | Confirmarea transmiterii | MISSING-AUTO | – |
| AD11.588 | Confirmarea recepției unde este disponibilă | MISSING-AUTO | – |
| AD11.589 | Prevenirea notificărilor duplicate | PARTIAL-AUTO | NOTIF |
| AD11.590 | Consolidarea notificărilor necritice conform regulilor | PARTIAL-AUTO | NOTIF |
| AD11.591 | Transmiterea imediată a notificărilor critice conform procedurii | PARTIAL-AUTO | NOTIF |
| AD11.592 | Istoricul notificărilor | PARTIAL-AUTO | NOTIF |
| AD11.593 | Reprezentarea sarcinilor cu locație autorizată | MISSING-AUTO | doar context: TASK |
| AD11.594 | Reprezentarea gospodăriilor cu activități programate | MISSING-AUTO | doar context: GOSP |
| AD11.595 | Reprezentarea vizitelor managerilor | MISSING-AUTO | doar context: MGR |
| AD11.596 | Reprezentarea controalelor programate | MISSING-AUTO | – |
| AD11.597 | Reprezentarea incidentelor active | PARTIAL-AUTO | INC |
| AD11.598 | Reprezentarea sarcinilor urgente | MISSING-AUTO | doar context: TASK |
| AD11.599 | Reprezentarea sarcinilor restante | MISSING-AUTO | doar context: TASK |
| AD11.600 | Reprezentarea aprovizionărilor programate | PARTIAL-AUTO | FEED |
| AD11.601 | Reprezentarea sacrificărilor programate | PARTIAL-AUTO | SLAUGHTER |
| AD11.602 | Reprezentarea livrărilor programate | PARTIAL-AUTO | DELIV |
| AD11.603 | Filtrarea după intervalul temporal | PARTIAL-AUTO | FILTER |
| AD11.604 | Filtrarea după tipul activității | PARTIAL-AUTO | FILTER |
| AD11.605 | Filtrarea după responsabil | PARTIAL-AUTO | FILTER |
| AD11.606 | Filtrarea după teritoriu | PARTIAL-AUTO | GEO, FILTER |
| AD11.607 | Afișarea detaliilor sarcinii din hartă | PARTIAL-AUTO | GEO, TASK |
| AD11.608 | Navigarea către dosarul gospodăriei | PARTIAL-AUTO | GOSP, DOC |
| AD11.609 | Înregistrarea localizării confirmărilor autorizate | PARTIAL-AUTO | COLD |
| AD11.610 | Interzicerea monitorizării permanente neautorizate a persoanelor | PARTIAL-AUTO | LOG |
| AD11.611 | Numărul total de sarcini generate | MISSING-AUTO | doar context: TASK |
| AD11.612 | Numărul sarcinilor generate automat | MISSING-AUTO | doar context: TASK |
| AD11.613 | Numărul sarcinilor create manual | MISSING-AUTO | doar context: TASK |
| AD11.614 | Numărul sarcinilor executate | MISSING-AUTO | doar context: TASK |
| AD11.615 | Numărul sarcinilor anulate | MISSING-AUTO | doar context: TASK |
| AD11.616 | Numărul sarcinilor restante | MISSING-AUTO | doar context: TASK |
| AD11.617 | Numărul sarcinilor blocate | MISSING-AUTO | doar context: TASK |
| AD11.618 | Numărul sarcinilor escaladate | MISSING-AUTO | doar context: TASK |
| AD11.619 | Rata de îndeplinire | MISSING-AUTO | – |
| AD11.620 | Rata de finalizare la termen | MISSING-AUTO | doar context: TASK |
| AD11.621 | Rata de finalizare cu întârziere | MISSING-AUTO | – |
| AD11.622 | Rata confirmărilor respinse | MISSING-AUTO | – |
| AD11.623 | Rata sarcinilor reexecutate | MISSING-AUTO | doar context: TASK |
| AD11.624 | Timpul mediu de executare | MISSING-AUTO | – |
| AD11.625 | Timpul mediu de întârziere | MISSING-AUTO | – |
| AD11.626 | Timpul mediu de verificare | MISSING-AUTO | – |
| AD11.627 | Timpul mediu de soluționare a blocajelor | MISSING-AUTO | – |
| AD11.628 | Gradul de încărcare per responsabil | MISSING-AUTO | – |
| AD11.629 | Performanța operațională per gospodărie | MISSING-AUTO | doar context: GOSP |
| AD11.630 | Performanța operațională per manager local | MISSING-AUTO | doar context: MGR |
| AD11.631 | Performanța operațională per manager zonal | MISSING-AUTO | doar context: MGR |
| AD11.632 | Performanța pe teritorii | PARTIAL-AUTO | GEO |
| AD11.633 | Performanța pe categorii de sarcini | MISSING-AUTO | doar context: TASK |
| AD11.634 | Evoluția istorică a indicatorilor | MISSING-AUTO | doar context: KPI |
| AD11.635 | Identificarea blocajelor recurente | MISSING-AUTO | – |
| AD11.636 | Identificarea sarcinilor cu întârzieri recurente | MISSING-AUTO | doar context: TASK |
| AD11.637 | Identificarea necesarului de instruire | MISSING-AUTO | – |
| AD11.638 | Identificarea necesarului de resurse suplimentare | MISSING-AUTO | – |
| AD11.639 | Furnizarea indicatorilor către Master | MISSING-AUTO | doar context: KPI |
| AD11.640 | Verificarea formulelor și bazelor de calcul aprobate | MISSING-AUTO | – |
| AD11.641 | Accesul asistentului la sarcinile autorizate prin VAMA | PARTIAL-AUTO | VAMA, TASK |
| AD11.642 | Răspunsuri privind sarcinile din ziua curentă | MISSING-AUTO | doar context: TASK |
| AD11.643 | Răspunsuri privind sarcinile restante | MISSING-AUTO | doar context: TASK |
| AD11.644 | Răspunsuri privind responsabilitățile individuale | MISSING-AUTO | – |
| AD11.645 | Răspunsuri privind calendarul operațional | MISSING-AUTO | doar context: TASK |
| AD11.646 | Explicarea instrucțiunilor aprobate | MISSING-AUTO | – |
| AD11.647 | Identificarea procedurii aplicabile | MISSING-AUTO | – |
| AD11.648 | Identificarea cauzelor documentate ale blocajelor | PARTIAL-AUTO | DOC |
| AD11.649 | Identificarea activităților dependente afectate | MISSING-AUTO | – |
| AD11.650 | Propunerea prioritizării conform regulilor existente | MISSING-AUTO | – |
| AD11.651 | Propunerea realocărilor pentru aprobare umană | MISSING-AUTO | – |
| AD11.652 | Rezumatul activității zilnice | PARTIAL-AUTO | LOG |
| AD11.653 | Rezumatul activității săptămânale | MISSING-AUTO | – |
| AD11.654 | Rezumatul incidentelor operaționale | PARTIAL-AUTO | INC |
| AD11.655 | Identificarea datelor lipsă | MISSING-AUTO | – |
| AD11.656 | Semnalarea contradicțiilor documentare | PARTIAL-AUTO | DOC |
| AD11.657 | Separarea constatărilor de estimările AI | MISSING | Nu există asistent AI în cod. |
| AD11.658 | Indicarea sursei informațiilor | MISSING-AUTO | – |
| AD11.659 | Solicitarea confirmării umane pentru acțiunile care o necesită | MISSING-AUTO | – |
| AD11.660 | Transferul către operator uman | MISSING-AUTO | – |
| AD11.661 | Interzicerea modificării autonome a regulilor Master | MISSING-AUTO | – |
| AD11.662 | Interzicerea aprobărilor medicale sau financiare neautorizate | MISSING-AUTO | doar context: ECON |
| AD11.663 | Jurnalul acțiunilor asistentului | PARTIAL-AUTO | LOG |
| AD11.664 | Identificarea sarcinilor disponibile în interfața mobilă | MISSING-AUTO | doar context: TASK |
| AD11.665 | Confirmarea disponibilității datelor necesare executării | MISSING-AUTO | – |
| AD11.666 | Păstrarea temporară locală a confirmărilor nesincronizate unde este implementată | MISSING-AUTO | – |
| AD11.667 | Identificarea sarcinilor nesincronizate | MISSING-AUTO | doar context: TASK |
| AD11.668 | Identificarea dovezilor neîncărcate | PARTIAL-AUTO | LOG |
| AD11.669 | Reluarea sincronizării după restabilirea conexiunii | MISSING-AUTO | – |
| AD11.670 | Prevenirea pierderii confirmărilor | PARTIAL-AUTO | MORT |
| AD11.671 | Prevenirea înregistrărilor duplicate | MISSING-AUTO | – |
| AD11.672 | Identificarea conflictelor de sincronizare | MISSING-AUTO | – |
| AD11.673 | Rezolvarea autorizată a conflictelor | MISSING-AUTO | – |
| AD11.674 | Separarea orei executării de ora sincronizării | MISSING-AUTO | – |
| AD11.675 | Informarea executantului privind statutul sincronizării | MISSING-AUTO | – |
| AD11.676 | Informarea Adminului privind blocajele de sincronizare | MISSING-AUTO | – |
| AD11.677 | Jurnalul incidentelor de sincronizare | PARTIAL-AUTO | LOG, INC |
| AD11.678 | Verificarea accesului prin VAMA | PARTIAL-AUTO | VAMA |
| AD11.679 | Verificarea dreptului de citire al sarcinii | MISSING-AUTO | doar context: TASK |
| AD11.680 | Verificarea dreptului de executare | MISSING-AUTO | – |
| AD11.681 | Verificarea dreptului de modificare | MISSING-AUTO | – |
| AD11.682 | Verificarea dreptului de repartizare | MISSING-AUTO | – |
| AD11.683 | Verificarea dreptului de verificare | MISSING-AUTO | – |
| AD11.684 | Verificarea dreptului de aprobare | MISSING-AUTO | – |
| AD11.685 | Verificarea dreptului de export | MISSING-AUTO | – |
| AD11.686 | Limitarea accesului teritorial | PARTIAL-AUTO | GEO |
| AD11.687 | Limitarea accesului la sarcinile proprii pentru rolurile aplicabile | MISSING-AUTO | doar context: TASK |
| AD11.688 | Separarea sarcinilor operaționale de cele de configurare Master | MISSING-AUTO | doar context: TASK |
| AD11.689 | Interzicerea extinderii structurale a businessului de către Admin | MISSING-AUTO | – |
| AD11.690 | Interzicerea ștergerii neautorizate a istoricului | MISSING-AUTO | – |
| AD11.691 | Jurnalul creării sarcinilor | PARTIAL-AUTO | LOG, TASK |
| AD11.692 | Jurnalul repartizărilor | PARTIAL-AUTO | LOG |
| AD11.693 | Jurnalul realocărilor | PARTIAL-AUTO | LOG |
| AD11.694 | Jurnalul modificărilor termenelor | PARTIAL-AUTO | LOG, TASK |
| AD11.695 | Jurnalul schimbărilor de prioritate | PARTIAL-AUTO | LOG |
| AD11.696 | Jurnalul confirmărilor | PARTIAL-AUTO | LOG |
| AD11.697 | Jurnalul verificărilor | PARTIAL-AUTO | LOG |
| AD11.698 | Jurnalul respingerilor | PARTIAL-AUTO | LOG |
| AD11.699 | Jurnalul anulărilor | PARTIAL-AUTO | LOG |
| AD11.700 | Jurnalul escaladărilor | PARTIAL-AUTO | LOG |
| AD11.701 | Jurnalul accesului la dovezi sensibile | PARTIAL-AUTO | LOG |
| AD11.702 | Trasabilitatea versiunilor regulilor aplicate | PARTIAL-AUTO | AUDIT |
| AD11.703 | Trasabilitatea versiunilor șabloanelor | PARTIAL-AUTO | AUDIT |
| AD11.704 | Exportul sarcinilor per gospodărie | MISSING-AUTO | doar context: GOSP, TASK |
| AD11.705 | Exportul sarcinilor per țarc | PARTIAL-AUTO | TARC, TASK |
| AD11.706 | Exportul sarcinilor per lot | MISSING-AUTO | doar context: LOT, TASK |
| AD11.707 | Exportul sarcinilor per responsabil | MISSING-AUTO | doar context: TASK |
| AD11.708 | Exportul sarcinilor per teritoriu | PARTIAL-AUTO | GEO, TASK |
| AD11.709 | Exportul activităților restante | MISSING-AUTO | – |
| AD11.710 | Exportul istoricului automatizărilor | MISSING-AUTO | doar context: TASK |
| AD11.711 | Exportul raportului de performanță | MISSING-AUTO | doar context: KPI |
| AD11.712 | Exportul raportului operațional consolidat | MISSING-AUTO | doar context: KPI |
