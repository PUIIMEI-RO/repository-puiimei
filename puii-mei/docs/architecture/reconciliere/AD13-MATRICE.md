# AD13 — matricea de reconciliere (Admin, pre-clasificare 14.12.2026)

Generat de `scripts/docs/reconciliere.mjs` din `../admin-inventory/AD13.md` (896 funcționalități, text original). Suprafața evaluată: **Admin** — contează doar componentele disponibile acestui rol. Codurile din coloana „Componente” sunt în `CATALOG.md`. `PARTIAL-AUTO` = o componentă atinge funcționalitatea, nu că o acoperă integral.

| Status | Număr |
|---|---:|
| PARTIAL-AUTO (atinsă în cod) | 702 (78%) |
| MISSING-AUTO | 189 |
| MISSING (confirmat) | 5 |
| **Total** | **896** |

## Pe secțiuni

| Secțiune | Funcționalități | Atinse în cod |
|---|---:|---:|
| Panou central documentar | 24 | 24 (100%) |
| Registrul central al documentelor | 31 | 22 (71%) |
| Catalogul documentelor și modelelor aprobate | 24 | 9 (38%) |
| Încărcarea și importul documentelor | 27 | 17 (63%) |
| Extragerea și verificarea informațiilor | 19 | 8 (42%) |
| Verificarea și aprobarea documentelor | 27 | 13 (48%) |
| Dosarul documentar al gospodăriei | 30 | 28 (93%) |
| Dosarul documentar al personalului operațional | 23 | 21 (91%) |
| Documentele clienților și comenzilor | 30 | 28 (93%) |
| Documentele contractuale de administrare și reprezentare | 24 | 18 (75%) |
| Registrul central al contractelor | 30 | 25 (83%) |
| Generarea documentelor din modele aprobate | 24 | 14 (58%) |
| Semnarea și acceptarea documentelor | 26 | 22 (85%) |
| Versiuni, modificări și acte adiționale | 24 | 10 (42%) |
| Documentele investițiilor | 35 | 28 (80%) |
| Documentele furnizorilor și aprovizionării | 31 | 30 (97%) |
| Documentele de producție și trasabilitate | 30 | 29 (97%) |
| Documentele sanitar-veterinare și de biosecuritate | 32 | 30 (94%) |
| Documentele logistice și de livrare | 32 | 29 (91%) |
| Documentele financiare și contabile | 37 | 34 (92%) |
| Documentele incidentelor și intervențiilor | 24 | 19 (79%) |
| Documentele sarcinilor și activităților | 20 | 15 (75%) |
| Valabilitate, expirare și reînnoire | 23 | 21 (91%) |
| Completitudinea dosarelor și blocaje documentare | 25 | 22 (88%) |
| Căutare și navigare documentară | 30 | 30 (100%) |
| Arhivare și păstrarea documentelor | 26 | 22 (85%) |
| Distribuire, acces și exporturi | 26 | 18 (69%) |
| Confidențialitate și protecția datelor | 22 | 13 (59%) |
| Stocarea digitală și integritatea fișierelor | 22 | 13 (59%) |
| Notificări și fluxuri documentare | 22 | 20 (91%) |
| Asistent AI documentar | 25 | 18 (72%) |
| Indicatori documentari | 28 | 21 (75%) |
| VAMA, audit și trasabilitate | 43 | 31 (72%) |

## Funcționalități

