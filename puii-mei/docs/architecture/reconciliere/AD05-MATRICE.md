# AD05 — matricea de reconciliere (Admin, pre-clasificare 14.12.2026)

Generat de `scripts/docs/reconciliere.mjs` din `../admin-inventory/AD05.md` (210 funcționalități, text original). Suprafața evaluată: **Admin** — contează doar componentele disponibile acestui rol. Codurile din coloana „Componente” sunt în `CATALOG.md`. `PARTIAL-AUTO` = o componentă atinge funcționalitatea, nu că o acoperă integral.

| Status | Număr |
|---|---:|
| PARTIAL-AUTO (atinsă în cod) | 134 (64%) |
| MISSING-AUTO | 76 |
| MISSING (confirmat) | 0 |
| **Total** | **210** |

## Funcționalități

| ID | Funcționalitate | Status | Componente / motiv |
|---|---|---|---|
| AD05.001 | Registrul central al clienților | MISSING-AUTO | doar context: ORD |
| AD05.002 | Identificatorul unic al clientului | MISSING-AUTO | doar context: ORD |
| AD05.003 | Profilul clientului | MISSING-AUTO | doar context: ORD |
| AD05.004 | Datele de identificare necesare contractual | PARTIAL-AUTO | CONTR |
| AD05.005 | Datele de contact | MISSING-AUTO | – |
| AD05.006 | Adresele de livrare | PARTIAL-AUTO | ADDR, DELIV |
| AD05.007 | Coordonatele punctelor de livrare | PARTIAL-AUTO | DELIV, MAP |
| AD05.008 | Istoricul comenzilor individuale | MISSING-AUTO | – |
| AD05.009 | Istoricul plăților | PARTIAL-AUTO | PAY |
| AD05.010 | Istoricul documentelor contractuale | PARTIAL-AUTO | CONTR, DOC |
| AD05.011 | Istoricul comunicărilor operaționale | PARTIAL-AUTO | NOTIF |
| AD05.012 | Preferințele de livrare | PARTIAL-AUTO | DELIV |
| AD05.013 | Consimțămintele și temeiurile de prelucrare înregistrate | PARTIAL-AUTO | GDPR |
| AD05.014 | Statutul contului clientului | MISSING-AUTO | doar context: ORD |
| AD05.015 | Solicitările clientului | MISSING-AUTO | doar context: ORD |
| AD05.016 | Dosarul individual al clientului | PARTIAL-AUTO | ORD, DOC |
| AD05.017 | Capacitatea disponibilă pentru precomenzi | PARTIAL-AUTO | CAP |
| AD05.018 | Gospodăriile eligibile pentru punctul de livrare | PARTIAL-AUTO | GOSP, DELIV, GEO |
| AD05.019 | Distanța în linie dreaptă dintre gospodărie și punctul de livrare | PARTIAL-AUTO | GOSP, DELIV, GEO |
| AD05.020 | Verificarea limitei interne de 80 km | PARTIAL-AUTO | GEO |
| AD05.021 | Validarea coordonatelor punctului de livrare | PARTIAL-AUTO | DELIV, MAP |
| AD05.022 | Reprezentarea geografică a gospodăriilor eligibile | PARTIAL-AUTO | GOSP, MAP, GEO, ANALYT |
| AD05.023 | Restricțiile teritoriale active | MISSING-AUTO | doar context: TERR |
| AD05.024 | Disponibilitatea pe tip de produs | MISSING-AUTO | – |
| AD05.025 | Disponibilitatea pe sezon | MISSING-AUTO | – |
| AD05.026 | Disponibilitatea pe ciclu de producție | MISSING-AUTO | doar context: LOT |
| AD05.027 | Calendarul estimativ al livrărilor | PARTIAL-AUTO | DELIV |
| AD05.028 | Capacitatea deja rezervată | PARTIAL-AUTO | CAP |
| AD05.029 | Capacitatea rămasă | PARTIAL-AUTO | CAP |
| AD05.030 | Solicitările neacoperite de capacitatea existentă | PARTIAL-AUTO | CAP |
| AD05.031 | Blocarea precomenzilor neeligibile | PARTIAL-AUTO | GEO |
| AD05.032 | Istoricul verificărilor de eligibilitate | PARTIAL-AUTO | GEO |
| AD05.033 | Registrul central al precomenzilor | MISSING-AUTO | – |
| AD05.034 | Identificatorul unic al precomenzii | MISSING-AUTO | – |
| AD05.035 | Clientul asociat | MISSING-AUTO | doar context: ORD |
| AD05.036 | Gospodăria producătoare asociată | MISSING-AUTO | doar context: GOSP |
| AD05.037 | Tipul de pui comandat | MISSING-AUTO | doar context: ORD |
| AD05.038 | Cantitatea comandată exprimată în număr de pui | MISSING-AUTO | doar context: ORD |
| AD05.039 | Greutatea totală estimată | PARTIAL-AUTO | WEIGH |
| AD05.040 | Prețul estimativ per kilogram | PARTIAL-AUTO | PRICE |
| AD05.041 | Valoarea estimativă a precomenzii | MISSING-AUTO | – |
| AD05.042 | Componentele avansului | PARTIAL-AUTO | PAY |
| AD05.043 | Rezerva temporară de mortalitate inclusă în avans | PARTIAL-AUTO | MORT, PAY |
| AD05.044 | Valoarea totală a avansului solicitat | PARTIAL-AUTO | PAY |
| AD05.045 | Avansul efectiv încasat | PARTIAL-AUTO | LOT, PAY |
| AD05.046 | Statutul plății avansului | PARTIAL-AUTO | PAY |
| AD05.047 | Contractul tripartit asociat | PARTIAL-AUTO | CONTR |
| AD05.048 | Versiunea condițiilor comerciale acceptate | MISSING-AUTO | – |
| AD05.049 | Confirmarea acceptării contractului | PARTIAL-AUTO | CONTR |
| AD05.050 | Data înregistrării precomenzii | MISSING-AUTO | – |
| AD05.051 | Perioada estimativă de producție | MISSING-AUTO | – |
| AD05.052 | Data estimativă a livrării | PARTIAL-AUTO | DELIV |
| AD05.053 | Rezervarea capacității de producție | PARTIAL-AUTO | CAP, CART |
| AD05.054 | Asocierea precomenzii cu lotul | MISSING-AUTO | doar context: LOT |
| AD05.055 | Confirmarea precomenzii | MISSING-AUTO | – |
| AD05.056 | Precomenzile în așteptarea plății | PARTIAL-AUTO | PAY |
| AD05.057 | Precomenzile expirate | PARTIAL-AUTO | DOC |
| AD05.058 | Eliberarea rezervărilor expirate | PARTIAL-AUTO | CART, DOC |
| AD05.059 | Precomenzile anulate | MISSING-AUTO | – |
| AD05.060 | Istoricul modificărilor precomenzii | PARTIAL-AUTO | AUDIT |
| AD05.061 | Registrul central al comenzilor | MISSING-AUTO | – |
| AD05.062 | Numărul unic al comenzii | MISSING-AUTO | – |
| AD05.063 | Legătura cu precomanda inițială | PARTIAL-AUTO | ORD, DELIV |
| AD05.064 | Identificarea clientului | MISSING-AUTO | doar context: ORD |
| AD05.065 | Identificarea gospodăriei producătoare | MISSING-AUTO | doar context: GOSP |
| AD05.066 | Identificarea lotului de producție | MISSING-AUTO | doar context: LOT |
| AD05.067 | Identificarea țarcului | PARTIAL-AUTO | TARC |
| AD05.068 | Managerul local responsabil | MISSING-AUTO | doar context: MGR |
| AD05.069 | Tipul de produs comandat | MISSING-AUTO | doar context: ORD |
| AD05.070 | Numărul de pui aferent comenzii | MISSING-AUTO | – |
| AD05.071 | Statutul operațional al comenzii | MISSING-AUTO | – |
| AD05.072 | Statutul financiar al comenzii | MISSING-AUTO | doar context: ECON |
| AD05.073 | Data începerii producției | MISSING-AUTO | – |
| AD05.074 | Ziua curentă a ciclului | MISSING-AUTO | doar context: LOT |
| AD05.075 | Numărul de zile rămase până la finalizarea ciclului | MISSING-AUTO | doar context: LOT |
| AD05.076 | Data estimată a sacrificării | PARTIAL-AUTO | SLAUGHTER |
| AD05.077 | Data estimată a livrării | PARTIAL-AUTO | DELIV |
| AD05.078 | Punctul de livrare confirmat | PARTIAL-AUTO | DELIV |
| AD05.079 | Cronologia completă a comenzii | MISSING-AUTO | – |
| AD05.080 | Dosarul digital al comenzii | PARTIAL-AUTO | DOC |
| AD05.081 | Statutul activării accesului clientului la comandă | MISSING-AUTO | doar context: ORD |
| AD05.082 | Statutul cheii de acces stabilite la plata precomenzii | PARTIAL-AUTO | PAY |
| AD05.083 | Resetarea securizată a accesului conform procedurii | MISSING-AUTO | – |
| AD05.084 | Verificarea accesului clientului exclusiv la comenzile proprii | MISSING-AUTO | doar context: ORD |
| AD05.085 | Previzualizarea informațiilor disponibile clientului | MISSING-AUTO | doar context: ORD |
| AD05.086 | Progresul ciclului de creștere disponibil clientului | MISSING-AUTO | doar context: LOT, ORD |
| AD05.087 | Informațiile publicabile despre gospodăria producătoare | MISSING-AUTO | doar context: GOSP |
| AD05.088 | Informațiile publicabile despre lot | MISSING-AUTO | doar context: LOT |
| AD05.089 | Dovezile foto și video autorizate pentru client | PARTIAL-AUTO | ORD, DOC |
| AD05.090 | Informațiile despre proveniența puilor | PARTIAL-AUTO | PUI, TRACE |
| AD05.091 | Informațiile despre furajare disponibile clientului | PARTIAL-AUTO | FEED, ORD |
| AD05.092 | Informațiile sanitar-veterinare disponibile clientului | PARTIAL-AUTO | ORD, VET |
| AD05.093 | Notificarea activării lotului | PARTIAL-AUTO | LOT, NOTIF |
| AD05.094 | Notificările privind progresul producției | PARTIAL-AUTO | NOTIF |
| AD05.095 | Notificarea modificării termenului estimativ | PARTIAL-AUTO | NOTIF |
| AD05.096 | Notificarea pregătirii pentru livrare | PARTIAL-AUTO | DELIV, NOTIF |
| AD05.097 | Notificarea valorii finale a comenzii | PARTIAL-AUTO | NOTIF |
| AD05.098 | Istoricul notificărilor și al confirmărilor de primire | PARTIAL-AUTO | NOTIF |
| AD05.099 | Comenzile programate pentru sacrificare | PARTIAL-AUTO | SLAUGHTER |
| AD05.100 | Numărul de pui necesari pentru comenzile confirmate | MISSING-AUTO | – |
| AD05.101 | Efectivul disponibil pentru onorarea comenzilor | MISSING-AUTO | doar context: LOT |
| AD05.102 | Identificarea eventualelor deficite de producție | MISSING-AUTO | – |
| AD05.103 | Identificarea comenzilor afectate de mortalitate | PARTIAL-AUTO | MORT |
| AD05.104 | Gestionarea deficitului conform regulilor contractuale aprobate | PARTIAL-AUTO | CONTR |
| AD05.105 | Confirmarea sacrificării produselor aferente comenzii | PARTIAL-AUTO | SLAUGHTER |
| AD05.106 | Identificatorul produsului sau unității trasabile | PARTIAL-AUTO | TRACE |
| AD05.107 | Greutatea individuală după sacrificare | PARTIAL-AUTO | WEIGH, SLAUGHTER |
| AD05.108 | Greutatea totală reală aferentă comenzii | PARTIAL-AUTO | WEIGH |
| AD05.109 | Diferența dintre greutatea estimată și cea reală | PARTIAL-AUTO | WEIGH |
| AD05.110 | Verificarea eligibilității produselor pentru livrare | PARTIAL-AUTO | DELIV, GEO |
| AD05.111 | Înregistrarea produselor neconforme | PARTIAL-AUTO | INC |
| AD05.112 | Alocarea produselor conforme către comenzi | PARTIAL-AUTO | ALLOC |
| AD05.113 | Verificarea alocărilor duplicate | PARTIAL-AUTO | ALLOC |
| AD05.114 | Confirmarea cantității finale | MISSING-AUTO | – |
| AD05.115 | Identificarea coletelor aferente comenzii | PARTIAL-AUTO | DELIV |
| AD05.116 | Confirmarea pregătirii comenzii pentru predare | PARTIAL-AUTO | DELIV |
| AD05.117 | Schema economică aplicabilă comenzii | MISSING-AUTO | doar context: ECON |
| AD05.118 | Versiunea formulei economice utilizate | MISSING-AUTO | doar context: ECON |
| AD05.119 | Costurile reale eligibile ale lotului | PARTIAL-AUTO | LOT, ECON, GEO |
| AD05.120 | Costul real per kilogram conform formulei aprobate | PARTIAL-AUTO | PRICE, ECON |
| AD05.121 | Componentele prețului final | PARTIAL-AUTO | PRICE |
| AD05.122 | Prețul final per kilogram | PARTIAL-AUTO | PRICE |
| AD05.123 | Greutatea reală utilizată în calcul | PARTIAL-AUTO | WEIGH |
| AD05.124 | Valoarea finală a produselor | MISSING-AUTO | – |
| AD05.125 | Valoarea totală a comenzii | MISSING-AUTO | – |
| AD05.126 | Întregul avans achitat de client | PARTIAL-AUTO | ORD, PAY |
| AD05.127 | Evidențierea rezervei temporare de mortalitate fără majorarea prețului final | PARTIAL-AUTO | MORT, PRICE |
| AD05.128 | Diferența pozitivă de plată | PARTIAL-AUTO | PAY |
| AD05.129 | Diferența de restituit clientului | MISSING-AUTO | doar context: ORD |
| AD05.130 | Comenzile regularizate integral prin avans | PARTIAL-AUTO | PAY |
| AD05.131 | Statutul plății diferenței finale | PARTIAL-AUTO | PAY |
| AD05.132 | Statutul restituirilor | MISSING-AUTO | – |
| AD05.133 | Documentele justificative aferente încasărilor | PARTIAL-AUTO | PAY, DOC |
| AD05.134 | Documentele fiscale aplicabile emise de entitatea responsabilă | PARTIAL-AUTO | DOC, LEGAL |
| AD05.135 | Corecțiile financiare autorizate | PARTIAL-AUTO | ECON, DOC |
| AD05.136 | Reconcilierea plăților cu valoarea finală | PARTIAL-AUTO | PAY |
| AD05.137 | Istoricul calculelor și regularizărilor | PARTIAL-AUTO | PAY |
| AD05.138 | Confirmarea închiderii financiare a comenzii | MISSING-AUTO | doar context: ECON |
| AD05.139 | Comenzile pregătite pentru livrare | PARTIAL-AUTO | DELIV |
| AD05.140 | Calendarul livrărilor | PARTIAL-AUTO | DELIV |
| AD05.141 | Curierul desemnat | PARTIAL-AUTO | DELIV |
| AD05.142 | Punctul de ridicare | MISSING-AUTO | – |
| AD05.143 | Punctul de predare | PARTIAL-AUTO | DELIV |
| AD05.144 | Intervalul de livrare confirmat | PARTIAL-AUTO | DELIV |
| AD05.145 | Registrul celor trei coduri QR asociate comenzii | PARTIAL-AUTO | QR |
| AD05.146 | Statutul codului QR al gospodarului | PARTIAL-AUTO | GOSP, QR |
| AD05.147 | Statutul codului QR al curierului | PARTIAL-AUTO | DELIV, QR |
| AD05.148 | Statutul codului QR al clientului | PARTIAL-AUTO | ORD, QR |
| AD05.149 | Statutul autentificării curierului prin PIN | PARTIAL-AUTO | DELIV, QR, USER |
| AD05.150 | Confirmarea predării de către gospodar | PARTIAL-AUTO | GOSP, DELIV |
| AD05.151 | Confirmarea ridicării de către curier | PARTIAL-AUTO | DELIV |
| AD05.152 | Dovada fotografică la ridicare | PARTIAL-AUTO | LOG, ANALYT |
| AD05.153 | Statutul transportului | PARTIAL-AUTO | DELIV |
| AD05.154 | Confirmarea predării la destinație | PARTIAL-AUTO | DELIV |
| AD05.155 | Confirmarea recepției de către client | PARTIAL-AUTO | SUPPLY, ORD |
| AD05.156 | Dovada fotografică a produselor primite | PARTIAL-AUTO | LOG, ANALYT |
| AD05.157 | Diferențele constatate la recepție | PARTIAL-AUTO | SUPPLY |
| AD05.158 | Livrările nereușite | PARTIAL-AUTO | DELIV |
| AD05.159 | Comenzile reprogramate pentru livrare | PARTIAL-AUTO | DELIV |
| AD05.160 | Jurnalul complet al transferurilor de responsabilitate | PARTIAL-AUTO | LOG |
| AD05.161 | Solicitările de modificare a comenzilor | MISSING-AUTO | – |
| AD05.162 | Verificarea eligibilității modificărilor conform contractului | PARTIAL-AUTO | CONTR, GEO |
| AD05.163 | Modificarea autorizată a punctului de livrare | PARTIAL-AUTO | DELIV, DOC |
| AD05.164 | Revalidarea limitei geografice după modificare | PARTIAL-AUTO | MAP, ANALYT |
| AD05.165 | Solicitările de anulare | PARTIAL-AUTO | CANCEL |
| AD05.166 | Motivul solicitării de anulare | PARTIAL-AUTO | CANCEL |
| AD05.167 | Etapa operațională la momentul anulării | PARTIAL-AUTO | CANCEL |
| AD05.168 | Impactul anulării asupra producției alocate | PARTIAL-AUTO | ALLOC, CANCEL |
| AD05.169 | Calculul sumelor de restituit conform condițiilor contractuale | PARTIAL-AUTO | CONTR |
| AD05.170 | Confirmarea anulării autorizate | PARTIAL-AUTO | CANCEL, DOC |
| AD05.171 | Registrul reclamațiilor | PARTIAL-AUTO | INC |
| AD05.172 | Identificarea comenzii și produselor reclamate | PARTIAL-AUTO | INC |
| AD05.173 | Dovezile furnizate de client | MISSING-AUTO | doar context: ORD |
| AD05.174 | Clasificarea reclamațiilor conform procedurilor existente | PARTIAL-AUTO | INC |
| AD05.175 | Responsabilul desemnat pentru soluționare | MISSING-AUTO | – |
| AD05.176 | Solicitarea verificărilor în gospodărie | MISSING-AUTO | doar context: GOSP |
| AD05.177 | Solicitarea verificărilor în transport | PARTIAL-AUTO | DELIV |
| AD05.178 | Comunicarea soluției către client | PARTIAL-AUTO | ORD, NOTIF |
| AD05.179 | Compensațiile autorizate conform regulilor aprobate | PARTIAL-AUTO | PAY, DOC |
| AD05.180 | Statutul soluționării reclamației | PARTIAL-AUTO | INC |
| AD05.181 | Istoricul deciziilor și comunicărilor | PARTIAL-AUTO | NOTIF |
| AD05.182 | Redeschiderea motivată a cazului conform procedurii | MISSING-AUTO | – |
| AD05.183 | Numărul total de precomenzi | MISSING-AUTO | – |
| AD05.184 | Numărul comenzilor confirmate | MISSING-AUTO | – |
| AD05.185 | Numărul comenzilor aflate în producție | MISSING-AUTO | – |
| AD05.186 | Numărul comenzilor pregătite pentru livrare | PARTIAL-AUTO | DELIV |
| AD05.187 | Numărul comenzilor livrate | MISSING-AUTO | – |
| AD05.188 | Numărul comenzilor anulate | MISSING-AUTO | – |
| AD05.189 | Numărul comenzilor cu incidente | PARTIAL-AUTO | INC |
| AD05.190 | Rata de conversie a precomenzilor | MISSING-AUTO | – |
| AD05.191 | Distribuția geografică a cererii | PARTIAL-AUTO | ORD, DELIV, MAP, ANALYT |
| AD05.192 | Distribuția cererii pe gospodării | PARTIAL-AUTO | GOSP, ORD, DELIV |
| AD05.193 | Distribuția cererii pe tip de produs | PARTIAL-AUTO | ORD, DELIV |
| AD05.194 | Distribuția cererii pe sezon | PARTIAL-AUTO | ORD, DELIV |
| AD05.195 | Valoarea totală a avansurilor încasate pentru gospodării | PARTIAL-AUTO | GOSP, PAY |
| AD05.196 | Valoarea totală a comenzilor finalizate | MISSING-AUTO | – |
| AD05.197 | Valoarea medie a unei comenzi | MISSING-AUTO | – |
| AD05.198 | Cantitatea totală de carne comandată | MISSING-AUTO | doar context: ORD |
| AD05.199 | Cantitatea totală de carne livrată | MISSING-AUTO | – |
| AD05.200 | Diferențele dintre cantitățile estimate și cele reale | MISSING-AUTO | – |
| AD05.201 | Rata comenzilor onorate integral | MISSING-AUTO | – |
| AD05.202 | Rata livrărilor efectuate la termenul confirmat | PARTIAL-AUTO | DELIV |
| AD05.203 | Rata reclamațiilor | PARTIAL-AUTO | INC |
| AD05.204 | Rata clienților recurenți | MISSING-AUTO | doar context: ORD |
| AD05.205 | Reconcilierea comenzilor cu capacitatea de producție | PARTIAL-AUTO | CAP |
| AD05.206 | Reconcilierea comenzilor cu produsele livrate | MISSING-AUTO | – |
| AD05.207 | Reconcilierea comenzilor cu încasările și restituirile | PARTIAL-AUTO | PAY |
| AD05.208 | Jurnalul modificărilor administrative | PARTIAL-AUTO | LOG |
| AD05.209 | Trasabilitatea completă de la precomandă la recepție | PARTIAL-AUTO | SUPPLY, ORD, TRACE |
| AD05.210 | Exportul dosarului complet al comenzii | PARTIAL-AUTO | DOC |
