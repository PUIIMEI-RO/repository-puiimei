# AD07 — matricea de reconciliere (Admin, pre-clasificare 14.12.2026)

Generat de `scripts/docs/reconciliere.mjs` din `../admin-inventory/AD07.md` (314 funcționalități, text original). Suprafața evaluată: **Admin** — contează doar componentele disponibile acestui rol. Codurile din coloana „Componente” sunt în `CATALOG.md`. `PARTIAL-AUTO` = o componentă atinge funcționalitatea, nu că o acoperă integral.

| Status | Număr |
|---|---:|
| PARTIAL-AUTO (atinsă în cod) | 232 (74%) |
| MISSING-AUTO | 82 |
| MISSING (confirmat) | 0 |
| **Total** | **314** |

## Funcționalități

| ID | Funcționalitate | Status | Componente / motiv |
|---|---|---|---|
| AD07.001 | Registrul central al investițiilor | PARTIAL-AUTO | INV |
| AD07.002 | Numărul gospodăriilor eligibile pentru finanțare | PARTIAL-AUTO | GOSP, INV, GEO |
| AD07.003 | Necesarul total de capital pentru gospodăriile eligibile | PARTIAL-AUTO | GOSP, GEO |
| AD07.004 | Capitalul disponibil confirmat pentru investiții | PARTIAL-AUTO | INV |
| AD07.005 | Capitalul angajat contractual | PARTIAL-AUTO | CONTR |
| AD07.006 | Capitalul efectiv transferat | MISSING-AUTO | doar context: LOT |
| AD07.007 | Capitalul utilizat în investiții | PARTIAL-AUTO | INV |
| AD07.008 | Capitalul rămas de transferat | MISSING-AUTO | – |
| AD07.009 | Valoarea investițiilor aflate în implementare | PARTIAL-AUTO | INV |
| AD07.010 | Valoarea investițiilor finalizate | PARTIAL-AUTO | INV |
| AD07.011 | Valoarea rambursărilor efectuate | PARTIAL-AUTO | INV |
| AD07.012 | Soldul total rămas de rambursat | PARTIAL-AUTO | PAY |
| AD07.013 | Numărul investitorilor activi | PARTIAL-AUTO | INV |
| AD07.014 | Numărul gospodăriilor finanțate integral | MISSING-AUTO | doar context: GOSP |
| AD07.015 | Numărul gospodăriilor finanțate parțial | MISSING-AUTO | doar context: GOSP |
| AD07.016 | Capacitatea de producție suplimentară rezultată din investiții | PARTIAL-AUTO | CAP, INV |
| AD07.017 | Registrul gospodăriilor eligibile pentru investiții | PARTIAL-AUTO | GOSP, INV, GEO |
| AD07.018 | Profilul gospodăriei candidate | MISSING-AUTO | doar context: GOSP |
| AD07.019 | Localizarea gospodăriei pe hartă | PARTIAL-AUTO | GOSP, COLD, MAP |
| AD07.020 | Managerul local responsabil | MISSING-AUTO | doar context: MGR |
| AD07.021 | Rezultatul evaluării în teren | MISSING-AUTO | – |
| AD07.022 | Criteriile de eligibilitate aplicabile | PARTIAL-AUTO | GEO |
| AD07.023 | Condițiile de eligibilitate îndeplinite | PARTIAL-AUTO | GEO |
| AD07.024 | Condițiile rămase de îndeplinit | MISSING-AUTO | – |
| AD07.025 | Documentele justificative ale eligibilității | PARTIAL-AUTO | DOC, GEO |
| AD07.026 | Infrastructura deja disponibilă | PARTIAL-AUTO | DELIV, EQUIP |
| AD07.027 | Capacitatea existentă de producție | PARTIAL-AUTO | CAP |
| AD07.028 | Capacitatea potențială după investiție | PARTIAL-AUTO | CAP, INV |
| AD07.029 | Necesarul individual de investiții | PARTIAL-AUTO | INV |
| AD07.030 | Contribuția proprie disponibilă a gospodăriei | MISSING-AUTO | doar context: GOSP |
| AD07.031 | Diferența necesară pentru activare | MISSING-AUTO | – |
| AD07.032 | Statutul eligibilității pentru finanțare | PARTIAL-AUTO | INV, GEO |
| AD07.033 | Restricțiile active ale gospodăriei | MISSING-AUTO | doar context: GOSP |
| AD07.034 | Confirmarea eligibilității conform criteriilor aprobate | PARTIAL-AUTO | GEO |
| AD07.035 | Dosarul individual al investiției propuse | PARTIAL-AUTO | INV, DOC |
| AD07.036 | Identificatorul unic al proiectului de investiție | PARTIAL-AUTO | INV |
| AD07.037 | Investițiile necesare pentru țarcuri exterioare | PARTIAL-AUTO | TARC, INV |
| AD07.038 | Investițiile necesare pentru spații interioare | PARTIAL-AUTO | INV |
| AD07.039 | Investițiile necesare pentru adăposturi | PARTIAL-AUTO | INV, EQUIP |
| AD07.040 | Investițiile necesare pentru sisteme de adăpare | PARTIAL-AUTO | INV |
| AD07.041 | Investițiile necesare pentru sisteme de furajare | PARTIAL-AUTO | FEED, INV |
| AD07.042 | Investițiile necesare pentru încălzire | PARTIAL-AUTO | INV |
| AD07.043 | Investițiile necesare pentru ventilație | PARTIAL-AUTO | INV |
| AD07.044 | Investițiile necesare pentru instalații electrice | PARTIAL-AUTO | INV, EQUIP |
| AD07.045 | Investițiile necesare pentru alimentarea cu apă | PARTIAL-AUTO | INV |
| AD07.046 | Investițiile necesare pentru echipamente de sacrificare | PARTIAL-AUTO | SLAUGHTER, INV, EQUIP |
| AD07.047 | Investițiile necesare pentru echipamente de cântărire | PARTIAL-AUTO | WEIGH, INV, EQUIP |
| AD07.048 | Investițiile necesare pentru ambalare și păstrare conformă | PARTIAL-AUTO | SLAUGHTER, INV |
| AD07.049 | Investițiile necesare pentru biosecuritate | PARTIAL-AUTO | INV, VET |
| AD07.050 | Investițiile necesare pentru dotările obligatorii existente | PARTIAL-AUTO | INV |
| AD07.051 | Celelalte investiții din catalogul aprobat | PARTIAL-AUTO | INV |
| AD07.052 | Cantitățile necesare pentru fiecare componentă | MISSING-AUTO | – |
| AD07.053 | Ofertele de preț colectate | PARTIAL-AUTO | PRICE |
| AD07.054 | Costurile estimate pe componentă | MISSING-AUTO | doar context: ECON |
| AD07.055 | Costul estimat total al investiției | PARTIAL-AUTO | ECON, INV |
| AD07.056 | Valoarea contribuției proprii | MISSING-AUTO | – |
| AD07.057 | Valoarea finanțării externe necesare | PARTIAL-AUTO | INV |
| AD07.058 | Documentația fotografică a situației inițiale | PARTIAL-AUTO | LOG, DOC, ANALYT |
| AD07.059 | Estimarea duratei de implementare | MISSING-AUTO | – |
| AD07.060 | Confirmarea necesarului de către managerul responsabil | MISSING-AUTO | doar context: MGR |
| AD07.061 | Catalogul de investiții aprobat de Master | PARTIAL-AUTO | INV |
| AD07.062 | Versiunea catalogului aplicabil investiției | PARTIAL-AUTO | INV |
| AD07.063 | Schema standard de investiție aplicabilă gospodăriei | PARTIAL-AUTO | GOSP, INV |
| AD07.064 | Bugetul individual propus | MISSING-AUTO | doar context: ECON |
| AD07.065 | Verificarea încadrării componentelor în catalogul existent | MISSING-AUTO | – |
| AD07.066 | Verificarea ofertelor de preț | PARTIAL-AUTO | PRICE |
| AD07.067 | Comparația ofertelor furnizorilor | PARTIAL-AUTO | SUPPLY |
| AD07.068 | Identificarea componentelor neeligibile | PARTIAL-AUTO | GEO |
| AD07.069 | Solicitarea completării documentației | PARTIAL-AUTO | MORT, DOC |
| AD07.070 | Componentele aprobate pentru finanțare | PARTIAL-AUTO | INV |
| AD07.071 | Valoarea totală aprobată | MISSING-AUTO | – |
| AD07.072 | Diferența dintre bugetul propus și cel aprobat | MISSING-AUTO | doar context: ECON |
| AD07.073 | Marja de variație aprobată dacă există | MISSING-AUTO | doar context: ECON |
| AD07.074 | Aprobarea operațională în limitele mandatului | PARTIAL-AUTO | CONTR, TASK |
| AD07.075 | Trimiterea către Master a solicitărilor care depășesc mandatul | PARTIAL-AUTO | CONTR |
| AD07.076 | Respingerea motivată a investiției propuse | PARTIAL-AUTO | INV |
| AD07.077 | Istoricul versiunilor bugetului | MISSING-AUTO | doar context: ECON |
| AD07.078 | Jurnalul deciziilor de aprobare | PARTIAL-AUTO | LOG, TASK |
| AD07.079 | Registrul investitorilor existenți | PARTIAL-AUTO | INV |
| AD07.080 | Identificatorul unic al investitorului | PARTIAL-AUTO | INV |
| AD07.081 | Profilul individual al investitorului | PARTIAL-AUTO | INV |
| AD07.082 | Datele de identificare necesare contractual | PARTIAL-AUTO | CONTR |
| AD07.083 | Datele de contact | MISSING-AUTO | – |
| AD07.084 | Documentele de identificare necesare | PARTIAL-AUTO | DOC |
| AD07.085 | Statutul verificărilor aplicabile investitorului | PARTIAL-AUTO | INV |
| AD07.086 | Contul bancar verificat | PARTIAL-AUTO | IBAN, USER |
| AD07.087 | Documentele justificative ale contului | PARTIAL-AUTO | DOC |
| AD07.088 | Contractele de finanțare ale investitorului | PARTIAL-AUTO | CONTR, INV |
| AD07.089 | Valoarea totală a capitalului angajat | MISSING-AUTO | – |
| AD07.090 | Valoarea capitalului efectiv transferat | MISSING-AUTO | doar context: LOT |
| AD07.091 | Gospodăriile finanțate | MISSING-AUTO | doar context: GOSP |
| AD07.092 | Investițiile active ale investitorului | PARTIAL-AUTO | INV |
| AD07.093 | Investițiile finalizate | PARTIAL-AUTO | INV |
| AD07.094 | Rambursările primite | PARTIAL-AUTO | INV |
| AD07.095 | Soldul contractual rămas de recuperat | PARTIAL-AUTO | CONTR, PAY |
| AD07.096 | Istoricul comunicărilor | PARTIAL-AUTO | NOTIF |
| AD07.097 | Statutul relației contractuale | PARTIAL-AUTO | CONTR |
| AD07.098 | Dosarul individual al investitorului | PARTIAL-AUTO | INV, DOC |
| AD07.099 | Lista gospodăriilor autorizate pentru prezentare investitorilor | PARTIAL-AUTO | GOSP, INV, DOC |
| AD07.100 | Descrierea necesarului individual de investiții | PARTIAL-AUTO | INV |
| AD07.101 | Localizarea publicabilă a gospodăriei | PARTIAL-AUTO | GOSP, COLD |
| AD07.102 | Prezentarea infrastructurii existente | PARTIAL-AUTO | EQUIP |
| AD07.103 | Prezentarea capacității suplimentare estimate | PARTIAL-AUTO | CAP |
| AD07.104 | Valoarea necesară pentru finanțare integrală | PARTIAL-AUTO | INV |
| AD07.105 | Capitalul deja angajat | MISSING-AUTO | – |
| AD07.106 | Capitalul rămas necesar | MISSING-AUTO | – |
| AD07.107 | Procentul de finanțare confirmată | PARTIAL-AUTO | INV |
| AD07.108 | Durata estimată a implementării | MISSING-AUTO | – |
| AD07.109 | Schema contractuală de rambursare aplicabilă | PARTIAL-AUTO | CONTR, INV |
| AD07.110 | Estimarea producției utilizată în simulare | MISSING-AUTO | există în alt panou: SIM |
| AD07.111 | Estimarea duratei de rambursare | PARTIAL-AUTO | INV |
| AD07.112 | Scenariile de rambursare în funcție de producția realizată | PARTIAL-AUTO | INV |
| AD07.113 | Prezentarea riscurilor aferente investiției | PARTIAL-AUTO | INV |
| AD07.114 | Documentele autorizate pentru consultarea investitorilor | PARTIAL-AUTO | INV, DOC |
| AD07.115 | Previzualizarea informațiilor afișate investitorilor | PARTIAL-AUTO | INV |
| AD07.116 | Statutul autorizării prezentării oportunității | MISSING-AUTO | – |
| AD07.117 | Registrul solicitărilor de finanțare | PARTIAL-AUTO | INV |
| AD07.118 | Investitorul care solicită finanțarea | PARTIAL-AUTO | INV |
| AD07.119 | Gospodăria selectată | MISSING-AUTO | doar context: GOSP |
| AD07.120 | Investiția selectată | PARTIAL-AUTO | INV |
| AD07.121 | Valoarea finanțării propuse | PARTIAL-AUTO | INV |
| AD07.122 | Finanțarea integrală a unei investiții | PARTIAL-AUTO | INV |
| AD07.123 | Finanțarea parțială a unei investiții | PARTIAL-AUTO | INV |
| AD07.124 | Participarea mai multor investitori la aceeași investiție | PARTIAL-AUTO | INV |
| AD07.125 | Verificarea disponibilului de finanțare nealocat | PARTIAL-AUTO | ALLOC, INV |
| AD07.126 | Prevenirea suprafinanțării investiției | PARTIAL-AUTO | INV |
| AD07.127 | Valoarea rezervată în așteptarea contractului | PARTIAL-AUTO | CONTR |
| AD07.128 | Expirarea rezervării neconfirmate | PARTIAL-AUTO | CART, DOC |
| AD07.129 | Eliberarea rezervării expirate | PARTIAL-AUTO | CART, DOC |
| AD07.130 | Înregistrarea contractului de finanțare | PARTIAL-AUTO | CONTR, INV |
| AD07.131 | Confirmarea semnării contractului | PARTIAL-AUTO | CONTR |
| AD07.132 | Confirmarea transferului efectiv al capitalului | MISSING-AUTO | doar context: LOT |
| AD07.133 | Reconcilierea transferului cu contractul | PARTIAL-AUTO | CONTR |
| AD07.134 | Actualizarea necesarului rămas de finanțat | MISSING-AUTO | – |
| AD07.135 | Confirmarea finanțării integrale necesare implementării | PARTIAL-AUTO | INV |
| AD07.136 | Istoricul alocărilor de capital | PARTIAL-AUTO | ALLOC |
| AD07.137 | Registrul central al contractelor de finanțare | PARTIAL-AUTO | CONTR, INV |
| AD07.138 | Identificatorul unic al contractului | PARTIAL-AUTO | CONTR |
| AD07.139 | Identificarea părților contractante | PARTIAL-AUTO | CONTR |
| AD07.140 | Identificarea gospodăriei beneficiare | MISSING-AUTO | doar context: GOSP |
| AD07.141 | Identificarea investiției finanțate | PARTIAL-AUTO | INV |
| AD07.142 | Valoarea capitalului finanțat | MISSING-AUTO | – |
| AD07.143 | Valoarea contractuală totală de rambursat | PARTIAL-AUTO | CONTR |
| AD07.144 | Schema de rambursare aprobată | PARTIAL-AUTO | INV |
| AD07.145 | Tariful contractual per kilogram eligibil livrat | PARTIAL-AUTO | CONTR, PRICE, GEO |
| AD07.146 | Data intrării în vigoare | MISSING-AUTO | – |
| AD07.147 | Condițiile de transfer al capitalului | MISSING-AUTO | – |
| AD07.148 | Condițiile de utilizare a capitalului | MISSING-AUTO | – |
| AD07.149 | Condițiile de începere a rambursării | PARTIAL-AUTO | INV |
| AD07.150 | Condițiile de încetare a contractului | PARTIAL-AUTO | CONTR |
| AD07.151 | Regulile aplicabile întârzierilor | MISSING-AUTO | – |
| AD07.152 | Regulile aplicabile suspendării producției | PARTIAL-AUTO | USER |
| AD07.153 | Condițiile aplicabile rambursării anticipate dacă există | PARTIAL-AUTO | INV |
| AD07.154 | Drepturile și obligațiile părților | MISSING-AUTO | – |
| AD07.155 | Documentele contractuale semnate | PARTIAL-AUTO | CONTR, DOC |
| AD07.156 | Versiunea contractuală aplicabilă | PARTIAL-AUTO | CONTR |
| AD07.157 | Actele adiționale autorizate | PARTIAL-AUTO | DOC |
| AD07.158 | Statutul contractului | PARTIAL-AUTO | CONTR |
| AD07.159 | Istoricul modificărilor contractuale | PARTIAL-AUTO | CONTR, AUDIT |
| AD07.160 | Arhivarea dosarului contractual | PARTIAL-AUTO | CONTR, DOC |
| AD07.161 | Registrul investițiilor pregătite pentru implementare | PARTIAL-AUTO | INV |
| AD07.162 | Calendarul implementării | MISSING-AUTO | – |
| AD07.163 | Managerul responsabil de implementare | MISSING-AUTO | doar context: MGR |
| AD07.164 | Gospodarul responsabil de execuție | MISSING-AUTO | doar context: GOSP |
| AD07.165 | Lista componentelor aprobate pentru achiziție | PARTIAL-AUTO | SUPPLY |
| AD07.166 | Componentele comandate | MISSING-AUTO | doar context: ORD |
| AD07.167 | Componentele recepționate | MISSING-AUTO | – |
| AD07.168 | Componentele aflate în transport | PARTIAL-AUTO | DELIV |
| AD07.169 | Componentele instalate | PARTIAL-AUTO | EQUIP |
| AD07.170 | Componentele neinstalate | PARTIAL-AUTO | EQUIP |
| AD07.171 | Documentele de achiziție | PARTIAL-AUTO | SUPPLY, DOC |
| AD07.172 | Documentele de recepție | PARTIAL-AUTO | SUPPLY, DOC |
| AD07.173 | Dovezile fotografice înainte de implementare | PARTIAL-AUTO | LOG, ANALYT |
| AD07.174 | Dovezile fotografice din timpul implementării | PARTIAL-AUTO | LOG, ANALYT |
| AD07.175 | Dovezile fotografice după implementare | PARTIAL-AUTO | LOG, ANALYT |
| AD07.176 | Progresul fizic al investiției | PARTIAL-AUTO | INV |
| AD07.177 | Progresul financiar al investiției | PARTIAL-AUTO | ECON, INV |
| AD07.178 | Costul real pe componentă | MISSING-AUTO | doar context: ECON |
| AD07.179 | Costul real total | MISSING-AUTO | doar context: ECON |
| AD07.180 | Diferențele dintre costurile aprobate și cele reale | MISSING-AUTO | doar context: ECON |
| AD07.181 | Întârzierile identificate | MISSING-AUTO | – |
| AD07.182 | Neconformitățile identificate | PARTIAL-AUTO | INC |
| AD07.183 | Solicitările de remediere | MISSING-AUTO | – |
| AD07.184 | Confirmarea remedierii neconformităților | PARTIAL-AUTO | INC |
| AD07.185 | Verificarea fizică finală în teren | MISSING-AUTO | – |
| AD07.186 | Confirmarea funcționalității echipamentelor | PARTIAL-AUTO | EQUIP |
| AD07.187 | Confirmarea finalizării investiției | PARTIAL-AUTO | INV |
| AD07.188 | Dosarul tehnic final al investiției | PARTIAL-AUTO | INV, DOC |
| AD07.189 | Registrul bunurilor finanțate | PARTIAL-AUTO | EQUIP |
| AD07.190 | Identificatorul unic al fiecărui bun | MISSING-AUTO | – |
| AD07.191 | Categoria bunului conform catalogului aprobat | MISSING-AUTO | – |
| AD07.192 | Gospodăria în care se află bunul | MISSING-AUTO | doar context: GOSP |
| AD07.193 | Investiția din care provine bunul | PARTIAL-AUTO | INV |
| AD07.194 | Furnizorul bunului | PARTIAL-AUTO | SUPPLY |
| AD07.195 | Data achiziției | PARTIAL-AUTO | SUPPLY |
| AD07.196 | Valoarea de achiziție | PARTIAL-AUTO | SUPPLY |
| AD07.197 | Documentele de proprietate aplicabile | PARTIAL-AUTO | DOC |
| AD07.198 | Titularul dreptului de proprietate | MISSING-AUTO | – |
| AD07.199 | Drepturile contractuale asupra bunului | PARTIAL-AUTO | CONTR |
| AD07.200 | Seria de identificare unde există | MISSING-AUTO | – |
| AD07.201 | Garanția bunului | MISSING-AUTO | – |
| AD07.202 | Data expirării garanției | PARTIAL-AUTO | DOC |
| AD07.203 | Starea tehnică a bunului | MISSING-AUTO | – |
| AD07.204 | Programul de mentenanță aplicabil | PARTIAL-AUTO | EQUIP |
| AD07.205 | Istoricul reparațiilor | PARTIAL-AUTO | EQUIP |
| AD07.206 | Transferurile autorizate de bunuri | PARTIAL-AUTO | EQUIP, DOC |
| AD07.207 | Bunurile deteriorate sau indisponibile | PARTIAL-AUTO | EQUIP |
| AD07.208 | Scoaterea din utilizare documentată conform procedurii | PARTIAL-AUTO | DOC |
| AD07.209 | Registrul gospodăriilor cu finanțare completă | PARTIAL-AUTO | GOSP, INV |
| AD07.210 | Confirmarea executării investițiilor aprobate | PARTIAL-AUTO | INV |
| AD07.211 | Confirmarea verificării fizice finale | MISSING-AUTO | – |
| AD07.212 | Confirmarea capacității reale rezultate | PARTIAL-AUTO | CAP |
| AD07.213 | Confirmarea documentației obligatorii | PARTIAL-AUTO | DOC |
| AD07.214 | Confirmarea condițiilor sanitar-veterinare aplicabile | PARTIAL-AUTO | VET |
| AD07.215 | Confirmarea condițiilor operaționale | MISSING-AUTO | – |
| AD07.216 | Confirmarea disponibilității managerului responsabil | MISSING-AUTO | doar context: MGR |
| AD07.217 | Confirmarea pregătirii pentru producție | MISSING-AUTO | – |
| AD07.218 | Identificarea condițiilor de activare neîndeplinite | MISSING-AUTO | – |
| AD07.219 | Activarea gospodăriei conform procedurii aprobate | PARTIAL-AUTO | GOSP, ENROL |
| AD07.220 | Introducerea capacității aprobate în sistemul de precomenzi | PARTIAL-AUTO | CAP |
| AD07.221 | Actualizarea disponibilității teritoriale | MISSING-AUTO | doar context: TERR |
| AD07.222 | Asocierea investiției cu gospodăria activată | PARTIAL-AUTO | GOSP, INV |
| AD07.223 | Data începerii primului ciclu de producție | MISSING-AUTO | doar context: LOT |
| AD07.224 | Istoricul deciziilor de activare | MISSING-AUTO | – |
| AD07.225 | Registrul investițiilor aflate în rambursare | PARTIAL-AUTO | INV |
| AD07.226 | Data începerii rambursării | PARTIAL-AUTO | INV |
| AD07.227 | Capitalul inițial finanțat | MISSING-AUTO | – |
| AD07.228 | Valoarea contractuală totală de rambursat | PARTIAL-AUTO | CONTR |
| AD07.229 | Tariful contractual aplicabil per kilogram | PARTIAL-AUTO | CONTR, PRICE |
| AD07.230 | Cantitatea eligibilă efectiv livrată | PARTIAL-AUTO | LOT, GEO |
| AD07.231 | Calculul rambursării aferente fiecărui lot | PARTIAL-AUTO | LOT, INV |
| AD07.232 | Repartizarea contractuală între investitori | PARTIAL-AUTO | ALLOC, CONTR, INV |
| AD07.233 | Rambursările estimate | PARTIAL-AUTO | INV |
| AD07.234 | Rambursările confirmate | PARTIAL-AUTO | INV |
| AD07.235 | Rambursările scadente | PARTIAL-AUTO | INV |
| AD07.236 | Rambursările efectiv achitate | PARTIAL-AUTO | LOT, INV |
| AD07.237 | Rambursările restante | PARTIAL-AUTO | INV |
| AD07.238 | Soldul individual rămas de rambursat | PARTIAL-AUTO | PAY |
| AD07.239 | Procentul contractual rambursat | PARTIAL-AUTO | CONTR |
| AD07.240 | Limitarea rambursării la soldul contractual rămas | PARTIAL-AUTO | CONTR, PAY, INV |
| AD07.241 | Prevenirea calculării duplicate a rambursării | PARTIAL-AUTO | INV |
| AD07.242 | Reconcilierea rambursărilor cu registrul financiar AD06 | PARTIAL-AUTO | ECON, INV |
| AD07.243 | Documentele justificative ale rambursărilor | PARTIAL-AUTO | INV, DOC |
| AD07.244 | Prognoza recuperării capitalului | PARTIAL-AUTO | BACKUP |
| AD07.245 | Actualizarea prognozei după fiecare lot | MISSING-AUTO | doar context: LOT; există în alt panou: SIM |
| AD07.246 | Identificarea abaterilor față de estimarea inițială | PARTIAL-AUTO | INC |
| AD07.247 | Regularizările autorizate conform contractului | PARTIAL-AUTO | CONTR, PAY, DOC |
| AD07.248 | Rambursarea anticipată dacă este permisă contractual | PARTIAL-AUTO | CONTR, INV |
| AD07.249 | Ultima rambursare aferentă contractului | PARTIAL-AUTO | CONTR, INV |
| AD07.250 | Confirmarea rambursării integrale | PARTIAL-AUTO | INV |
| AD07.251 | Încetarea automată a calculului rambursărilor după stingerea obligației | PARTIAL-AUTO | INV |
| AD07.252 | Istoricul complet al rambursărilor | PARTIAL-AUTO | INV |
| AD07.253 | Registrul riscurilor aferente investițiilor | PARTIAL-AUTO | INV |
| AD07.254 | Întârzierile în transferul capitalului | MISSING-AUTO | – |
| AD07.255 | Întârzierile în achiziția echipamentelor | PARTIAL-AUTO | SUPPLY, EQUIP |
| AD07.256 | Întârzierile în implementare | MISSING-AUTO | – |
| AD07.257 | Depășirile bugetului aprobat | MISSING-AUTO | doar context: ECON |
| AD07.258 | Utilizarea capitalului în afara destinației aprobate | MISSING-AUTO | – |
| AD07.259 | Documentele justificative lipsă | PARTIAL-AUTO | DOC |
| AD07.260 | Neconformitățile fizice ale investiției | PARTIAL-AUTO | INV, INC |
| AD07.261 | Deteriorarea bunurilor finanțate | PARTIAL-AUTO | EQUIP |
| AD07.262 | Suspendarea activității gospodăriei finanțate | PARTIAL-AUTO | GOSP, USER |
| AD07.263 | Reducerea capacității reale de producție | PARTIAL-AUTO | CAP |
| AD07.264 | Deficitul de producție care afectează rambursarea | PARTIAL-AUTO | INV |
| AD07.265 | Întârzierile rambursărilor | PARTIAL-AUTO | INV |
| AD07.266 | Încetarea prematură a activității gospodăriei | PARTIAL-AUTO | GOSP, DELIV |
| AD07.267 | Neîndeplinirea obligațiilor contractuale raportate | PARTIAL-AUTO | CONTR, ANALYT |
| AD07.268 | Înregistrarea dovezilor aferente incidentelor | PARTIAL-AUTO | INC |
| AD07.269 | Responsabilul desemnat pentru soluționare | MISSING-AUTO | – |
| AD07.270 | Măsurile corective autorizate | PARTIAL-AUTO | DOC |
| AD07.271 | Escaladarea situațiilor către Master și specialiștii responsabili | PARTIAL-AUTO | INC |
| AD07.272 | Informarea părților contractante conform procedurii | PARTIAL-AUTO | CONTR |
| AD07.273 | Statutul soluționării incidentului | PARTIAL-AUTO | INC |
| AD07.274 | Istoricul deciziilor și măsurilor aplicate | MISSING-AUTO | – |
| AD07.275 | Capacitatea totală existentă înainte de investiții | PARTIAL-AUTO | CAP, INV |
| AD07.276 | Capacitatea suplimentară estimată prin investițiile aprobate | PARTIAL-AUTO | CAP, INV |
| AD07.277 | Capacitatea suplimentară efectiv disponibilă | PARTIAL-AUTO | LOT, CAP |
| AD07.278 | Capacitatea suplimentară pe gospodărie | PARTIAL-AUTO | GOSP, CAP |
| AD07.279 | Capacitatea suplimentară pe teritoriu | PARTIAL-AUTO | TERR, CAP |
| AD07.280 | Capacitatea suplimentară pentru exploatarea de vară | PARTIAL-AUTO | CAP |
| AD07.281 | Capacitatea suplimentară pentru exploatarea de iarnă | PARTIAL-AUTO | CAP |
| AD07.282 | Capitalul investit per unitate de capacitate | PARTIAL-AUTO | CAP, INV |
| AD07.283 | Capitalul investit per kilogram de capacitate estimată pe ciclu | PARTIAL-AUTO | LOT, CAP, PRICE, INV |
| AD07.284 | Comparația capacității estimate cu cea realizată | PARTIAL-AUTO | CAP |
| AD07.285 | Gospodăriile existente eligibile pentru extindere | PARTIAL-AUTO | GOSP, GEO |
| AD07.286 | Necesarul de finanțare pentru extinderea gospodăriilor existente | PARTIAL-AUTO | GOSP, INV |
| AD07.287 | Proiectele de extindere aprobate | MISSING-AUTO | – |
| AD07.288 | Proiectele de extindere aflate în implementare | MISSING-AUTO | – |
| AD07.289 | Proiectele de extindere finalizate | MISSING-AUTO | – |
| AD07.290 | Prognoza creșterii capacității rețelei | PARTIAL-AUTO | CAP |
| AD07.291 | Valoarea totală a investițiilor aprobate | PARTIAL-AUTO | INV |
| AD07.292 | Valoarea totală a contribuțiilor proprii ale gospodăriilor | MISSING-AUTO | doar context: GOSP |
| AD07.293 | Valoarea totală a finanțărilor externe confirmate | PARTIAL-AUTO | INV |
| AD07.294 | Valoarea medie a investiției per gospodărie | PARTIAL-AUTO | GOSP, INV |
| AD07.295 | Durata medie de implementare | MISSING-AUTO | – |
| AD07.296 | Diferența medie dintre buget și costul real | MISSING-AUTO | doar context: ECON |
| AD07.297 | Durata medie de rambursare pentru contractele finalizate | PARTIAL-AUTO | CONTR, INV |
| AD07.298 | Evoluția istorică a rambursărilor | PARTIAL-AUTO | INV |
| AD07.299 | Distribuția investițiilor pe categorii | PARTIAL-AUTO | INV, DELIV |
| AD07.300 | Distribuția investițiilor pe teritorii | PARTIAL-AUTO | TERR, INV, DELIV |
| AD07.301 | Distribuția investițiilor pe tip de exploatare | PARTIAL-AUTO | INV, DELIV |
| AD07.302 | Comparația investițiilor între gospodării | PARTIAL-AUTO | GOSP, INV |
| AD07.303 | Comparația capacității obținute prin investiții | PARTIAL-AUTO | CAP, INV |
| AD07.304 | Identificarea capitalului neutilizat | MISSING-AUTO | – |
| AD07.305 | Identificarea obligațiilor contractuale restante | PARTIAL-AUTO | CONTR |
| AD07.306 | Indicatorii investiționali autorizați pentru transparența publică | PARTIAL-AUTO | INV, DOC, ANALYT |
| AD07.307 | Jurnalul accesului la documentele sensibile | PARTIAL-AUTO | LOG, DOC |
| AD07.308 | Jurnalul aprobărilor investiționale | PARTIAL-AUTO | LOG, INV, TASK |
| AD07.309 | Trasabilitatea destinației capitalului | PARTIAL-AUTO | TRACE |
| AD07.310 | Trasabilitatea bunurilor finanțate | PARTIAL-AUTO | TRACE, EQUIP |
| AD07.311 | Trasabilitatea rambursărilor | PARTIAL-AUTO | TRACE, INV |
| AD07.312 | Exportul dosarului complet al investiției | PARTIAL-AUTO | INV, DOC |
| AD07.313 | Exportul situației individuale a investitorului | PARTIAL-AUTO | INV |
| AD07.314 | Exportul raportului investițional consolidat | PARTIAL-AUTO | INV, ANALYT |
