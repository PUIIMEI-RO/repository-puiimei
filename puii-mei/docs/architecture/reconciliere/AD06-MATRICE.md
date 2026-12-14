# AD06 — matricea de reconciliere (Admin, pre-clasificare 14.12.2026)

Generat de `scripts/docs/reconciliere.mjs` din `../admin-inventory/AD06.md` (356 funcționalități, text original). Suprafața evaluată: **Admin** — contează doar componentele disponibile acestui rol. Codurile din coloana „Componente” sunt în `CATALOG.md`. `PARTIAL-AUTO` = o componentă atinge funcționalitatea, nu că o acoperă integral.

| Status | Număr |
|---|---:|
| PARTIAL-AUTO (atinsă în cod) | 233 (65%) |
| MISSING-AUTO | 123 |
| MISSING (confirmat) | 0 |
| **Total** | **356** |

## Funcționalități

| ID | Funcționalitate | Status | Componente / motiv |
|---|---|---|---|
| AD06.001 | Situația financiară consolidată a rețelei | MISSING-AUTO | doar context: ECON |
| AD06.002 | Situația financiară proprie a companiei | MISSING-AUTO | doar context: ECON |
| AD06.003 | Situația financiară individuală a gospodăriilor | MISSING-AUTO | doar context: GOSP, ECON |
| AD06.004 | Situația sumelor administrate în numele gospodăriilor | MISSING-AUTO | doar context: GOSP |
| AD06.005 | Totalul disponibilităților bănești | MISSING-AUTO | – |
| AD06.006 | Totalul sumelor rezervate pentru obligații | MISSING-AUTO | – |
| AD06.007 | Totalul creanțelor | MISSING-AUTO | – |
| AD06.008 | Totalul obligațiilor de plată | PARTIAL-AUTO | PAY |
| AD06.009 | Totalul avansurilor clienților | PARTIAL-AUTO | ORD, PAY |
| AD06.010 | Totalul cheltuielilor operaționale | PARTIAL-AUTO | ECON, EXPENSE |
| AD06.011 | Totalul remunerațiilor datorate | MISSING-AUTO | – |
| AD06.012 | Totalul rambursărilor către investitori | PARTIAL-AUTO | INV |
| AD06.013 | Totalul obligațiilor fiscale | PARTIAL-AUTO | LEGAL |
| AD06.014 | Totalul profiturilor nete ale gospodăriilor | MISSING-AUTO | doar context: GOSP, ECON |
| AD06.015 | Fluxul de numerar istoric | MISSING-AUTO | – |
| AD06.016 | Prognoza fluxului de numerar | MISSING-AUTO | există în alt panou: SIM |
| AD06.017 | Calendarul obligațiilor financiare | MISSING-AUTO | doar context: ECON |
| AD06.018 | Alertele financiare active | PARTIAL-AUTO | ECON, NOTIF |
| AD06.019 | Identificarea deficitelor de lichiditate | MISSING-AUTO | – |
| AD06.020 | Filtrarea situațiilor financiare pe entitate și perioadă | PARTIAL-AUTO | ECON, FILTER |
| AD06.021 | Registrul conturilor bancare ale companiei | PARTIAL-AUTO | USER |
| AD06.022 | Registrul conturilor bancare ale gospodăriilor | PARTIAL-AUTO | GOSP, USER |
| AD06.023 | Registrul conturilor beneficiarilor autorizați | PARTIAL-AUTO | DOC, USER |
| AD06.024 | Identificarea titularului fiecărui cont | PARTIAL-AUTO | USER |
| AD06.025 | Identificarea IBAN-ului | PARTIAL-AUTO | IBAN |
| AD06.026 | Identificarea monedei contului | MISSING-AUTO | – |
| AD06.027 | Verificarea formatului IBAN | PARTIAL-AUTO | IBAN |
| AD06.028 | Statutul verificării titularului contului | MISSING-AUTO | – |
| AD06.029 | Documentele justificative ale conturilor | PARTIAL-AUTO | DOC, USER |
| AD06.030 | Mandatele de operare a conturilor gospodăriilor | PARTIAL-AUTO | GOSP, CONTR, USER |
| AD06.031 | Limitele mandatului bancar | PARTIAL-AUTO | CONTR |
| AD06.032 | Perioada de valabilitate a mandatului | PARTIAL-AUTO | CONTR |
| AD06.033 | Statutul autorizării accesului bancar | MISSING-AUTO | – |
| AD06.034 | Soldul bancar confirmat la ultima actualizare | PARTIAL-AUTO | PAY |
| AD06.035 | Data ultimei sincronizări bancare | MISSING-AUTO | – |
| AD06.036 | Registrul modificărilor de IBAN | PARTIAL-AUTO | IBAN |
| AD06.037 | Verificarea independentă a modificării beneficiarului | MISSING-AUTO | – |
| AD06.038 | Suspendarea operațiunilor pentru conturile neverificate | PARTIAL-AUTO | USER |
| AD06.039 | Reconcilierea conturilor bancare cu registrul financiar | PARTIAL-AUTO | ECON, USER |
| AD06.040 | Istoricul accesului și operațiunilor bancare | MISSING-AUTO | – |
| AD06.041 | Registrul central al tranzacțiilor financiare | MISSING-AUTO | doar context: ECON |
| AD06.042 | Identificatorul unic al tranzacției | MISSING-AUTO | – |
| AD06.043 | Entitatea economică proprietară a tranzacției | MISSING-AUTO | doar context: ECON |
| AD06.044 | Tipul operațiunii financiare | MISSING-AUTO | doar context: ECON |
| AD06.045 | Categoria financiară aplicabilă | MISSING-AUTO | doar context: ECON |
| AD06.046 | Suma tranzacției | MISSING-AUTO | – |
| AD06.047 | Moneda tranzacției | MISSING-AUTO | – |
| AD06.048 | Data inițierii | MISSING-AUTO | – |
| AD06.049 | Data executării | MISSING-AUTO | – |
| AD06.050 | Data confirmării bancare | MISSING-AUTO | – |
| AD06.051 | Contul sursă | PARTIAL-AUTO | USER |
| AD06.052 | Contul beneficiar | PARTIAL-AUTO | USER |
| AD06.053 | Identificarea plătitorului | PARTIAL-AUTO | PAY |
| AD06.054 | Identificarea beneficiarului | MISSING-AUTO | – |
| AD06.055 | Referința documentului justificativ | PARTIAL-AUTO | DOC |
| AD06.056 | Referința comenzii asociate | MISSING-AUTO | – |
| AD06.057 | Referința lotului asociat | MISSING-AUTO | doar context: LOT |
| AD06.058 | Referința gospodăriei asociate | MISSING-AUTO | doar context: GOSP |
| AD06.059 | Referința investiției asociate | PARTIAL-AUTO | INV |
| AD06.060 | Statutul tranzacției | MISSING-AUTO | – |
| AD06.061 | Detectarea tranzacțiilor duplicate | MISSING-AUTO | – |
| AD06.062 | Identificarea tranzacțiilor nereconciliate | MISSING-AUTO | – |
| AD06.063 | Corectarea documentată prin operațiuni compensatorii | PARTIAL-AUTO | PAY, DOC |
| AD06.064 | Istoricul complet al tranzacției | MISSING-AUTO | – |
| AD06.065 | Registrul avansurilor solicitate | PARTIAL-AUTO | PAY |
| AD06.066 | Registrul avansurilor efectiv încasate | PARTIAL-AUTO | LOT, PAY |
| AD06.067 | Identificarea clientului plătitor | PARTIAL-AUTO | ORD, PAY |
| AD06.068 | Identificarea gospodăriei beneficiare | MISSING-AUTO | doar context: GOSP |
| AD06.069 | Identificarea precomenzii aferente | MISSING-AUTO | – |
| AD06.070 | Valoarea estimată a avansului | PARTIAL-AUTO | PAY |
| AD06.071 | Componentele avansului conform schemei aprobate | PARTIAL-AUTO | PAY |
| AD06.072 | Componenta temporară aferentă rezervei de mortalitate | PARTIAL-AUTO | MORT |
| AD06.073 | Valoarea integrală achitată de client | MISSING-AUTO | doar context: ORD |
| AD06.074 | Diferența dintre avansul solicitat și cel încasat | PARTIAL-AUTO | PAY |
| AD06.075 | Identificarea plăților parțiale | PARTIAL-AUTO | PAY |
| AD06.076 | Identificarea plăților excedentare | PARTIAL-AUTO | PAY |
| AD06.077 | Confirmarea încasării bancare | PARTIAL-AUTO | PAY |
| AD06.078 | Asocierea plății cu precomanda | PARTIAL-AUTO | ORD, PAY |
| AD06.079 | Confirmarea rezervării capacității după plată | PARTIAL-AUTO | CAP, CART, PAY |
| AD06.080 | Registrul avansurilor nealocate | PARTIAL-AUTO | ALLOC, PAY |
| AD06.081 | Gestionarea avansurilor aferente comenzilor anulate | PARTIAL-AUTO | PAY |
| AD06.082 | Registrul restituirilor de avansuri | PARTIAL-AUTO | PAY |
| AD06.083 | Soldul avansurilor neregularizate | PARTIAL-AUTO | PAY |
| AD06.084 | Reconcilierea avansurilor cu extrasele bancare | PARTIAL-AUTO | PAY |
| AD06.085 | Registrul cheltuielilor pe gospodărie | PARTIAL-AUTO | GOSP, ECON, EXPENSE |
| AD06.086 | Registrul cheltuielilor pe lot | PARTIAL-AUTO | LOT, ECON, EXPENSE |
| AD06.087 | Cheltuielile cu puii de o zi | PARTIAL-AUTO | ECON, EXPENSE |
| AD06.088 | Cheltuielile cu furajele | PARTIAL-AUTO | FEED, ECON, EXPENSE |
| AD06.089 | Cheltuielile cu produsele veterinare | PARTIAL-AUTO | ECON, EXPENSE, VET |
| AD06.090 | Cheltuielile cu serviciile veterinare | PARTIAL-AUTO | ECON, EXPENSE, VET |
| AD06.091 | Cheltuielile cu materialele pentru așternut | PARTIAL-AUTO | STOCK, ECON, EXPENSE |
| AD06.092 | Cheltuielile cu energia electrică | PARTIAL-AUTO | ECON, EXPENSE |
| AD06.093 | Cheltuielile cu apa | PARTIAL-AUTO | ECON, EXPENSE |
| AD06.094 | Cheltuielile cu încălzirea | PARTIAL-AUTO | ECON, EXPENSE |
| AD06.095 | Cheltuielile cu materialele consumabile | PARTIAL-AUTO | STOCK, ECON, EXPENSE |
| AD06.096 | Cheltuielile cu sacrificarea | PARTIAL-AUTO | SLAUGHTER, ECON, EXPENSE |
| AD06.097 | Cheltuielile cu ambalarea | PARTIAL-AUTO | SLAUGHTER, ECON, EXPENSE |
| AD06.098 | Cheltuielile cu transportul | PARTIAL-AUTO | ECON, EXPENSE, DELIV |
| AD06.099 | Cheltuielile cu mentenanța | PARTIAL-AUTO | ECON, EXPENSE, EQUIP |
| AD06.100 | Cheltuielile administrative | PARTIAL-AUTO | ECON, EXPENSE |
| AD06.101 | Cheltuielile cu serviciile PUII MEI | PARTIAL-AUTO | ECON, EXPENSE |
| AD06.102 | Cheltuielile cu serviciile managerilor | PARTIAL-AUTO | MGR, ECON, EXPENSE |
| AD06.103 | Cheltuielile cu serviciile contabile | PARTIAL-AUTO | ECON, EXPENSE, LEGAL |
| AD06.104 | Alte cheltuieli din categorii deja aprobate | PARTIAL-AUTO | ECON, EXPENSE |
| AD06.105 | Separarea cheltuielilor operaționale de investiții | PARTIAL-AUTO | ECON, EXPENSE, INV |
| AD06.106 | Documentele justificative ale cheltuielilor | PARTIAL-AUTO | ECON, EXPENSE, DOC |
| AD06.107 | Identificarea furnizorilor | PARTIAL-AUTO | SUPPLY |
| AD06.108 | Verificarea încadrării cheltuielilor în schema economică | PARTIAL-AUTO | ECON, EXPENSE |
| AD06.109 | Statutul validării documentelor justificative | PARTIAL-AUTO | DOC |
| AD06.110 | Statutul eligibilității economice a cheltuielilor | PARTIAL-AUTO | ECON, EXPENSE, GEO |
| AD06.111 | Statutul tratamentului fiscal confirmat de contabil | PARTIAL-AUTO | VET, LEGAL |
| AD06.112 | Alocarea cheltuielilor comune între loturi conform regulilor aprobate | PARTIAL-AUTO | TERR, LOT, ALLOC, ECON, EXPENSE |
| AD06.113 | Registrul furnizorilor existenți | PARTIAL-AUTO | SUPPLY |
| AD06.114 | Datele de identificare ale furnizorilor | PARTIAL-AUTO | SUPPLY |
| AD06.115 | Datele contractuale | PARTIAL-AUTO | CONTR |
| AD06.116 | Conturile bancare verificate ale furnizorilor | PARTIAL-AUTO | SUPPLY, USER |
| AD06.117 | Registrul facturilor primite | PARTIAL-AUTO | FEE |
| AD06.118 | Identificarea entității beneficiare a facturii | PARTIAL-AUTO | FEE |
| AD06.119 | Identificarea lotului sau investiției aferente | PARTIAL-AUTO | LOT, INV |
| AD06.120 | Data emiterii facturii | PARTIAL-AUTO | FEE |
| AD06.121 | Termenul de plată | PARTIAL-AUTO | PAY |
| AD06.122 | Valoarea facturii | PARTIAL-AUTO | FEE |
| AD06.123 | Tratamentul TVA înregistrat conform documentelor | PARTIAL-AUTO | VET, DOC |
| AD06.124 | Soldul facturii | PARTIAL-AUTO | PAY, FEE |
| AD06.125 | Facturile scadente | PARTIAL-AUTO | FEE |
| AD06.126 | Facturile restante | PARTIAL-AUTO | FEE |
| AD06.127 | Facturile achitate parțial | PARTIAL-AUTO | FEE |
| AD06.128 | Facturile achitate integral | PARTIAL-AUTO | FEE |
| AD06.129 | Detectarea facturilor duplicate | PARTIAL-AUTO | FEE |
| AD06.130 | Verificarea facturilor cu documentele de recepție | PARTIAL-AUTO | SUPPLY, FEE, DOC |
| AD06.131 | Discrepanțele între factură și recepție | PARTIAL-AUTO | SUPPLY, FEE, DELIV |
| AD06.132 | Registrul documentelor de corecție | PARTIAL-AUTO | DOC |
| AD06.133 | Calendarul plăților către furnizori | PARTIAL-AUTO | SUPPLY, PAY |
| AD06.134 | Istoricul decontărilor cu fiecare furnizor | PARTIAL-AUTO | SUPPLY, PAY |
| AD06.135 | Registrul solicitărilor de plată | PARTIAL-AUTO | PAY |
| AD06.136 | Entitatea în numele căreia se efectuează plata | PARTIAL-AUTO | PAY |
| AD06.137 | Identificarea beneficiarului real | MISSING-AUTO | – |
| AD06.138 | Identificarea obligației aferente plății | PARTIAL-AUTO | PAY |
| AD06.139 | Valoarea propusă pentru plată | PARTIAL-AUTO | PAY |
| AD06.140 | Disponibilul financiar al entității | MISSING-AUTO | doar context: ECON |
| AD06.141 | Verificarea mandatului aplicabil | PARTIAL-AUTO | CONTR |
| AD06.142 | Verificarea limitelor de autorizare | MISSING-AUTO | – |
| AD06.143 | Verificarea documentelor justificative | PARTIAL-AUTO | DOC |
| AD06.144 | Validarea contului beneficiar | MISSING-AUTO | – |
| AD06.145 | Aprobarea plății conform procedurii existente | PARTIAL-AUTO | PAY, TASK |
| AD06.146 | Respingerea motivată a solicitării | MISSING-AUTO | – |
| AD06.147 | Plățile programate | PARTIAL-AUTO | PAY |
| AD06.148 | Plățile în așteptarea aprobării | PARTIAL-AUTO | PAY, TASK |
| AD06.149 | Plățile aprobate | PARTIAL-AUTO | PAY |
| AD06.150 | Plățile transmise către bancă | PARTIAL-AUTO | PAY |
| AD06.151 | Plățile confirmate de bancă | PARTIAL-AUTO | PAY |
| AD06.152 | Plățile respinse de bancă | PARTIAL-AUTO | PAY |
| AD06.153 | Plățile cu statut neclar | PARTIAL-AUTO | PAY |
| AD06.154 | Plățile parțiale | PARTIAL-AUTO | PAY |
| AD06.155 | Prevenirea executării duplicate | MISSING-AUTO | – |
| AD06.156 | Reconcilierea plății cu obligația financiară | PARTIAL-AUTO | PAY, ECON |
| AD06.157 | Dovada executării plății | PARTIAL-AUTO | PAY |
| AD06.158 | Jurnalul aprobărilor și executării | PARTIAL-AUTO | LOG, TASK |
| AD06.159 | Schema economică aprobată aplicabilă lotului | MISSING-AUTO | doar context: LOT, ECON |
| AD06.160 | Versiunea formulelor de calcul | MISSING-AUTO | – |
| AD06.161 | Costul estimat al lotului | MISSING-AUTO | doar context: LOT, ECON |
| AD06.162 | Costul real al lotului | MISSING-AUTO | doar context: LOT, ECON |
| AD06.163 | Diferențele dintre costurile estimate și reale | MISSING-AUTO | doar context: ECON |
| AD06.164 | Cantitatea reală rezultată după sacrificare | PARTIAL-AUTO | SLAUGHTER |
| AD06.165 | Cantitatea eligibilă pentru baza de calcul | PARTIAL-AUTO | GEO |
| AD06.166 | Costul puilor de o zi per kilogram | PARTIAL-AUTO | PRICE, ECON |
| AD06.167 | Costul furajelor per kilogram | PARTIAL-AUTO | FEED, PRICE, ECON |
| AD06.168 | Costul tratamentelor și serviciilor veterinare per kilogram | PARTIAL-AUTO | PRICE, ECON, VET |
| AD06.169 | Costul utilităților per kilogram | PARTIAL-AUTO | PRICE, ECON |
| AD06.170 | Costul materialelor consumabile per kilogram | PARTIAL-AUTO | STOCK, PRICE, ECON |
| AD06.171 | Costul sacrificării per kilogram | PARTIAL-AUTO | SLAUGHTER, PRICE, ECON |
| AD06.172 | Costul ambalării per kilogram | PARTIAL-AUTO | SLAUGHTER, PRICE, ECON |
| AD06.173 | Costul transportului per kilogram | PARTIAL-AUTO | PRICE, ECON, DELIV |
| AD06.174 | Costul serviciilor administrative per kilogram | PARTIAL-AUTO | PRICE, ECON |
| AD06.175 | Celelalte costuri aprobate per kilogram | PARTIAL-AUTO | PRICE, ECON |
| AD06.176 | Costul total de producție per kilogram | PARTIAL-AUTO | PRICE, ECON |
| AD06.177 | Remunerațiile aplicabile per kilogram | PARTIAL-AUTO | PRICE |
| AD06.178 | Rambursarea investițiilor aplicabilă per kilogram | PARTIAL-AUTO | PRICE, INV |
| AD06.179 | Calculul prețului final conform schemei aprobate | PARTIAL-AUTO | PRICE |
| AD06.180 | Comparația prețului estimat cu prețul final | PARTIAL-AUTO | PRICE |
| AD06.181 | Verificarea componentelor duplicate ale prețului | PARTIAL-AUTO | PRICE |
| AD06.182 | Verificarea excluderii rezervei temporare de mortalitate din prețul final | PARTIAL-AUTO | MORT, PRICE |
| AD06.183 | Verificarea corectitudinii bazei de repartizare a costurilor | PARTIAL-AUTO | ALLOC, ECON |
| AD06.184 | Recalcularea autorizată cu păstrarea versiunilor anterioare | PARTIAL-AUTO | DOC |
| AD06.185 | Confirmarea calculului economic final | MISSING-AUTO | doar context: ECON |
| AD06.186 | Raportul economic complet al lotului | PARTIAL-AUTO | LOT, ECON, ANALYT |
| AD06.187 | Registrul comenzilor pregătite pentru regularizare | PARTIAL-AUTO | PAY |
| AD06.188 | Greutatea reală după sacrificare aferentă comenzii | PARTIAL-AUTO | WEIGH, SLAUGHTER |
| AD06.189 | Prețul final aplicabil per kilogram | PARTIAL-AUTO | PRICE |
| AD06.190 | Valoarea produselor aferente comenzii | MISSING-AUTO | – |
| AD06.191 | Valoarea celorlalte componente contractuale aprobate | PARTIAL-AUTO | CONTR |
| AD06.192 | Valoarea finală totală | MISSING-AUTO | – |
| AD06.193 | Întregul avans achitat | PARTIAL-AUTO | PAY |
| AD06.194 | Diferența rămasă de achitat | MISSING-AUTO | – |
| AD06.195 | Diferența de restituit clientului | MISSING-AUTO | doar context: ORD |
| AD06.196 | Comenzile fără diferențe de regularizat | PARTIAL-AUTO | PAY |
| AD06.197 | Solicitările de plată a diferenței | PARTIAL-AUTO | PAY |
| AD06.198 | Confirmarea încasării diferenței | PARTIAL-AUTO | PAY |
| AD06.199 | Solicitările de restituire | MISSING-AUTO | – |
| AD06.200 | Confirmarea restituirii | MISSING-AUTO | – |
| AD06.201 | Documentele aferente regularizării | PARTIAL-AUTO | PAY, DOC |
| AD06.202 | Statutul financiar final al comenzii | MISSING-AUTO | doar context: ECON |
| AD06.203 | Comenzile cu diferențe financiare restante | MISSING-AUTO | doar context: ECON |
| AD06.204 | Reconcilierea sumelor încasate și restituite | MISSING-AUTO | – |
| AD06.205 | Verificarea neîncasării duble a rezervei de mortalitate | PARTIAL-AUTO | MORT, PAY |
| AD06.206 | Istoricul complet al regularizărilor | PARTIAL-AUTO | PAY |
| AD06.207 | Registrul beneficiarilor de remunerații | MISSING-AUTO | – |
| AD06.208 | Schema aprobată pentru managerii locali | MISSING-AUTO | doar context: MGR |
| AD06.209 | Schema aprobată pentru managerii zonali | MISSING-AUTO | doar context: MGR |
| AD06.210 | Schema aprobată pentru ceilalți colaboratori existenți | MISSING-AUTO | – |
| AD06.211 | Versiunea schemei aplicabile fiecărui beneficiar | MISSING-AUTO | – |
| AD06.212 | Cantitatea eligibilă pentru remunerare | PARTIAL-AUTO | GEO |
| AD06.213 | Tariful contractual aplicabil | PARTIAL-AUTO | CONTR, PRICE |
| AD06.214 | Remunerația calculată pe lot | MISSING-AUTO | doar context: LOT |
| AD06.215 | Remunerația calculată pe gospodărie | MISSING-AUTO | doar context: GOSP |
| AD06.216 | Remunerația cumulată pe beneficiar | MISSING-AUTO | – |
| AD06.217 | Remunerațiile estimate | MISSING-AUTO | – |
| AD06.218 | Remunerațiile confirmate | MISSING-AUTO | – |
| AD06.219 | Remunerațiile ajunse la scadență | MISSING-AUTO | – |
| AD06.220 | Remunerațiile achitate | MISSING-AUTO | – |
| AD06.221 | Remunerațiile restante | MISSING-AUTO | – |
| AD06.222 | Documentele contractuale și justificative | PARTIAL-AUTO | CONTR, DOC |
| AD06.223 | Regularizările autorizate | PARTIAL-AUTO | PAY, DOC |
| AD06.224 | Reconcilierea remunerațiilor cu producția livrată | MISSING-AUTO | – |
| AD06.225 | Istoricul remunerațiilor individuale | MISSING-AUTO | – |
| AD06.226 | Raportul de decontare al fiecărui beneficiar | PARTIAL-AUTO | PAY, ANALYT |
| AD06.227 | Registrul veniturilor proprii ale companiei | MISSING-AUTO | doar context: ECON |
| AD06.228 | Contractele de servicii cu gospodăriile | PARTIAL-AUTO | GOSP, CONTR |
| AD06.229 | Schema de remunerare a companiei aprobată de Master | MISSING-AUTO | – |
| AD06.230 | Tariful aplicabil per kilogram conform contractului | PARTIAL-AUTO | CONTR, PRICE |
| AD06.231 | Cantitatea eligibilă pentru facturarea serviciilor | PARTIAL-AUTO | FEE, GEO |
| AD06.232 | Venitul estimat pe lot | MISSING-AUTO | doar context: LOT, ECON |
| AD06.233 | Venitul confirmat pe lot | MISSING-AUTO | doar context: LOT, ECON |
| AD06.234 | Venitul aferent fiecărei gospodării | MISSING-AUTO | doar context: GOSP, ECON |
| AD06.235 | Veniturile din alte servicii deja autorizate | PARTIAL-AUTO | ECON, DOC |
| AD06.236 | Facturile de servicii emise gospodăriilor | PARTIAL-AUTO | GOSP, FEE |
| AD06.237 | Creanțele companiei față de gospodării | MISSING-AUTO | doar context: GOSP |
| AD06.238 | Încasările proprii ale companiei | PARTIAL-AUTO | PAY |
| AD06.239 | Creanțele restante | MISSING-AUTO | – |
| AD06.240 | Cheltuielile proprii ale companiei | PARTIAL-AUTO | ECON, EXPENSE |
| AD06.241 | Obligațiile fiscale proprii ale companiei | PARTIAL-AUTO | LEGAL |
| AD06.242 | Rezultatul economic propriu al companiei | MISSING-AUTO | doar context: ECON |
| AD06.243 | Profitul companiei conform situațiilor confirmate | MISSING-AUTO | doar context: ECON |
| AD06.244 | Fluxul de numerar propriu al companiei | MISSING-AUTO | – |
| AD06.245 | Reconcilierea facturilor cu încasările proprii | PARTIAL-AUTO | PAY, FEE |
| AD06.246 | Separarea veniturilor companiei de sumele administrate pentru gospodării | MISSING-AUTO | doar context: GOSP, ECON |
| AD06.247 | Registrul obligațiilor financiare aferente investițiilor | PARTIAL-AUTO | ECON, INV |
| AD06.248 | Identificarea gospodăriei beneficiare | MISSING-AUTO | doar context: GOSP |
| AD06.249 | Identificarea investitorului | PARTIAL-AUTO | INV |
| AD06.250 | Identificarea contractului de finanțare | PARTIAL-AUTO | CONTR, INV |
| AD06.251 | Valoarea investiției aprobate | PARTIAL-AUTO | INV |
| AD06.252 | Capitalul efectiv transferat | MISSING-AUTO | doar context: LOT |
| AD06.253 | Capitalul utilizat conform destinației | MISSING-AUTO | – |
| AD06.254 | Capitalul rămas disponibil | MISSING-AUTO | – |
| AD06.255 | Schema contractuală de rambursare aprobată | PARTIAL-AUTO | CONTR, INV |
| AD06.256 | Tariful aplicabil per kilogram livrat | PARTIAL-AUTO | PRICE |
| AD06.257 | Cantitatea eligibilă pentru rambursare | PARTIAL-AUTO | INV, GEO |
| AD06.258 | Rambursarea calculată pe lot | PARTIAL-AUTO | LOT, INV |
| AD06.259 | Rambursările ajunse la scadență | PARTIAL-AUTO | INV |
| AD06.260 | Rambursările efectiv achitate | PARTIAL-AUTO | LOT, INV |
| AD06.261 | Soldul rămas de rambursat | PARTIAL-AUTO | PAY |
| AD06.262 | Prognoza rambursării conform producției estimate | PARTIAL-AUTO | INV |
| AD06.263 | Identificarea depășirilor valorii contractuale de rambursat | PARTIAL-AUTO | CONTR |
| AD06.264 | Verificarea obligațiilor contractuale restante | PARTIAL-AUTO | CONTR |
| AD06.265 | Confirmarea finalizării rambursării | PARTIAL-AUTO | INV |
| AD06.266 | Istoricul financiar al investiției | PARTIAL-AUTO | ECON, INV |
| AD06.267 | Registrul entităților cu evidență contabilă distinctă | PARTIAL-AUTO | LEGAL |
| AD06.268 | Identificarea contabilului responsabil | PARTIAL-AUTO | LEGAL |
| AD06.269 | Mandatul de colaborare cu serviciul contabil | PARTIAL-AUTO | CONTR, LEGAL |
| AD06.270 | Registrul documentelor transmise contabilului | PARTIAL-AUTO | DOC, LEGAL |
| AD06.271 | Documentele contabile în așteptarea transmiterii | PARTIAL-AUTO | DOC, LEGAL |
| AD06.272 | Confirmarea recepției documentelor de către contabil | PARTIAL-AUTO | SUPPLY, DOC, LEGAL |
| AD06.273 | Solicitările de clarificare ale contabilului | PARTIAL-AUTO | LEGAL |
| AD06.274 | Documentele incomplete sau respinse | PARTIAL-AUTO | DOC |
| AD06.275 | Registrul documentelor contabile confirmate | PARTIAL-AUTO | DOC, LEGAL |
| AD06.276 | Veniturile confirmate contabil pe entitate | PARTIAL-AUTO | ECON, LEGAL |
| AD06.277 | Cheltuielile confirmate contabil pe entitate | PARTIAL-AUTO | ECON, EXPENSE, LEGAL |
| AD06.278 | Diferențele dintre evidența operațională și cea contabilă | PARTIAL-AUTO | LEGAL |
| AD06.279 | Rezultatul economic înainte de impozitare | MISSING-AUTO | doar context: ECON |
| AD06.280 | Regimul fiscal confirmat pentru fiecare entitate | PARTIAL-AUTO | LEGAL |
| AD06.281 | Obligațiile fiscale estimate | PARTIAL-AUTO | LEGAL |
| AD06.282 | Obligațiile fiscale confirmate de contabil | PARTIAL-AUTO | LEGAL |
| AD06.283 | Documentele justificative ale obligațiilor fiscale | PARTIAL-AUTO | DOC, LEGAL |
| AD06.284 | Calendarul declarațiilor și obligațiilor | MISSING-AUTO | – |
| AD06.285 | Obligațiile fiscale scadente | PARTIAL-AUTO | LEGAL |
| AD06.286 | Obligațiile fiscale achitate | PARTIAL-AUTO | LEGAL |
| AD06.287 | Obligațiile fiscale restante | PARTIAL-AUTO | LEGAL |
| AD06.288 | Dovezile plăților către stat | PARTIAL-AUTO | PAY |
| AD06.289 | Situația declarațiilor fiscale conform confirmărilor contabilului | PARTIAL-AUTO | LEGAL |
| AD06.290 | Documentele de închidere contabilă a perioadei | PARTIAL-AUTO | DOC, LEGAL |
| AD06.291 | Exportul datelor către contabilitate | PARTIAL-AUTO | GDPR, LEGAL |
| AD06.292 | Istoricul reconciliărilor contabile | PARTIAL-AUTO | LEGAL |
| AD06.293 | Veniturile reale ale gospodăriei | MISSING-AUTO | doar context: GOSP, ECON |
| AD06.294 | Cheltuielile reale ale gospodăriei | PARTIAL-AUTO | GOSP, ECON, EXPENSE |
| AD06.295 | Rezultatul economic înainte de obligațiile fiscale | PARTIAL-AUTO | ECON, LEGAL |
| AD06.296 | Remunerațiile și costurile serviciilor aferente | MISSING-AUTO | doar context: ECON |
| AD06.297 | Obligațiile de rambursare a investițiilor | PARTIAL-AUTO | INV |
| AD06.298 | Obligațiile fiscale confirmate | PARTIAL-AUTO | LEGAL |
| AD06.299 | Separarea rezultatului contabil de fluxul de numerar disponibil | PARTIAL-AUTO | LEGAL |
| AD06.300 | Profitul net confirmat al gospodăriei | MISSING-AUTO | doar context: GOSP, ECON |
| AD06.301 | Disponibilul distribuibil conform regimului aplicabil | MISSING-AUTO | – |
| AD06.302 | Verificarea obligațiilor financiare înainte de distribuire | MISSING-AUTO | doar context: ECON |
| AD06.303 | Contul beneficiar verificat pentru transfer | PARTIAL-AUTO | USER |
| AD06.304 | Solicitarea transferului către gospodar | MISSING-AUTO | doar context: GOSP |
| AD06.305 | Aprobarea transferului conform mandatului | PARTIAL-AUTO | CONTR, TASK |
| AD06.306 | Transferul executat și confirmat | MISSING-AUTO | – |
| AD06.307 | Dovada transferului | MISSING-AUTO | – |
| AD06.308 | Sumele rămase în disponibilul gospodăriei | MISSING-AUTO | doar context: GOSP |
| AD06.309 | Istoricul profitului pe lot | MISSING-AUTO | doar context: LOT, ECON |
| AD06.310 | Istoricul profitului pe gospodărie | MISSING-AUTO | doar context: GOSP, ECON |
| AD06.311 | Profitul net per kilogram conform formulei aprobate | PARTIAL-AUTO | PRICE, ECON |
| AD06.312 | Raportul financiar complet pentru gospodar | PARTIAL-AUTO | GOSP, ECON, ANALYT |
| AD06.313 | Reconcilierea zilnică a tranzacțiilor bancare | MISSING-AUTO | – |
| AD06.314 | Reconcilierea încasărilor cu precomenzile | PARTIAL-AUTO | PAY |
| AD06.315 | Reconcilierea încasărilor finale cu comenzile | PARTIAL-AUTO | PAY |
| AD06.316 | Reconcilierea facturilor furnizorilor cu plățile | PARTIAL-AUTO | SUPPLY, PAY, FEE |
| AD06.317 | Reconcilierea cheltuielilor cu loturile | PARTIAL-AUTO | LOT, ECON, EXPENSE |
| AD06.318 | Reconcilierea remunerațiilor cu cantitățile eligibile | PARTIAL-AUTO | GEO |
| AD06.319 | Reconcilierea rambursărilor cu contractele de investiții | PARTIAL-AUTO | CONTR, INV |
| AD06.320 | Reconcilierea serviciilor companiei cu facturile emise | PARTIAL-AUTO | FEE |
| AD06.321 | Reconcilierea obligațiilor fiscale cu plățile efectuate | PARTIAL-AUTO | PAY, LEGAL |
| AD06.322 | Reconcilierea transferurilor către gospodari | MISSING-AUTO | doar context: GOSP |
| AD06.323 | Registrul diferențelor financiare identificate | MISSING-AUTO | doar context: ECON |
| AD06.324 | Responsabilul desemnat pentru fiecare diferență | MISSING-AUTO | – |
| AD06.325 | Documentele aferente soluționării diferențelor | PARTIAL-AUTO | DOC |
| AD06.326 | Statutul soluționării diferențelor | MISSING-AUTO | – |
| AD06.327 | Verificarea obligațiilor rămase deschise pe lot | MISSING-AUTO | doar context: LOT |
| AD06.328 | Confirmarea închiderii financiare a lotului | MISSING-AUTO | doar context: LOT, ECON |
| AD06.329 | Confirmarea închiderii financiare a perioadei | MISSING-AUTO | doar context: ECON |
| AD06.330 | Blocarea modificărilor directe ale perioadelor închise | MISSING-AUTO | – |
| AD06.331 | Redeschiderea autorizată și motivată conform procedurii | PARTIAL-AUTO | DOC |
| AD06.332 | Raportul complet de reconciliere | PARTIAL-AUTO | ANALYT |
| AD06.333 | Evoluția costurilor reale de producție | MISSING-AUTO | doar context: ECON |
| AD06.334 | Evoluția costurilor per kilogram | PARTIAL-AUTO | PRICE, ECON |
| AD06.335 | Evoluția cheltuielilor pe categorii | PARTIAL-AUTO | ECON, EXPENSE |
| AD06.336 | Evoluția veniturilor gospodăriilor | MISSING-AUTO | doar context: GOSP, ECON |
| AD06.337 | Evoluția profiturilor gospodăriilor | MISSING-AUTO | doar context: GOSP, ECON |
| AD06.338 | Comparația performanțelor economice între gospodării | MISSING-AUTO | doar context: GOSP, ECON |
| AD06.339 | Comparația performanțelor economice între loturi | MISSING-AUTO | doar context: LOT, ECON |
| AD06.340 | Comparația performanțelor economice sezoniere | MISSING-AUTO | doar context: ECON |
| AD06.341 | Valoarea totală a contribuțiilor confirmate către stat | MISSING-AUTO | – |
| AD06.342 | Valoarea totală a capitalului investit | PARTIAL-AUTO | INV |
| AD06.343 | Valoarea totală a investițiilor rambursate | PARTIAL-AUTO | INV |
| AD06.344 | Valoarea totală a remunerațiilor achitate colaboratorilor | MISSING-AUTO | – |
| AD06.345 | Indicatorii financiari eligibili pentru pagina publică de transparență | PARTIAL-AUTO | ECON, GEO, ANALYT |
| AD06.346 | Previzualizarea datelor financiare autorizate pentru publicare | PARTIAL-AUTO | ECON, DOC |
| AD06.347 | Identificarea anomaliilor financiare | MISSING-AUTO | doar context: ECON |
| AD06.348 | Identificarea tranzacțiilor potențial duplicate | MISSING-AUTO | – |
| AD06.349 | Identificarea modificărilor neautorizate | PARTIAL-AUTO | DOC |
| AD06.350 | Registrul accesărilor documentelor financiare sensibile | PARTIAL-AUTO | ECON, DOC |
| AD06.351 | Jurnalul intervențiilor administrative | PARTIAL-AUTO | LOG, INC |
| AD06.352 | Trasabilitatea versiunilor formulelor economice | PARTIAL-AUTO | TRACE, ECON |
| AD06.353 | Trasabilitatea aprobărilor financiare | PARTIAL-AUTO | TRACE, ECON, TASK |
| AD06.354 | Exportul dosarului financiar al gospodăriei | PARTIAL-AUTO | GOSP, ECON, DOC |
| AD06.355 | Exportul dosarului financiar al lotului | PARTIAL-AUTO | LOT, ECON, DOC |
| AD06.356 | Exportul raportului financiar consolidat | PARTIAL-AUTO | ECON, ANALYT |
