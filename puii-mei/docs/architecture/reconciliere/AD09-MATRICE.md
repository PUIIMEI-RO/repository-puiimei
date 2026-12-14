# AD09 — matricea de reconciliere (Admin, pre-clasificare 14.12.2026)

Generat de `scripts/docs/reconciliere.mjs` din `../admin-inventory/AD09.md` (536 funcționalități, text original). Suprafața evaluată: **Admin** — contează doar componentele disponibile acestui rol. Codurile din coloana „Componente” sunt în `CATALOG.md`. `PARTIAL-AUTO` = o componentă atinge funcționalitatea, nu că o acoperă integral.

| Status | Număr |
|---|---:|
| PARTIAL-AUTO (atinsă în cod) | 358 (67%) |
| MISSING-AUTO | 178 |
| MISSING (confirmat) | 0 |
| **Total** | **536** |

## Funcționalități

| ID | Funcționalitate | Status | Componente / motiv |
|---|---|---|---|
| AD09.001 | Situația centralizată a aprovizionării | PARTIAL-AUTO | SUPPLY |
| AD09.002 | Harta gospodăriilor care necesită aprovizionare | PARTIAL-AUTO | GOSP, SUPPLY, MAP |
| AD09.003 | Harta furnizorilor existenți | PARTIAL-AUTO | SUPPLY, MAP |
| AD09.004 | Harta depozitelor temporare de furaje | PARTIAL-AUTO | FEED, DEPOT, MAP |
| AD09.005 | Necesarul total de pui de o zi | PARTIAL-AUTO | PUI |
| AD09.006 | Necesarul total de furaje | PARTIAL-AUTO | FEED |
| AD09.007 | Necesarul de materiale consumabile | PARTIAL-AUTO | STOCK |
| AD09.008 | Necesarul pe gospodărie | MISSING-AUTO | doar context: GOSP |
| AD09.009 | Necesarul pe țarc | PARTIAL-AUTO | TARC |
| AD09.010 | Necesarul pe teritoriu | MISSING-AUTO | doar context: TERR |
| AD09.011 | Necesarul pe ciclu de producție | MISSING-AUTO | doar context: LOT |
| AD09.012 | Aprovizionările planificate | PARTIAL-AUTO | SUPPLY |
| AD09.013 | Aprovizionările confirmate | PARTIAL-AUTO | SUPPLY |
| AD09.014 | Aprovizionările aflate în transport | PARTIAL-AUTO | SUPPLY, DELIV |
| AD09.015 | Aprovizionările recepționate | PARTIAL-AUTO | SUPPLY |
| AD09.016 | Aprovizionările restante | PARTIAL-AUTO | SUPPLY |
| AD09.017 | Aprovizionările cu neconformități | PARTIAL-AUTO | SUPPLY, INC |
| AD09.018 | Valoarea estimată a aprovizionărilor | PARTIAL-AUTO | SUPPLY |
| AD09.019 | Valoarea reală a aprovizionărilor | PARTIAL-AUTO | SUPPLY |
| AD09.020 | Calendarul central de aprovizionare | PARTIAL-AUTO | SUPPLY |
| AD09.021 | Alertele operaționale active | PARTIAL-AUTO | NOTIF |
| AD09.022 | Filtrarea informațiilor după teritoriu, gospodărie, lot și perioadă | PARTIAL-AUTO | GOSP, TERR, LOT, FILTER |
| AD09.023 | Registrul central al furnizorilor | PARTIAL-AUTO | SUPPLY |
| AD09.024 | Identificatorul unic al furnizorului | PARTIAL-AUTO | SUPPLY |
| AD09.025 | Profilul individual al furnizorului | PARTIAL-AUTO | SUPPLY |
| AD09.026 | Datele de identificare | MISSING-AUTO | – |
| AD09.027 | Datele de contact | MISSING-AUTO | – |
| AD09.028 | Localizarea punctelor de expediere | PARTIAL-AUTO | COLD |
| AD09.029 | Categoriile de resurse furnizate | MISSING-AUTO | – |
| AD09.030 | Catalogul produselor disponibile | MISSING-AUTO | – |
| AD09.031 | Contractele existente | PARTIAL-AUTO | CONTR |
| AD09.032 | Documentele și autorizările aplicabile | PARTIAL-AUTO | DOC |
| AD09.033 | Valabilitatea documentelor | PARTIAL-AUTO | DOC |
| AD09.034 | Statutul verificării documentelor | PARTIAL-AUTO | DOC |
| AD09.035 | Condițiile comerciale contractuale | PARTIAL-AUTO | CONTR |
| AD09.036 | Prețurile contractuale | PARTIAL-AUTO | CONTR, PRICE |
| AD09.037 | Istoricul prețurilor | PARTIAL-AUTO | PRICE |
| AD09.038 | Cantitățile disponibile comunicate | MISSING-AUTO | – |
| AD09.039 | Capacitatea de furnizare declarată | PARTIAL-AUTO | CAP |
| AD09.040 | Termenele de livrare | PARTIAL-AUTO | DELIV |
| AD09.041 | Condițiile de transport aplicabile | PARTIAL-AUTO | DELIV |
| AD09.042 | Performanța istorică a furnizorului | PARTIAL-AUTO | SUPPLY |
| AD09.043 | Incidentele asociate furnizorului | PARTIAL-AUTO | SUPPLY, INC |
| AD09.044 | Conturile bancare verificate prin AD06 | PARTIAL-AUTO | USER |
| AD09.045 | Statutul operațional al furnizorului | PARTIAL-AUTO | SUPPLY |
| AD09.046 | Suspendarea motivată conform procedurii | PARTIAL-AUTO | USER |
| AD09.047 | Reactivarea conform procedurii | MISSING-AUTO | – |
| AD09.048 | Dosarul complet al furnizorului | PARTIAL-AUTO | SUPPLY, DOC |
| AD09.049 | Calendarul ciclurilor de producție de 60 de zile | MISSING-AUTO | doar context: LOT |
| AD09.050 | Loturile programate pentru activare | MISSING-AUTO | doar context: LOT |
| AD09.051 | Țarcurile pregătite pentru activare | PARTIAL-AUTO | TARC |
| AD09.052 | Efectivul planificat per țarc | PARTIAL-AUTO | LOT, TARC |
| AD09.053 | Efectivul confirmat per țarc | PARTIAL-AUTO | LOT, TARC |
| AD09.054 | Tipul de exploatare sezonieră | MISSING-AUTO | – |
| AD09.055 | Schema de consum aprobată de Master | MISSING-AUTO | – |
| AD09.056 | Versiunea schemei aplicabile fiecărui lot | MISSING-AUTO | doar context: LOT |
| AD09.057 | Calculul necesarului per categorie de resursă | MISSING-AUTO | – |
| AD09.058 | Calculul necesarului per țarc | PARTIAL-AUTO | TARC |
| AD09.059 | Centralizarea necesarului per gospodărie | MISSING-AUTO | doar context: GOSP |
| AD09.060 | Centralizarea necesarului per teritoriu | MISSING-AUTO | doar context: TERR |
| AD09.061 | Centralizarea necesarului la nivelul rețelei | MISSING-AUTO | – |
| AD09.062 | Verificarea stocurilor existente eligibile | PARTIAL-AUTO | STOCK, GEO |
| AD09.063 | Identificarea diferențelor de aprovizionat | PARTIAL-AUTO | SUPPLY |
| AD09.064 | Verificarea disponibilității financiare prin AD06 | MISSING-AUTO | doar context: ECON |
| AD09.065 | Verificarea spațiului de depozitare disponibil | PARTIAL-AUTO | DEPOT |
| AD09.066 | Identificarea conflictelor de aprovizionare | PARTIAL-AUTO | SUPPLY |
| AD09.067 | Identificarea resurselor indisponibile | MISSING-AUTO | – |
| AD09.068 | Estimarea costului total | MISSING-AUTO | doar context: ECON |
| AD09.069 | Confirmarea planului operațional în limitele mandatului | PARTIAL-AUTO | CONTR |
| AD09.070 | Istoricul versiunilor planului de aprovizionare | PARTIAL-AUTO | SUPPLY |
| AD09.071 | Registrul comenzilor de pui de o zi | PARTIAL-AUTO | PUI |
| AD09.072 | Identificatorul unic al comenzii | MISSING-AUTO | – |
| AD09.073 | Furnizorul autorizat | PARTIAL-AUTO | SUPPLY, DOC |
| AD09.074 | Gospodăria beneficiară | MISSING-AUTO | doar context: GOSP |
| AD09.075 | Țarcul beneficiar | PARTIAL-AUTO | TARC |
| AD09.076 | Lotul de producție asociat | MISSING-AUTO | doar context: LOT |
| AD09.077 | Tipul de pui aprobat | MISSING-AUTO | – |
| AD09.078 | Numărul de pui comandat | MISSING-AUTO | doar context: ORD |
| AD09.079 | Numărul de pui confirmat de furnizor | PARTIAL-AUTO | SUPPLY |
| AD09.080 | Proveniența puilor | PARTIAL-AUTO | PUI, TRACE |
| AD09.081 | Documentele de proveniență | PARTIAL-AUTO | PUI, TRACE, DOC |
| AD09.082 | Documentele sanitar-veterinare aplicabile | PARTIAL-AUTO | VET, DOC |
| AD09.083 | Data programată pentru recepție | PARTIAL-AUTO | SUPPLY |
| AD09.084 | Condițiile de transport aplicabile | PARTIAL-AUTO | DELIV |
| AD09.085 | Verificarea pregătirii țarcului înainte de recepție | PARTIAL-AUTO | TARC, SUPPLY |
| AD09.086 | Confirmarea disponibilității furajelor înainte de activare | PARTIAL-AUTO | FEED |
| AD09.087 | Numărul efectiv de pui recepționat | MISSING-AUTO | doar context: LOT |
| AD09.088 | Diferențele dintre efectivul comandat și recepționat | MISSING-AUTO | doar context: LOT, ORD |
| AD09.089 | Puii neconformi identificați la recepție | PARTIAL-AUTO | SUPPLY, INC |
| AD09.090 | Mortalitatea constatată la recepție | PARTIAL-AUTO | MORT, SUPPLY |
| AD09.091 | Documentarea incidentelor de recepție | PARTIAL-AUTO | SUPPLY, INC, DOC |
| AD09.092 | Confirmarea recepției de către gospodar | PARTIAL-AUTO | GOSP, SUPPLY |
| AD09.093 | Verificarea recepției de către manager | PARTIAL-AUTO | MGR, SUPPLY |
| AD09.094 | Înregistrarea efectivului inițial real | MISSING-AUTO | doar context: LOT |
| AD09.095 | Actualizarea lotului prin AD04 | MISSING-AUTO | doar context: LOT |
| AD09.096 | Costul efectiv de achiziție | PARTIAL-AUTO | LOT, SUPPLY, ECON |
| AD09.097 | Reconcilierea documentelor cu AD06 | PARTIAL-AUTO | DOC |
| AD09.098 | Istoricul aprovizionării cu pui de o zi | PARTIAL-AUTO | PUI, SUPPLY |
| AD09.099 | Catalogul tipurilor de furaje aprobate de Master | PARTIAL-AUTO | FEED |
| AD09.100 | Caracteristicile fiecărui tip de furaj | PARTIAL-AUTO | FEED |
| AD09.101 | Etapele de furajare din schema aprobată | PARTIAL-AUTO | FEED |
| AD09.102 | Necesarul standard per pui pentru fiecare etapă | MISSING-AUTO | – |
| AD09.103 | Necesarul standard per pui pentru toate cele 60 de zile | MISSING-AUTO | – |
| AD09.104 | Efectivul confirmat utilizat în calcul | MISSING-AUTO | doar context: LOT |
| AD09.105 | Calculul cantității exacte per tip de furaj și per țarc | PARTIAL-AUTO | TARC, FEED |
| AD09.106 | Calculul cantității totale pentru întregul ciclu al țarcului | PARTIAL-AUTO | LOT, TARC |
| AD09.107 | Calculul necesarului total al gospodăriei | MISSING-AUTO | doar context: GOSP |
| AD09.108 | Centralizarea cantităților pentru achiziție | PARTIAL-AUTO | SUPPLY |
| AD09.109 | Identificarea stocurilor reziduale conforme și reutilizabile | PARTIAL-AUTO | STOCK |
| AD09.110 | Scăderea stocurilor reziduale alocate și validate | PARTIAL-AUTO | STOCK, ALLOC |
| AD09.111 | Prevenirea dublei alocări a furajelor | PARTIAL-AUTO | FEED, ALLOC |
| AD09.112 | Cantitatea netă care trebuie achiziționată | PARTIAL-AUTO | SUPPLY |
| AD09.113 | Diferența dintre cantitatea exact necesară și ambalajele comerciale disponibile | MISSING-AUTO | – |
| AD09.114 | Evidențierea distinctă a eventualelor cantități excedentare din ambalare | PARTIAL-AUTO | SLAUGHTER |
| AD09.115 | Calculul valorii necesarului de furaje | PARTIAL-AUTO | FEED |
| AD09.116 | Confirmarea disponibilității financiare | MISSING-AUTO | doar context: ECON |
| AD09.117 | Verificarea capacității depozitului gospodăriei | PARTIAL-AUTO | GOSP, CAP, DEPOT |
| AD09.118 | Confirmarea aprovizionării integrale per țarc | PARTIAL-AUTO | TARC, SUPPLY |
| AD09.119 | Blocarea activării în lipsa condițiilor aprobate de aprovizionare | PARTIAL-AUTO | SUPPLY |
| AD09.120 | Versiunea formulei de calcul | MISSING-AUTO | – |
| AD09.121 | Trasabilitatea tuturor calculelor | PARTIAL-AUTO | TRACE |
| AD09.122 | Istoricul necesarului calculat pentru fiecare lot | MISSING-AUTO | doar context: LOT |
| AD09.123 | Registrul central al comenzilor de furaje | PARTIAL-AUTO | FEED |
| AD09.124 | Identificatorul unic al comenzii | MISSING-AUTO | – |
| AD09.125 | Furnizorul desemnat | PARTIAL-AUTO | SUPPLY |
| AD09.126 | Gospodăriile beneficiare | MISSING-AUTO | doar context: GOSP |
| AD09.127 | Țarcurile beneficiare | PARTIAL-AUTO | TARC |
| AD09.128 | Loturile de producție asociate | MISSING-AUTO | doar context: LOT |
| AD09.129 | Tipurile de furaje comandate | PARTIAL-AUTO | FEED, ORD |
| AD09.130 | Cantitățile comandate per tip | MISSING-AUTO | doar context: ORD |
| AD09.131 | Repartizarea cantităților per țarc | PARTIAL-AUTO | TARC, ALLOC |
| AD09.132 | Prețul contractual per kilogram | PARTIAL-AUTO | CONTR, PRICE |
| AD09.133 | Valoarea totală a comenzii | MISSING-AUTO | – |
| AD09.134 | Data emiterii comenzii | MISSING-AUTO | – |
| AD09.135 | Data confirmării furnizorului | PARTIAL-AUTO | SUPPLY |
| AD09.136 | Termenul de livrare | PARTIAL-AUTO | DELIV |
| AD09.137 | Locul de recepție | PARTIAL-AUTO | SUPPLY |
| AD09.138 | Modalitatea de transport | PARTIAL-AUTO | DELIV |
| AD09.139 | Comenzile centralizate pentru mai multe gospodării | MISSING-AUTO | doar context: GOSP |
| AD09.140 | Verificarea disponibilității produselor | MISSING-AUTO | – |
| AD09.141 | Confirmarea comenzii conform mandatului existent | PARTIAL-AUTO | CONTR |
| AD09.142 | Solicitarea plății prin AD06 | PARTIAL-AUTO | PAY |
| AD09.143 | Confirmarea statutului plății | PARTIAL-AUTO | PAY |
| AD09.144 | Modificarea autorizată a comenzii | PARTIAL-AUTO | DOC |
| AD09.145 | Anularea motivată conform condițiilor contractuale | PARTIAL-AUTO | CANCEL, CONTR |
| AD09.146 | Identificarea comenzilor întârziate | MISSING-AUTO | – |
| AD09.147 | Documentele comerciale aferente | PARTIAL-AUTO | DOC |
| AD09.148 | Istoricul complet al comenzii | MISSING-AUTO | – |
| AD09.149 | Registrul depozitelor temporare de furaje | PARTIAL-AUTO | FEED, DEPOT |
| AD09.150 | Identificatorul unic al depozitului | PARTIAL-AUTO | DEPOT |
| AD09.151 | Operatorul depozitului | PARTIAL-AUTO | DEPOT |
| AD09.152 | Localizarea geografică | PARTIAL-AUTO | COLD, MAP, ANALYT |
| AD09.153 | Datele responsabilului | MISSING-AUTO | – |
| AD09.154 | Contractul de depozitare | PARTIAL-AUTO | DEPOT, CONTR |
| AD09.155 | Documentele și condițiile aplicabile | PARTIAL-AUTO | DOC |
| AD09.156 | Valabilitatea documentelor | PARTIAL-AUTO | DOC |
| AD09.157 | Capacitatea totală de depozitare | PARTIAL-AUTO | CAP, DEPOT |
| AD09.158 | Capacitatea rezervată | PARTIAL-AUTO | CAP |
| AD09.159 | Capacitatea ocupată | PARTIAL-AUTO | CAP |
| AD09.160 | Capacitatea disponibilă | PARTIAL-AUTO | CAP |
| AD09.161 | Condițiile de păstrare aprobate | MISSING-AUTO | – |
| AD09.162 | Intervalele de recepție și expediere | PARTIAL-AUTO | SUPPLY |
| AD09.163 | Cantitățile de furaje programate pentru recepție | PARTIAL-AUTO | FEED, SUPPLY |
| AD09.164 | Cantitățile recepționate | MISSING-AUTO | – |
| AD09.165 | Inventarul furajelor existente | PARTIAL-AUTO | FEED |
| AD09.166 | Identificarea loturilor furnizorului | PARTIAL-AUTO | LOT, SUPPLY |
| AD09.167 | Identificarea termenelor de utilizare | MISSING-AUTO | – |
| AD09.168 | Identificarea proprietarului cantităților depozitate | PARTIAL-AUTO | DEPOT |
| AD09.169 | Cantitățile rezervate fiecărei gospodării | MISSING-AUTO | doar context: GOSP |
| AD09.170 | Cantitățile rezervate fiecărui țarc | PARTIAL-AUTO | TARC |
| AD09.171 | Prevenirea alocării duplicate | PARTIAL-AUTO | ALLOC |
| AD09.172 | Confirmarea intrărilor | MISSING-AUTO | – |
| AD09.173 | Confirmarea ieșirilor | MISSING-AUTO | – |
| AD09.174 | Calendarul redistribuirii către gospodării | MISSING-AUTO | doar context: GOSP |
| AD09.175 | Verificarea condițiilor de depozitare | PARTIAL-AUTO | DEPOT |
| AD09.176 | Identificarea furajelor deteriorate sau restricționate | PARTIAL-AUTO | FEED |
| AD09.177 | Reconcilierea inventarului fizic cu evidența digitală | MISSING-AUTO | – |
| AD09.178 | Costul contractual de depozitare | PARTIAL-AUTO | DEPOT, CONTR, ECON |
| AD09.179 | Alocarea costurilor conform schemei existente | PARTIAL-AUTO | ALLOC, ECON |
| AD09.180 | Incidentele de depozitare | PARTIAL-AUTO | DEPOT, INC |
| AD09.181 | Restricționarea utilizării depozitului neconform | PARTIAL-AUTO | DEPOT, INC |
| AD09.182 | Interzicerea utilizării depozitului pentru carnea destinată clienților | PARTIAL-AUTO | DEPOT, ORD |
| AD09.183 | Dosarul complet al depozitului | PARTIAL-AUTO | DEPOT, DOC |
| AD09.184 | Registrul transporturilor de aprovizionare | PARTIAL-AUTO | SUPPLY, DELIV |
| AD09.185 | Identificatorul transportului | PARTIAL-AUTO | DELIV |
| AD09.186 | Punctul de expediere | MISSING-AUTO | – |
| AD09.187 | Gospodăriile destinatare | MISSING-AUTO | doar context: GOSP |
| AD09.188 | Transportul direct de la furnizor la gospodărie | PARTIAL-AUTO | GOSP, SUPPLY, DELIV |
| AD09.189 | Transportul furajelor prin depozit temporar | PARTIAL-AUTO | FEED, DEPOT, DELIV |
| AD09.190 | Transportul centralizat pentru mai multe gospodării | PARTIAL-AUTO | GOSP, DELIV |
| AD09.191 | Ruta planificată | MISSING-AUTO | – |
| AD09.192 | Ordinea opririlor | MISSING-AUTO | – |
| AD09.193 | Transportatorul desemnat | PARTIAL-AUTO | DELIV |
| AD09.194 | Vehiculul desemnat | MISSING-AUTO | – |
| AD09.195 | Capacitatea vehiculului | PARTIAL-AUTO | CAP |
| AD09.196 | Verificarea condițiilor aplicabile transportului resurselor | PARTIAL-AUTO | DELIV |
| AD09.197 | Tipurile de resurse transportate | PARTIAL-AUTO | DELIV |
| AD09.198 | Cantitățile totale transportate | PARTIAL-AUTO | DELIV |
| AD09.199 | Cantitățile destinate fiecărei gospodării | MISSING-AUTO | doar context: GOSP |
| AD09.200 | Repartizarea cantităților pe țarcuri | PARTIAL-AUTO | TARC, ALLOC |
| AD09.201 | Documentele de transport | PARTIAL-AUTO | DELIV, DOC |
| AD09.202 | Confirmarea încărcării | MISSING-AUTO | – |
| AD09.203 | Confirmarea plecării | MISSING-AUTO | – |
| AD09.204 | Statutul transportului | PARTIAL-AUTO | DELIV |
| AD09.205 | Confirmarea sosirii | MISSING-AUTO | – |
| AD09.206 | Identificarea întârzierilor | MISSING-AUTO | – |
| AD09.207 | Incidentele din timpul transportului | PARTIAL-AUTO | DELIV, INC |
| AD09.208 | Confirmarea predării resurselor | PARTIAL-AUTO | DELIV |
| AD09.209 | Costul estimat al transportului | PARTIAL-AUTO | ECON, DELIV |
| AD09.210 | Costul real al transportului | PARTIAL-AUTO | ECON, DELIV |
| AD09.211 | Repartizarea costurilor conform formulei aprobate | PARTIAL-AUTO | ALLOC, ECON |
| AD09.212 | Reconcilierea financiară prin AD06 | MISSING-AUTO | doar context: ECON |
| AD09.213 | Istoricul transporturilor | PARTIAL-AUTO | DELIV |
| AD09.214 | Registrul recepțiilor de furaje | PARTIAL-AUTO | FEED |
| AD09.215 | Identificatorul unic al recepției | PARTIAL-AUTO | SUPPLY |
| AD09.216 | Comanda de aprovizionare asociată | PARTIAL-AUTO | SUPPLY, ORD |
| AD09.217 | Furnizorul de proveniență | PARTIAL-AUTO | PUI, SUPPLY, TRACE |
| AD09.218 | Transportul asociat | PARTIAL-AUTO | DELIV |
| AD09.219 | Gospodăria beneficiară | MISSING-AUTO | doar context: GOSP |
| AD09.220 | Țarcurile beneficiare | PARTIAL-AUTO | TARC |
| AD09.221 | Tipul de furaj recepționat | PARTIAL-AUTO | FEED |
| AD09.222 | Identificatorul lotului de fabricație | MISSING-AUTO | doar context: LOT |
| AD09.223 | Data de fabricație disponibilă | MISSING-AUTO | – |
| AD09.224 | Termenul de utilizare | MISSING-AUTO | – |
| AD09.225 | Documentele de conformitate | PARTIAL-AUTO | DOC |
| AD09.226 | Cantitatea comandată | MISSING-AUTO | doar context: ORD |
| AD09.227 | Cantitatea efectiv prezentată | MISSING-AUTO | doar context: LOT |
| AD09.228 | Cantitatea verificată prin cântărire | PARTIAL-AUTO | WEIGH |
| AD09.229 | Cantitatea acceptată | MISSING-AUTO | – |
| AD09.230 | Cantitatea respinsă | MISSING-AUTO | – |
| AD09.231 | Diferențele cantitative | MISSING-AUTO | – |
| AD09.232 | Verificarea integrității ambalajelor | MISSING-AUTO | – |
| AD09.233 | Verificarea stării vizibile a furajelor | PARTIAL-AUTO | FEED |
| AD09.234 | Dovezile fotografice ale recepției | PARTIAL-AUTO | LOG, SUPPLY, ANALYT |
| AD09.235 | Documentarea cântăririi | PARTIAL-AUTO | WEIGH, DOC |
| AD09.236 | Data și ora recepției | PARTIAL-AUTO | SUPPLY |
| AD09.237 | Localizarea evenimentului autorizat | PARTIAL-AUTO | COLD, DOC |
| AD09.238 | Confirmarea gospodarului | MISSING-AUTO | doar context: GOSP |
| AD09.239 | Confirmarea managerului conform procedurii | MISSING-AUTO | doar context: MGR |
| AD09.240 | Înregistrarea neconformităților | PARTIAL-AUTO | INC |
| AD09.241 | Alocarea cantităților acceptate fiecărui țarc | PARTIAL-AUTO | TARC, ALLOC |
| AD09.242 | Actualizarea inventarului digital | MISSING-AUTO | – |
| AD09.243 | Confirmarea acoperirii integrale a necesarului fiecărui țarc | PARTIAL-AUTO | TARC |
| AD09.244 | Reconcilierea recepției cu factura | PARTIAL-AUTO | SUPPLY, FEE, DELIV |
| AD09.245 | Dosarul complet al recepției | PARTIAL-AUTO | SUPPLY, DOC |
| AD09.246 | Registrul spațiilor proprii de depozitare a furajelor | PARTIAL-AUTO | FEED, DEPOT |
| AD09.247 | Identificatorul spațiului | MISSING-AUTO | – |
| AD09.248 | Gospodăria de apartenență | MISSING-AUTO | doar context: GOSP |
| AD09.249 | Localizarea pe planul gospodăriei | PARTIAL-AUTO | GOSP, COLD |
| AD09.250 | Suprafața verificată | PARTIAL-AUTO | LAND |
| AD09.251 | Capacitatea aprobată de depozitare | PARTIAL-AUTO | CAP, DEPOT |
| AD09.252 | Capacitatea ocupată | PARTIAL-AUTO | CAP |
| AD09.253 | Capacitatea disponibilă | PARTIAL-AUTO | CAP |
| AD09.254 | Verificarea includerii spațiului în investiția inițială prin AD07 | PARTIAL-AUTO | INV |
| AD09.255 | Dotările existente | MISSING-AUTO | – |
| AD09.256 | Condițiile de păstrare aprobate | MISSING-AUTO | – |
| AD09.257 | Documentația fotografică | PARTIAL-AUTO | LOG, DOC, ANALYT |
| AD09.258 | Separarea fizică sau identificabilă a furajelor atribuite țarcurilor | PARTIAL-AUTO | TARC, FEED |
| AD09.259 | Identificarea loturilor depozitate | PARTIAL-AUTO | LOT, DEPOT |
| AD09.260 | Identificarea furajelor aflate în utilizare | PARTIAL-AUTO | FEED |
| AD09.261 | Verificarea condițiilor înainte de aprovizionare | PARTIAL-AUTO | SUPPLY |
| AD09.262 | Calendarul verificărilor în teren | MISSING-AUTO | – |
| AD09.263 | Rezultatele verificărilor | MISSING-AUTO | – |
| AD09.264 | Neconformitățile constatate | PARTIAL-AUTO | INC |
| AD09.265 | Sarcinile de remediere | PARTIAL-AUTO | TASK |
| AD09.266 | Restricțiile de utilizare | MISSING-AUTO | – |
| AD09.267 | Necesarul de mentenanță | PARTIAL-AUTO | EQUIP |
| AD09.268 | Confirmarea remedierii neconformităților | PARTIAL-AUTO | INC |
| AD09.269 | Istoricul spațiului de depozitare | PARTIAL-AUTO | DEPOT |
| AD09.270 | Registrul central al stocurilor de furaje | PARTIAL-AUTO | FEED, STOCK |
| AD09.271 | Stocul total la nivelul rețelei | PARTIAL-AUTO | STOCK |
| AD09.272 | Stocul pe teritoriu | PARTIAL-AUTO | TERR, STOCK |
| AD09.273 | Stocul pe gospodărie | PARTIAL-AUTO | GOSP, STOCK |
| AD09.274 | Stocul individual per țarc | PARTIAL-AUTO | TARC, STOCK |
| AD09.275 | Separarea stocurilor pe loturi de producție | PARTIAL-AUTO | LOT, STOCK |
| AD09.276 | Separarea stocurilor pe tipuri de furaje | PARTIAL-AUTO | FEED, STOCK |
| AD09.277 | Cantitatea inițială recepționată | MISSING-AUTO | – |
| AD09.278 | Cantitatea alocată | PARTIAL-AUTO | ALLOC |
| AD09.279 | Cantitatea disponibilă nealocată | PARTIAL-AUTO | ALLOC |
| AD09.280 | Cantitatea scoasă din depozit | PARTIAL-AUTO | DEPOT |
| AD09.281 | Cantitatea rămasă în depozit | PARTIAL-AUTO | DEPOT |
| AD09.282 | Cantitatea existentă în hrănitoare când este măsurabilă | PARTIAL-AUTO | FEED |
| AD09.283 | Cantitatea totală rămasă aferentă țarcului | PARTIAL-AUTO | TARC |
| AD09.284 | Cantitatea utilizată cumulativ | MISSING-AUTO | – |
| AD09.285 | Cantitatea aruncată sau pierdută | MISSING-AUTO | – |
| AD09.286 | Data ultimei actualizări | MISSING-AUTO | – |
| AD09.287 | Identificarea sursei fiecărei actualizări | MISSING-AUTO | – |
| AD09.288 | Mutările autorizate între spații de depozitare | PARTIAL-AUTO | DEPOT, DOC |
| AD09.289 | Realocările excepționale între țarcuri conform procedurii | PARTIAL-AUTO | TARC, ALLOC |
| AD09.290 | Prevenirea dublei contabilizări a cantităților | PARTIAL-AUTO | LEGAL |
| AD09.291 | Inventarierea fizică | MISSING-AUTO | – |
| AD09.292 | Diferențele dintre stocul fizic și cel digital | PARTIAL-AUTO | STOCK |
| AD09.293 | Corectarea documentată și autorizată | PARTIAL-AUTO | DOC |
| AD09.294 | Identificarea stocurilor restricționate | PARTIAL-AUTO | STOCK |
| AD09.295 | Identificarea stocurilor apropiate de termenul de utilizare | PARTIAL-AUTO | STOCK |
| AD09.296 | Identificarea furajelor reziduale după finalizarea ciclului | PARTIAL-AUTO | LOT, FEED |
| AD09.297 | Confirmarea eligibilității stocului rezidual pentru reutilizare | PARTIAL-AUTO | STOCK, GEO |
| AD09.298 | Istoricul mișcărilor de stoc | PARTIAL-AUTO | STOCK |
| AD09.299 | Exportul situației stocurilor | PARTIAL-AUTO | STOCK |
| AD09.300 | Cantitatea de furaj disponibilă la începutul zilei | PARTIAL-AUTO | FEED |
| AD09.301 | Cantitatea scoasă din saci prin cântărire | PARTIAL-AUTO | WEIGH |
| AD09.302 | Cantitatea introdusă în hrănitoare | PARTIAL-AUTO | FEED |
| AD09.303 | Cantitatea rămasă în sacii utilizați | MISSING-AUTO | – |
| AD09.304 | Cantitatea rămasă în hrănitoare când există măsurători | PARTIAL-AUTO | FEED |
| AD09.305 | Cantitatea aruncată la curățarea hrănitoarelor | PARTIAL-AUTO | FEED |
| AD09.306 | Cântărirea furajelor aruncate per țarc | PARTIAL-AUTO | TARC, WEIGH, FEED |
| AD09.307 | Separarea consumului estimat de pierderile măsurate | PARTIAL-AUTO | MORT |
| AD09.308 | Consumul zilnic calculat din mișcările de stoc | PARTIAL-AUTO | STOCK |
| AD09.309 | Consumul biologic estimat pe baza măsurătorilor disponibile | MISSING-AUTO | – |
| AD09.310 | Consumul cumulat al lotului | MISSING-AUTO | doar context: LOT |
| AD09.311 | Consumul raportat per pui | PARTIAL-AUTO | ANALYT |
| AD09.312 | Efectivul real utilizat pentru indicatorii de consum | PARTIAL-AUTO | LOT, ANALYT |
| AD09.313 | Necesarul standard aferent zilei curente | MISSING-AUTO | – |
| AD09.314 | Consumul standard cumulat până în ziua curentă | MISSING-AUTO | – |
| AD09.315 | Diferența dintre consumul real și cel standard | MISSING-AUTO | – |
| AD09.316 | Greutatea medie actualizată a puilor | PARTIAL-AUTO | WEIGH |
| AD09.317 | Biomasa estimată a lotului | PARTIAL-AUTO | LOT, WEIGH |
| AD09.318 | Câștigul estimat de greutate | PARTIAL-AUTO | WEIGH |
| AD09.319 | Randamentul furajării conform formulei Master | PARTIAL-AUTO | FEED |
| AD09.320 | Evoluția randamentului pe durata ciclului | MISSING-AUTO | doar context: LOT |
| AD09.321 | Prognoza stocului rămas la finalul celor 60 de zile | PARTIAL-AUTO | STOCK |
| AD09.322 | Identificarea riscului de epuizare înainte de finalul ciclului | MISSING-AUTO | doar context: LOT |
| AD09.323 | Identificarea consumurilor neobișnuite | MISSING-AUTO | – |
| AD09.324 | Identificarea pierderilor excesive | PARTIAL-AUTO | MORT |
| AD09.325 | Identificarea măsurătorilor lipsă | MISSING-AUTO | – |
| AD09.326 | Solicitarea verificărilor în teren | MISSING-AUTO | – |
| AD09.327 | Comparația consumurilor între țarcuri | PARTIAL-AUTO | TARC |
| AD09.328 | Comparația consumurilor între loturi | MISSING-AUTO | doar context: LOT |
| AD09.329 | Raportarea datelor istorice către Master pentru calibrarea referințelor | PARTIAL-AUTO | ANALYT |
| AD09.330 | Identificarea deficitului neprevăzut de furaje | PARTIAL-AUTO | FEED |
| AD09.331 | Determinarea cantității rămase necesare | MISSING-AUTO | – |
| AD09.332 | Identificarea cauzei deficitului | MISSING-AUTO | – |
| AD09.333 | Identificarea furajelor deteriorate | PARTIAL-AUTO | FEED |
| AD09.334 | Identificarea pierderilor accidentale | PARTIAL-AUTO | MORT |
| AD09.335 | Identificarea diferențelor de inventar | MISSING-AUTO | – |
| AD09.336 | Identificarea erorilor de aprovizionare | PARTIAL-AUTO | SUPPLY |
| AD09.337 | Solicitarea intervenției managerului local | PARTIAL-AUTO | MGR, INC |
| AD09.338 | Verificarea independentă conform procedurii | MISSING-AUTO | – |
| AD09.339 | Solicitarea aprovizionării suplimentare excepționale | PARTIAL-AUTO | SUPPLY |
| AD09.340 | Verificarea documentației justificative | PARTIAL-AUTO | DOC |
| AD09.341 | Aprobarea în limitele mandatului existent | PARTIAL-AUTO | CONTR, TASK |
| AD09.342 | Escaladarea către Master a excepțiilor care depășesc mandatul | PARTIAL-AUTO | CONTR, INC |
| AD09.343 | Recepția cantităților suplimentare | MISSING-AUTO | – |
| AD09.344 | Înregistrarea distinctă a costului suplimentar | MISSING-AUTO | doar context: ECON |
| AD09.345 | Reconcilierea cu necesarul inițial | MISSING-AUTO | – |
| AD09.346 | Analiza impactului economic asupra lotului | PARTIAL-AUTO | LOT, ECON, ANALYT |
| AD09.347 | Confirmarea remedierii deficitului | MISSING-AUTO | – |
| AD09.348 | Istoricul intervențiilor excepționale | PARTIAL-AUTO | INC |
| AD09.349 | Registrul central al materialelor consumabile | PARTIAL-AUTO | STOCK |
| AD09.350 | Catalogul aprobat de Master | MISSING-AUTO | – |
| AD09.351 | Necesarul de materiale pentru așternut | PARTIAL-AUTO | STOCK |
| AD09.352 | Necesarul de materiale pentru igienizare | MISSING-AUTO | – |
| AD09.353 | Necesarul de materiale de biosecuritate | PARTIAL-AUTO | VET |
| AD09.354 | Necesarul de materiale de ambalare | PARTIAL-AUTO | SLAUGHTER |
| AD09.355 | Necesarul de materiale pentru sacrificare | PARTIAL-AUTO | SLAUGHTER |
| AD09.356 | Necesarul celorlalte resurse din catalogul aprobat | MISSING-AUTO | – |
| AD09.357 | Necesarul per țarc | PARTIAL-AUTO | TARC |
| AD09.358 | Necesarul per gospodărie | MISSING-AUTO | doar context: GOSP |
| AD09.359 | Necesarul per lot | MISSING-AUTO | doar context: LOT |
| AD09.360 | Cantitățile disponibile | MISSING-AUTO | – |
| AD09.361 | Cantitățile rezervate | MISSING-AUTO | – |
| AD09.362 | Cantitățile comandate | MISSING-AUTO | doar context: ORD |
| AD09.363 | Cantitățile recepționate | MISSING-AUTO | – |
| AD09.364 | Cantitățile utilizate | MISSING-AUTO | – |
| AD09.365 | Cantitățile pierdute sau deteriorate | MISSING-AUTO | – |
| AD09.366 | Stocul real actualizat | PARTIAL-AUTO | STOCK |
| AD09.367 | Identificarea produselor apropiate de termenul de utilizare | MISSING-AUTO | – |
| AD09.368 | Identificarea deficitului de materiale | MISSING-AUTO | – |
| AD09.369 | Calendarul aprovizionării | PARTIAL-AUTO | SUPPLY |
| AD09.370 | Confirmarea recepțiilor | MISSING-AUTO | – |
| AD09.371 | Documentele justificative | PARTIAL-AUTO | DOC |
| AD09.372 | Costurile reale ale consumabilelor | PARTIAL-AUTO | STOCK, ECON |
| AD09.373 | Repartizarea costurilor între loturi | PARTIAL-AUTO | LOT, ALLOC, ECON |
| AD09.374 | Istoricul consumurilor | MISSING-AUTO | – |
| AD09.375 | Evidența consumului de apă unde există măsurători | MISSING-AUTO | – |
| AD09.376 | Evidența consumului de energie electrică | MISSING-AUTO | – |
| AD09.377 | Evidența consumului aferent încălzirii | MISSING-AUTO | – |
| AD09.378 | Identificarea sursei datelor de consum | MISSING-AUTO | – |
| AD09.379 | Separarea consumului măsurat de cel estimat | MISSING-AUTO | – |
| AD09.380 | Repartizarea consumului între țarcuri conform formulei aprobate | PARTIAL-AUTO | TARC, ALLOC |
| AD09.381 | Evidența necesarului de produse veterinare autorizate | PARTIAL-AUTO | VET, DOC |
| AD09.382 | Identificarea persoanei autorizate care stabilește necesarul | PARTIAL-AUTO | DOC |
| AD09.383 | Registrul produselor veterinare recepționate | PARTIAL-AUTO | VET |
| AD09.384 | Identificarea loturilor și termenelor de utilizare | MISSING-AUTO | doar context: LOT |
| AD09.385 | Documentele justificative aferente | PARTIAL-AUTO | DOC |
| AD09.386 | Condițiile de păstrare aplicabile | MISSING-AUTO | – |
| AD09.387 | Evidența produselor utilizate conform indicațiilor autorizate | PARTIAL-AUTO | DOC |
| AD09.388 | Identificarea produselor expirate sau restricționate | PARTIAL-AUTO | DOC |
| AD09.389 | Reconcilierea cu istoricul veterinar AD04 | PARTIAL-AUTO | VET |
| AD09.390 | Costurile utilităților asociate lotului | MISSING-AUTO | doar context: LOT, ECON |
| AD09.391 | Costurile produselor veterinare asociate lotului | PARTIAL-AUTO | LOT, ECON, VET |
| AD09.392 | Istoricul consumurilor și costurilor | MISSING-AUTO | doar context: ECON |
| AD09.393 | Identificarea furnizorului inițial al fiecărei resurse | PARTIAL-AUTO | SUPPLY |
| AD09.394 | Identificarea lotului de fabricație | MISSING-AUTO | doar context: LOT |
| AD09.395 | Identificarea comenzii de achiziție | PARTIAL-AUTO | SUPPLY |
| AD09.396 | Identificarea documentelor comerciale | PARTIAL-AUTO | DOC |
| AD09.397 | Identificarea documentelor de conformitate | PARTIAL-AUTO | DOC |
| AD09.398 | Identificarea transportului asociat | PARTIAL-AUTO | DELIV |
| AD09.399 | Identificarea depozitului temporar de furaje dacă a fost utilizat | PARTIAL-AUTO | FEED, DEPOT |
| AD09.400 | Identificarea gospodăriei beneficiare | MISSING-AUTO | doar context: GOSP |
| AD09.401 | Identificarea țarcurilor beneficiare | PARTIAL-AUTO | TARC |
| AD09.402 | Identificarea loturilor de pui asociate | MISSING-AUTO | doar context: LOT |
| AD09.403 | Cronologia transferurilor de resurse | MISSING-AUTO | – |
| AD09.404 | Data și ora fiecărei recepții | MISSING-AUTO | – |
| AD09.405 | Identificarea responsabililor transferurilor | MISSING-AUTO | – |
| AD09.406 | Cantitățile transferate la fiecare etapă | MISSING-AUTO | – |
| AD09.407 | Dovezile asociate transferurilor | MISSING-AUTO | – |
| AD09.408 | Identificarea întreruperilor de trasabilitate | PARTIAL-AUTO | TRACE |
| AD09.409 | Identificarea tuturor gospodăriilor care au primit un lot de furaje afectat | PARTIAL-AUTO | GOSP, LOT, FEED |
| AD09.410 | Identificarea tuturor țarcurilor care au utilizat lotul afectat | PARTIAL-AUTO | LOT, TARC |
| AD09.411 | Identificarea comenzilor clienților potențial asociate | MISSING-AUTO | doar context: ORD |
| AD09.412 | Marcarea pentru evaluare a resurselor afectate | MISSING-AUTO | – |
| AD09.413 | Blocarea utilizării resurselor restricționate | MISSING-AUTO | – |
| AD09.414 | Urmărirea deciziilor personalului competent | MISSING-AUTO | – |
| AD09.415 | Trasabilitatea inversă de la lotul de pui la resursele utilizate | PARTIAL-AUTO | LOT, TRACE |
| AD09.416 | Exportul dosarului de trasabilitate | PARTIAL-AUTO | TRACE, DOC |
| AD09.417 | Registrul incidentelor de aprovizionare | PARTIAL-AUTO | SUPPLY, INC |
| AD09.418 | Identificatorul unic al incidentului | PARTIAL-AUTO | INC |
| AD09.419 | Categoria incidentului conform procedurii | PARTIAL-AUTO | INC |
| AD09.420 | Furnizorul asociat | PARTIAL-AUTO | SUPPLY |
| AD09.421 | Resursele afectate | MISSING-AUTO | – |
| AD09.422 | Gospodăriile afectate | MISSING-AUTO | doar context: GOSP |
| AD09.423 | Țarcurile afectate | PARTIAL-AUTO | TARC |
| AD09.424 | Loturile afectate | MISSING-AUTO | doar context: LOT |
| AD09.425 | Întârzierile de furnizare | MISSING-AUTO | – |
| AD09.426 | Diferențele cantitative la recepție | PARTIAL-AUTO | SUPPLY |
| AD09.427 | Documentele lipsă sau incomplete | PARTIAL-AUTO | DOC |
| AD09.428 | Ambalajele deteriorate | MISSING-AUTO | – |
| AD09.429 | Furajele alterate sau suspecte | PARTIAL-AUTO | FEED |
| AD09.430 | Depozitarea neconformă | PARTIAL-AUTO | DEPOT, INC |
| AD09.431 | Transportul neconform | PARTIAL-AUTO | DELIV, INC |
| AD09.432 | Produsele expirate | PARTIAL-AUTO | DOC |
| AD09.433 | Erorile de alocare a resurselor | PARTIAL-AUTO | ALLOC |
| AD09.434 | Neconcordanțele de inventar | MISSING-AUTO | – |
| AD09.435 | Dovezile aferente incidentului | PARTIAL-AUTO | INC |
| AD09.436 | Responsabilul desemnat | MISSING-AUTO | – |
| AD09.437 | Măsurile operaționale autorizate | PARTIAL-AUTO | DOC |
| AD09.438 | Solicitarea furnizorului de clarificări | PARTIAL-AUTO | SUPPLY |
| AD09.439 | Înlocuirea produselor conform contractului | PARTIAL-AUTO | CONTR |
| AD09.440 | Returul autorizat al produselor | PARTIAL-AUTO | DOC |
| AD09.441 | Documentele de regularizare financiară | PARTIAL-AUTO | PAY, ECON, DOC |
| AD09.442 | Escaladarea incidentelor sanitar-veterinare | PARTIAL-AUTO | VET, INC |
| AD09.443 | Restricțiile operaționale aplicate | MISSING-AUTO | – |
| AD09.444 | Verificarea remedierii | MISSING-AUTO | – |
| AD09.445 | Confirmarea închiderii incidentului | PARTIAL-AUTO | INC |
| AD09.446 | Istoricul deciziilor și intervențiilor | PARTIAL-AUTO | INC |
| AD09.447 | Centralizarea costurilor de achiziție a puilor de o zi | PARTIAL-AUTO | SUPPLY, ECON |
| AD09.448 | Centralizarea costurilor de achiziție a furajelor | PARTIAL-AUTO | FEED, SUPPLY, ECON |
| AD09.449 | Centralizarea costurilor materialelor consumabile | PARTIAL-AUTO | STOCK, ECON |
| AD09.450 | Centralizarea costurilor de transport pentru aprovizionare | PARTIAL-AUTO | SUPPLY, ECON, DELIV |
| AD09.451 | Centralizarea costurilor depozitării temporare a furajelor | PARTIAL-AUTO | FEED, DEPOT, ECON |
| AD09.452 | Centralizarea costurilor utilităților | MISSING-AUTO | doar context: ECON |
| AD09.453 | Centralizarea costurilor produselor veterinare | PARTIAL-AUTO | ECON, VET |
| AD09.454 | Identificarea entității economice responsabile de fiecare cheltuială | MISSING-AUTO | doar context: ECON |
| AD09.455 | Identificarea documentelor justificative | PARTIAL-AUTO | DOC |
| AD09.456 | Reconcilierea comenzilor de achiziție cu recepțiile | PARTIAL-AUTO | SUPPLY |
| AD09.457 | Reconcilierea recepțiilor cu facturile | PARTIAL-AUTO | FEE |
| AD09.458 | Reconcilierea facturilor cu plățile prin AD06 | PARTIAL-AUTO | PAY, FEE |
| AD09.459 | Alocarea costurilor fiecărui țarc | PARTIAL-AUTO | TARC, ALLOC, ECON |
| AD09.460 | Alocarea costurilor fiecărui lot | PARTIAL-AUTO | LOT, ALLOC, ECON |
| AD09.461 | Repartizarea costurilor comune conform formulelor aprobate | PARTIAL-AUTO | TERR, ALLOC, ECON |
| AD09.462 | Prevenirea dublei alocări a costurilor | PARTIAL-AUTO | ALLOC, ECON |
| AD09.463 | Identificarea diferențelor între costurile estimate și reale | MISSING-AUTO | doar context: ECON |
| AD09.464 | Identificarea obligațiilor restante către furnizori | PARTIAL-AUTO | SUPPLY |
| AD09.465 | Evidențierea valorii stocului rezidual | PARTIAL-AUTO | STOCK |
| AD09.466 | Tratamentul economic al stocurilor reziduale conform schemei aprobate | PARTIAL-AUTO | STOCK, ECON, VET |
| AD09.467 | Costul resurselor per kilogram de carne eligibilă conform formulei aprobate | PARTIAL-AUTO | PRICE, ECON, GEO |
| AD09.468 | Raportul economic de aprovizionare per lot | PARTIAL-AUTO | LOT, SUPPLY, ECON, ANALYT |
| AD09.469 | Raportul economic de aprovizionare per gospodărie | PARTIAL-AUTO | GOSP, SUPPLY, ECON, ANALYT |
| AD09.470 | Reconcilierea cu registrul financiar central AD06 | MISSING-AUTO | doar context: ECON |
| AD09.471 | Verificarea tuturor recepțiilor aferente lotului | MISSING-AUTO | doar context: LOT |
| AD09.472 | Verificarea comenzilor de achiziție rămase deschise | PARTIAL-AUTO | SUPPLY |
| AD09.473 | Reconcilierea cantităților inițiale cu consumurile și stocurile finale | PARTIAL-AUTO | STOCK |
| AD09.474 | Reconcilierea pierderilor documentate | PARTIAL-AUTO | MORT, DOC |
| AD09.475 | Inventarierea furajelor rămase după ciclul de 60 de zile | PARTIAL-AUTO | LOT, FEED |
| AD09.476 | Identificarea cantităților eligibile pentru ciclul următor | PARTIAL-AUTO | LOT, GEO |
| AD09.477 | Identificarea cantităților care necesită evaluare | MISSING-AUTO | – |
| AD09.478 | Confirmarea destinației resurselor neeligibile | PARTIAL-AUTO | GEO |
| AD09.479 | Transferul contabilizat al stocului rezidual conform regulilor existente | PARTIAL-AUTO | STOCK, LEGAL |
| AD09.480 | Verificarea documentelor justificative restante | PARTIAL-AUTO | DOC |
| AD09.481 | Confirmarea închiderii operaționale | MISSING-AUTO | – |
| AD09.482 | Confirmarea închiderii financiare prin AD06 | MISSING-AUTO | doar context: ECON |
| AD09.483 | Arhivarea dosarului de aprovizionare | PARTIAL-AUTO | SUPPLY, DOC |
| AD09.484 | Pregătirea datelor pentru calculul necesarului ciclului următor | MISSING-AUTO | doar context: LOT |
| AD09.485 | Cantitatea totală de pui de o zi aprovizionată | PARTIAL-AUTO | PUI, SUPPLY |
| AD09.486 | Cantitatea totală de furaje achiziționată | PARTIAL-AUTO | FEED, SUPPLY |
| AD09.487 | Cantitatea totală de furaje utilizată | PARTIAL-AUTO | FEED |
| AD09.488 | Cantitatea totală de furaje pierdută | PARTIAL-AUTO | FEED |
| AD09.489 | Cantitatea totală de furaje rămasă | PARTIAL-AUTO | FEED |
| AD09.490 | Rata aprovizionărilor efectuate la termen | PARTIAL-AUTO | SUPPLY |
| AD09.491 | Rata aprovizionărilor integrale înaintea activării | PARTIAL-AUTO | SUPPLY |
| AD09.492 | Rata aprovizionărilor cu neconformități | PARTIAL-AUTO | SUPPLY, INC |
| AD09.493 | Rata pierderilor de furaje conform formulei aprobate | PARTIAL-AUTO | MORT, FEED |
| AD09.494 | Ponderea aprovizionărilor suplimentare excepționale | PARTIAL-AUTO | SUPPLY |
| AD09.495 | Costul mediu al puilor de o zi | MISSING-AUTO | doar context: ECON |
| AD09.496 | Costul mediu al furajelor per kilogram achiziționat | PARTIAL-AUTO | FEED, SUPPLY, PRICE, ECON |
| AD09.497 | Costul total al aprovizionării per lot | PARTIAL-AUTO | LOT, SUPPLY, ECON |
| AD09.498 | Costul aprovizionării per kilogram de carne conform formulei aprobate | PARTIAL-AUTO | SUPPLY, PRICE, ECON |
| AD09.499 | Consumurile medii per țarc | PARTIAL-AUTO | TARC |
| AD09.500 | Consumurile medii per pui | MISSING-AUTO | – |
| AD09.501 | Comparația exploatării de vară cu cea de iarnă | MISSING-AUTO | – |
| AD09.502 | Comparația consumurilor între gospodării | MISSING-AUTO | doar context: GOSP |
| AD09.503 | Comparația performanței furnizorilor | PARTIAL-AUTO | SUPPLY |
| AD09.504 | Comparația prețurilor istorice | PARTIAL-AUTO | PRICE |
| AD09.505 | Evoluția randamentului furajării | PARTIAL-AUTO | FEED |
| AD09.506 | Evoluția pierderilor de resurse | PARTIAL-AUTO | MORT |
| AD09.507 | Gradul de utilizare a depozitelor temporare de furaje | PARTIAL-AUTO | FEED, DEPOT |
| AD09.508 | Gradul de utilizare a spațiilor proprii de depozitare | PARTIAL-AUTO | DEPOT |
| AD09.509 | Prognoza necesarului pentru ciclurile următoare | MISSING-AUTO | doar context: LOT; există în alt panou: SIM |
| AD09.510 | Identificarea anomaliilor de aprovizionare | PARTIAL-AUTO | SUPPLY |
| AD09.511 | Identificarea necesarului de capacitate suplimentară de depozitare | PARTIAL-AUTO | CAP, DEPOT |
| AD09.512 | Furnizarea datelor către centrul de simulare Master | MISSING-AUTO | există în alt panou: SIM |
| AD09.513 | Registrul aprobărilor de aprovizionare | PARTIAL-AUTO | SUPPLY, TASK |
| AD09.514 | Registrul excepțiilor autorizate | PARTIAL-AUTO | DOC |
| AD09.515 | Jurnalul intervențiilor Adminului | PARTIAL-AUTO | LOG, INC |
| AD09.516 | Jurnalul acțiunilor managerilor | PARTIAL-AUTO | MGR, LOG |
| AD09.517 | Jurnalul confirmărilor gospodarilor | PARTIAL-AUTO | GOSP, LOG |
| AD09.518 | Jurnalul mișcărilor de stoc | PARTIAL-AUTO | LOG, STOCK |
| AD09.519 | Jurnalul modificărilor de alocare | PARTIAL-AUTO | LOG, ALLOC |
| AD09.520 | Jurnalul corecțiilor cantitative | PARTIAL-AUTO | LOG |
| AD09.521 | Jurnalul modificărilor documentelor | PARTIAL-AUTO | LOG, DOC |
| AD09.522 | Trasabilitatea versiunilor formulelor aprobate | PARTIAL-AUTO | TRACE |
| AD09.523 | Verificarea limitelor de autoritate ale Adminului | MISSING-AUTO | – |
| AD09.524 | Interzicerea modificării formulelor Master de către Admin | MISSING-AUTO | – |
| AD09.525 | Interzicerea adăugării categoriilor structurale noi de business de către Admin | MISSING-AUTO | – |
| AD09.526 | Verificarea drepturilor de acces prin VAMA | PARTIAL-AUTO | VAMA |
| AD09.527 | Controlul accesului la documentele comerciale sensibile | PARTIAL-AUTO | DOC |
| AD09.528 | Exportul dosarului furnizorului | PARTIAL-AUTO | SUPPLY, DOC |
| AD09.529 | Exportul dosarului comenzii de aprovizionare | PARTIAL-AUTO | SUPPLY, DOC |
| AD09.530 | Exportul dosarului recepției | PARTIAL-AUTO | SUPPLY, DOC |
| AD09.531 | Exportul inventarului depozitului temporar de furaje | PARTIAL-AUTO | FEED, DEPOT |
| AD09.532 | Exportul inventarului gospodăriei | MISSING-AUTO | doar context: GOSP |
| AD09.533 | Exportul registrului consumurilor per țarc | PARTIAL-AUTO | TARC |
| AD09.534 | Exportul dosarului de aprovizionare per lot | PARTIAL-AUTO | LOT, SUPPLY, DOC |
| AD09.535 | Exportul raportului financiar de aprovizionare | PARTIAL-AUTO | SUPPLY, ECON, ANALYT |
| AD09.536 | Exportul raportului consolidat al rețelei | PARTIAL-AUTO | ANALYT |