| ID | Funcționalitate | Status | Componente / motiv |
|---|---|---|---|
| AD13.001 | Situația consolidată a documentației rețelei | PARTIAL-AUTO | DOC |
| AD13.002 | Numărul total de documente înregistrate | PARTIAL-AUTO | DOC |
| AD13.003 | Numărul documentelor active | PARTIAL-AUTO | DOC |
| AD13.004 | Numărul documentelor verificate | PARTIAL-AUTO | DOC |
| AD13.005 | Numărul documentelor în curs de verificare | PARTIAL-AUTO | DOC |
| AD13.006 | Numărul documentelor respinse | PARTIAL-AUTO | DOC |
| AD13.007 | Numărul documentelor obligatorii lipsă | PARTIAL-AUTO | DOC |
| AD13.008 | Numărul documentelor incomplete | PARTIAL-AUTO | DOC |
| AD13.009 | Numărul documentelor expirate | PARTIAL-AUTO | DOC |
| AD13.010 | Numărul documentelor apropiate de expirare | PARTIAL-AUTO | DOC |
| AD13.011 | Numărul contractelor active | PARTIAL-AUTO | CONTR |
| AD13.012 | Numărul contractelor în curs de semnare | PARTIAL-AUTO | CONTR |
| AD13.013 | Numărul contractelor suspendate | PARTIAL-AUTO | CONTR, USER |
| AD13.014 | Numărul contractelor încetate | PARTIAL-AUTO | CONTR |
| AD13.015 | Numărul documentelor arhivate | PARTIAL-AUTO | DOC |
| AD13.016 | Distribuția documentelor pe categorii | PARTIAL-AUTO | DELIV, DOC |
| AD13.017 | Distribuția documentelor pe gospodării | PARTIAL-AUTO | GOSP, DELIV, DOC |
| AD13.018 | Distribuția documentelor pe teritorii | PARTIAL-AUTO | TERR, DELIV, DOC |
| AD13.019 | Distribuția documentelor pe participanți | PARTIAL-AUTO | DELIV, DOC |
| AD13.020 | Gradul de completitudine documentară | PARTIAL-AUTO | DOC |
| AD13.021 | Calendarul termenelor documentare | PARTIAL-AUTO | DOC |
| AD13.022 | Alertele documentare active | PARTIAL-AUTO | DOC, NOTIF |
| AD13.023 | Documentele care necesită intervenție imediată | PARTIAL-AUTO | INC, DOC |
| AD13.024 | Accesul direct la documentul original | PARTIAL-AUTO | DOC |
| AD13.025 | Identificatorul unic al documentului | PARTIAL-AUTO | DOC |
| AD13.026 | Denumirea documentului | PARTIAL-AUTO | DOC |
| AD13.027 | Categoria documentului | PARTIAL-AUTO | DOC |
| AD13.028 | Subcategoria documentului | PARTIAL-AUTO | DOC |
| AD13.029 | Tipul documentului din catalogul aprobat | PARTIAL-AUTO | DOC |
| AD13.030 | Numărul documentului | PARTIAL-AUTO | DOC |
| AD13.031 | Emitentul documentului | PARTIAL-AUTO | DOC |
| AD13.032 | Titularul documentului | PARTIAL-AUTO | DOC |
| AD13.033 | Beneficiarul documentului | PARTIAL-AUTO | DOC |
| AD13.034 | Entitatea economică asociată | MISSING-AUTO | doar context: ECON |
| AD13.035 | Data emiterii | MISSING-AUTO | – |
| AD13.036 | Data intrării în vigoare | MISSING-AUTO | – |
| AD13.037 | Data expirării unde este aplicabilă | PARTIAL-AUTO | DOC |
| AD13.038 | Data încărcării | MISSING-AUTO | – |
| AD13.039 | Persoana care a încărcat documentul | PARTIAL-AUTO | DOC |
| AD13.040 | Proveniența documentului | PARTIAL-AUTO | PUI, TRACE, DOC |
| AD13.041 | Formatul fișierului | MISSING-AUTO | – |
| AD13.042 | Dimensiunea fișierului | MISSING-AUTO | – |
| AD13.043 | Limba documentului | PARTIAL-AUTO | DOC |
| AD13.044 | Versiunea documentului | PARTIAL-AUTO | DOC |
| AD13.045 | Statutul documentului | PARTIAL-AUTO | DOC |
| AD13.046 | Statutul verificării | MISSING-AUTO | – |
| AD13.047 | Statutul semnării | PARTIAL-AUTO | CONTR |
| AD13.048 | Nivelul de confidențialitate | PARTIAL-AUTO | GDPR |
| AD13.049 | Obiectele ICA asociate | PARTIAL-AUTO | VAMA |
| AD13.050 | Identificatorul fișierului original | MISSING-AUTO | – |
| AD13.051 | Amprenta digitală a fișierului | MISSING-AUTO | – |
| AD13.052 | Observațiile documentare | PARTIAL-AUTO | DOC |
| AD13.053 | Documentele conexe | PARTIAL-AUTO | DOC |
| AD13.054 | Statutul arhivării | PARTIAL-AUTO | DOC |
| AD13.055 | Istoricul complet al documentului | PARTIAL-AUTO | DOC |
| AD13.056 | Catalogul central configurat de Master | MISSING-AUTO | – |
| AD13.057 | Tipurile de documente aprobate | PARTIAL-AUTO | DOC |
| AD13.058 | Modelele contractuale existente | PARTIAL-AUTO | CONTR |
| AD13.059 | Modelele de mandate existente | PARTIAL-AUTO | CONTR |
| AD13.060 | Modelele de declarații existente | MISSING-AUTO | – |
| AD13.061 | Modelele de procese-verbale existente | MISSING-AUTO | – |
| AD13.062 | Modelele de rapoarte existente | MISSING-AUTO | – |
| AD13.063 | Modelele de formulare existente | MISSING-AUTO | – |
| AD13.064 | Modelele de notificări documentare | PARTIAL-AUTO | DOC, NOTIF |
| AD13.065 | Identificatorul modelului | MISSING-AUTO | – |
| AD13.066 | Versiunea modelului | MISSING-AUTO | – |
| AD13.067 | Data aprobării modelului | PARTIAL-AUTO | TASK |
| AD13.068 | Data intrării în vigoare | MISSING-AUTO | – |
| AD13.069 | Rolurile care pot utiliza modelul | PARTIAL-AUTO | USER |
| AD13.070 | Condițiile de utilizare | MISSING-AUTO | – |
| AD13.071 | Câmpurile obligatorii | MISSING-AUTO | – |
| AD13.072 | Documentele justificative obligatorii | PARTIAL-AUTO | DOC |
| AD13.073 | Regulile de semnare aplicabile | PARTIAL-AUTO | CONTR |
| AD13.074 | Regulile de valabilitate aplicabile | MISSING-AUTO | – |
| AD13.075 | Regulile de arhivare aplicabile | PARTIAL-AUTO | DOC |
| AD13.076 | Previzualizarea modelelor aprobate | MISSING-AUTO | – |
| AD13.077 | Utilizarea modelelor existente de către Admin | MISSING-AUTO | – |
| AD13.078 | Transmiterea propunerilor de modificare către Master | MISSING-AUTO | – |
| AD13.079 | Interzicerea modificării modelelor structurale de către Admin | MISSING-AUTO | – |
| AD13.080 | Încărcarea individuală a documentelor | PARTIAL-AUTO | DOC |
| AD13.081 | Încărcarea multiplă a documentelor | PARTIAL-AUTO | DOC |
| AD13.082 | Importul documentelor din sursele autorizate | PARTIAL-AUTO | DOC |
| AD13.083 | Încărcarea documentelor din interfața desktop | PARTIAL-AUTO | DOC |
| AD13.084 | Încărcarea documentelor din interfața mobilă | PARTIAL-AUTO | DOC |
| AD13.085 | Capturarea documentelor prin camera dispozitivului | PARTIAL-AUTO | DOC |
| AD13.086 | Încărcarea documentelor scanate | PARTIAL-AUTO | DOC |
| AD13.087 | Încărcarea documentelor PDF | PARTIAL-AUTO | DOC |
| AD13.088 | Încărcarea imaginilor în formatele aprobate | MISSING-AUTO | – |
| AD13.089 | Încărcarea fișierelor tabelare autorizate | PARTIAL-AUTO | DOC |
| AD13.090 | Încărcarea documentelor text autorizate | PARTIAL-AUTO | DOC |
| AD13.091 | Încărcarea fișierelor tehnice DXF | PARTIAL-AUTO | LAND |
| AD13.092 | Încărcarea documentelor geospațiale autorizate | PARTIAL-AUTO | DOC |
| AD13.093 | Validarea formatului fișierului | MISSING-AUTO | – |
| AD13.094 | Verificarea dimensiunii fișierului | MISSING-AUTO | – |
| AD13.095 | Verificarea integrității fișierului | MISSING-AUTO | – |
| AD13.096 | Verificarea fișierelor potențial periculoase | MISSING-AUTO | – |
| AD13.097 | Identificarea fișierelor identice | MISSING-AUTO | – |
| AD13.098 | Prevenirea stocării duplicate nejustificate | PARTIAL-AUTO | STOCK |
| AD13.099 | Identificarea documentelor incomplete | PARTIAL-AUTO | DOC |
| AD13.100 | Înregistrarea sursei importului | MISSING-AUTO | – |
| AD13.101 | Asocierea documentului cu obiectul ICA existent | PARTIAL-AUTO | DOC, VAMA |
| AD13.102 | Confirmarea încărcării reușite | MISSING-AUTO | – |
| AD13.103 | Identificarea încărcărilor eșuate | MISSING-AUTO | – |
| AD13.104 | Reluarea încărcărilor întrerupte | MISSING-AUTO | – |
| AD13.105 | Păstrarea documentului original nealterat | PARTIAL-AUTO | DOC |
| AD13.106 | Istoricul operațiunilor de import | PARTIAL-AUTO | AUDIT |
| AD13.107 | Recunoașterea textului documentelor scanate unde este implementată | PARTIAL-AUTO | DOC |
| AD13.108 | Extragerea propusă a numărului documentului | PARTIAL-AUTO | DOC |
| AD13.109 | Extragerea propusă a datei emiterii | MISSING-AUTO | – |
| AD13.110 | Extragerea propusă a datei expirării | PARTIAL-AUTO | DOC |
| AD13.111 | Extragerea propusă a emitentului | MISSING-AUTO | – |
| AD13.112 | Extragerea propusă a titularului | MISSING-AUTO | – |
| AD13.113 | Extragerea propusă a datelor comerciale relevante | MISSING-AUTO | – |
| AD13.114 | Extragerea propusă a valorilor financiare | MISSING-AUTO | doar context: ECON |
| AD13.115 | Extragerea propusă a identificatorilor contractuali | PARTIAL-AUTO | CONTR |
| AD13.116 | Marcarea informațiilor extrase automat | MISSING-AUTO | – |
| AD13.117 | Indicarea câmpurilor cu nivel redus de certitudine | MISSING-AUTO | – |
| AD13.118 | Compararea informațiilor extrase cu datele existente | MISSING-AUTO | – |
| AD13.119 | Identificarea diferențelor între document și baza de date | PARTIAL-AUTO | DOC, TECH |
| AD13.120 | Confirmarea umană a câmpurilor extrase | MISSING-AUTO | – |
| AD13.121 | Corectarea documentată a informațiilor extrase | PARTIAL-AUTO | DOC |
| AD13.122 | Prevenirea modificării datelor originale fără confirmare | MISSING-AUTO | – |
| AD13.123 | Separarea documentului original de metadatele extrase | PARTIAL-AUTO | DOC |
| AD13.124 | Indexarea conținutului autorizat pentru căutare | PARTIAL-AUTO | DOC, FILTER |
| AD13.125 | Istoricul verificărilor informațiilor extrase | MISSING-AUTO | – |
| AD13.126 | Registrul documentelor care necesită verificare | PARTIAL-AUTO | DOC |
| AD13.127 | Identificarea responsabilului de verificare | MISSING-AUTO | – |
| AD13.128 | Aplicarea checklistului documentar aprobat | PARTIAL-AUTO | DOC |
| AD13.129 | Verificarea lizibilității documentului | PARTIAL-AUTO | DOC |
| AD13.130 | Verificarea completitudinii paginilor | MISSING-AUTO | – |
| AD13.131 | Verificarea câmpurilor obligatorii | MISSING-AUTO | – |
| AD13.132 | Verificarea identității titularului | PARTIAL-AUTO | USER |
| AD13.133 | Verificarea concordanței cu obiectul asociat | MISSING-AUTO | – |
| AD13.134 | Verificarea numărului documentului | PARTIAL-AUTO | DOC |
| AD13.135 | Verificarea emitentului | MISSING-AUTO | – |
| AD13.136 | Verificarea datei emiterii | MISSING-AUTO | – |
| AD13.137 | Verificarea perioadei de valabilitate | MISSING-AUTO | – |
| AD13.138 | Verificarea existenței semnăturilor necesare | MISSING-AUTO | – |
| AD13.139 | Verificarea semnăturilor electronice unde există suport tehnic | MISSING-AUTO | – |
| AD13.140 | Verificarea documentelor justificative | PARTIAL-AUTO | DOC |
| AD13.141 | Identificarea neconcordanțelor | MISSING-AUTO | – |
| AD13.142 | Identificarea suspiciunilor de alterare | PARTIAL-AUTO | VET |
| AD13.143 | Solicitarea documentelor suplimentare | PARTIAL-AUTO | DOC |
| AD13.144 | Solicitarea corectării documentației | PARTIAL-AUTO | DOC |
| AD13.145 | Confirmarea verificării administrative | MISSING-AUTO | – |
| AD13.146 | Transmiterea către specialistul competent | MISSING-AUTO | – |
| AD13.147 | Înregistrarea confirmării de specialitate | MISSING-AUTO | – |
| AD13.148 | Respingerea motivată a documentului | PARTIAL-AUTO | DOC |
| AD13.149 | Reverificarea documentului completat | PARTIAL-AUTO | DOC |
| AD13.150 | Confirmarea statutului final | MISSING-AUTO | – |
| AD13.151 | Prevenirea utilizării documentelor obligatorii neverificate | PARTIAL-AUTO | DOC |
| AD13.152 | Istoricul verificărilor și aprobărilor | PARTIAL-AUTO | TASK |
| AD13.153 | Dosarul individual al gospodăriei | PARTIAL-AUTO | GOSP, DOC |
| AD13.154 | Documentele de identificare ale gospodarului | PARTIAL-AUTO | GOSP, DOC |
| AD13.155 | Documentele de identificare ale exploatației | PARTIAL-AUTO | DOC |
| AD13.156 | Documentele privind dreptul de utilizare a terenului unde sunt necesare | PARTIAL-AUTO | DOC |
| AD13.157 | Documentele de înrolare | PARTIAL-AUTO | ENROL, DOC |
| AD13.158 | Documentele contractuale | PARTIAL-AUTO | CONTR, DOC |
| AD13.159 | Mandatele de reprezentare | PARTIAL-AUTO | CONTR |
| AD13.160 | Mandatele financiare aplicabile | PARTIAL-AUTO | CONTR, ECON |
| AD13.161 | Documentele bancare verificate | PARTIAL-AUTO | DOC |
| AD13.162 | Documentele fiscale aplicabile | PARTIAL-AUTO | DOC, LEGAL |
| AD13.163 | Înregistrările sanitar-veterinare aplicabile | PARTIAL-AUTO | VET |
| AD13.164 | Autorizațiile aplicabile | PARTIAL-AUTO | DOC |
| AD13.165 | Documentele privind infrastructura | PARTIAL-AUTO | DELIV, EQUIP, DOC |
| AD13.166 | Documentele privind țarcurile | PARTIAL-AUTO | TARC, DOC |
| AD13.167 | Documentele privind spațiile interioare | PARTIAL-AUTO | DOC |
| AD13.168 | Documentele privind depozitul propriu de furaje | PARTIAL-AUTO | FEED, DEPOT, DOC |
| AD13.169 | Planurile topografice | PARTIAL-AUTO | ANALYT |
| AD13.170 | Măsurătorile efectuate în teren | MISSING-AUTO | – |
| AD13.171 | Fișierele DXF | PARTIAL-AUTO | LAND |
| AD13.172 | Documentația fotografică inițială | PARTIAL-AUTO | LOG, DOC, ANALYT |
| AD13.173 | Rapoartele de eligibilitate | PARTIAL-AUTO | GEO |
| AD13.174 | Rapoartele de verificare fizică | MISSING-AUTO | – |
| AD13.175 | Documentele de activare | PARTIAL-AUTO | DOC |
| AD13.176 | Documentele de suspendare | PARTIAL-AUTO | DOC, USER |
| AD13.177 | Documentele de reactivare | PARTIAL-AUTO | DOC |
| AD13.178 | Documentele de încetare a colaborării | PARTIAL-AUTO | DOC |
| AD13.179 | Lista documentelor obligatorii lipsă | PARTIAL-AUTO | DOC |
| AD13.180 | Gradul de completitudine al dosarului | PARTIAL-AUTO | DOC |
| AD13.181 | Istoricul documentelor gospodăriei | PARTIAL-AUTO | GOSP, DOC |
| AD13.182 | Exportul dosarului complet | PARTIAL-AUTO | DOC |
| AD13.183 | Dosarul managerului local | PARTIAL-AUTO | MGR, DOC |
| AD13.184 | Dosarul managerului zonal | PARTIAL-AUTO | MGR, DOC |
| AD13.185 | Documentele de identificare necesare colaborării | PARTIAL-AUTO | DOC |
| AD13.186 | Documentele profesionale aplicabile | PARTIAL-AUTO | DOC |
| AD13.187 | Documentele de eligibilitate | PARTIAL-AUTO | DOC, GEO |
| AD13.188 | Contractele de colaborare | PARTIAL-AUTO | CONTR |
| AD13.189 | Mandatele operaționale aplicabile | PARTIAL-AUTO | CONTR |
| AD13.190 | Fișele de responsabilitate | MISSING-AUTO | – |
| AD13.191 | Documentele privind repartizarea teritorială | PARTIAL-AUTO | TERR, ALLOC, DOC |
| AD13.192 | Documentele privind modificarea teritoriului | PARTIAL-AUTO | TERR, DOC |
| AD13.193 | Documentele de instruire | PARTIAL-AUTO | DOC |
| AD13.194 | Documentele privind evaluările profesionale | PARTIAL-AUTO | DOC |
| AD13.195 | Documentele privind remunerațiile | PARTIAL-AUTO | DOC |
| AD13.196 | Documentele justificative ale deconturilor | PARTIAL-AUTO | PAY, DOC |
| AD13.197 | Rapoartele de activitate | MISSING-AUTO | – |
| AD13.198 | Documentele privind măsurile corective | PARTIAL-AUTO | DOC |
| AD13.199 | Documentele privind suspendarea activității | PARTIAL-AUTO | DOC, USER |
| AD13.200 | Documentele privind reactivarea | PARTIAL-AUTO | DOC |
| AD13.201 | Documentele privind încetarea colaborării | PARTIAL-AUTO | DOC |
| AD13.202 | Documentele de predare a responsabilităților | PARTIAL-AUTO | DELIV, DOC |
| AD13.203 | Verificarea valabilității documentației | PARTIAL-AUTO | DOC |
| AD13.204 | Istoricul documentar individual | PARTIAL-AUTO | DOC |
| AD13.205 | Exportul dosarului managerului | PARTIAL-AUTO | MGR, DOC |
| AD13.206 | Dosarul documentar individual al clientului | PARTIAL-AUTO | ORD, DOC |
| AD13.207 | Datele de identificare necesare contractual | PARTIAL-AUTO | CONTR |
| AD13.208 | Documentele precomenzilor | PARTIAL-AUTO | DOC |
| AD13.209 | Contractul tripartit asociat fiecărei gospodării | PARTIAL-AUTO | GOSP, CONTR |
| AD13.210 | Versiunea contractuală acceptată | PARTIAL-AUTO | CONTR |
| AD13.211 | Dovada acceptării condițiilor comerciale | MISSING-AUTO | – |
| AD13.212 | Dovada înregistrării precomenzii | MISSING-AUTO | – |
| AD13.213 | Documentele privind avansul achitat | PARTIAL-AUTO | PAY, DOC |
| AD13.214 | Evidența componentei temporare aferente mortalității | PARTIAL-AUTO | MORT |
| AD13.215 | Documentele privind rezervarea capacității | PARTIAL-AUTO | CAP, CART, DOC |
| AD13.216 | Documentele privind comanda confirmată | PARTIAL-AUTO | ORD, DOC |
| AD13.217 | Documentele privind modificarea comenzii | PARTIAL-AUTO | DOC |
| AD13.218 | Documentele privind realocarea produselor | PARTIAL-AUTO | ALLOC, DOC |
| AD13.219 | Documentele privind livrarea decalată | PARTIAL-AUTO | DELIV, DOC |
| AD13.220 | Documentele privind anularea comenzii | PARTIAL-AUTO | CANCEL, DOC |
| AD13.221 | Documentele privind greutatea reală a produselor | PARTIAL-AUTO | WEIGH, DOC |
| AD13.222 | Situația calculului prețului final | PARTIAL-AUTO | PRICE |
| AD13.223 | Documentele privind regularizarea integrală a avansului | PARTIAL-AUTO | PAY, DOC |
| AD13.224 | Documentele privind plățile suplimentare datorate | PARTIAL-AUTO | PAY, DOC |
| AD13.225 | Documentele privind restituirile | PARTIAL-AUTO | DOC |
| AD13.226 | Documentele fiscale emise de entitatea responsabilă | PARTIAL-AUTO | DOC, LEGAL |
| AD13.227 | Documentele privind predarea produselor | PARTIAL-AUTO | DELIV, DOC |
| AD13.228 | Documentele privind recepția produselor | PARTIAL-AUTO | DOC |
| AD13.229 | Documentele privind reclamațiile | PARTIAL-AUTO | INC, DOC |
| AD13.230 | Documentele privind compensațiile autorizate | PARTIAL-AUTO | PAY, DOC |
| AD13.231 | Consimțămintele înregistrate unde sunt aplicabile | PARTIAL-AUTO | GDPR |
| AD13.232 | Documentele disponibile clientului prin VAMA | PARTIAL-AUTO | ORD, DOC, VAMA |
| AD13.233 | Previzualizarea dosarului accesibil clientului | PARTIAL-AUTO | ORD, DOC |
| AD13.234 | Istoricul documentelor comenzii | PARTIAL-AUTO | DOC |
| AD13.235 | Exportul dosarului complet al comenzii | PARTIAL-AUTO | DOC |
| AD13.236 | Registrul contractelor de servicii PUII MEI cu gospodăriile | PARTIAL-AUTO | GOSP, CONTR |
| AD13.237 | Identificarea companiei prestatoare | MISSING-AUTO | – |
| AD13.238 | Identificarea gospodăriei beneficiare | MISSING-AUTO | doar context: GOSP |
| AD13.239 | Obiectul serviciilor contractate | PARTIAL-AUTO | CONTR |
| AD13.240 | Versiunea condițiilor de administrare | MISSING-AUTO | – |
| AD13.241 | Mandatele de reprezentare existente | PARTIAL-AUTO | CONTR |
| AD13.242 | Mandatele de efectuare a operațiunilor financiare | PARTIAL-AUTO | CONTR, ECON |
| AD13.243 | Limitele fiecărui mandat | PARTIAL-AUTO | CONTR |
| AD13.244 | Operațiunile permise prin mandat | PARTIAL-AUTO | CONTR |
| AD13.245 | Operațiunile excluse din mandat | PARTIAL-AUTO | CONTR |
| AD13.246 | Perioada de valabilitate a mandatului | PARTIAL-AUTO | CONTR |
| AD13.247 | Condițiile de revocare consemnate | MISSING-AUTO | – |
| AD13.248 | Documentele semnate de părți | PARTIAL-AUTO | DOC |
| AD13.249 | Actele adiționale autorizate | PARTIAL-AUTO | DOC |
| AD13.250 | Schema de remunerare contractuală a companiei | PARTIAL-AUTO | CONTR |
| AD13.251 | Documentele privind obligațiile gospodăriei | PARTIAL-AUTO | GOSP, DOC |
| AD13.252 | Documentele privind obligațiile companiei | PARTIAL-AUTO | DOC |
| AD13.253 | Identificarea titularului economic al sumelor administrate | MISSING-AUTO | doar context: ECON |
| AD13.254 | Separarea evidenței companiei de cea a gospodăriei | MISSING-AUTO | doar context: GOSP |
| AD13.255 | Identificarea mandatelor expirate | PARTIAL-AUTO | CONTR, DOC |
| AD13.256 | Identificarea mandatelor revocate | PARTIAL-AUTO | CONTR |
| AD13.257 | Blocarea operațiunilor care necesită mandat nevalabil | PARTIAL-AUTO | CONTR |
| AD13.258 | Transmiterea excepțiilor către Master și specialistul juridic | PARTIAL-AUTO | LEGAL |
| AD13.259 | Istoricul mandatelor și contractelor | PARTIAL-AUTO | CONTR |
| AD13.260 | Identificatorul unic al contractului | PARTIAL-AUTO | CONTR |
| AD13.261 | Tipul contractului | PARTIAL-AUTO | CONTR |
| AD13.262 | Numărul contractului | PARTIAL-AUTO | CONTR |
| AD13.263 | Versiunea contractuală | PARTIAL-AUTO | CONTR |
| AD13.264 | Identificarea părților contractante | PARTIAL-AUTO | CONTR |
| AD13.265 | Identificarea reprezentanților autorizați | PARTIAL-AUTO | DOC |
| AD13.266 | Obiectul contractului | PARTIAL-AUTO | CONTR |
| AD13.267 | Data generării contractului | PARTIAL-AUTO | CONTR |
| AD13.268 | Data semnării | PARTIAL-AUTO | CONTR |
| AD13.269 | Data intrării în vigoare | MISSING-AUTO | – |
| AD13.270 | Data expirării unde este aplicabilă | PARTIAL-AUTO | DOC |
| AD13.271 | Durata contractuală | PARTIAL-AUTO | CONTR |
| AD13.272 | Statutul contractual | PARTIAL-AUTO | CONTR |
| AD13.273 | Documentul contractual integral | PARTIAL-AUTO | CONTR, DOC |
| AD13.274 | Anexele contractuale | PARTIAL-AUTO | CONTR |
| AD13.275 | Actele adiționale | PARTIAL-AUTO | DOC |
| AD13.276 | Obligațiile documentate ale părților | PARTIAL-AUTO | DOC |
| AD13.277 | Termenele contractuale | PARTIAL-AUTO | CONTR |
| AD13.278 | Schema economică aplicabilă | MISSING-AUTO | doar context: ECON |
| AD13.279 | Condițiile de modificare consemnate | MISSING-AUTO | – |
| AD13.280 | Condițiile de suspendare consemnate | PARTIAL-AUTO | USER |
| AD13.281 | Condițiile de încetare consemnate | MISSING-AUTO | – |
| AD13.282 | Condițiile aplicabile neîndeplinirii obligațiilor | MISSING-AUTO | – |
| AD13.283 | Condițiile de notificare consemnate | PARTIAL-AUTO | NOTIF |
| AD13.284 | Identificarea contractului înlocuit | PARTIAL-AUTO | CONTR |
| AD13.285 | Identificarea documentelor conexe | PARTIAL-AUTO | DOC |
| AD13.286 | Identificarea contractelor incomplete | PARTIAL-AUTO | CONTR |
| AD13.287 | Identificarea contractelor nesemnate | PARTIAL-AUTO | CONTR |
| AD13.288 | Identificarea contractelor expirate | PARTIAL-AUTO | CONTR, DOC |
| AD13.289 | Istoricul complet al documentelor contractuale | PARTIAL-AUTO | CONTR, DOC |
| AD13.290 | Selectarea modelului aprobat aplicabil | MISSING-AUTO | – |
| AD13.291 | Selectarea versiunii corespunzătoare | MISSING-AUTO | – |
| AD13.292 | Identificarea părților contractante | PARTIAL-AUTO | CONTR |
| AD13.293 | Preluarea datelor din cartonașele ICA autorizate | PARTIAL-AUTO | DOC, VAMA |
| AD13.294 | Completarea automată a câmpurilor disponibile | PARTIAL-AUTO | MORT |
| AD13.295 | Identificarea câmpurilor obligatorii lipsă | MISSING-AUTO | – |
| AD13.296 | Completarea autorizată a câmpurilor variabile | PARTIAL-AUTO | MORT, DOC |
| AD13.297 | Verificarea concordanței datelor participanților | MISSING-AUTO | – |
| AD13.298 | Verificarea concordanței datelor financiare | MISSING-AUTO | doar context: ECON |
| AD13.299 | Verificarea valabilității mandatelor | PARTIAL-AUTO | CONTR |
| AD13.300 | Verificarea condițiilor documentare preliminare | PARTIAL-AUTO | DOC |
| AD13.301 | Previzualizarea documentului generat | PARTIAL-AUTO | DOC |
| AD13.302 | Marcarea documentului drept proiect înaintea confirmării | PARTIAL-AUTO | DOC |
| AD13.303 | Verificarea umană înaintea transmiterii | MISSING-AUTO | – |
| AD13.304 | Generarea documentului final în format aprobat | PARTIAL-AUTO | DOC |
| AD13.305 | Atribuirea identificatorului documentar | PARTIAL-AUTO | DOC |
| AD13.306 | Înregistrarea modelului și versiunii utilizate | MISSING-AUTO | – |
| AD13.307 | Păstrarea valorilor existente la momentul generării | MISSING-AUTO | – |
| AD13.308 | Prevenirea modificării retroactive prin actualizarea datelor sursă | MISSING-AUTO | – |
| AD13.309 | Prevenirea generării unor clauze neaprobate | PARTIAL-AUTO | CONTR |
| AD13.310 | Generarea anexelor din modelele existente | MISSING-AUTO | – |
| AD13.311 | Generarea actelor adiționale din modelele aprobate | PARTIAL-AUTO | DOC |
| AD13.312 | Asocierea documentului cu dosarele relevante | PARTIAL-AUTO | DOC |
| AD13.313 | Istoricul documentelor generate | PARTIAL-AUTO | DOC |
| AD13.314 | Registrul documentelor în așteptarea semnării | PARTIAL-AUTO | CONTR, DOC |
| AD13.315 | Identificarea părților care trebuie să semneze | MISSING-AUTO | – |
| AD13.316 | Identificarea reprezentanților autorizați | PARTIAL-AUTO | DOC |
| AD13.317 | Verificarea dreptului de reprezentare | MISSING-AUTO | – |
| AD13.318 | Identificarea metodei de semnare aplicabile | PARTIAL-AUTO | CONTR |
| AD13.319 | Transmiterea autorizată a documentului spre semnare | PARTIAL-AUTO | CONTR, DOC |
| AD13.320 | Evidența transmiterii documentului | PARTIAL-AUTO | DOC |
| AD13.321 | Evidența accesării documentului | PARTIAL-AUTO | DOC |
| AD13.322 | Evidența acceptării condițiilor unde este metoda aprobată | MISSING-AUTO | – |
| AD13.323 | Evidența semnării de către fiecare parte | PARTIAL-AUTO | CONTR |
| AD13.324 | Data și ora fiecărei semnări | PARTIAL-AUTO | CONTR |
| AD13.325 | Documentele semnate olograf și încărcate | PARTIAL-AUTO | DOC |
| AD13.326 | Documentele semnate electronic | PARTIAL-AUTO | DOC |
| AD13.327 | Verificarea integrității documentului semnat | PARTIAL-AUTO | DOC |
| AD13.328 | Înregistrarea rezultatului verificării tehnice a semnăturii | MISSING-AUTO | – |
| AD13.329 | Separarea verificării tehnice de validarea juridică | PARTIAL-AUTO | LEGAL |
| AD13.330 | Identificarea documentelor semnate parțial | PARTIAL-AUTO | DOC |
| AD13.331 | Identificarea documentelor refuzate | PARTIAL-AUTO | DOC |
| AD13.332 | Identificarea documentelor cu semnături lipsă | PARTIAL-AUTO | DOC |
| AD13.333 | Notificarea termenelor de semnare | PARTIAL-AUTO | CONTR, NOTIF |
| AD13.334 | Reemiterea autorizată a solicitării de semnare | PARTIAL-AUTO | CONTR, DOC |
| AD13.335 | Expirarea solicitărilor conform regulilor existente | PARTIAL-AUTO | DOC |
| AD13.336 | Confirmarea finalizării procesului de semnare | PARTIAL-AUTO | CONTR |
| AD13.337 | Distribuirea documentului semnat către părțile autorizate | PARTIAL-AUTO | DOC |
| AD13.338 | Blocarea suprascrierii documentului semnat | PARTIAL-AUTO | DOC |
| AD13.339 | Istoricul complet al procesului de semnare | PARTIAL-AUTO | CONTR |
| AD13.340 | Registrul versiunilor fiecărui document | PARTIAL-AUTO | DOC |
| AD13.341 | Identificarea versiunii curente | MISSING-AUTO | – |
| AD13.342 | Identificarea versiunilor istorice | MISSING-AUTO | – |
| AD13.343 | Identificarea documentului original | PARTIAL-AUTO | DOC |
| AD13.344 | Data creării fiecărei versiuni | MISSING-AUTO | – |
| AD13.345 | Autorul fiecărei versiuni | MISSING-AUTO | – |
| AD13.346 | Motivul documentat al modificării | PARTIAL-AUTO | DOC |
| AD13.347 | Comparația versiunilor textuale unde este posibilă | MISSING-AUTO | – |
| AD13.348 | Identificarea câmpurilor modificate | MISSING-AUTO | – |
| AD13.349 | Evidența versiunilor în curs de verificare | MISSING-AUTO | – |
| AD13.350 | Evidența versiunilor aprobate | MISSING-AUTO | – |
| AD13.351 | Evidența versiunilor respinse | MISSING-AUTO | – |
| AD13.352 | Evidența versiunilor înlocuite | MISSING-AUTO | – |
| AD13.353 | Asocierea actului adițional cu documentul de bază | PARTIAL-AUTO | DOC |
| AD13.354 | Asocierea actului adițional cu versiunea contractuală aplicabilă | PARTIAL-AUTO | CONTR |
| AD13.355 | Data intrării în vigoare a modificării | MISSING-AUTO | – |
| AD13.356 | Verificarea acceptării modificării de către părțile relevante | MISSING-AUTO | – |
| AD13.357 | Prevenirea aplicării retroactive neautorizate | PARTIAL-AUTO | DOC |
| AD13.358 | Menținerea versiunii aplicabile loturilor existente | MISSING-AUTO | doar context: LOT |
| AD13.359 | Menținerea versiunii aplicabile comenzilor existente | MISSING-AUTO | – |
| AD13.360 | Menținerea versiunii aplicabile investițiilor existente | PARTIAL-AUTO | INV |
| AD13.361 | Prevenirea modificării documentului original semnat | PARTIAL-AUTO | DOC |
| AD13.362 | Revenirea la un model aprobat numai prin procedura autorizată | PARTIAL-AUTO | DOC |
| AD13.363 | Istoricul modificărilor documentare | PARTIAL-AUTO | DOC, AUDIT |
| AD13.364 | Dosarul individual al investiției | PARTIAL-AUTO | INV, DOC |
| AD13.365 | Documentele privind eligibilitatea gospodăriei | PARTIAL-AUTO | GOSP, DOC, GEO |
| AD13.366 | Evaluarea inițială a infrastructurii | PARTIAL-AUTO | ENROL, EQUIP |
| AD13.367 | Planul investiției | PARTIAL-AUTO | INV |
| AD13.368 | Investițiile aprobate pentru țarcuri | PARTIAL-AUTO | TARC, INV |
| AD13.369 | Investițiile aprobate pentru spațiile interioare | PARTIAL-AUTO | INV |
| AD13.370 | Documentele privind depozitul propriu de furaje inclus în investiția inițială | PARTIAL-AUTO | FEED, DEPOT, INV, DOC |
| AD13.371 | Lista echipamentelor aprobate | PARTIAL-AUTO | EQUIP |
| AD13.372 | Ofertele de preț | PARTIAL-AUTO | PRICE |
| AD13.373 | Bugetele propuse | MISSING-AUTO | doar context: ECON |
| AD13.374 | Bugetele aprobate | MISSING-AUTO | doar context: ECON |
| AD13.375 | Documentele privind contribuția proprie | PARTIAL-AUTO | DOC |
| AD13.376 | Documentele privind finanțarea externă | PARTIAL-AUTO | INV, DOC |
| AD13.377 | Contractele de finanțare | PARTIAL-AUTO | CONTR, INV |
| AD13.378 | Actele adiționale ale finanțării | PARTIAL-AUTO | INV, DOC |
| AD13.379 | Dovezile transferurilor de capital | MISSING-AUTO | – |
| AD13.380 | Documentele privind destinația capitalului | PARTIAL-AUTO | DOC |
| AD13.381 | Documentele de achiziție | PARTIAL-AUTO | SUPPLY, DOC |
| AD13.382 | Facturile echipamentelor | PARTIAL-AUTO | FEE, EQUIP |
| AD13.383 | Documentele de recepție | PARTIAL-AUTO | SUPPLY, DOC |
| AD13.384 | Procesele-verbale de instalare | MISSING-AUTO | – |
| AD13.385 | Documentele de proprietate aplicabile | PARTIAL-AUTO | DOC |
| AD13.386 | Documentele de garanție | PARTIAL-AUTO | DOC |
| AD13.387 | Documentația fotografică înainte de implementare | PARTIAL-AUTO | LOG, DOC, ANALYT |
| AD13.388 | Documentația fotografică din timpul implementării | PARTIAL-AUTO | LOG, DOC, ANALYT |
| AD13.389 | Documentația fotografică după implementare | PARTIAL-AUTO | LOG, DOC, ANALYT |
| AD13.390 | Rapoartele progresului fizic | MISSING-AUTO | – |
| AD13.391 | Rapoartele progresului financiar | MISSING-AUTO | doar context: ECON |
| AD13.392 | Rapoartele de verificare finală | MISSING-AUTO | – |
| AD13.393 | Documentele privind activarea capacității rezultate | PARTIAL-AUTO | CAP, DOC |
| AD13.394 | Documentele de rambursare | PARTIAL-AUTO | INV, DOC |
| AD13.395 | Situațiile individuale ale investitorilor | PARTIAL-AUTO | INV |
| AD13.396 | Documentele privind stingerea obligațiilor | PARTIAL-AUTO | DOC |
| AD13.397 | Istoricul documentar al investiției | PARTIAL-AUTO | INV, DOC |
| AD13.398 | Exportul dosarului complet AD07 | PARTIAL-AUTO | DOC |
| AD13.399 | Dosarele furnizorilor existenți | PARTIAL-AUTO | SUPPLY, DOC |
| AD13.400 | Documentele de identificare ale furnizorilor | PARTIAL-AUTO | SUPPLY, DOC |
| AD13.401 | Documentele și autorizările aplicabile | PARTIAL-AUTO | DOC |
| AD13.402 | Contractele de furnizare | PARTIAL-AUTO | CONTR |
| AD13.403 | Ofertele comerciale | MISSING-AUTO | – |
| AD13.404 | Listele de prețuri contractuale | PARTIAL-AUTO | CONTR, PRICE |
| AD13.405 | Comenzile de pui de o zi | PARTIAL-AUTO | PUI |
| AD13.406 | Documentele de proveniență ale puilor | PARTIAL-AUTO | PUI, TRACE, DOC |
| AD13.407 | Documentele de recepție a puilor | PARTIAL-AUTO | SUPPLY, DOC |
| AD13.408 | Comenzile de furaje | PARTIAL-AUTO | FEED |
| AD13.409 | Documentele privind calculul necesarului per țarc pentru 60 de zile | PARTIAL-AUTO | TARC, DOC |
| AD13.410 | Documentele de conformitate ale furajelor | PARTIAL-AUTO | FEED, DOC |
| AD13.411 | Documentele de proveniență ale loturilor de furaje | PARTIAL-AUTO | LOT, PUI, FEED, TRACE, DOC |
| AD13.412 | Documentele de transport al resurselor | PARTIAL-AUTO | DELIV, DOC |
| AD13.413 | Documentele privind recepția și cântărirea furajelor | PARTIAL-AUTO | WEIGH, FEED, DOC |
| AD13.414 | Documentele privind alocarea cantităților per țarc | PARTIAL-AUTO | TARC, ALLOC, DOC |
| AD13.415 | Documentele de achiziție a consumabilelor | PARTIAL-AUTO | SUPPLY, STOCK, DOC |
| AD13.416 | Contractele depozitelor temporare exclusiv pentru furaje | PARTIAL-AUTO | FEED, DEPOT, CONTR |
| AD13.417 | Documentele privind intrarea în depozitul temporar de furaje | PARTIAL-AUTO | FEED, DEPOT, DOC |
| AD13.418 | Documentele privind ieșirea din depozitul temporar de furaje | PARTIAL-AUTO | FEED, DEPOT, DOC |
| AD13.419 | Documentele privind inventarul fizic | PARTIAL-AUTO | DOC |
| AD13.420 | Documentele privind diferențele de recepție | PARTIAL-AUTO | SUPPLY, DOC |
| AD13.421 | Documentele privind produsele respinse | PARTIAL-AUTO | DOC |
| AD13.422 | Documentele privind retururile | PARTIAL-AUTO | DOC |
| AD13.423 | Documentele privind aprovizionarea suplimentară excepțională | PARTIAL-AUTO | SUPPLY, DOC |
| AD13.424 | Documentele privind stocurile reziduale | PARTIAL-AUTO | STOCK, DOC |
| AD13.425 | Documentele privind regularizările comerciale | PARTIAL-AUTO | PAY, DOC |
| AD13.426 | Facturile de aprovizionare | PARTIAL-AUTO | SUPPLY, FEE |
| AD13.427 | Dovezile plăților | PARTIAL-AUTO | PAY |
| AD13.428 | Istoricul documentar al furnizorului | PARTIAL-AUTO | SUPPLY, DOC |
| AD13.429 | Exportul dosarului de aprovizionare AD09 | PARTIAL-AUTO | SUPPLY, DOC |
| AD13.430 | Dosarul documentar al lotului | PARTIAL-AUTO | LOT, DOC |
| AD13.431 | Documentele privind identificarea țarcului | PARTIAL-AUTO | TARC, DOC |
| AD13.432 | Documentele privind capacitatea aprobată | PARTIAL-AUTO | CAP, DOC |
| AD13.433 | Documentele privind pregătirea țarcului | PARTIAL-AUTO | TARC, DOC |
| AD13.434 | Documentele privind repausul sanitar | PARTIAL-AUTO | VET, DOC |
| AD13.435 | Documentele privind efectivul inițial | PARTIAL-AUTO | LOT, DOC |
| AD13.436 | Documentele privind activarea ciclului de 60 de zile | PARTIAL-AUTO | LOT, DOC |
| AD13.437 | Jurnalele zilnice de creștere | PARTIAL-AUTO | LOG |
| AD13.438 | Documentația foto zilnică autorizată | PARTIAL-AUTO | DOC |
| AD13.439 | Documentele privind consumurile de furaje | PARTIAL-AUTO | FEED, DOC |
| AD13.440 | Documentele privind consumurile de utilități | PARTIAL-AUTO | DOC |
| AD13.441 | Documentele privind cântăririle săptămânale | PARTIAL-AUTO | WEIGH, DOC |
| AD13.442 | Rapoartele privind evoluția greutății | PARTIAL-AUTO | WEIGH |
| AD13.443 | Documentele privind mortalitatea | PARTIAL-AUTO | MORT, DOC |
| AD13.444 | Documentele privind incidentele de producție | PARTIAL-AUTO | INC, DOC |
| AD13.445 | Documentele privind rotația celor 14 poziții | PARTIAL-AUTO | TARC, DOC |
| AD13.446 | Dovezile mutărilor țarcului | PARTIAL-AUTO | TARC |
| AD13.447 | Documentele privind exploatarea de iarnă | PARTIAL-AUTO | DOC |
| AD13.448 | Documentele privind verificările managerilor | PARTIAL-AUTO | MGR, DOC |
| AD13.449 | Documentele privind pregătirea sacrificării | PARTIAL-AUTO | SLAUGHTER, DOC |
| AD13.450 | Documentele privind efectivul sacrificat | PARTIAL-AUTO | LOT, SLAUGHTER, DOC |
| AD13.451 | Documentele privind cântăririle după sacrificare | PARTIAL-AUTO | WEIGH, SLAUGHTER, DOC |
| AD13.452 | Documentele privind produsele conforme | PARTIAL-AUTO | DOC |
| AD13.453 | Documentele privind produsele neconforme | PARTIAL-AUTO | INC, DOC |
| AD13.454 | Documentele privind alocarea produselor către comenzi | PARTIAL-AUTO | ALLOC, DOC |
| AD13.455 | Documentele de trasabilitate ale produselor | PARTIAL-AUTO | TRACE, DOC |
| AD13.456 | Rapoartele finale de producție | MISSING-AUTO | – |
| AD13.457 | Documentele privind închiderea lotului | PARTIAL-AUTO | LOT, DOC |
| AD13.458 | Istoricul documentar al ciclului | PARTIAL-AUTO | LOT, DOC |
| AD13.459 | Exportul dosarului complet AD04 | PARTIAL-AUTO | DOC |
| AD13.460 | Dosarul sanitar-veterinar al gospodăriei | PARTIAL-AUTO | GOSP, VET, DOC |
| AD13.461 | Dosarul sanitar-veterinar al lotului | PARTIAL-AUTO | LOT, VET, DOC |
| AD13.462 | Documentele profesionale ale medicilor veterinari | PARTIAL-AUTO | VET, DOC |
| AD13.463 | Contractele de servicii veterinare | PARTIAL-AUTO | CONTR, VET |
| AD13.464 | Documentele oficiale aplicabile exploatației | PARTIAL-AUTO | DOC |
| AD13.465 | Planurile de biosecuritate aprobate | PARTIAL-AUTO | VET |
| AD13.466 | Documentele privind verificările de igienă | PARTIAL-AUTO | DOC |
| AD13.467 | Documentele privind dezinfecțiile efectuate | PARTIAL-AUTO | DOC |
| AD13.468 | Documentele privind controalele programate | PARTIAL-AUTO | DOC |
| AD13.469 | Rapoartele controalelor efectuate | MISSING-AUTO | – |
| AD13.470 | Rapoartele controalelor independente | MISSING-AUTO | – |
| AD13.471 | Documentele privind măsurile corective | PARTIAL-AUTO | DOC |
| AD13.472 | Documentele privind recoltarea probelor | PARTIAL-AUTO | DOC |
| AD13.473 | Rezultatele analizelor emise de laboratoare | PARTIAL-AUTO | ANALYT |
| AD13.474 | Documentele privind evaluările veterinare | PARTIAL-AUTO | VET, DOC |
| AD13.475 | Documentele privind vaccinările efectuate | PARTIAL-AUTO | VET, DOC |
| AD13.476 | Documentele privind tratamentele autorizate | PARTIAL-AUTO | VET, DOC |
| AD13.477 | Prescripțiile veterinare aplicabile | PARTIAL-AUTO | VET |
| AD13.478 | Documentele privind perioadele de așteptare | PARTIAL-AUTO | DOC |
| AD13.479 | Documentele privind mortalitatea investigată | PARTIAL-AUTO | MORT, INV, DOC |
| AD13.480 | Documentele privind gestionarea păsărilor decedate | PARTIAL-AUTO | DOC |
| AD13.481 | Documentele privind gestionarea subproduselor | PARTIAL-AUTO | DOC |
| AD13.482 | Documentele privind eligibilitatea sacrificării | PARTIAL-AUTO | SLAUGHTER, DOC, GEO |
| AD13.483 | Documentele privind conformitatea produselor | PARTIAL-AUTO | DOC |
| AD13.484 | Documentele privind restricțiile sanitare | PARTIAL-AUTO | VET, DOC |
| AD13.485 | Documentele privind ridicarea autorizată a restricțiilor | PARTIAL-AUTO | DOC |
| AD13.486 | Documentele privind suspiciunile epidemiologice | PARTIAL-AUTO | VET, DOC |
| AD13.487 | Documentele privind cazurile confirmate | PARTIAL-AUTO | DOC |
| AD13.488 | Comunicările oficiale cu autoritățile efectuate de persoanele responsabile | PARTIAL-AUTO | NOTIF |
| AD13.489 | Documentele privind retragerea produselor | PARTIAL-AUTO | DOC |
| AD13.490 | Protejarea documentelor emise de personal competent împotriva modificării neautorizate | PARTIAL-AUTO | DOC |
| AD13.491 | Exportul dosarului complet AD10 | PARTIAL-AUTO | DOC |
| AD13.492 | Dosarele curierilor existenți | PARTIAL-AUTO | DELIV, DOC |
| AD13.493 | Contractele de colaborare ale curierilor | PARTIAL-AUTO | CONTR, DELIV |
| AD13.494 | Documentele profesionale aplicabile | PARTIAL-AUTO | DOC |
| AD13.495 | Dosarele vehiculelor | PARTIAL-AUTO | DOC |
| AD13.496 | Documentele vehiculelor | PARTIAL-AUTO | DOC |
| AD13.497 | Documentele aplicabile transportului alimentar | PARTIAL-AUTO | DELIV, DOC |
| AD13.498 | Contractele de utilizare a vehiculelor | PARTIAL-AUTO | CONTR |
| AD13.499 | Documentele privind mentenanța vehiculelor | PARTIAL-AUTO | EQUIP, DOC |
| AD13.500 | Documentele privind igienizarea vehiculelor | PARTIAL-AUTO | DOC |
| AD13.501 | Documentele privind instalațiile frigorifice | PARTIAL-AUTO | COLD, EQUIP, DOC |
| AD13.502 | Documentele privind echipamentele de măsurare a temperaturii | PARTIAL-AUTO | COLD, EQUIP, DOC |
| AD13.503 | Documentele misiunilor logistice | PARTIAL-AUTO | DOC |
| AD13.504 | Planurile rutelor directe către clienți | MISSING-AUTO | doar context: ORD |
| AD13.505 | Listele comenzilor atribuite | MISSING-AUTO | – |
| AD13.506 | Listele coletelor atribuite | PARTIAL-AUTO | DELIV |
| AD13.507 | Dovezile validării celor trei coduri QR | PARTIAL-AUTO | QR |
| AD13.508 | Dovezile autentificării curierului fără expunerea PIN-ului | PARTIAL-AUTO | DELIV, QR, USER |
| AD13.509 | Documentele privind predarea de către gospodar | PARTIAL-AUTO | GOSP, DELIV, DOC |
| AD13.510 | Dovezile fotografice de la ridicare | PARTIAL-AUTO | LOG, ANALYT |
| AD13.511 | Înregistrările temperaturii la ridicare | PARTIAL-AUTO | COLD |
| AD13.512 | Înregistrările temperaturii la fiecare predare | PARTIAL-AUTO | DELIV, COLD |
| AD13.513 | Înregistrările autorizate ale localizării transferurilor | PARTIAL-AUTO | COLD, DOC |
| AD13.514 | Documentele privind recepția clientului | PARTIAL-AUTO | ORD, DOC |
| AD13.515 | Dovezile fotografice de la recepție | PARTIAL-AUTO | LOG, SUPPLY, ANALYT |
| AD13.516 | Documentele privind livrările parțiale | PARTIAL-AUTO | DELIV, DOC |
| AD13.517 | Documentele privind livrările nereușite | PARTIAL-AUTO | DELIV, DOC |
| AD13.518 | Documentele privind incidentele frigorifice | PARTIAL-AUTO | COLD, INC, DOC |
| AD13.519 | Documentele privind incidentele logistice | PARTIAL-AUTO | INC, DOC |
| AD13.520 | Documentele privind retururile autorizate | PARTIAL-AUTO | DOC |
| AD13.521 | Documentele justificative ale costurilor logistice | PARTIAL-AUTO | ECON, DOC |
| AD13.522 | Rapoartele finale ale misiunilor | MISSING-AUTO | – |
| AD13.523 | Exportul dosarului complet AD08 | PARTIAL-AUTO | DOC |
| AD13.524 | Registrul documentelor financiare existente | PARTIAL-AUTO | ECON, DOC |
| AD13.525 | Separarea documentelor companiei de cele ale gospodăriilor | PARTIAL-AUTO | GOSP, DOC |
| AD13.526 | Documentele bancare ale companiei | PARTIAL-AUTO | DOC |
| AD13.527 | Documentele bancare ale gospodăriilor | PARTIAL-AUTO | GOSP, DOC |
| AD13.528 | Documentele privind titularii conturilor | PARTIAL-AUTO | DOC, USER |
| AD13.529 | Documentele privind verificarea beneficiarilor | PARTIAL-AUTO | DOC |
| AD13.530 | Mandatele de operare financiară | PARTIAL-AUTO | CONTR, ECON |
| AD13.531 | Extrasele bancare autorizate | PARTIAL-AUTO | DOC |
| AD13.532 | Documentele privind avansurile clienților | PARTIAL-AUTO | ORD, PAY, DOC |
| AD13.533 | Documentele privind încasările finale | PARTIAL-AUTO | PAY, DOC |
| AD13.534 | Documentele privind restituirile | PARTIAL-AUTO | DOC |
| AD13.535 | Documentele privind regularizările comenzilor | PARTIAL-AUTO | PAY, DOC |
| AD13.536 | Facturile primite de gospodării | PARTIAL-AUTO | GOSP, FEE |
| AD13.537 | Facturile primite de companie | PARTIAL-AUTO | FEE |
| AD13.538 | Facturile de servicii emise de companie către gospodării | PARTIAL-AUTO | GOSP, FEE |
| AD13.539 | Documentele justificative ale cheltuielilor | PARTIAL-AUTO | ECON, EXPENSE, DOC |
| AD13.540 | Documentele privind solicitările de plată | PARTIAL-AUTO | PAY, DOC |
| AD13.541 | Documentele privind aprobarea plăților | PARTIAL-AUTO | PAY, TASK, DOC |
| AD13.542 | Dovezile executării plăților | PARTIAL-AUTO | PAY |
| AD13.543 | Documentele privind remunerațiile managerilor | PARTIAL-AUTO | MGR, DOC |
| AD13.544 | Documentele privind deconturile colaboratorilor | PARTIAL-AUTO | PAY, DOC |
| AD13.545 | Documentele privind rambursarea investițiilor | PARTIAL-AUTO | INV, DOC |
| AD13.546 | Rapoartele economice ale loturilor | MISSING-AUTO | doar context: LOT, ECON |
| AD13.547 | Rapoartele financiare ale gospodăriilor | MISSING-AUTO | doar context: GOSP, ECON |
| AD13.548 | Situațiile financiare proprii ale companiei | MISSING-AUTO | doar context: ECON |
| AD13.549 | Documentele privind obligațiile fiscale confirmate | PARTIAL-AUTO | DOC, LEGAL |
| AD13.550 | Dovezile plăților către stat | PARTIAL-AUTO | PAY |
| AD13.551 | Documentele privind transferurile către gospodari | PARTIAL-AUTO | GOSP, DOC |
| AD13.552 | Documentele privind reconcilierea financiară | PARTIAL-AUTO | ECON, DOC |
| AD13.553 | Documentele de corecție financiară | PARTIAL-AUTO | ECON, DOC |
| AD13.554 | Documentele de închidere a perioadelor | PARTIAL-AUTO | DOC |
| AD13.555 | Documentele confirmate de contabil | PARTIAL-AUTO | DOC, LEGAL |
| AD13.556 | Documentele în așteptarea transmiterii către contabil | PARTIAL-AUTO | DOC, LEGAL |
| AD13.557 | Documentele respinse sau incomplete | PARTIAL-AUTO | DOC |
| AD13.558 | Confirmarea recepției documentelor de către contabil | PARTIAL-AUTO | SUPPLY, DOC, LEGAL |
| AD13.559 | Protejarea documentelor financiare confirmate împotriva suprascrierii | PARTIAL-AUTO | ECON, DOC |
| AD13.560 | Exportul documentelor financiare autorizate prin AD06 | PARTIAL-AUTO | ECON, DOC |
| AD13.561 | Dosarul documentar al incidentului | PARTIAL-AUTO | INC, DOC |
| AD13.562 | Raportarea inițială | PARTIAL-AUTO | ANALYT |
| AD13.563 | Dovezile fotografice | PARTIAL-AUTO | LOG, ANALYT |
| AD13.564 | Dovezile video autorizate | PARTIAL-AUTO | DOC |
| AD13.565 | Documentele justificative | PARTIAL-AUTO | DOC |
| AD13.566 | Declarațiile participanților | MISSING-AUTO | – |
| AD13.567 | Rapoartele de evaluare | MISSING-AUTO | – |
| AD13.568 | Rapoartele verificărilor în teren | MISSING-AUTO | – |
| AD13.569 | Rapoartele investigațiilor | PARTIAL-AUTO | INV |
| AD13.570 | Documentele privind cauza suspectată | PARTIAL-AUTO | DOC |
| AD13.571 | Documentele privind cauza confirmată | PARTIAL-AUTO | DOC |
| AD13.572 | Documentele privind măsurile corective | PARTIAL-AUTO | DOC |
| AD13.573 | Documentele privind restricțiile aplicate | PARTIAL-AUTO | DOC |
| AD13.574 | Documentele privind intervențiile efectuate | PARTIAL-AUTO | INC, DOC |
| AD13.575 | Devizele de intervenție | PARTIAL-AUTO | INC |
| AD13.576 | Documentele privind costurile intervenției | PARTIAL-AUTO | ECON, INC, DOC |
| AD13.577 | Dovezile remedierii | MISSING-AUTO | – |
| AD13.578 | Rapoartele verificărilor independente | MISSING-AUTO | – |
| AD13.579 | Documentele privind compensațiile autorizate | PARTIAL-AUTO | PAY, DOC |
| AD13.580 | Documentele privind comunicările cu participanții afectați | PARTIAL-AUTO | DOC, NOTIF |
| AD13.581 | Documentele privind închiderea incidentului | PARTIAL-AUTO | INC, DOC |
| AD13.582 | Documentele privind redeschiderea incidentului | PARTIAL-AUTO | INC, DOC |
| AD13.583 | Istoricul documentar al reclamațiilor | PARTIAL-AUTO | INC, DOC |
| AD13.584 | Exportul dosarului complet AD12 | PARTIAL-AUTO | DOC |
| AD13.585 | Asocierea documentelor cu sarcinile AD11 | PARTIAL-AUTO | TASK, DOC |
| AD13.586 | Asocierea procedurii aplicabile sarcinii | PARTIAL-AUTO | TASK |
| AD13.587 | Asocierea versiunii checklistului | MISSING-AUTO | – |
| AD13.588 | Documentele de repartizare a responsabilității | PARTIAL-AUTO | ALLOC, DOC |
| AD13.589 | Documentele privind instrucțiunile de executare | PARTIAL-AUTO | DOC |
| AD13.590 | Dovezile de executare a sarcinilor | PARTIAL-AUTO | TASK |
| AD13.591 | Rapoartele vizitelor managerilor | MISSING-AUTO | doar context: MGR |
| AD13.592 | Dovezile localizării evenimentelor autorizate | PARTIAL-AUTO | COLD, DOC |
| AD13.593 | Rapoartele activităților zilnice | MISSING-AUTO | – |
| AD13.594 | Rapoartele controalelor programate | MISSING-AUTO | – |
| AD13.595 | Rapoartele activităților periodice | MISSING-AUTO | – |
| AD13.596 | Documentele privind întârzierile | PARTIAL-AUTO | DOC |
| AD13.597 | Documentele privind escaladările | PARTIAL-AUTO | INC, DOC |
| AD13.598 | Documentele privind respingerea confirmărilor | PARTIAL-AUTO | DOC |
| AD13.599 | Documentele privind completarea dovezilor | PARTIAL-AUTO | MORT, DOC |
| AD13.600 | Documentele privind reexecutarea sarcinilor | PARTIAL-AUTO | TASK, DOC |
| AD13.601 | Documentele privind verificările finale | PARTIAL-AUTO | DOC |
| AD13.602 | Documentele privind instruirea participanților | PARTIAL-AUTO | DOC |
| AD13.603 | Documentele privind confirmarea închiderii activităților | PARTIAL-AUTO | DOC |
| AD13.604 | Exportul dosarului documentar al sarcinii | PARTIAL-AUTO | TASK, DOC |
| AD13.605 | Registrul documentelor cu termen de valabilitate | PARTIAL-AUTO | DOC |
| AD13.606 | Data expirării consemnată | PARTIAL-AUTO | DOC |
| AD13.607 | Numărul de zile până la expirare | PARTIAL-AUTO | DOC |
| AD13.608 | Documentele apropiate de expirare | PARTIAL-AUTO | DOC |
| AD13.609 | Documentele expirate | PARTIAL-AUTO | DOC |
| AD13.610 | Documentele fără termen de valabilitate aplicabil | PARTIAL-AUTO | DOC |
| AD13.611 | Documentele cu termen neconfirmat | PARTIAL-AUTO | DOC |
| AD13.612 | Calendarul central al expirărilor | PARTIAL-AUTO | DOC |
| AD13.613 | Aplicarea pragurilor de notificare aprobate | PARTIAL-AUTO | NOTIF |
| AD13.614 | Generarea sarcinilor de reînnoire prin AD11 | PARTIAL-AUTO | TASK |
| AD13.615 | Identificarea responsabilului reînnoirii | MISSING-AUTO | – |
| AD13.616 | Notificarea titularului documentului | PARTIAL-AUTO | DOC, NOTIF |
| AD13.617 | Notificarea managerului responsabil | PARTIAL-AUTO | MGR, NOTIF |
| AD13.618 | Escaladarea reînnoirilor restante | PARTIAL-AUTO | INC |
| AD13.619 | Înregistrarea noului document | PARTIAL-AUTO | DOC |
| AD13.620 | Verificarea documentului reînnoit | PARTIAL-AUTO | DOC |
| AD13.621 | Asocierea documentului nou cu documentul înlocuit | PARTIAL-AUTO | DOC |
| AD13.622 | Actualizarea statutului documentar | PARTIAL-AUTO | DOC |
| AD13.623 | Identificarea operațiunilor afectate de expirare | PARTIAL-AUTO | DOC |
| AD13.624 | Aplicarea blocajelor obligatorii conform procedurilor | PARTIAL-AUTO | READY |
| AD13.625 | Ridicarea blocajelor după verificarea competentă | PARTIAL-AUTO | READY |
| AD13.626 | Prevenirea prelungirii artificiale a valabilității | MISSING-AUTO | – |
| AD13.627 | Istoricul expirărilor și reînnoirilor | PARTIAL-AUTO | DOC |
| AD13.628 | Lista documentelor obligatorii aplicabile fiecărui dosar | PARTIAL-AUTO | DOC |
| AD13.629 | Versiunea checklistului documentar | PARTIAL-AUTO | DOC |
| AD13.630 | Identificarea documentelor prezente | PARTIAL-AUTO | DOC |
| AD13.631 | Identificarea documentelor lipsă | PARTIAL-AUTO | DOC |
| AD13.632 | Identificarea documentelor incomplete | PARTIAL-AUTO | DOC |
| AD13.633 | Identificarea documentelor neverificate | PARTIAL-AUTO | DOC |
| AD13.634 | Identificarea documentelor respinse | PARTIAL-AUTO | DOC |
| AD13.635 | Identificarea documentelor expirate | PARTIAL-AUTO | DOC |
| AD13.636 | Identificarea documentelor care necesită semnare | PARTIAL-AUTO | CONTR, DOC |
| AD13.637 | Calculul gradului de completitudine conform formulei aprobate | MISSING-AUTO | – |
| AD13.638 | Identificarea condițiilor documentare critice | PARTIAL-AUTO | DOC |
| AD13.639 | Identificarea gospodăriilor cu dosar incomplet | PARTIAL-AUTO | GOSP, DOC |
| AD13.640 | Identificarea managerilor cu dosar incomplet | PARTIAL-AUTO | MGR, DOC |
| AD13.641 | Identificarea loturilor cu dosar incomplet | PARTIAL-AUTO | LOT, DOC |
| AD13.642 | Identificarea comenzilor cu dosar incomplet | PARTIAL-AUTO | DOC |
| AD13.643 | Identificarea investițiilor cu dosar incomplet | PARTIAL-AUTO | INV, DOC |
| AD13.644 | Identificarea furnizorilor cu dosar incomplet | PARTIAL-AUTO | SUPPLY, DOC |
| AD13.645 | Identificarea misiunilor logistice cu dosar incomplet | PARTIAL-AUTO | DOC |
| AD13.646 | Identificarea obligațiilor documentare restante | PARTIAL-AUTO | DOC |
| AD13.647 | Generarea sarcinilor de completare | PARTIAL-AUTO | MORT, TASK |
| AD13.648 | Solicitarea clarificărilor | MISSING-AUTO | – |
| AD13.649 | Aplicarea restricțiilor operaționale existente | MISSING-AUTO | – |
| AD13.650 | Verificarea documentelor remediate | PARTIAL-AUTO | DOC |
| AD13.651 | Confirmarea completitudinii dosarului | PARTIAL-AUTO | DOC |
| AD13.652 | Istoricul blocajelor documentare | PARTIAL-AUTO | DOC, READY |
| AD13.653 | Căutarea după denumirea documentului | PARTIAL-AUTO | DOC, FILTER |
| AD13.654 | Căutarea după identificatorul unic | PARTIAL-AUTO | FILTER |
| AD13.655 | Căutarea după numărul documentului | PARTIAL-AUTO | DOC, FILTER |
| AD13.656 | Căutarea după numărul contractului | PARTIAL-AUTO | CONTR, FILTER |
| AD13.657 | Căutarea după emitent | PARTIAL-AUTO | FILTER |
| AD13.658 | Căutarea după titular | PARTIAL-AUTO | FILTER |
| AD13.659 | Căutarea după gospodărie | PARTIAL-AUTO | GOSP, FILTER |
| AD13.660 | Căutarea după manager | PARTIAL-AUTO | MGR, FILTER |
| AD13.661 | Căutarea după client | PARTIAL-AUTO | ORD, FILTER |
| AD13.662 | Căutarea după investitor | PARTIAL-AUTO | INV, FILTER |
| AD13.663 | Căutarea după furnizor | PARTIAL-AUTO | SUPPLY, FILTER |
| AD13.664 | Căutarea după țarc | PARTIAL-AUTO | TARC, FILTER |
| AD13.665 | Căutarea după lot | PARTIAL-AUTO | LOT, FILTER |
| AD13.666 | Căutarea după comandă | PARTIAL-AUTO | ORD, FILTER |
| AD13.667 | Căutarea după investiție | PARTIAL-AUTO | INV, FILTER |
| AD13.668 | Căutarea după incident | PARTIAL-AUTO | INC, FILTER |
| AD13.669 | Căutarea după misiune logistică | PARTIAL-AUTO | FILTER |
| AD13.670 | Căutarea în documentele text indexate autorizat | PARTIAL-AUTO | DOC, FILTER |
| AD13.671 | Filtrarea după tipul documentului | PARTIAL-AUTO | DOC, FILTER |
| AD13.672 | Filtrarea după statut | PARTIAL-AUTO | FILTER |
| AD13.673 | Filtrarea după teritoriu | PARTIAL-AUTO | TERR, FILTER |
| AD13.674 | Filtrarea după perioada emiterii | PARTIAL-AUTO | FILTER |
| AD13.675 | Filtrarea după perioada expirării | PARTIAL-AUTO | DOC, FILTER |
| AD13.676 | Filtrarea după versiune | PARTIAL-AUTO | FILTER |
| AD13.677 | Filtrarea după statutul semnării | PARTIAL-AUTO | CONTR, FILTER |
| AD13.678 | Sortarea rezultatelor | PARTIAL-AUTO | FILTER |
| AD13.679 | Previzualizarea documentului fără descărcare | PARTIAL-AUTO | DOC |
| AD13.680 | Navigarea din document către obiectele ICA asociate | PARTIAL-AUTO | DOC, VAMA |
| AD13.681 | Limitarea rezultatelor conform VAMA | PARTIAL-AUTO | VAMA |
| AD13.682 | Prevenirea expunerii metadatelor neautorizate | PARTIAL-AUTO | DOC |
| AD13.683 | Registrul documentelor arhivate | PARTIAL-AUTO | DOC |
| AD13.684 | Arhivarea documentelor înlocuite | PARTIAL-AUTO | DOC |
| AD13.685 | Arhivarea contractelor încetate | PARTIAL-AUTO | CONTR, DOC |
| AD13.686 | Arhivarea dosarelor gospodăriilor inactive | PARTIAL-AUTO | GOSP, DOC |
| AD13.687 | Arhivarea dosarelor foștilor colaboratori | PARTIAL-AUTO | DOC |
| AD13.688 | Arhivarea documentelor loturilor finalizate | PARTIAL-AUTO | LOT, DOC |
| AD13.689 | Arhivarea documentelor comenzilor închise | PARTIAL-AUTO | DOC |
| AD13.690 | Arhivarea documentelor investițiilor finalizate | PARTIAL-AUTO | INV, DOC |
| AD13.691 | Arhivarea documentelor incidentelor soluționate | PARTIAL-AUTO | INC, DOC |
| AD13.692 | Arhivarea documentelor misiunilor finalizate | PARTIAL-AUTO | DOC |
| AD13.693 | Arhivarea documentelor perioadelor financiare închise | PARTIAL-AUTO | ECON, DOC |
| AD13.694 | Data arhivării | PARTIAL-AUTO | DOC |
| AD13.695 | Responsabilul arhivării | PARTIAL-AUTO | DOC |
| AD13.696 | Motivul arhivării | PARTIAL-AUTO | DOC |
| AD13.697 | Politica de păstrare aplicabilă | MISSING-AUTO | – |
| AD13.698 | Termenul de păstrare aplicabil | MISSING-AUTO | – |
| AD13.699 | Identificarea documentelor supuse obligațiilor de conservare | PARTIAL-AUTO | DOC |
| AD13.700 | Identificarea documentelor aferente litigiilor active | PARTIAL-AUTO | DOC |
| AD13.701 | Blocarea ștergerii documentelor supuse conservării | PARTIAL-AUTO | DOC |
| AD13.702 | Restabilirea accesului la documentele arhivate în limitele permisiunilor | PARTIAL-AUTO | DOC, VAMA |
| AD13.703 | Solicitările de eliminare conform procedurilor aprobate | MISSING-AUTO | – |
| AD13.704 | Verificarea obligațiilor de păstrare înaintea eliminării | MISSING-AUTO | – |
| AD13.705 | Aprobarea competentă a eliminării unde este permisă | PARTIAL-AUTO | TASK |
| AD13.706 | Documentarea eliminării autorizate | PARTIAL-AUTO | DOC |
| AD13.707 | Prevenirea ștergerii neautorizate | PARTIAL-AUTO | DOC |
| AD13.708 | Istoricul operațiunilor de arhivare | PARTIAL-AUTO | DOC, AUDIT |
| AD13.709 | Verificarea drepturilor destinatarului înaintea distribuirii | MISSING-AUTO | – |
| AD13.710 | Previzualizarea documentului destinat unui participant | PARTIAL-AUTO | DOC |
| AD13.711 | Distribuirea documentelor către gospodarul titular | PARTIAL-AUTO | GOSP, DOC |
| AD13.712 | Distribuirea documentelor către managerul responsabil | PARTIAL-AUTO | MGR, DOC |
| AD13.713 | Distribuirea documentelor către clientul asociat | PARTIAL-AUTO | ORD, DOC |
| AD13.714 | Distribuirea documentelor către investitorul asociat | PARTIAL-AUTO | INV, DOC |
| AD13.715 | Distribuirea documentelor către furnizorul asociat | PARTIAL-AUTO | SUPPLY, DOC |
| AD13.716 | Distribuirea documentelor către contabil conform mandatului | PARTIAL-AUTO | CONTR, DOC, LEGAL |
| AD13.717 | Distribuirea documentelor către specialistul juridic autorizat | PARTIAL-AUTO | DOC, LEGAL |
| AD13.718 | Pregătirea documentelor solicitate de autorități | PARTIAL-AUTO | DOC |
| AD13.719 | Confirmarea umană înaintea transmiterilor externe care o necesită | MISSING-AUTO | – |
| AD13.720 | Generarea legăturilor temporare autorizate | PARTIAL-AUTO | DOC |
| AD13.721 | Expirarea legăturilor temporare | PARTIAL-AUTO | DOC |
| AD13.722 | Revocarea legăturilor temporare | MISSING-AUTO | – |
| AD13.723 | Verificarea dreptului de descărcare | MISSING-AUTO | – |
| AD13.724 | Înregistrarea descărcărilor | MISSING-AUTO | – |
| AD13.725 | Exportul documentului original | PARTIAL-AUTO | DOC |
| AD13.726 | Exportul copiei documentului când este necesară | PARTIAL-AUTO | DOC |
| AD13.727 | Marcarea copiilor informative | MISSING-AUTO | – |
| AD13.728 | Exportul metadatelor documentare | PARTIAL-AUTO | DOC |
| AD13.729 | Exportul registrului în format tabelar | MISSING-AUTO | – |
| AD13.730 | Exportul dosarelor sub formă de arhivă | PARTIAL-AUTO | DOC |
| AD13.731 | Generarea inventarului documentelor incluse în export | PARTIAL-AUTO | DOC |
| AD13.732 | Identificarea versiunilor incluse în export | MISSING-AUTO | – |
| AD13.733 | Excluderea documentelor care nu sunt autorizate pentru destinatar | PARTIAL-AUTO | DOC |
| AD13.734 | Jurnalul distribuirilor și exporturilor | PARTIAL-AUTO | LOG |
| AD13.735 | Clasificarea documentelor conform politicii aprobate | PARTIAL-AUTO | DOC |
| AD13.736 | Identificarea documentelor cu date personale | PARTIAL-AUTO | DOC, GDPR |
| AD13.737 | Identificarea documentelor financiare sensibile | PARTIAL-AUTO | ECON, DOC |
| AD13.738 | Identificarea documentelor comerciale confidențiale | PARTIAL-AUTO | DOC, GDPR |
| AD13.739 | Identificarea documentelor profesionale sensibile | PARTIAL-AUTO | DOC |
| AD13.740 | Identificarea documentelor destinate publicării | PARTIAL-AUTO | DOC |
| AD13.741 | Separarea documentației publice de documentația internă | PARTIAL-AUTO | DOC |
| AD13.742 | Restricționarea accesului la documentele de identificare | PARTIAL-AUTO | DOC |
| AD13.743 | Restricționarea accesului la informațiile bancare | MISSING-AUTO | – |
| AD13.744 | Restricționarea accesului la contractele altor participanți | PARTIAL-AUTO | CONTR |
| AD13.745 | Restricționarea accesului la documentele din alte teritorii | PARTIAL-AUTO | TERR, DOC |
| AD13.746 | Limitarea datelor afișate la informațiile necesare rolului | MISSING-AUTO | – |
| AD13.747 | Generarea copiilor cu informații mascate unde este necesar | MISSING-AUTO | – |
| AD13.748 | Păstrarea separată a originalului și copiei redactate | MISSING-AUTO | – |
| AD13.749 | Evidența solicitărilor privind datele personale | MISSING-AUTO | – |
| AD13.750 | Identificarea responsabilului pentru soluționarea solicitării | MISSING-AUTO | – |
| AD13.751 | Pregătirea răspunsurilor conform politicilor aplicabile | MISSING-AUTO | – |
| AD13.752 | Înregistrarea incidentelor de acces neautorizat | PARTIAL-AUTO | INC, DOC |
| AD13.753 | Escaladarea incidentelor prin AD12 | PARTIAL-AUTO | INC |
| AD13.754 | Revocarea accesului conform procedurii | MISSING-AUTO | – |
| AD13.755 | Verificarea politicilor aplicabile păstrării datelor | MISSING-AUTO | – |
| AD13.756 | Interzicerea publicării automate a documentelor confidențiale | PARTIAL-AUTO | DOC, GDPR |
| AD13.757 | Identificarea fișierului fizic asociat documentului | PARTIAL-AUTO | DOC |
| AD13.758 | Identificarea locației logice de stocare | PARTIAL-AUTO | STOCK |
| AD13.759 | Identificarea versiunii fișierului | MISSING-AUTO | – |
| AD13.760 | Înregistrarea amprentei digitale la încărcare | MISSING-AUTO | – |
| AD13.761 | Verificarea integrității fișierelor | MISSING-AUTO | – |
| AD13.762 | Identificarea fișierelor lipsă | MISSING-AUTO | – |
| AD13.763 | Identificarea fișierelor corupte | MISSING-AUTO | – |
| AD13.764 | Identificarea documentelor fără fișier asociat | PARTIAL-AUTO | DOC |
| AD13.765 | Identificarea fișierelor fără înregistrare documentară asociată | PARTIAL-AUTO | DOC |
| AD13.766 | Monitorizarea disponibilității accesului la fișiere | MISSING-AUTO | – |
| AD13.767 | Monitorizarea încărcărilor nereușite | MISSING-AUTO | – |
| AD13.768 | Monitorizarea erorilor de descărcare | MISSING-AUTO | – |
| AD13.769 | Identificarea documentelor cu verificări tehnice eșuate | PARTIAL-AUTO | DOC |
| AD13.770 | Monitorizarea rezultatului verificărilor de integritate | MISSING-AUTO | – |
| AD13.771 | Semnalarea incidentelor de stocare | PARTIAL-AUTO | STOCK, INC |
| AD13.772 | Monitorizarea restaurării autorizate a documentelor | PARTIAL-AUTO | DOC, BACKUP |
| AD13.773 | Verificarea integrității documentelor restaurate | PARTIAL-AUTO | DOC, BACKUP |
| AD13.774 | Prevenirea expunerii directe a adreselor private de stocare | PARTIAL-AUTO | STOCK, ADDR |
| AD13.775 | Separarea documentelor DEMO de documentele PRODUCTION | PARTIAL-AUTO | DOC |
| AD13.776 | Interzicerea modificării infrastructurii de stocare de către Admin | PARTIAL-AUTO | STOCK, EQUIP |
| AD13.777 | Escaladarea problemelor tehnice către Master | PARTIAL-AUTO | INC |
| AD13.778 | Jurnalul incidentelor de stocare | PARTIAL-AUTO | LOG, STOCK, INC |
| AD13.779 | Notificarea încărcării unui document necesar verificării | PARTIAL-AUTO | DOC, NOTIF |
| AD13.780 | Notificarea repartizării verificării | PARTIAL-AUTO | ALLOC, NOTIF |
| AD13.781 | Notificarea documentului incomplet | PARTIAL-AUTO | DOC, NOTIF |
| AD13.782 | Notificarea documentului respins | PARTIAL-AUTO | DOC, NOTIF |
| AD13.783 | Notificarea aprobării documentului | PARTIAL-AUTO | TASK, DOC, NOTIF |
| AD13.784 | Notificarea solicitării de semnare | PARTIAL-AUTO | CONTR, NOTIF |
| AD13.785 | Notificarea semnării parțiale | PARTIAL-AUTO | CONTR, NOTIF |
| AD13.786 | Notificarea finalizării semnării | PARTIAL-AUTO | CONTR, NOTIF |
| AD13.787 | Notificarea apropierii expirării | PARTIAL-AUTO | DOC, NOTIF |
| AD13.788 | Notificarea expirării documentului | PARTIAL-AUTO | DOC, NOTIF |
| AD13.789 | Notificarea solicitării de reînnoire | PARTIAL-AUTO | NOTIF |
| AD13.790 | Notificarea blocajului documentar | PARTIAL-AUTO | DOC, NOTIF, READY |
| AD13.791 | Notificarea remedierii blocajului | PARTIAL-AUTO | NOTIF, READY |
| AD13.792 | Notificarea disponibilității unei noi versiuni | PARTIAL-AUTO | NOTIF |
| AD13.793 | Notificarea modificărilor contractuale autorizate | PARTIAL-AUTO | CONTR, DOC, NOTIF |
| AD13.794 | Notificarea revocării unui mandat | PARTIAL-AUTO | CONTR, NOTIF |
| AD13.795 | Notificarea recepției documentului de către contabil | PARTIAL-AUTO | SUPPLY, DOC, NOTIF, LEGAL |
| AD13.796 | Notificarea disponibilității dosarului autorizat | PARTIAL-AUTO | DOC, NOTIF |
| AD13.797 | Utilizarea șabloanelor aprobate în română și engleză | MISSING-AUTO | – |
| AD13.798 | Verificarea destinatarilor prin VAMA | PARTIAL-AUTO | VAMA |
| AD13.799 | Prevenirea transmiterii duplicate | MISSING-AUTO | – |
| AD13.800 | Istoricul notificărilor documentare | PARTIAL-AUTO | DOC, NOTIF |
| AD13.801 | Accesul AI exclusiv la documentele autorizate | MISSING | Nu există asistent / agent AI în cod. |
| AD13.802 | Identificarea documentelor relevante pentru o solicitare | PARTIAL-AUTO | DOC |
| AD13.803 | Explicarea conținutului documentelor existente | PARTIAL-AUTO | DOC |
| AD13.804 | Rezumatul documentelor contractuale | PARTIAL-AUTO | CONTR, DOC, NOTIF |
| AD13.805 | Rezumatul obligațiilor consemnate | PARTIAL-AUTO | NOTIF |
| AD13.806 | Identificarea termenelor documentate | PARTIAL-AUTO | DOC |
| AD13.807 | Identificarea documentelor obligatorii lipsă | PARTIAL-AUTO | DOC |
| AD13.808 | Identificarea neconcordanțelor între documente | PARTIAL-AUTO | DOC |
| AD13.809 | Compararea versiunilor contractuale | PARTIAL-AUTO | CONTR |
| AD13.810 | Identificarea clauzelor modificate | PARTIAL-AUTO | CONTR |
| AD13.811 | Identificarea documentelor apropiate de expirare | PARTIAL-AUTO | DOC |
| AD13.812 | Identificarea informațiilor care necesită verificare umană | MISSING-AUTO | – |
| AD13.813 | Asistență la completarea câmpurilor permise | PARTIAL-AUTO | MORT |
| AD13.814 | Propunerea proiectelor de documente din modelele aprobate | PARTIAL-AUTO | DOC |
| AD13.815 | Indicarea documentelor și versiunilor utilizate ca sursă | PARTIAL-AUTO | DOC |
| AD13.816 | Indicarea informațiilor care nu au putut fi verificate | MISSING-AUTO | – |
| AD13.817 | Separarea interpretării AI de conținutul original | MISSING | Nu există asistent / agent AI în cod. |
| AD13.818 | Transferul către specialist juridic pentru interpretări relevante | PARTIAL-AUTO | LEGAL |
| AD13.819 | Transferul către contabil pentru aspecte contabile | PARTIAL-AUTO | LEGAL |
| AD13.820 | Transferul către personal veterinar pentru aspecte medicale | PARTIAL-AUTO | VET |
| AD13.821 | Interzicerea semnării autonome de către AI | MISSING | Nu există asistent / agent AI în cod. |
| AD13.822 | Interzicerea modificării documentelor semnate de către AI | MISSING | Nu există asistent / agent AI în cod. |
| AD13.823 | Interzicerea inventării documentelor inexistente | PARTIAL-AUTO | DOC |
| AD13.824 | Interzicerea divulgării informațiilor prin ocolirea VAMA | PARTIAL-AUTO | VAMA |
| AD13.825 | Jurnalul interacțiunilor AI cu documentele | MISSING | Nu există asistent / agent AI în cod. |
| AD13.826 | Numărul documentelor înregistrate pe perioadă | PARTIAL-AUTO | DOC |
| AD13.827 | Numărul documentelor active pe categorie | PARTIAL-AUTO | DOC |
| AD13.828 | Numărul documentelor verificate | PARTIAL-AUTO | DOC |
| AD13.829 | Numărul documentelor aprobate | PARTIAL-AUTO | DOC |
| AD13.830 | Numărul documentelor respinse | PARTIAL-AUTO | DOC |
| AD13.831 | Numărul documentelor expirate | PARTIAL-AUTO | DOC |
| AD13.832 | Numărul documentelor obligatorii lipsă | PARTIAL-AUTO | DOC |
| AD13.833 | Numărul documentelor reînnoite | PARTIAL-AUTO | DOC |
| AD13.834 | Numărul contractelor semnate | PARTIAL-AUTO | CONTR |
| AD13.835 | Numărul contractelor nesemnate | PARTIAL-AUTO | CONTR |
| AD13.836 | Rata de completitudine documentară | PARTIAL-AUTO | DOC |
| AD13.837 | Rata documentelor verificate la termen | PARTIAL-AUTO | DOC |
| AD13.838 | Rata reînnoirilor efectuate la termen | MISSING-AUTO | – |
| AD13.839 | Rata documentelor respinse | PARTIAL-AUTO | DOC |
| AD13.840 | Rata documentelor care necesită completări | PARTIAL-AUTO | MORT, DOC |
| AD13.841 | Timpul mediu de verificare | MISSING-AUTO | – |
| AD13.842 | Timpul mediu de semnare | PARTIAL-AUTO | CONTR |
| AD13.843 | Timpul mediu de reînnoire | MISSING-AUTO | – |
| AD13.844 | Numărul blocajelor documentare active | PARTIAL-AUTO | DOC, READY |
| AD13.845 | Durata medie a blocajelor documentare | PARTIAL-AUTO | DOC, READY |
| AD13.846 | Comparația completitudinii între gospodării | MISSING-AUTO | doar context: GOSP |
| AD13.847 | Comparația completitudinii între teritorii | MISSING-AUTO | doar context: TERR |
| AD13.848 | Comparația completitudinii pe categorii de participanți | MISSING-AUTO | – |
| AD13.849 | Identificarea tipurilor de documente cu probleme recurente | PARTIAL-AUTO | DOC |
| AD13.850 | Identificarea modelelor care necesită clarificare | MISSING-AUTO | – |
| AD13.851 | Identificarea necesarului de instruire documentară | PARTIAL-AUTO | DOC |
| AD13.852 | Evoluția istorică a indicatorilor | PARTIAL-AUTO | ANALYT |
| AD13.853 | Furnizarea analizelor documentare către Master | PARTIAL-AUTO | DOC, ANALYT |
| AD13.854 | Verificarea dreptului de citire | MISSING-AUTO | – |
| AD13.855 | Verificarea dreptului de încărcare | MISSING-AUTO | – |
| AD13.856 | Verificarea dreptului de completare a câmpurilor permise | PARTIAL-AUTO | MORT |
| AD13.857 | Verificarea dreptului de modificare a metadatelor | MISSING-AUTO | – |
| AD13.858 | Verificarea dreptului de verificare | MISSING-AUTO | – |
| AD13.859 | Verificarea dreptului de aprobare | PARTIAL-AUTO | TASK |
| AD13.860 | Verificarea dreptului de semnare | PARTIAL-AUTO | CONTR |
| AD13.861 | Verificarea dreptului de descărcare | MISSING-AUTO | – |
| AD13.862 | Verificarea dreptului de distribuire | MISSING-AUTO | – |
| AD13.863 | Verificarea dreptului de export | MISSING-AUTO | – |
| AD13.864 | Verificarea dreptului de arhivare | PARTIAL-AUTO | DOC |
| AD13.865 | Verificarea dreptului de restaurare | PARTIAL-AUTO | BACKUP |
| AD13.866 | Limitarea accesului teritorial | MISSING-AUTO | doar context: TERR |
| AD13.867 | Limitarea accesului la dosarele proprii pentru rolurile aplicabile | PARTIAL-AUTO | DOC, USER |
| AD13.868 | Verificarea autorității asupra documentului | PARTIAL-AUTO | DOC |
| AD13.869 | Interzicerea configurării structurale a catalogului de către Admin | MISSING-AUTO | – |
| AD13.870 | Interzicerea modificării modelelor contractuale aprobate de către Admin | PARTIAL-AUTO | CONTR |
| AD13.871 | Jurnalul încărcării documentelor | PARTIAL-AUTO | LOG, DOC |
| AD13.872 | Jurnalul accesării documentelor sensibile | PARTIAL-AUTO | LOG, DOC |
| AD13.873 | Jurnalul modificărilor de metadate | PARTIAL-AUTO | LOG |
| AD13.874 | Jurnalul verificărilor | PARTIAL-AUTO | LOG |
| AD13.875 | Jurnalul aprobărilor | PARTIAL-AUTO | LOG, TASK |
| AD13.876 | Jurnalul respingerilor | PARTIAL-AUTO | LOG |
| AD13.877 | Jurnalul semnărilor | PARTIAL-AUTO | LOG, CONTR |
| AD13.878 | Jurnalul versiunilor | PARTIAL-AUTO | LOG |
| AD13.879 | Jurnalul descărcărilor | PARTIAL-AUTO | LOG |
| AD13.880 | Jurnalul distribuirilor | PARTIAL-AUTO | LOG |
| AD13.881 | Jurnalul exporturilor | PARTIAL-AUTO | LOG |
| AD13.882 | Jurnalul arhivărilor | PARTIAL-AUTO | LOG, DOC |
| AD13.883 | Jurnalul restaurărilor | PARTIAL-AUTO | LOG, BACKUP |
| AD13.884 | Jurnalul eliminărilor autorizate | PARTIAL-AUTO | LOG, DOC |
| AD13.885 | Identificarea utilizatorului care efectuează fiecare operațiune | PARTIAL-AUTO | USER |
| AD13.886 | Înregistrarea datei și orei operațiunii | MISSING-AUTO | – |
| AD13.887 | Înregistrarea obiectului afectat | MISSING-AUTO | – |
| AD13.888 | Păstrarea valorilor anterioare ale metadatelor modificate | MISSING-AUTO | – |
| AD13.889 | Prevenirea modificării neautorizate a jurnalelor | PARTIAL-AUTO | LOG, DOC |
| AD13.890 | Exportul raportului de audit documentar | PARTIAL-AUTO | DOC, AUDIT, ANALYT |
| AD13.891 | Exportul situației documentare per gospodărie | PARTIAL-AUTO | GOSP, DOC |
| AD13.892 | Exportul situației documentare per teritoriu | PARTIAL-AUTO | TERR, DOC |
| AD13.893 | Exportul registrului contractual consolidat | PARTIAL-AUTO | CONTR |
| AD13.894 | Exportul registrului documentelor expirate | PARTIAL-AUTO | DOC |
| AD13.895 | Exportul registrului documentelor lipsă | PARTIAL-AUTO | DOC |
| AD13.896 | Exportul raportului documentar consolidat AD13 | PARTIAL-AUTO | DOC, ANALYT |
