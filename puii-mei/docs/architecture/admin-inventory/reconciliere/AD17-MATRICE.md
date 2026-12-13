# AD17 — matricea de reconciliere (pre-clasificare)

Generat de `scripts/docs/reconciliere-ad.mjs` din `../AD17.md` (1078 ID-uri, text original). Codurile din coloana „Componente” sunt definite în `CATALOG.md`. **Pre-clasificare**: `PARTIAL-AUTO` înseamnă că o componentă din cod atinge funcționalitatea, nu că o acoperă; `IMPLEMENTED` se acordă doar la verificarea manuală. Permisiunea pentru toate rândurile: rol `admin` (`requireUser`), fără capabilitate VAMA per funcție.

| Status | Număr |
|---|---:|
| PARTIAL-AUTO | 508 |
| MISSING-AUTO | 569 |
| MISSING (confirmat) | 1 |
| **Total** | **1078** |

## Acoperire pe secțiuni

| Secțiune | ID-uri | Atinse în cod |
|---|---:|---:|
| Panoul central de infrastructură | 24 | 20 (83%) |
| Registrul bunurilor fizice | 32 | 11 (34%) |
| Catalogul tehnic aprobat | 20 | 8 (40%) |
| Planul fizic al gospodăriei | 24 | 11 (46%) |
| Țarcuri mobile pentru exploatarea de vară | 26 | 9 (35%) |
| Infrastructura celor 14 poziții de rotație | 22 | 12 (55%) |
| Spații interioare și adăposturi | 27 | 9 (33%) |
| Depozitarea proprie a furajelor | 29 | 15 (52%) |
| Depozite temporare contractate exclusiv pentru furaje | 17 | 11 (65%) |
| Instalații de alimentare cu apă | 25 | 9 (36%) |
| Sisteme de adăpare | 18 | 5 (28%) |
| Sisteme de furajare | 20 | 10 (50%) |
| Instalații electrice | 22 | 10 (45%) |
| Sisteme de încălzire | 22 | 8 (36%) |
| Sisteme de ventilație și monitorizare a mediului | 21 | 10 (48%) |
| Echipamente de cântărire | 23 | 15 (65%) |
| Infrastructura de sacrificare în gospodărie | 23 | 14 (61%) |
| Echipamente de ambalare și pregătire pentru livrare | 17 | 10 (59%) |
| Vehicule și echipamente frigorifice | 20 | 10 (50%) |
| Echipamente de igienă și biosecuritate | 18 | 10 (56%) |
| Infrastructura digitală din gospodării | 20 | 13 (65%) |
| Recepția și introducerea bunurilor în inventar | 27 | 13 (48%) |
| Instalare și punere în funcțiune | 22 | 8 (36%) |
| Garanții și documentație tehnică | 24 | 14 (58%) |
| Verificări tehnice periodice | 25 | 6 (24%) |
| Mentenanță preventivă | 25 | 11 (44%) |
| Raportarea defecțiunilor | 25 | 5 (20%) |
| Evaluarea defecțiunilor și limitarea impactului | 22 | 5 (23%) |
| Intervenții corective și reparații | 30 | 13 (43%) |
| Furnizori de servicii tehnice | 22 | 16 (73%) |
| Piese de schimb și materiale de mentenanță | 26 | 9 (35%) |
| Mentenanță sezonieră | 20 | 8 (40%) |
| Mentenanță între ciclurile de producție | 21 | 11 (52%) |
| Transferul și realocarea bunurilor | 23 | 9 (39%) |
| Înlocuirea echipamentelor | 21 | 10 (48%) |
| Scoaterea din utilizare și arhivarea | 20 | 10 (50%) |
| Inventarierea fizică | 25 | 12 (48%) |
| Disponibilitatea tehnică și restricții operaționale | 22 | 6 (27%) |
| Costuri de infrastructură și mentenanță | 26 | 13 (50%) |
| Programare, sarcini și responsabilități | 22 | 9 (41%) |
| Alerte și notificări | 26 | 25 (96%) |
| Analiză de fiabilitate | 23 | 9 (39%) |
| Planificarea necesarului de infrastructură | 16 | 10 (63%) |
| Trasabilitatea bunurilor și intervențiilor | 22 | 9 (41%) |
| Asistent AI pentru infrastructură | 22 | 10 (45%) |
| Permisiuni și audit administrativ | 27 | 16 (59%) |
| Reconciliere și exporturi | 24 | 11 (46%) |

## ID-uri

| ID | Funcționalitate | Status | Componente / motiv |
|---|---|---|---|
| AD17.001 | Situația consolidată a infrastructurii | PARTIAL-AUTO | EQUIP |
| AD17.002 | Harta infrastructurii rețelei | PARTIAL-AUTO | EQUIP, GEO |
| AD17.003 | Numărul gospodăriilor cu infrastructură activă | PARTIAL-AUTO | GOSP, DELIV, EQUIP |
| AD17.004 | Numărul gospodăriilor în amenajare | MISSING-AUTO | doar context: GOSP |
| AD17.005 | Numărul țarcurilor existente | PARTIAL-AUTO | TARC |
| AD17.006 | Numărul spațiilor interioare | MISSING-AUTO | – |
| AD17.007 | Numărul depozitelor proprii de furaje | PARTIAL-AUTO | FEED, DEPOT |
| AD17.008 | Numărul depozitelor temporare de furaje contractate | PARTIAL-AUTO | CONTR, FEED, DEPOT |
| AD17.009 | Numărul echipamentelor inventariate | PARTIAL-AUTO | EQUIP |
| AD17.010 | Numărul echipamentelor funcționale | PARTIAL-AUTO | EQUIP |
| AD17.011 | Numărul echipamentelor restricționate | PARTIAL-AUTO | EQUIP |
| AD17.012 | Numărul echipamentelor indisponibile | PARTIAL-AUTO | EQUIP |
| AD17.013 | Numărul echipamentelor aflate în reparație | PARTIAL-AUTO | EQUIP |
| AD17.014 | Numărul echipamentelor în garanție | PARTIAL-AUTO | EQUIP |
| AD17.015 | Numărul defecțiunilor active | MISSING-AUTO | – |
| AD17.016 | Numărul defecțiunilor critice | MISSING-AUTO | – |
| AD17.017 | Numărul intervențiilor programate | PARTIAL-AUTO | INC |
| AD17.018 | Numărul intervențiilor restante | PARTIAL-AUTO | INC |
| AD17.019 | Calendarul central de mentenanță | PARTIAL-AUTO | EQUIP, TASK |
| AD17.020 | Valoarea infrastructurii inventariate | PARTIAL-AUTO | EQUIP |
| AD17.021 | Costurile cumulate de mentenanță | PARTIAL-AUTO | ECON, EQUIP |
| AD17.022 | Disponibilitatea tehnică a infrastructurii | PARTIAL-AUTO | EQUIP |
| AD17.023 | Alertele privind infrastructura | PARTIAL-AUTO | DELIV, EQUIP, NOTIF |
| AD17.024 | Filtrarea pe gospodării, teritorii și categorii | PARTIAL-AUTO | GOSP, GEO, FILTER |
| AD17.025 | Registrul central al bunurilor | PARTIAL-AUTO | EQUIP |
| AD17.026 | Identificatorul unic al bunului | MISSING-AUTO | – |
| AD17.027 | Denumirea bunului | MISSING-AUTO | – |
| AD17.028 | Categoria aprobată de Master | MISSING-AUTO | – |
| AD17.029 | Subcategoria aprobată | MISSING-AUTO | – |
| AD17.030 | Producătorul | MISSING-AUTO | – |
| AD17.031 | Modelul | MISSING-AUTO | – |
| AD17.032 | Seria de fabricație unde există | MISSING-AUTO | – |
| AD17.033 | Anul fabricației disponibil | MISSING-AUTO | – |
| AD17.034 | Caracteristicile tehnice | MISSING-AUTO | – |
| AD17.035 | Unitatea de măsură | MISSING-AUTO | – |
| AD17.036 | Cantitatea inventariată | MISSING-AUTO | – |
| AD17.037 | Gospodăria de apartenență | MISSING-AUTO | doar context: GOSP |
| AD17.038 | Țarcul asociat | PARTIAL-AUTO | TARC |
| AD17.039 | Spațiul de instalare | MISSING-AUTO | – |
| AD17.040 | Localizarea fizică | PARTIAL-AUTO | COLD |
| AD17.041 | Investiția de proveniență | PARTIAL-AUTO | INV |
| AD17.042 | Furnizorul bunului | PARTIAL-AUTO | FEED |
| AD17.043 | Data achiziției | PARTIAL-AUTO | FEED |
| AD17.044 | Data recepției | MISSING-AUTO | – |
| AD17.045 | Data instalării | MISSING-AUTO | – |
| AD17.046 | Data punerii în funcțiune | MISSING-AUTO | – |
| AD17.047 | Valoarea de achiziție | PARTIAL-AUTO | FEED |
| AD17.048 | Documentul de achiziție | PARTIAL-AUTO | FEED, DOC |
| AD17.049 | Titularul dreptului de proprietate | MISSING-AUTO | – |
| AD17.050 | Drepturile contractuale asupra bunului | PARTIAL-AUTO | CONTR |
| AD17.051 | Responsabilul operațional | MISSING-AUTO | – |
| AD17.052 | Statutul tehnic actual | MISSING-AUTO | – |
| AD17.053 | Statutul operațional actual | MISSING-AUTO | – |
| AD17.054 | Documentația fotografică | PARTIAL-AUTO | LOG, DOC, KPI |
| AD17.055 | Identificarea prin etichetă sau QR unde este implementată | PARTIAL-AUTO | QR |
| AD17.056 | Istoricul complet al bunului | MISSING-AUTO | – |
| AD17.057 | Registrul categoriilor de infrastructură | PARTIAL-AUTO | DELIV, EQUIP |
| AD17.058 | Registrul modelelor de echipamente aprobate | PARTIAL-AUTO | EQUIP |
| AD17.059 | Versiunea catalogului Master | MISSING-AUTO | – |
| AD17.060 | Specificațiile tehnice de referință | MISSING-AUTO | – |
| AD17.061 | Caracteristicile obligatorii | MISSING-AUTO | – |
| AD17.062 | Caracteristicile opționale aprobate | MISSING-AUTO | – |
| AD17.063 | Compatibilitatea dintre echipamente | PARTIAL-AUTO | EQUIP |
| AD17.064 | Condițiile de instalare | MISSING-AUTO | – |
| AD17.065 | Condițiile de utilizare | MISSING-AUTO | – |
| AD17.066 | Cerințele de mentenanță | PARTIAL-AUTO | EQUIP |
| AD17.067 | Durata estimată de utilizare disponibilă | MISSING-AUTO | – |
| AD17.068 | Consumurile tehnice de referință | MISSING-AUTO | – |
| AD17.069 | Documentația producătorului | PARTIAL-AUTO | DOC |
| AD17.070 | Furnizorii produsului | PARTIAL-AUTO | FEED |
| AD17.071 | Alternativele deja aprobate | MISSING-AUTO | – |
| AD17.072 | Verificarea încadrării echipamentului în catalog | PARTIAL-AUTO | EQUIP |
| AD17.073 | Identificarea echipamentelor neconforme catalogului | PARTIAL-AUTO | EQUIP, INC |
| AD17.074 | Solicitarea aprobării unei alternative către Master | MISSING-AUTO | – |
| AD17.075 | Istoricul versiunilor catalogului | MISSING-AUTO | – |
| AD17.076 | Interzicerea extinderii autonome a catalogului de către Admin | MISSING-AUTO | – |
| AD17.077 | Identificatorul planului gospodăriei | MISSING-AUTO | doar context: GOSP |
| AD17.078 | Coordonatele geografice confirmate | PARTIAL-AUTO | GEO, KPI |
| AD17.079 | Conturul proprietății utilizabile | MISSING-AUTO | – |
| AD17.080 | Planul topografic verificat | MISSING-AUTO | doar context: KPI |
| AD17.081 | Documentele DXF existente | PARTIAL-AUTO | DOC |
| AD17.082 | Versiunea planului topografic | MISSING-AUTO | doar context: KPI |
| AD17.083 | Suprafețele măsurate | MISSING-AUTO | – |
| AD17.084 | Suprafețele disponibile pentru producție | MISSING-AUTO | – |
| AD17.085 | Suprafețele ocupate | MISSING-AUTO | – |
| AD17.086 | Pozițiile adăposturilor | PARTIAL-AUTO | TARC, EQUIP |
| AD17.087 | Pozițiile spațiilor interioare | PARTIAL-AUTO | TARC |
| AD17.088 | Pozițiile țarcurilor | PARTIAL-AUTO | TARC |
| AD17.089 | Pozițiile depozitelor proprii de furaje | PARTIAL-AUTO | TARC, FEED, DEPOT |
| AD17.090 | Pozițiile instalațiilor de apă | PARTIAL-AUTO | TARC, EQUIP |
| AD17.091 | Pozițiile instalațiilor electrice | PARTIAL-AUTO | TARC, EQUIP |
| AD17.092 | Pozițiile spațiilor de sacrificare | PARTIAL-AUTO | TARC, SLAUGHTER |
| AD17.093 | Căile de acces | MISSING-AUTO | – |
| AD17.094 | Zonele de predare către curier | PARTIAL-AUTO | DELIV |
| AD17.095 | Zonele cu restricții de utilizare | MISSING-AUTO | – |
| AD17.096 | Verificarea concordanței planului cu situația reală | MISSING-AUTO | – |
| AD17.097 | Documentarea modificărilor fizice | PARTIAL-AUTO | DOC |
| AD17.098 | Verificarea modificărilor în teren | MISSING-AUTO | – |
| AD17.099 | Istoricul versiunilor planului | MISSING-AUTO | – |
| AD17.100 | Exportul planului autorizat | MISSING-AUTO | – |
| AD17.101 | Registrul țarcurilor mobile | PARTIAL-AUTO | TARC |
| AD17.102 | Identificatorul fiecărui țarc | PARTIAL-AUTO | TARC |
| AD17.103 | Dimensiunile verificate | MISSING-AUTO | – |
| AD17.104 | Suprafața utilă efectivă | PARTIAL-AUTO | TARC |
| AD17.105 | Capacitatea maximă aprobată | PARTIAL-AUTO | CAP |
| AD17.106 | Tipul structurii constructive | MISSING-AUTO | – |
| AD17.107 | Materialele structurii | MISSING-AUTO | – |
| AD17.108 | Caracteristicile acoperișului | MISSING-AUTO | – |
| AD17.109 | Caracteristicile elementelor de protecție | MISSING-AUTO | – |
| AD17.110 | Sistemul de deplasare | MISSING-AUTO | – |
| AD17.111 | Starea roților | MISSING-AUTO | – |
| AD17.112 | Starea structurii portante | MISSING-AUTO | – |
| AD17.113 | Starea elementelor de închidere | MISSING-AUTO | – |
| AD17.114 | Starea sistemelor de protecție | MISSING-AUTO | – |
| AD17.115 | Starea elementelor de fixare | MISSING-AUTO | – |
| AD17.116 | Starea echipamentelor de adăpare | PARTIAL-AUTO | EQUIP |
| AD17.117 | Starea echipamentelor de furajare | PARTIAL-AUTO | FEED, EQUIP |
| AD17.118 | Identificarea problemelor constructive | MISSING-AUTO | – |
| AD17.119 | Identificarea deteriorărilor | MISSING-AUTO | – |
| AD17.120 | Verificarea mobilității țarcului | PARTIAL-AUTO | TARC |
| AD17.121 | Verificarea pregătirii pentru exploatare | MISSING-AUTO | – |
| AD17.122 | Documentarea fotografică | PARTIAL-AUTO | LOG, DOC, KPI |
| AD17.123 | Calendarul verificărilor periodice | MISSING-AUTO | doar context: TASK |
| AD17.124 | Istoricul defecțiunilor | MISSING-AUTO | – |
| AD17.125 | Istoricul reparațiilor | PARTIAL-AUTO | EQUIP |
| AD17.126 | Confirmarea disponibilității tehnice | MISSING-AUTO | – |
| AD17.127 | Planul celor 14 poziții aprobate | PARTIAL-AUTO | TARC |
| AD17.128 | Identificatorul fiecărei poziții | PARTIAL-AUTO | TARC |
| AD17.129 | Coordonatele fiecărei poziții | PARTIAL-AUTO | TARC |
| AD17.130 | Suprafața fiecărei poziții | PARTIAL-AUTO | TARC |
| AD17.131 | Dimensiunile măsurate | MISSING-AUTO | – |
| AD17.132 | Succesiunea aprobată a pozițiilor | PARTIAL-AUTO | TARC |
| AD17.133 | Traseul de deplasare între poziții | PARTIAL-AUTO | TARC, DELIV |
| AD17.134 | Poziția activă preluată din AD04 | MISSING-AUTO | – |
| AD17.135 | Starea fizică a fiecărei suprafețe | MISSING-AUTO | – |
| AD17.136 | Identificarea obstacolelor | MISSING-AUTO | – |
| AD17.137 | Identificarea suprafețelor degradate | MISSING-AUTO | – |
| AD17.138 | Identificarea zonelor inaccesibile | PARTIAL-AUTO | GEO |
| AD17.139 | Identificarea restricțiilor temporare | MISSING-AUTO | – |
| AD17.140 | Necesarul de întreținere a suprafețelor | MISSING-AUTO | – |
| AD17.141 | Programarea intervențiilor asupra terenului | PARTIAL-AUTO | INC, TASK |
| AD17.142 | Verificarea accesibilității traseului | PARTIAL-AUTO | DELIV |
| AD17.143 | Documentarea modificărilor fizice | PARTIAL-AUTO | DOC |
| AD17.144 | Verificarea refacerii suprafețelor | MISSING-AUTO | – |
| AD17.145 | Confirmarea disponibilității pozițiilor | PARTIAL-AUTO | TARC |
| AD17.146 | Verificarea revenirii pe poziția inițială conform programului | MISSING-AUTO | – |
| AD17.147 | Prevenirea utilizării pozițiilor restricționate | PARTIAL-AUTO | TARC |
| AD17.148 | Istoricul întreținerii suprafețelor | MISSING-AUTO | – |
| AD17.149 | Registrul spațiilor interioare | MISSING-AUTO | – |
| AD17.150 | Identificatorul spațiului | MISSING-AUTO | – |
| AD17.151 | Destinația operațională aprobată | MISSING-AUTO | – |
| AD17.152 | Suprafața utilă verificată | PARTIAL-AUTO | TARC |
| AD17.153 | Capacitatea maximă aprobată | PARTIAL-AUTO | CAP |
| AD17.154 | Capacitatea ocupată | PARTIAL-AUTO | CAP |
| AD17.155 | Capacitatea disponibilă | PARTIAL-AUTO | CAP |
| AD17.156 | Configurația interioară | MISSING-AUTO | – |
| AD17.157 | Starea pereților | MISSING-AUTO | – |
| AD17.158 | Starea pardoselilor | MISSING-AUTO | – |
| AD17.159 | Starea acoperișului | MISSING-AUTO | – |
| AD17.160 | Starea ușilor și ferestrelor | MISSING-AUTO | – |
| AD17.161 | Starea elementelor de izolare | MISSING-AUTO | – |
| AD17.162 | Sistemele de încălzire instalate | PARTIAL-AUTO | EQUIP |
| AD17.163 | Sistemele de ventilație instalate | PARTIAL-AUTO | EQUIP |
| AD17.164 | Sistemele de iluminare | MISSING-AUTO | – |
| AD17.165 | Instalațiile de adăpare | PARTIAL-AUTO | EQUIP |
| AD17.166 | Echipamentele de furajare | PARTIAL-AUTO | FEED, EQUIP |
| AD17.167 | Spațiul destinat așternutului | MISSING-AUTO | – |
| AD17.168 | Verificarea posibilității de igienizare | MISSING-AUTO | – |
| AD17.169 | Verificarea pregătirii pentru etapa inițială | MISSING-AUTO | – |
| AD17.170 | Verificarea pregătirii pentru exploatarea de iarnă | MISSING-AUTO | – |
| AD17.171 | Identificarea degradărilor structurale | MISSING-AUTO | – |
| AD17.172 | Identificarea defecțiunilor | MISSING-AUTO | – |
| AD17.173 | Necesarul de reparații | PARTIAL-AUTO | EQUIP |
| AD17.174 | Confirmarea disponibilității operaționale | MISSING-AUTO | – |
| AD17.175 | Istoricul verificărilor și amenajărilor | MISSING-AUTO | – |
| AD17.176 | Registrul spațiilor proprii de depozitare | PARTIAL-AUTO | DEPOT |
| AD17.177 | Identificatorul spațiului de depozitare | PARTIAL-AUTO | DEPOT |
| AD17.178 | Gospodăria beneficiară | MISSING-AUTO | doar context: GOSP |
| AD17.179 | Verificarea includerii în investiția inițială | PARTIAL-AUTO | INV |
| AD17.180 | Suprafața utilă verificată | PARTIAL-AUTO | TARC |
| AD17.181 | Capacitatea maximă aprobată de depozitare | PARTIAL-AUTO | CAP, DEPOT |
| AD17.182 | Capacitatea ocupată preluată din AD09 | PARTIAL-AUTO | CAP |
| AD17.183 | Capacitatea disponibilă | PARTIAL-AUTO | CAP |
| AD17.184 | Necesarul integral de furaje al țarcurilor active | PARTIAL-AUTO | TARC, FEED |
| AD17.185 | Necesarul calculat pentru întregul ciclu de 60 de zile | MISSING-AUTO | doar context: LOT |
| AD17.186 | Verificarea dimensionării spațiului | MISSING-AUTO | – |
| AD17.187 | Verificarea posibilității separării furajelor per țarc | PARTIAL-AUTO | TARC, FEED |
| AD17.188 | Inventarul echipamentelor de depozitare | PARTIAL-AUTO | DEPOT, EQUIP |
| AD17.189 | Starea elementelor constructive | MISSING-AUTO | – |
| AD17.190 | Starea pardoselii | MISSING-AUTO | – |
| AD17.191 | Starea acoperișului | MISSING-AUTO | – |
| AD17.192 | Starea mijloacelor de protecție împotriva umezelii | MISSING-AUTO | – |
| AD17.193 | Starea sistemelor de ventilație unde sunt prevăzute | MISSING-AUTO | – |
| AD17.194 | Starea elementelor de protecție împotriva dăunătorilor | MISSING-AUTO | – |
| AD17.195 | Starea sistemelor de închidere | MISSING-AUTO | – |
| AD17.196 | Verificarea condițiilor aprobate de păstrare | MISSING-AUTO | – |
| AD17.197 | Identificarea infiltrațiilor | PARTIAL-AUTO | FILTER |
| AD17.198 | Identificarea degradărilor | MISSING-AUTO | – |
| AD17.199 | Identificarea riscurilor de contaminare | MISSING-AUTO | – |
| AD17.200 | Programarea mentenanței | PARTIAL-AUTO | EQUIP, TASK |
| AD17.201 | Confirmarea remedierii neconformităților | PARTIAL-AUTO | INC |
| AD17.202 | Blocarea utilizării spațiului restricționat | MISSING-AUTO | – |
| AD17.203 | Reconcilierea capacității cu AD09 | PARTIAL-AUTO | CAP |
| AD17.204 | Istoricul depozitului propriu | PARTIAL-AUTO | DEPOT |
| AD17.205 | Registrul de referință AD09 al depozitelor temporare | PARTIAL-AUTO | DEPOT |
| AD17.206 | Identificarea operatorului depozitului | PARTIAL-AUTO | DEPOT |
| AD17.207 | Identificarea responsabilității contractuale pentru mentenanță | PARTIAL-AUTO | CONTR, EQUIP |
| AD17.208 | Capacitatea contractuală disponibilă | PARTIAL-AUTO | CAP, CONTR |
| AD17.209 | Inventarul echipamentelor relevante comunicat de operator | PARTIAL-AUTO | EQUIP |
| AD17.210 | Documentele tehnice disponibile | PARTIAL-AUTO | DOC |
| AD17.211 | Statutul verificărilor efectuate | MISSING-AUTO | – |
| AD17.212 | Statutul conformității operaționale | MISSING-AUTO | – |
| AD17.213 | Defecțiunile raportate de operator | MISSING-AUTO | doar context: KPI |
| AD17.214 | Incidentele care afectează disponibilitatea | PARTIAL-AUTO | INC |
| AD17.215 | Solicitarea remedierii conform contractului | PARTIAL-AUTO | CONTR |
| AD17.216 | Confirmarea remedierii de către persoana competentă | MISSING-AUTO | – |
| AD17.217 | Restricționarea utilizării depozitului neconform | PARTIAL-AUTO | DEPOT, INC |
| AD17.218 | Identificarea necesarului de alternativă autorizată | MISSING-AUTO | – |
| AD17.219 | Reconcilierea informațiilor cu AD09 | MISSING-AUTO | – |
| AD17.220 | Interzicerea folosirii pentru depozitarea cărnii | PARTIAL-AUTO | DEPOT |
| AD17.221 | Istoricul incidentelor și verificărilor | PARTIAL-AUTO | INC |
| AD17.222 | Registrul surselor de apă | MISSING-AUTO | – |
| AD17.223 | Identificarea sursei gospodăriei | MISSING-AUTO | doar context: GOSP |
| AD17.224 | Documentele aplicabile sursei | PARTIAL-AUTO | DOC |
| AD17.225 | Inventarul instalațiilor de alimentare | PARTIAL-AUTO | EQUIP |
| AD17.226 | Inventarul rezervoarelor existente | MISSING-AUTO | – |
| AD17.227 | Capacitatea rezervoarelor | PARTIAL-AUTO | CAP |
| AD17.228 | Inventarul pompelor | MISSING-AUTO | – |
| AD17.229 | Inventarul conductelor | MISSING-AUTO | – |
| AD17.230 | Inventarul racordurilor | MISSING-AUTO | – |
| AD17.231 | Inventarul sistemelor de filtrare existente | PARTIAL-AUTO | FILTER |
| AD17.232 | Inventarul dispozitivelor de măsurare | PARTIAL-AUTO | USER |
| AD17.233 | Starea instalației de alimentare | PARTIAL-AUTO | EQUIP |
| AD17.234 | Starea pompelor | MISSING-AUTO | – |
| AD17.235 | Starea conductelor | MISSING-AUTO | – |
| AD17.236 | Starea rezervoarelor | MISSING-AUTO | – |
| AD17.237 | Identificarea pierderilor de apă | PARTIAL-AUTO | MORT |
| AD17.238 | Identificarea întreruperilor de alimentare | MISSING-AUTO | – |
| AD17.239 | Identificarea defecțiunilor | MISSING-AUTO | – |
| AD17.240 | Disponibilitatea sursei de rezervă dacă există | MISSING-AUTO | – |
| AD17.241 | Programarea verificărilor | MISSING-AUTO | doar context: TASK |
| AD17.242 | Programarea mentenanței | PARTIAL-AUTO | EQUIP, TASK |
| AD17.243 | Programarea operațiunilor autorizate de igienizare | MISSING-AUTO | doar context: TASK |
| AD17.244 | Asocierea rezultatelor de conformitate din AD10 | MISSING-AUTO | – |
| AD17.245 | Confirmarea remedierii defecțiunilor | MISSING-AUTO | – |
| AD17.246 | Istoricul instalației de apă | PARTIAL-AUTO | EQUIP |
| AD17.247 | Registrul echipamentelor de adăpare | PARTIAL-AUTO | EQUIP |
| AD17.248 | Identificatorul sistemului | MISSING-AUTO | – |
| AD17.249 | Țarcul deservit | PARTIAL-AUTO | TARC |
| AD17.250 | Modelul aprobat | MISSING-AUTO | – |
| AD17.251 | Capacitatea tehnică declarată | PARTIAL-AUTO | CAP |
| AD17.252 | Numărul punctelor de adăpare | MISSING-AUTO | – |
| AD17.253 | Verificarea dimensionării conform standardului aprobat | MISSING-AUTO | – |
| AD17.254 | Verificarea funcționării punctelor de adăpare | MISSING-AUTO | – |
| AD17.255 | Starea componentelor | MISSING-AUTO | – |
| AD17.256 | Identificarea scurgerilor | MISSING-AUTO | – |
| AD17.257 | Identificarea blocajelor | MISSING-AUTO | – |
| AD17.258 | Identificarea defecțiunilor de alimentare | MISSING-AUTO | – |
| AD17.259 | Înregistrarea activităților de curățare | MISSING-AUTO | – |
| AD17.260 | Programarea verificărilor periodice | MISSING-AUTO | doar context: TASK |
| AD17.261 | Necesarul de piese de schimb | MISSING-AUTO | – |
| AD17.262 | Solicitarea intervenției | PARTIAL-AUTO | INC |
| AD17.263 | Confirmarea restabilirii funcționării | MISSING-AUTO | – |
| AD17.264 | Istoricul mentenanței | PARTIAL-AUTO | EQUIP |
| AD17.265 | Registrul echipamentelor de furajare | PARTIAL-AUTO | FEED, EQUIP |
| AD17.266 | Identificatorul echipamentului | PARTIAL-AUTO | EQUIP |
| AD17.267 | Țarcul deservit | PARTIAL-AUTO | TARC |
| AD17.268 | Modelul aprobat | MISSING-AUTO | – |
| AD17.269 | Capacitatea declarată | PARTIAL-AUTO | CAP |
| AD17.270 | Numărul hrănitoarelor | PARTIAL-AUTO | FEED |
| AD17.271 | Verificarea dimensionării conform efectivului | MISSING-AUTO | – |
| AD17.272 | Starea hrănitoarelor | PARTIAL-AUTO | FEED |
| AD17.273 | Starea sistemelor de prindere | MISSING-AUTO | – |
| AD17.274 | Starea sistemelor de distribuție existente | PARTIAL-AUTO | DELIV |
| AD17.275 | Identificarea deteriorărilor | MISSING-AUTO | – |
| AD17.276 | Identificarea blocajelor | MISSING-AUTO | – |
| AD17.277 | Identificarea pierderilor generate de defecțiuni | PARTIAL-AUTO | MORT |
| AD17.278 | Înregistrarea verificărilor de igienă | MISSING-AUTO | – |
| AD17.279 | Programarea curățării conform procedurii | MISSING-AUTO | doar context: TASK |
| AD17.280 | Necesarul de piese de schimb | MISSING-AUTO | – |
| AD17.281 | Solicitarea înlocuirii | MISSING-AUTO | – |
| AD17.282 | Confirmarea disponibilității | MISSING-AUTO | – |
| AD17.283 | Corelarea incidentelor cu consumurile AD09 | PARTIAL-AUTO | INC |
| AD17.284 | Istoricul intervențiilor | PARTIAL-AUTO | INC |
| AD17.285 | Registrul instalațiilor electrice | PARTIAL-AUTO | EQUIP |
| AD17.286 | Identificarea sursei de alimentare | MISSING-AUTO | – |
| AD17.287 | Capacitatea electrică disponibilă documentată | PARTIAL-AUTO | CAP, DOC |
| AD17.288 | Inventarul tablourilor electrice | MISSING-AUTO | – |
| AD17.289 | Inventarul circuitelor relevante | MISSING-AUTO | – |
| AD17.290 | Inventarul protecțiilor electrice | MISSING-AUTO | – |
| AD17.291 | Inventarul prizelor și conexiunilor | MISSING-AUTO | – |
| AD17.292 | Inventarul echipamentelor de măsurare | PARTIAL-AUTO | EQUIP |
| AD17.293 | Inventarul surselor de rezervă existente | MISSING-AUTO | – |
| AD17.294 | Documentația tehnică disponibilă | PARTIAL-AUTO | DOC |
| AD17.295 | Documentele verificărilor efectuate de personal competent | PARTIAL-AUTO | DOC |
| AD17.296 | Starea instalației | PARTIAL-AUTO | EQUIP |
| AD17.297 | Identificarea întreruperilor | MISSING-AUTO | – |
| AD17.298 | Identificarea defecțiunilor | MISSING-AUTO | – |
| AD17.299 | Identificarea componentelor deteriorate | MISSING-AUTO | – |
| AD17.300 | Identificarea incidentelor de alimentare | PARTIAL-AUTO | INC |
| AD17.301 | Programarea verificărilor tehnice | MISSING-AUTO | doar context: TASK |
| AD17.302 | Solicitarea intervenției personalului calificat | PARTIAL-AUTO | INC |
| AD17.303 | Restricționarea utilizării echipamentelor declarate nesigure | PARTIAL-AUTO | EQUIP |
| AD17.304 | Confirmarea remedierii autorizate | MISSING-AUTO | – |
| AD17.305 | Reconcilierea datelor de consum cu AD09 | MISSING-AUTO | – |
| AD17.306 | Istoricul intervențiilor electrice | PARTIAL-AUTO | INC |
| AD17.307 | Registrul echipamentelor de încălzire | PARTIAL-AUTO | EQUIP |
| AD17.308 | Identificatorul fiecărui echipament | PARTIAL-AUTO | EQUIP |
| AD17.309 | Tipul de încălzire aprobat | MISSING-AUTO | – |
| AD17.310 | Spațiul deservit | MISSING-AUTO | – |
| AD17.311 | Puterea nominală declarată | MISSING-AUTO | – |
| AD17.312 | Sursa de energie | MISSING-AUTO | – |
| AD17.313 | Inventarul lămpilor utilizate în etapa inițială | MISSING-AUTO | – |
| AD17.314 | Inventarul sistemelor de control disponibile | PARTIAL-AUTO | USER |
| AD17.315 | Inventarul senzorilor asociați | MISSING-AUTO | – |
| AD17.316 | Starea sursei de încălzire | MISSING-AUTO | – |
| AD17.317 | Starea suporturilor și elementelor de fixare | MISSING-AUTO | – |
| AD17.318 | Starea componentelor de control | PARTIAL-AUTO | USER |
| AD17.319 | Starea sistemelor de protecție | MISSING-AUTO | – |
| AD17.320 | Verificarea funcționării înainte de populare | MISSING-AUTO | – |
| AD17.321 | Verificarea pregătirii pentru sezonul rece | MISSING-AUTO | – |
| AD17.322 | Identificarea defecțiunilor | MISSING-AUTO | – |
| AD17.323 | Identificarea indisponibilității încălzirii | MISSING-AUTO | – |
| AD17.324 | Identificarea echipamentelor potențial afectate | PARTIAL-AUTO | EQUIP |
| AD17.325 | Corelarea cu alertele de mediu AD10 | PARTIAL-AUTO | NOTIF |
| AD17.326 | Solicitarea intervenției autorizate | PARTIAL-AUTO | INC |
| AD17.327 | Confirmarea restabilirii funcționării | MISSING-AUTO | – |
| AD17.328 | Istoricul verificărilor și reparațiilor | PARTIAL-AUTO | EQUIP |
| AD17.329 | Registrul sistemelor de ventilație | MISSING-AUTO | – |
| AD17.330 | Inventarul ventilatoarelor existente | MISSING-AUTO | – |
| AD17.331 | Inventarul gurilor de ventilație | MISSING-AUTO | – |
| AD17.332 | Inventarul filtrelor existente | PARTIAL-AUTO | FILTER |
| AD17.333 | Inventarul senzorilor de temperatură | PARTIAL-AUTO | DELIV, COLD |
| AD17.334 | Inventarul senzorilor de umiditate existenți | MISSING-AUTO | – |
| AD17.335 | Inventarul celorlalte dispozitive aprobate | PARTIAL-AUTO | USER |
| AD17.336 | Spațiile deservite | MISSING-AUTO | – |
| AD17.337 | Caracteristicile tehnice disponibile | MISSING-AUTO | – |
| AD17.338 | Starea sistemelor de ventilație | MISSING-AUTO | – |
| AD17.339 | Starea elementelor de control | PARTIAL-AUTO | USER |
| AD17.340 | Starea dispozitivelor de măsurare | PARTIAL-AUTO | USER |
| AD17.341 | Identificarea defecțiunilor | MISSING-AUTO | – |
| AD17.342 | Identificarea măsurătorilor indisponibile | PARTIAL-AUTO | WEIGH |
| AD17.343 | Identificarea echipamentelor care necesită verificare | PARTIAL-AUTO | EQUIP |
| AD17.344 | Documentarea verificărilor senzorilor | PARTIAL-AUTO | DOC |
| AD17.345 | Programarea mentenanței | PARTIAL-AUTO | EQUIP, TASK |
| AD17.346 | Programarea verificărilor înainte de activare | MISSING-AUTO | doar context: TASK |
| AD17.347 | Corelarea cu parametrii de mediu din AD10 | MISSING-AUTO | – |
| AD17.348 | Confirmarea remedierilor | MISSING-AUTO | – |
| AD17.349 | Istoricul intervențiilor | PARTIAL-AUTO | INC |
| AD17.350 | Registrul cântarelor | PARTIAL-AUTO | WEIGH |
| AD17.351 | Identificatorul cântarului | PARTIAL-AUTO | WEIGH |
| AD17.352 | Destinația echipamentului | PARTIAL-AUTO | EQUIP |
| AD17.353 | Cântarele pentru furaje | PARTIAL-AUTO | FEED, WEIGH |
| AD17.354 | Cântarele pentru păsări vii | PARTIAL-AUTO | WEIGH |
| AD17.355 | Cântarele pentru produse după sacrificare | PARTIAL-AUTO | WEIGH, SLAUGHTER |
| AD17.356 | Producătorul și modelul | MISSING-AUTO | – |
| AD17.357 | Capacitatea nominală | PARTIAL-AUTO | CAP |
| AD17.358 | Rezoluția declarată | MISSING-AUTO | – |
| AD17.359 | Documentele aplicabile verificării echipamentului | PARTIAL-AUTO | EQUIP, DOC |
| AD17.360 | Data ultimei verificări | MISSING-AUTO | – |
| AD17.361 | Termenul următoarei verificări unde este aplicabil | MISSING-AUTO | doar context: TASK |
| AD17.362 | Starea tehnică | MISSING-AUTO | – |
| AD17.363 | Starea alimentării electrice sau bateriei | MISSING-AUTO | – |
| AD17.364 | Identificarea măsurătorilor suspecte | PARTIAL-AUTO | WEIGH |
| AD17.365 | Identificarea echipamentului utilizat pentru fiecare măsurătoare autorizată | PARTIAL-AUTO | EQUIP |
| AD17.366 | Identificarea cântarelor defecte | PARTIAL-AUTO | WEIGH |
| AD17.367 | Restricționarea utilizării cântarelor neeligibile | PARTIAL-AUTO | WEIGH |
| AD17.368 | Programarea verificărilor | MISSING-AUTO | doar context: TASK |
| AD17.369 | Programarea intervențiilor | PARTIAL-AUTO | INC, TASK |
| AD17.370 | Confirmarea remedierii | MISSING-AUTO | – |
| AD17.371 | Reconcilierea cu măsurătorile AD04 și AD09 | PARTIAL-AUTO | WEIGH |
| AD17.372 | Istoricul verificărilor și reparațiilor | PARTIAL-AUTO | EQUIP |
| AD17.373 | Registrul spațiilor destinate sacrificării | PARTIAL-AUTO | SLAUGHTER |
| AD17.374 | Inventarul echipamentelor aprobate | PARTIAL-AUTO | EQUIP |
| AD17.375 | Identificarea destinației fiecărui echipament | PARTIAL-AUTO | EQUIP |
| AD17.376 | Documentația tehnică disponibilă | PARTIAL-AUTO | DOC |
| AD17.377 | Verificarea capacității tehnice disponibile | PARTIAL-AUTO | CAP |
| AD17.378 | Starea echipamentelor | PARTIAL-AUTO | EQUIP |
| AD17.379 | Starea elementelor constructive | MISSING-AUTO | – |
| AD17.380 | Starea suprafețelor de lucru | MISSING-AUTO | – |
| AD17.381 | Starea instalațiilor de alimentare cu apă | PARTIAL-AUTO | EQUIP |
| AD17.382 | Starea instalațiilor electrice | PARTIAL-AUTO | EQUIP |
| AD17.383 | Starea echipamentelor de cântărire | PARTIAL-AUTO | WEIGH, EQUIP |
| AD17.384 | Disponibilitatea echipamentelor de ambalare | PARTIAL-AUTO | EQUIP, SLAUGHTER |
| AD17.385 | Disponibilitatea materialelor necesare prin AD09 | MISSING-AUTO | – |
| AD17.386 | Verificarea posibilității de igienizare | MISSING-AUTO | – |
| AD17.387 | Programarea verificărilor înainte de sacrificare | PARTIAL-AUTO | SLAUGHTER, TASK |
| AD17.388 | Identificarea defecțiunilor | MISSING-AUTO | – |
| AD17.389 | Identificarea echipamentelor indisponibile | PARTIAL-AUTO | EQUIP |
| AD17.390 | Aplicarea restricțiilor stabilite de personal competent | MISSING-AUTO | – |
| AD17.391 | Solicitarea intervențiilor | PARTIAL-AUTO | INC |
| AD17.392 | Confirmarea remedierilor | MISSING-AUTO | – |
| AD17.393 | Verificarea disponibilității tehnice prin AD04 | MISSING-AUTO | – |
| AD17.394 | Reconcilierea condițiilor de conformitate cu AD10 | MISSING-AUTO | – |
| AD17.395 | Istoricul infrastructurii de sacrificare | PARTIAL-AUTO | EQUIP, SLAUGHTER |
| AD17.396 | Registrul echipamentelor de ambalare | PARTIAL-AUTO | EQUIP, SLAUGHTER |
| AD17.397 | Inventarul suprafețelor de lucru | MISSING-AUTO | – |
| AD17.398 | Inventarul echipamentelor de închidere a ambalajelor | PARTIAL-AUTO | EQUIP |
| AD17.399 | Inventarul echipamentelor de etichetare | PARTIAL-AUTO | EQUIP |
| AD17.400 | Inventarul echipamentelor de imprimare existente | PARTIAL-AUTO | EQUIP |
| AD17.401 | Inventarul dispozitivelor de scanare | PARTIAL-AUTO | USER |
| AD17.402 | Starea echipamentelor | PARTIAL-AUTO | EQUIP |
| AD17.403 | Verificarea disponibilității înainte de sacrificare | PARTIAL-AUTO | SLAUGHTER |
| AD17.404 | Verificarea compatibilității cu ambalajele aprobate | MISSING-AUTO | – |
| AD17.405 | Identificarea defecțiunilor | MISSING-AUTO | – |
| AD17.406 | Identificarea problemelor de etichetare | MISSING-AUTO | – |
| AD17.407 | Identificarea problemelor de scanare | MISSING-AUTO | – |
| AD17.408 | Solicitarea intervenției | PARTIAL-AUTO | INC |
| AD17.409 | Confirmarea remedierii | MISSING-AUTO | – |
| AD17.410 | Asocierea cu pregătirea comenzilor AD05 | MISSING-AUTO | – |
| AD17.411 | Asocierea cu predarea directă către curier AD08 | PARTIAL-AUTO | DELIV |
| AD17.412 | Istoricul intervențiilor | PARTIAL-AUTO | INC |
| AD17.413 | Registrul de referință al vehiculelor AD08 | MISSING-AUTO | – |
| AD17.414 | Identificarea titularului vehiculului | MISSING-AUTO | – |
| AD17.415 | Identificarea operatorului responsabil | MISSING-AUTO | – |
| AD17.416 | Identificarea instalației frigorifice | PARTIAL-AUTO | COLD, EQUIP |
| AD17.417 | Identificarea echipamentelor de monitorizare a temperaturii | PARTIAL-AUTO | COLD, LOG, EQUIP |
| AD17.418 | Documentația tehnică disponibilă | PARTIAL-AUTO | DOC |
| AD17.419 | Starea tehnică raportată | MISSING-AUTO | doar context: KPI |
| AD17.420 | Starea instalației frigorifice | PARTIAL-AUTO | COLD, EQUIP |
| AD17.421 | Valabilitatea verificărilor aplicabile | MISSING-AUTO | – |
| AD17.422 | Calendarul mentenanței comunicate | PARTIAL-AUTO | EQUIP, TASK |
| AD17.423 | Defecțiunile raportate | MISSING-AUTO | doar context: KPI |
| AD17.424 | Incidentele din timpul misiunilor | PARTIAL-AUTO | INC |
| AD17.425 | Identificarea misiunilor afectate | MISSING-AUTO | – |
| AD17.426 | Identificarea comenzilor potențial afectate | MISSING-AUTO | – |
| AD17.427 | Solicitarea intervenției operatorului responsabil | PARTIAL-AUTO | INC |
| AD17.428 | Solicitarea vehiculului de înlocuire prin AD08 | MISSING-AUTO | – |
| AD17.429 | Restricționarea utilizării vehiculului neconform | PARTIAL-AUTO | INC |
| AD17.430 | Confirmarea remedierii autorizate | MISSING-AUTO | – |
| AD17.431 | Confirmarea disponibilității pentru transport direct | PARTIAL-AUTO | DELIV |
| AD17.432 | Istoricul verificărilor și incidentelor | PARTIAL-AUTO | INC |
| AD17.433 | Registrul echipamentelor de igienizare | PARTIAL-AUTO | EQUIP |
| AD17.434 | Registrul echipamentelor de biosecuritate | PARTIAL-AUTO | EQUIP, VET |
| AD17.435 | Identificarea zonelor deservite | PARTIAL-AUTO | GEO |
| AD17.436 | Inventarul punctelor de igienizare | MISSING-AUTO | – |
| AD17.437 | Inventarul echipamentelor de curățare | PARTIAL-AUTO | EQUIP |
| AD17.438 | Inventarul dispozitivelor de dezinfecție aprobate | PARTIAL-AUTO | USER |
| AD17.439 | Inventarul echipamentelor de protecție reutilizabile | PARTIAL-AUTO | EQUIP |
| AD17.440 | Inventarul sistemelor de control al dăunătorilor existente | PARTIAL-AUTO | USER |
| AD17.441 | Starea echipamentelor | PARTIAL-AUTO | EQUIP |
| AD17.442 | Disponibilitatea echipamentelor | PARTIAL-AUTO | EQUIP |
| AD17.443 | Identificarea defecțiunilor | MISSING-AUTO | – |
| AD17.444 | Identificarea elementelor deteriorate | MISSING-AUTO | – |
| AD17.445 | Necesarul de materiale prin AD09 | MISSING-AUTO | – |
| AD17.446 | Programarea verificărilor | MISSING-AUTO | doar context: TASK |
| AD17.447 | Programarea înlocuirilor | MISSING-AUTO | doar context: TASK |
| AD17.448 | Reconcilierea cu procedurile AD10 | MISSING-AUTO | – |
| AD17.449 | Confirmarea măsurilor corective | MISSING-AUTO | – |
| AD17.450 | Istoricul mentenanței | PARTIAL-AUTO | EQUIP |
| AD17.451 | Registrul dispozitivelor digitale aprobate | PARTIAL-AUTO | USER |
| AD17.452 | Inventarul telefoanelor de serviciu unde există | MISSING-AUTO | – |
| AD17.453 | Inventarul tabletelor unde există | MISSING-AUTO | – |
| AD17.454 | Inventarul dispozitivelor de scanare QR | PARTIAL-AUTO | QR, USER |
| AD17.455 | Inventarul echipamentelor de conectivitate | PARTIAL-AUTO | EQUIP |
| AD17.456 | Inventarul camerelor autorizate unde există | MISSING-AUTO | – |
| AD17.457 | Inventarul dispozitivelor de localizare autorizate | PARTIAL-AUTO | COLD, USER |
| AD17.458 | Inventarul dispozitivelor de măsurare conectate | PARTIAL-AUTO | USER |
| AD17.459 | Identificarea responsabilului dispozitivului | PARTIAL-AUTO | USER |
| AD17.460 | Statutul operațional al dispozitivului | PARTIAL-AUTO | USER |
| AD17.461 | Statutul conectivității | MISSING-AUTO | – |
| AD17.462 | Data ultimei sincronizări disponibile | MISSING-AUTO | – |
| AD17.463 | Identificarea defecțiunilor fizice | MISSING-AUTO | – |
| AD17.464 | Identificarea dispozitivelor indisponibile | PARTIAL-AUTO | USER |
| AD17.465 | Identificarea problemelor de alimentare | MISSING-AUTO | – |
| AD17.466 | Solicitarea intervenției tehnice | PARTIAL-AUTO | INC |
| AD17.467 | Solicitarea dispozitivului de înlocuire | PARTIAL-AUTO | USER |
| AD17.468 | Revocarea accesului dispozitivului prin AD16 | PARTIAL-AUTO | USER |
| AD17.469 | Reconcilierea cu incidentele tehnice existente | PARTIAL-AUTO | INC |
| AD17.470 | Istoricul intervențiilor | PARTIAL-AUTO | INC |
| AD17.471 | Registrul recepțiilor de echipamente | PARTIAL-AUTO | EQUIP |
| AD17.472 | Identificatorul recepției | MISSING-AUTO | – |
| AD17.473 | Investiția asociată | PARTIAL-AUTO | INV |
| AD17.474 | Comanda de achiziție asociată | PARTIAL-AUTO | ORD, FEED |
| AD17.475 | Furnizorul responsabil | PARTIAL-AUTO | FEED |
| AD17.476 | Gospodăria beneficiară | MISSING-AUTO | doar context: GOSP |
| AD17.477 | Lista bunurilor așteptate | PARTIAL-AUTO | EQUIP |
| AD17.478 | Lista bunurilor recepționate | PARTIAL-AUTO | EQUIP |
| AD17.479 | Verificarea cantităților | MISSING-AUTO | – |
| AD17.480 | Verificarea modelelor | MISSING-AUTO | – |
| AD17.481 | Verificarea seriilor disponibile | MISSING-AUTO | – |
| AD17.482 | Verificarea caracteristicilor aprobate | MISSING-AUTO | – |
| AD17.483 | Verificarea integrității fizice | MISSING-AUTO | – |
| AD17.484 | Documentele de recepție | PARTIAL-AUTO | DOC |
| AD17.485 | Dovezile fotografice | PARTIAL-AUTO | LOG, KPI |
| AD17.486 | Identificarea bunurilor lipsă | PARTIAL-AUTO | EQUIP |
| AD17.487 | Identificarea bunurilor deteriorate | PARTIAL-AUTO | EQUIP |
| AD17.488 | Identificarea bunurilor neconforme | PARTIAL-AUTO | EQUIP, INC |
| AD17.489 | Confirmarea recepției de către gospodar | MISSING-AUTO | doar context: GOSP |
| AD17.490 | Confirmarea verificării de către manager | MISSING-AUTO | doar context: MGR |
| AD17.491 | Registrul bunurilor refuzate | PARTIAL-AUTO | EQUIP |
| AD17.492 | Solicitarea remedierii diferențelor | MISSING-AUTO | – |
| AD17.493 | Generarea identificatorului de inventar | MISSING-AUTO | – |
| AD17.494 | Asocierea cu gospodăria și țarcul | PARTIAL-AUTO | GOSP, TARC |
| AD17.495 | Reconcilierea prin AD07 | MISSING-AUTO | – |
| AD17.496 | Reconcilierea financiară prin AD06 | MISSING-AUTO | doar context: ECON |
| AD17.497 | Istoricul recepției | MISSING-AUTO | – |
| AD17.498 | Registrul echipamentelor care necesită instalare | PARTIAL-AUTO | EQUIP |
| AD17.499 | Planificarea instalării | PARTIAL-AUTO | SIM |
| AD17.500 | Identificarea responsabilului autorizat | MISSING-AUTO | – |
| AD17.501 | Identificarea locului de instalare | MISSING-AUTO | – |
| AD17.502 | Documentația tehnică aplicabilă | PARTIAL-AUTO | DOC |
| AD17.503 | Verificarea condițiilor preliminare | MISSING-AUTO | – |
| AD17.504 | Verificarea componentelor necesare | MISSING-AUTO | – |
| AD17.505 | Confirmarea începerii instalării | MISSING-AUTO | – |
| AD17.506 | Dovezile fotografice din timpul instalării | PARTIAL-AUTO | LOG, KPI |
| AD17.507 | Confirmarea finalizării instalării | MISSING-AUTO | – |
| AD17.508 | Verificarea funcționalității | MISSING-AUTO | – |
| AD17.509 | Documentarea testelor efectuate | PARTIAL-AUTO | DOC |
| AD17.510 | Documentele de punere în funcțiune | PARTIAL-AUTO | DOC |
| AD17.511 | Identificarea neconformităților de instalare | PARTIAL-AUTO | INC |
| AD17.512 | Solicitarea remedierilor | MISSING-AUTO | – |
| AD17.513 | Confirmarea remedierilor | MISSING-AUTO | – |
| AD17.514 | Verificarea competentă unde este necesară | MISSING-AUTO | – |
| AD17.515 | Confirmarea disponibilității operaționale | MISSING-AUTO | – |
| AD17.516 | Data punerii în funcțiune | MISSING-AUTO | – |
| AD17.517 | Actualizarea inventarului | MISSING-AUTO | – |
| AD17.518 | Actualizarea progresului investiției AD07 | PARTIAL-AUTO | INV |
| AD17.519 | Istoricul instalării | MISSING-AUTO | – |
| AD17.520 | Registrul garanțiilor | MISSING-AUTO | – |
| AD17.521 | Identificarea echipamentului acoperit | PARTIAL-AUTO | EQUIP |
| AD17.522 | Identificarea furnizorului | PARTIAL-AUTO | FEED |
| AD17.523 | Identificarea producătorului | MISSING-AUTO | – |
| AD17.524 | Documentul de garanție | PARTIAL-AUTO | DOC |
| AD17.525 | Data începerii garanției | MISSING-AUTO | – |
| AD17.526 | Data expirării garanției | PARTIAL-AUTO | DOC |
| AD17.527 | Condițiile contractuale de garanție | PARTIAL-AUTO | CONTR |
| AD17.528 | Obligațiile de mentenanță asociate garanției | PARTIAL-AUTO | EQUIP |
| AD17.529 | Excluderile documentate | PARTIAL-AUTO | DOC |
| AD17.530 | Alertele privind expirarea garanțiilor | PARTIAL-AUTO | DOC, NOTIF |
| AD17.531 | Registrul solicitărilor de garanție | MISSING-AUTO | – |
| AD17.532 | Identificarea defecțiunii reclamate | PARTIAL-AUTO | INC |
| AD17.533 | Dovezile aferente solicitării | PARTIAL-AUTO | LOG |
| AD17.534 | Documentele transmise furnizorului | PARTIAL-AUTO | FEED, DOC |
| AD17.535 | Statutul solicitării | MISSING-AUTO | – |
| AD17.536 | Confirmarea acceptării garanției | PARTIAL-AUTO | CONTR |
| AD17.537 | Înregistrarea refuzului motivat | MISSING-AUTO | – |
| AD17.538 | Înregistrarea reparației în garanție | PARTIAL-AUTO | EQUIP |
| AD17.539 | Înregistrarea înlocuirii în garanție | MISSING-AUTO | – |
| AD17.540 | Reconcilierea costurilor neacoperite | MISSING-AUTO | doar context: ECON |
| AD17.541 | Manualele tehnice ale echipamentelor | PARTIAL-AUTO | EQUIP |
| AD17.542 | Instrucțiunile producătorilor | MISSING-AUTO | – |
| AD17.543 | Istoricul solicitărilor de garanție | MISSING-AUTO | – |
| AD17.544 | Registrul verificărilor tehnice | MISSING-AUTO | – |
| AD17.545 | Identificatorul verificării | MISSING-AUTO | – |
| AD17.546 | Echipamentul vizat | PARTIAL-AUTO | EQUIP |
| AD17.547 | Gospodăria asociată | MISSING-AUTO | doar context: GOSP |
| AD17.548 | Țarcul asociat | PARTIAL-AUTO | TARC |
| AD17.549 | Tipul verificării aprobate | MISSING-AUTO | – |
| AD17.550 | Versiunea checklistului | MISSING-AUTO | – |
| AD17.551 | Responsabilul desemnat | MISSING-AUTO | – |
| AD17.552 | Data programată | MISSING-AUTO | – |
| AD17.553 | Data efectuării | MISSING-AUTO | – |
| AD17.554 | Punctele de verificare obligatorii | MISSING-AUTO | – |
| AD17.555 | Rezultatul fiecărui punct | MISSING-AUTO | – |
| AD17.556 | Măsurătorile disponibile | PARTIAL-AUTO | WEIGH |
| AD17.557 | Dovezile fotografice | PARTIAL-AUTO | LOG, KPI |
| AD17.558 | Documentele emise | PARTIAL-AUTO | DOC |
| AD17.559 | Constatările tehnice | MISSING-AUTO | – |
| AD17.560 | Neconformitățile constatate | PARTIAL-AUTO | INC |
| AD17.561 | Identificarea verificărilor restante | MISSING-AUTO | – |
| AD17.562 | Identificarea verificărilor incomplete | MISSING-AUTO | – |
| AD17.563 | Generarea măsurilor corective | MISSING-AUTO | – |
| AD17.564 | Stabilirea termenelor conform procedurii | MISSING-AUTO | doar context: TASK |
| AD17.565 | Verificarea remedierii | MISSING-AUTO | – |
| AD17.566 | Confirmarea raportului | MISSING-AUTO | doar context: KPI |
| AD17.567 | Prevenirea modificării directe a raportului validat | MISSING-AUTO | doar context: KPI |
| AD17.568 | Istoricul verificărilor | MISSING-AUTO | – |
| AD17.569 | Registrul programelor de mentenanță aprobate | PARTIAL-AUTO | EQUIP |
| AD17.570 | Versiunea programului aplicabil | MISSING-AUTO | – |
| AD17.571 | Identificarea echipamentului | PARTIAL-AUTO | EQUIP |
| AD17.572 | Identificarea activității preventive | MISSING-AUTO | – |
| AD17.573 | Intervalul de mentenanță aplicabil | PARTIAL-AUTO | EQUIP |
| AD17.574 | Data ultimei intervenții | PARTIAL-AUTO | INC |
| AD17.575 | Data următoarei intervenții | PARTIAL-AUTO | INC |
| AD17.576 | Contorul de utilizare unde este disponibil | MISSING-AUTO | – |
| AD17.577 | Programarea bazată pe timpul de utilizare conform regulilor existente | MISSING-AUTO | doar context: TASK |
| AD17.578 | Programarea bazată pe intervale calendaristice | MISSING-AUTO | doar context: TASK |
| AD17.579 | Generarea sarcinilor prin AD11 | MISSING-AUTO | doar context: TASK |
| AD17.580 | Desemnarea responsabilului | PARTIAL-AUTO | CONTR |
| AD17.581 | Identificarea materialelor necesare | MISSING-AUTO | – |
| AD17.582 | Identificarea pieselor necesare | MISSING-AUTO | – |
| AD17.583 | Verificarea disponibilității resurselor | MISSING-AUTO | – |
| AD17.584 | Estimarea costului intervenției | PARTIAL-AUTO | ECON, INC |
| AD17.585 | Confirmarea executării | MISSING-AUTO | – |
| AD17.586 | Confirmarea înlocuirii componentelor | MISSING-AUTO | – |
| AD17.587 | Dovezile executării | PARTIAL-AUTO | LOG |
| AD17.588 | Verificarea rezultatului intervenției | PARTIAL-AUTO | INC |
| AD17.589 | Identificarea mentenanțelor restante | PARTIAL-AUTO | EQUIP |
| AD17.590 | Escaladarea întârzierilor | MISSING-AUTO | – |
| AD17.591 | Reprogramarea autorizată | MISSING-AUTO | doar context: TASK |
| AD17.592 | Actualizarea termenului următor | MISSING-AUTO | doar context: TASK |
| AD17.593 | Istoricul mentenanței preventive | PARTIAL-AUTO | EQUIP |
| AD17.594 | Registrul central al defecțiunilor | MISSING-AUTO | – |
| AD17.595 | Identificatorul unic al defecțiunii | MISSING-AUTO | – |
| AD17.596 | Persoana care raportează | MISSING-AUTO | doar context: KPI |
| AD17.597 | Data și ora raportării | MISSING-AUTO | doar context: KPI |
| AD17.598 | Gospodăria afectată | MISSING-AUTO | doar context: GOSP |
| AD17.599 | Țarcul afectat | PARTIAL-AUTO | TARC |
| AD17.600 | Echipamentul afectat | PARTIAL-AUTO | EQUIP |
| AD17.601 | Categoria defecțiunii | MISSING-AUTO | – |
| AD17.602 | Descrierea problemei observate | MISSING-AUTO | – |
| AD17.603 | Dovezile fotografice | PARTIAL-AUTO | LOG, KPI |
| AD17.604 | Înregistrările video autorizate | MISSING-AUTO | – |
| AD17.605 | Parametrii tehnici disponibili | MISSING-AUTO | – |
| AD17.606 | Gradul de indisponibilitate raportat | MISSING-AUTO | doar context: KPI |
| AD17.607 | Identificarea activităților afectate | MISSING-AUTO | – |
| AD17.608 | Identificarea loturilor afectate | MISSING-AUTO | doar context: LOT |
| AD17.609 | Identificarea comenzilor potențial afectate | MISSING-AUTO | – |
| AD17.610 | Identificarea riscului operațional | MISSING-AUTO | – |
| AD17.611 | Clasificarea priorității conform procedurii | MISSING-AUTO | – |
| AD17.612 | Separarea suspiciunii de diagnosticul tehnic confirmat | MISSING-AUTO | – |
| AD17.613 | Desemnarea responsabilului pentru evaluare | PARTIAL-AUTO | CONTR |
| AD17.614 | Informarea managerului local | MISSING-AUTO | doar context: MGR |
| AD17.615 | Escaladarea către managerul zonal | MISSING-AUTO | doar context: MGR |
| AD17.616 | Escaladarea către Admin | MISSING-AUTO | – |
| AD17.617 | Escaladarea incidentelor critice către specialist | PARTIAL-AUTO | INC |
| AD17.618 | Istoricul raportărilor | MISSING-AUTO | doar context: KPI |
| AD17.619 | Identificarea cauzei probabile raportate | MISSING-AUTO | doar context: KPI |
| AD17.620 | Înregistrarea diagnosticului tehnic confirmat | MISSING-AUTO | – |
| AD17.621 | Identificarea persoanei competente care evaluează | MISSING-AUTO | – |
| AD17.622 | Identificarea componentelor afectate | MISSING-AUTO | – |
| AD17.623 | Evaluarea disponibilității parțiale | MISSING-AUTO | – |
| AD17.624 | Evaluarea indisponibilității totale | MISSING-AUTO | – |
| AD17.625 | Verificarea existenței garanției | MISSING-AUTO | – |
| AD17.626 | Identificarea posibilității de reparare | MISSING-AUTO | – |
| AD17.627 | Identificarea necesarului de înlocuire | MISSING-AUTO | – |
| AD17.628 | Evaluarea efectului asupra capacității de producție | PARTIAL-AUTO | CAP |
| AD17.629 | Evaluarea efectului asupra calendarului de 60 de zile | MISSING-AUTO | doar context: TASK |
| AD17.630 | Evaluarea efectului asupra condițiilor de creștere | MISSING-AUTO | – |
| AD17.631 | Evaluarea efectului asupra aprovizionării | PARTIAL-AUTO | FEED |
| AD17.632 | Evaluarea efectului asupra sacrificării | PARTIAL-AUTO | SLAUGHTER |
| AD17.633 | Evaluarea efectului asupra livrărilor | PARTIAL-AUTO | DELIV |
| AD17.634 | Evaluarea efectului financiar estimat | MISSING-AUTO | doar context: ECON |
| AD17.635 | Identificarea soluțiilor temporare deja aprobate | MISSING-AUTO | – |
| AD17.636 | Verificarea eligibilității soluțiilor temporare | MISSING-AUTO | – |
| AD17.637 | Aplicarea restricțiilor autorizate | MISSING-AUTO | – |
| AD17.638 | Generarea sarcinilor urgente prin AD11 | MISSING-AUTO | doar context: TASK |
| AD17.639 | Asocierea incidentelor de conformitate cu AD10 | PARTIAL-AUTO | INC |
| AD17.640 | Istoricul evaluărilor | MISSING-AUTO | – |
| AD17.641 | Registrul intervențiilor corective | PARTIAL-AUTO | INC |
| AD17.642 | Identificatorul intervenției | PARTIAL-AUTO | INC |
| AD17.643 | Defecțiunea asociată | MISSING-AUTO | – |
| AD17.644 | Echipamentul asociat | PARTIAL-AUTO | EQUIP |
| AD17.645 | Responsabilul intervenției | PARTIAL-AUTO | INC |
| AD17.646 | Specialistul desemnat | MISSING-AUTO | – |
| AD17.647 | Data programată | MISSING-AUTO | – |
| AD17.648 | Data începerii | MISSING-AUTO | – |
| AD17.649 | Data finalizării | MISSING-AUTO | – |
| AD17.650 | Lucrările aprobate | MISSING-AUTO | – |
| AD17.651 | Piesele necesare | MISSING-AUTO | – |
| AD17.652 | Materialele necesare | MISSING-AUTO | – |
| AD17.653 | Costul estimat | MISSING-AUTO | doar context: ECON |
| AD17.654 | Aprobarea în limitele mandatului | PARTIAL-AUTO | CONTR |
| AD17.655 | Escaladarea costurilor care depășesc mandatul | PARTIAL-AUTO | CONTR, ECON |
| AD17.656 | Confirmarea disponibilității pieselor | MISSING-AUTO | – |
| AD17.657 | Confirmarea executării lucrărilor | MISSING-AUTO | – |
| AD17.658 | Documentarea componentelor înlocuite | PARTIAL-AUTO | DOC |
| AD17.659 | Dovezile înainte de intervenție | PARTIAL-AUTO | LOG, INC |
| AD17.660 | Dovezile după intervenție | PARTIAL-AUTO | LOG, INC |
| AD17.661 | Costul real al lucrărilor | MISSING-AUTO | doar context: ECON |
| AD17.662 | Documentele justificative | PARTIAL-AUTO | DOC |
| AD17.663 | Rezultatul verificării funcționale | MISSING-AUTO | – |
| AD17.664 | Identificarea problemelor persistente | MISSING-AUTO | – |
| AD17.665 | Solicitarea unei intervenții suplimentare | PARTIAL-AUTO | INC |
| AD17.666 | Confirmarea remedierii | MISSING-AUTO | – |
| AD17.667 | Confirmarea competentă unde este necesară | MISSING-AUTO | – |
| AD17.668 | Ridicarea autorizată a restricțiilor | MISSING-AUTO | – |
| AD17.669 | Actualizarea statutului echipamentului | PARTIAL-AUTO | EQUIP |
| AD17.670 | Istoricul intervențiilor corective | PARTIAL-AUTO | INC |
| AD17.671 | Registrul furnizorilor de mentenanță | PARTIAL-AUTO | FEED, EQUIP |
| AD17.672 | Identificatorul furnizorului | PARTIAL-AUTO | FEED |
| AD17.673 | Datele de identificare | MISSING-AUTO | – |
| AD17.674 | Datele de contact | MISSING-AUTO | – |
| AD17.675 | Categoriile de servicii existente | MISSING-AUTO | – |
| AD17.676 | Aria teritorială deservită | PARTIAL-AUTO | GEO |
| AD17.677 | Documentele profesionale aplicabile | PARTIAL-AUTO | DOC |
| AD17.678 | Statutul verificării documentelor | PARTIAL-AUTO | DOC |
| AD17.679 | Contractele existente | PARTIAL-AUTO | CONTR |
| AD17.680 | Tarifele contractuale | PARTIAL-AUTO | CONTR, PRICE |
| AD17.681 | Condițiile de intervenție | PARTIAL-AUTO | INC |
| AD17.682 | Termenele contractuale de răspuns | PARTIAL-AUTO | CONTR, TASK |
| AD17.683 | Disponibilitatea comunicată | MISSING-AUTO | – |
| AD17.684 | Intervențiile atribuite | PARTIAL-AUTO | INC |
| AD17.685 | Intervențiile finalizate | PARTIAL-AUTO | INC |
| AD17.686 | Intervențiile restante | PARTIAL-AUTO | INC |
| AD17.687 | Documentele justificative ale serviciilor | PARTIAL-AUTO | DOC |
| AD17.688 | Costurile facturate | PARTIAL-AUTO | ECON, LEGAL |
| AD17.689 | Reconcilierea financiară prin AD06 | MISSING-AUTO | doar context: ECON |
| AD17.690 | Evaluarea performanței furnizorului | PARTIAL-AUTO | FEED |
| AD17.691 | Incidentele asociate furnizorului | PARTIAL-AUTO | FEED, INC |
| AD17.692 | Istoricul colaborării | MISSING-AUTO | – |
| AD17.693 | Registrul pieselor de schimb | MISSING-AUTO | – |
| AD17.694 | Identificatorul piesei | MISSING-AUTO | – |
| AD17.695 | Codul producătorului | MISSING-AUTO | – |
| AD17.696 | Categoria piesei | MISSING-AUTO | – |
| AD17.697 | Echipamentele compatibile | PARTIAL-AUTO | EQUIP |
| AD17.698 | Furnizorii existenți | PARTIAL-AUTO | FEED |
| AD17.699 | Prețurile contractuale disponibile | PARTIAL-AUTO | CONTR, PRICE |
| AD17.700 | Cantitatea disponibilă | MISSING-AUTO | – |
| AD17.701 | Cantitatea rezervată | MISSING-AUTO | – |
| AD17.702 | Cantitatea necesară pentru intervenții | PARTIAL-AUTO | INC |
| AD17.703 | Cantitatea comandată | MISSING-AUTO | doar context: ORD |
| AD17.704 | Cantitatea recepționată | MISSING-AUTO | – |
| AD17.705 | Cantitatea utilizată | MISSING-AUTO | – |
| AD17.706 | Cantitatea rămasă | MISSING-AUTO | – |
| AD17.707 | Locul de depozitare | PARTIAL-AUTO | DEPOT |
| AD17.708 | Identificarea pieselor lipsă | MISSING-AUTO | – |
| AD17.709 | Identificarea pieselor incompatibile | MISSING-AUTO | – |
| AD17.710 | Identificarea pieselor deteriorate | MISSING-AUTO | – |
| AD17.711 | Documentele de achiziție | PARTIAL-AUTO | FEED, DOC |
| AD17.712 | Documentele de recepție | PARTIAL-AUTO | DOC |
| AD17.713 | Alocarea piesei intervenției | PARTIAL-AUTO | INC |
| AD17.714 | Identificarea componentei înlocuite | MISSING-AUTO | – |
| AD17.715 | Înregistrarea destinației componentei vechi | MISSING-AUTO | – |
| AD17.716 | Reconcilierea stocului cu AD09 | PARTIAL-AUTO | FEED |
| AD17.717 | Reconcilierea costurilor cu AD06 | MISSING-AUTO | doar context: ECON |
| AD17.718 | Istoricul utilizării pieselor | MISSING-AUTO | – |
| AD17.719 | Calendarul pregătirii exploatării de vară | MISSING-AUTO | doar context: TASK |
| AD17.720 | Calendarul pregătirii exploatării de iarnă | MISSING-AUTO | doar context: TASK |
| AD17.721 | Verificarea țarcurilor exterioare înainte de sezon | PARTIAL-AUTO | TARC |
| AD17.722 | Verificarea sistemelor de deplasare | MISSING-AUTO | – |
| AD17.723 | Verificarea celor 14 poziții de rotație | PARTIAL-AUTO | TARC |
| AD17.724 | Verificarea elementelor de protecție exterioară | MISSING-AUTO | – |
| AD17.725 | Verificarea accesului la apă în exterior | MISSING-AUTO | – |
| AD17.726 | Verificarea adăposturilor interioare | PARTIAL-AUTO | EQUIP |
| AD17.727 | Verificarea sistemelor de încălzire | MISSING-AUTO | – |
| AD17.728 | Verificarea sistemelor de ventilație | MISSING-AUTO | – |
| AD17.729 | Verificarea instalațiilor electrice | PARTIAL-AUTO | EQUIP |
| AD17.730 | Verificarea capacității spațiilor interioare | PARTIAL-AUTO | CAP |
| AD17.731 | Verificarea condițiilor depozitării furajelor | PARTIAL-AUTO | FEED, DEPOT |
| AD17.732 | Verificarea disponibilității echipamentelor de rezervă aprobate | PARTIAL-AUTO | EQUIP |
| AD17.733 | Identificarea lucrărilor necesare | MISSING-AUTO | – |
| AD17.734 | Estimarea costurilor pregătirii sezoniere | MISSING-AUTO | doar context: ECON |
| AD17.735 | Generarea sarcinilor preventive | MISSING-AUTO | doar context: TASK |
| AD17.736 | Confirmarea finalizării intervențiilor | PARTIAL-AUTO | INC |
| AD17.737 | Confirmarea pregătirii tehnice pentru sezon | MISSING-AUTO | – |
| AD17.738 | Istoricul tranzițiilor sezoniere | MISSING-AUTO | – |
| AD17.739 | Identificarea țarcurilor eliberate | PARTIAL-AUTO | TARC |
| AD17.740 | Confirmarea finalizării ciclului anterior | MISSING-AUTO | doar context: LOT |
| AD17.741 | Verificarea stării fizice după depopulare | MISSING-AUTO | – |
| AD17.742 | Inventarierea deteriorărilor | MISSING-AUTO | – |
| AD17.743 | Verificarea structurii țarcului | PARTIAL-AUTO | TARC |
| AD17.744 | Verificarea instalațiilor de apă | PARTIAL-AUTO | EQUIP |
| AD17.745 | Verificarea hrănitoarelor | PARTIAL-AUTO | FEED |
| AD17.746 | Verificarea încălzirii aplicabile | MISSING-AUTO | – |
| AD17.747 | Verificarea ventilației aplicabile | MISSING-AUTO | – |
| AD17.748 | Verificarea echipamentelor electrice | PARTIAL-AUTO | EQUIP |
| AD17.749 | Verificarea cântarelor | PARTIAL-AUTO | WEIGH |
| AD17.750 | Verificarea spațiului de depozitare a furajelor | PARTIAL-AUTO | FEED, DEPOT |
| AD17.751 | Programarea reparațiilor necesare | PARTIAL-AUTO | EQUIP, TASK |
| AD17.752 | Coordonarea intervențiilor cu repausul sanitar | PARTIAL-AUTO | VET, INC |
| AD17.753 | Prevenirea compromiterii operațiunilor de igienizare | MISSING-AUTO | – |
| AD17.754 | Confirmarea finalizării reparațiilor | PARTIAL-AUTO | EQUIP |
| AD17.755 | Verificarea condițiilor înainte de repopulare | MISSING-AUTO | – |
| AD17.756 | Verificarea restricțiilor active | MISSING-AUTO | – |
| AD17.757 | Confirmarea disponibilității tehnice | MISSING-AUTO | – |
| AD17.758 | Transmiterea disponibilității către AD04 | MISSING-AUTO | – |
| AD17.759 | Istoricul intervențiilor dintre cicluri | PARTIAL-AUTO | LOT, INC |
| AD17.760 | Registrul solicitărilor de transfer | MISSING-AUTO | – |
| AD17.761 | Identificarea bunului | MISSING-AUTO | – |
| AD17.762 | Identificarea gospodăriei sursă | MISSING-AUTO | doar context: GOSP |
| AD17.763 | Identificarea gospodăriei destinatare | MISSING-AUTO | doar context: GOSP |
| AD17.764 | Identificarea proprietarului | MISSING-AUTO | – |
| AD17.765 | Verificarea drepturilor contractuale asupra bunului | PARTIAL-AUTO | CONTR |
| AD17.766 | Verificarea obligațiilor aferente investiției | PARTIAL-AUTO | INV |
| AD17.767 | Verificarea eligibilității transferului | MISSING-AUTO | – |
| AD17.768 | Verificarea disponibilității bunului | MISSING-AUTO | – |
| AD17.769 | Evaluarea impactului asupra gospodăriei sursă | MISSING-AUTO | doar context: GOSP |
| AD17.770 | Evaluarea capacității gospodăriei destinatare | PARTIAL-AUTO | GOSP, CAP |
| AD17.771 | Aprobarea transferului în limitele mandatului | PARTIAL-AUTO | CONTR |
| AD17.772 | Escaladarea transferurilor care depășesc mandatul | PARTIAL-AUTO | CONTR |
| AD17.773 | Documentarea stării înainte de transfer | PARTIAL-AUTO | DOC |
| AD17.774 | Confirmarea predării | PARTIAL-AUTO | DELIV |
| AD17.775 | Confirmarea recepției | MISSING-AUTO | – |
| AD17.776 | Documentarea stării după transfer | PARTIAL-AUTO | DOC |
| AD17.777 | Actualizarea localizării bunului | PARTIAL-AUTO | COLD |
| AD17.778 | Actualizarea responsabilului operațional | MISSING-AUTO | – |
| AD17.779 | Reconcilierea cu AD07 | MISSING-AUTO | – |
| AD17.780 | Reconcilierea valorilor financiare aplicabile | MISSING-AUTO | doar context: ECON |
| AD17.781 | Prevenirea dublei înregistrări în inventar | MISSING-AUTO | – |
| AD17.782 | Istoricul transferurilor | MISSING-AUTO | – |
| AD17.783 | Registrul solicitărilor de înlocuire | MISSING-AUTO | – |
| AD17.784 | Identificarea echipamentului vechi | PARTIAL-AUTO | EQUIP |
| AD17.785 | Motivul documentat al înlocuirii | PARTIAL-AUTO | DOC |
| AD17.786 | Evaluarea posibilității de reparare | MISSING-AUTO | – |
| AD17.787 | Evaluarea costului reparației | PARTIAL-AUTO | ECON, EQUIP |
| AD17.788 | Evaluarea costului echipamentului de înlocuire | PARTIAL-AUTO | ECON, EQUIP |
| AD17.789 | Verificarea garanției existente | MISSING-AUTO | – |
| AD17.790 | Identificarea modelului aprobat de înlocuire | MISSING-AUTO | – |
| AD17.791 | Verificarea compatibilității tehnice | MISSING-AUTO | – |
| AD17.792 | Verificarea disponibilității financiare | MISSING-AUTO | doar context: ECON |
| AD17.793 | Aprobarea în limitele mandatului | PARTIAL-AUTO | CONTR |
| AD17.794 | Escaladarea achizițiilor neprevăzute către Master | PARTIAL-AUTO | FEED |
| AD17.795 | Înregistrarea achiziției autorizate | PARTIAL-AUTO | FEED |
| AD17.796 | Confirmarea recepției echipamentului nou | PARTIAL-AUTO | EQUIP |
| AD17.797 | Confirmarea instalării | MISSING-AUTO | – |
| AD17.798 | Confirmarea punerii în funcțiune | MISSING-AUTO | – |
| AD17.799 | Asocierea echipamentului nou cu cel înlocuit | PARTIAL-AUTO | EQUIP |
| AD17.800 | Înregistrarea destinației echipamentului vechi | PARTIAL-AUTO | EQUIP |
| AD17.801 | Actualizarea inventarului | MISSING-AUTO | – |
| AD17.802 | Reconcilierea cu AD06 și AD07 | MISSING-AUTO | – |
| AD17.803 | Istoricul înlocuirilor | MISSING-AUTO | – |
| AD17.804 | Registrul bunurilor neutilizabile | PARTIAL-AUTO | EQUIP |
| AD17.805 | Identificarea bunului propus pentru scoatere din utilizare | MISSING-AUTO | – |
| AD17.806 | Motivul documentat | PARTIAL-AUTO | DOC |
| AD17.807 | Raportul tehnic disponibil | MISSING-AUTO | doar context: KPI |
| AD17.808 | Documentarea stării finale | PARTIAL-AUTO | DOC |
| AD17.809 | Identificarea titularului dreptului de proprietate | MISSING-AUTO | – |
| AD17.810 | Verificarea obligațiilor contractuale restante | PARTIAL-AUTO | CONTR |
| AD17.811 | Verificarea obligațiilor aferente investiției | PARTIAL-AUTO | INV |
| AD17.812 | Verificarea autorității de aprobare | MISSING-AUTO | – |
| AD17.813 | Aprobarea conform procedurii | MISSING-AUTO | – |
| AD17.814 | Înregistrarea destinației autorizate a bunului | MISSING-AUTO | – |
| AD17.815 | Documentele justificative ale operațiunii | PARTIAL-AUTO | DOC |
| AD17.816 | Actualizarea statutului de inventar | MISSING-AUTO | – |
| AD17.817 | Actualizarea capacității operaționale | PARTIAL-AUTO | CAP |
| AD17.818 | Reconcilierea contabilă prin AD06 | PARTIAL-AUTO | LEGAL |
| AD17.819 | Reconcilierea investiției prin AD07 | PARTIAL-AUTO | INV |
| AD17.820 | Revocarea accesului digital dacă este aplicabil | MISSING-AUTO | – |
| AD17.821 | Păstrarea identificatorului unic | MISSING-AUTO | – |
| AD17.822 | Păstrarea istoricului complet | MISSING-AUTO | – |
| AD17.823 | Prevenirea reutilizării neautorizate a bunului arhivat | PARTIAL-AUTO | DOC |
| AD17.824 | Registrul sesiunilor de inventariere | PARTIAL-AUTO | USER |
| AD17.825 | Identificatorul inventarierii | MISSING-AUTO | – |
| AD17.826 | Gospodăria verificată | MISSING-AUTO | doar context: GOSP |
| AD17.827 | Responsabilul inventarierii | MISSING-AUTO | – |
| AD17.828 | Persoana desemnată pentru verificare independentă | MISSING-AUTO | – |
| AD17.829 | Lista bunurilor în evidență | PARTIAL-AUTO | EQUIP |
| AD17.830 | Lista bunurilor constatate fizic | PARTIAL-AUTO | EQUIP |
| AD17.831 | Verificarea identificatorilor | MISSING-AUTO | – |
| AD17.832 | Verificarea seriilor de fabricație | MISSING-AUTO | – |
| AD17.833 | Verificarea cantităților | MISSING-AUTO | – |
| AD17.834 | Verificarea localizării bunurilor | PARTIAL-AUTO | COLD, EQUIP |
| AD17.835 | Verificarea stării tehnice | MISSING-AUTO | – |
| AD17.836 | Verificarea titularului documentat | PARTIAL-AUTO | DOC |
| AD17.837 | Identificarea bunurilor lipsă | PARTIAL-AUTO | EQUIP |
| AD17.838 | Identificarea bunurilor suplimentare | PARTIAL-AUTO | EQUIP |
| AD17.839 | Identificarea bunurilor duplicate | PARTIAL-AUTO | EQUIP |
| AD17.840 | Identificarea bunurilor neetichetate | PARTIAL-AUTO | EQUIP |
| AD17.841 | Identificarea diferențelor de stare tehnică | MISSING-AUTO | – |
| AD17.842 | Dovezile aferente diferențelor | PARTIAL-AUTO | LOG |
| AD17.843 | Generarea sarcinilor de clarificare | MISSING-AUTO | doar context: TASK |
| AD17.844 | Corectarea autorizată a inventarului | MISSING-AUTO | – |
| AD17.845 | Confirmarea inventarierii | MISSING-AUTO | – |
| AD17.846 | Reconcilierea cu registrul investițiilor | PARTIAL-AUTO | INV |
| AD17.847 | Reconcilierea cu evidența contabilă | PARTIAL-AUTO | LEGAL |
| AD17.848 | Istoricul inventarierilor | MISSING-AUTO | – |
| AD17.849 | Registrul restricțiilor tehnice | MISSING-AUTO | – |
| AD17.850 | Identificarea echipamentului restricționat | PARTIAL-AUTO | EQUIP |
| AD17.851 | Identificarea gospodăriei afectate | MISSING-AUTO | doar context: GOSP |
| AD17.852 | Identificarea țarcului afectat | PARTIAL-AUTO | TARC |
| AD17.853 | Motivul restricției | MISSING-AUTO | – |
| AD17.854 | Persoana care instituie restricția | MISSING-AUTO | – |
| AD17.855 | Data începerii restricției | MISSING-AUTO | – |
| AD17.856 | Activitățile afectate | MISSING-AUTO | – |
| AD17.857 | Capacitatea indisponibilă | PARTIAL-AUTO | CAP |
| AD17.858 | Identificarea loturilor afectate | MISSING-AUTO | doar context: LOT |
| AD17.859 | Identificarea precomenzilor afectate | MISSING-AUTO | – |
| AD17.860 | Identificarea livrărilor afectate | PARTIAL-AUTO | DELIV |
| AD17.861 | Blocarea activării în condiții tehnice neeligibile | MISSING-AUTO | – |
| AD17.862 | Blocarea repopulării când condițiile obligatorii nu sunt îndeplinite | MISSING-AUTO | – |
| AD17.863 | Blocarea operațiunilor care utilizează echipamente restricționate | PARTIAL-AUTO | EQUIP |
| AD17.864 | Corelarea restricțiilor tehnice cu AD10 | MISSING-AUTO | – |
| AD17.865 | Identificarea condițiilor de ridicare a restricției | MISSING-AUTO | – |
| AD17.866 | Verificarea remedierii | MISSING-AUTO | – |
| AD17.867 | Confirmarea autorizată a ridicării restricției | MISSING-AUTO | – |
| AD17.868 | Actualizarea capacității disponibile | PARTIAL-AUTO | CAP |
| AD17.869 | Actualizarea disponibilității pentru precomenzi | MISSING-AUTO | – |
| AD17.870 | Istoricul restricțiilor | MISSING-AUTO | – |
| AD17.871 | Valoarea totală a bunurilor inventariate | PARTIAL-AUTO | EQUIP |
| AD17.872 | Valoarea bunurilor per gospodărie | PARTIAL-AUTO | GOSP, EQUIP |
| AD17.873 | Valoarea bunurilor per categorie | PARTIAL-AUTO | EQUIP |
| AD17.874 | Valoarea bunurilor finanțate prin AD07 | PARTIAL-AUTO | EQUIP |
| AD17.875 | Costurile mentenanței preventive | PARTIAL-AUTO | ECON, EQUIP |
| AD17.876 | Costurile mentenanței corective | PARTIAL-AUTO | ECON, EQUIP |
| AD17.877 | Costurile pieselor de schimb | MISSING-AUTO | doar context: ECON |
| AD17.878 | Costurile materialelor utilizate | MISSING-AUTO | doar context: ECON |
| AD17.879 | Costurile manoperei | MISSING-AUTO | doar context: ECON |
| AD17.880 | Costurile serviciilor tehnice externe | MISSING-AUTO | doar context: ECON |
| AD17.881 | Costurile transportului echipamentelor | PARTIAL-AUTO | ECON, DELIV, EQUIP |
| AD17.882 | Costurile înlocuirilor autorizate | MISSING-AUTO | doar context: ECON |
| AD17.883 | Costurile acoperite prin garanție | MISSING-AUTO | doar context: ECON |
| AD17.884 | Costurile neacoperite prin garanție | MISSING-AUTO | doar context: ECON |
| AD17.885 | Estimarea costurilor viitoare | MISSING-AUTO | doar context: ECON |
| AD17.886 | Compararea costurilor estimate și reale | MISSING-AUTO | doar context: ECON |
| AD17.887 | Identificarea entității economice responsabile | MISSING-AUTO | doar context: ECON |
| AD17.888 | Separarea investițiilor de cheltuielile operaționale | PARTIAL-AUTO | INV |
| AD17.889 | Alocarea costurilor loturilor conform schemei aprobate | MISSING-AUTO | doar context: LOT, ECON |
| AD17.890 | Repartizarea costurilor comune conform formulelor Master | PARTIAL-AUTO | ECON, GEO |
| AD17.891 | Prevenirea alocării duplicate | MISSING-AUTO | – |
| AD17.892 | Verificarea documentelor justificative | PARTIAL-AUTO | DOC |
| AD17.893 | Reconcilierea facturilor cu AD06 | PARTIAL-AUTO | LEGAL |
| AD17.894 | Reconcilierea cu investițiile AD07 | PARTIAL-AUTO | INV |
| AD17.895 | Calculul costului mentenanței per kilogram conform formulei aprobate | PARTIAL-AUTO | PRICE, ECON, EQUIP |
| AD17.896 | Istoricul costurilor | MISSING-AUTO | doar context: ECON |
| AD17.897 | Calendarul central al intervențiilor | PARTIAL-AUTO | INC, TASK |
| AD17.898 | Calendarul fiecărei gospodării | MISSING-AUTO | doar context: GOSP, TASK |
| AD17.899 | Calendarul fiecărui echipament | PARTIAL-AUTO | EQUIP, TASK |
| AD17.900 | Calendarul verificărilor obligatorii | MISSING-AUTO | doar context: TASK |
| AD17.901 | Calendarul mentenanțelor preventive | PARTIAL-AUTO | EQUIP, TASK |
| AD17.902 | Calendarul lucrărilor corective | MISSING-AUTO | doar context: TASK |
| AD17.903 | Calendarul expirării garanțiilor | PARTIAL-AUTO | DOC, TASK |
| AD17.904 | Calendarul pregătirilor sezoniere | MISSING-AUTO | doar context: TASK |
| AD17.905 | Identificarea responsabililor disponibili | MISSING-AUTO | – |
| AD17.906 | Identificarea conflictelor de programare | MISSING-AUTO | doar context: TASK |
| AD17.907 | Corelarea lucrărilor cu calendarul de producție | MISSING-AUTO | doar context: TASK |
| AD17.908 | Corelarea lucrărilor cu repausul sanitar | PARTIAL-AUTO | VET |
| AD17.909 | Corelarea lucrărilor cu recepția puilor de o zi | MISSING-AUTO | – |
| AD17.910 | Corelarea lucrărilor cu aprovizionarea integrală de furaje | PARTIAL-AUTO | FEED |
| AD17.911 | Corelarea lucrărilor cu sacrificarea | PARTIAL-AUTO | SLAUGHTER |
| AD17.912 | Generarea sarcinilor prin AD11 | MISSING-AUTO | doar context: TASK |
| AD17.913 | Monitorizarea confirmărilor | PARTIAL-AUTO | LOG |
| AD17.914 | Identificarea intervențiilor restante | PARTIAL-AUTO | INC |
| AD17.915 | Identificarea blocajelor | MISSING-AUTO | – |
| AD17.916 | Reprogramarea autorizată | MISSING-AUTO | doar context: TASK |
| AD17.917 | Escaladarea întârzierilor | MISSING-AUTO | – |
| AD17.918 | Istoricul programărilor | MISSING-AUTO | doar context: TASK |
| AD17.919 | Alertă pentru defecțiune critică | PARTIAL-AUTO | NOTIF |
| AD17.920 | Alertă pentru echipament indisponibil | PARTIAL-AUTO | EQUIP, NOTIF |
| AD17.921 | Alertă pentru întreruperea alimentării cu apă | PARTIAL-AUTO | NOTIF |
| AD17.922 | Alertă pentru indisponibilitatea adăpării | PARTIAL-AUTO | NOTIF |
| AD17.923 | Alertă pentru defecțiune a încălzirii | PARTIAL-AUTO | NOTIF |
| AD17.924 | Alertă pentru defecțiune a ventilației | PARTIAL-AUTO | NOTIF |
| AD17.925 | Alertă pentru incident electric | PARTIAL-AUTO | INC, NOTIF |
| AD17.926 | Alertă pentru defecțiune frigorifică | PARTIAL-AUTO | COLD, NOTIF |
| AD17.927 | Alertă pentru depozit de furaje indisponibil | PARTIAL-AUTO | FEED, DEPOT, NOTIF |
| AD17.928 | Alertă pentru capacitate insuficientă de depozitare | PARTIAL-AUTO | CAP, DEPOT, NOTIF |
| AD17.929 | Alertă pentru verificare tehnică restantă | PARTIAL-AUTO | NOTIF |
| AD17.930 | Alertă pentru mentenanță restantă | PARTIAL-AUTO | EQUIP, NOTIF |
| AD17.931 | Alertă pentru garanție apropiată de expirare | PARTIAL-AUTO | DOC, NOTIF |
| AD17.932 | Alertă pentru piesă indisponibilă | PARTIAL-AUTO | NOTIF |
| AD17.933 | Alertă pentru depășirea costului aprobat | PARTIAL-AUTO | ECON, NOTIF |
| AD17.934 | Alertă pentru intervenție întârziată | PARTIAL-AUTO | INC, NOTIF |
| AD17.935 | Alertă pentru defecțiune recurentă | PARTIAL-AUTO | NOTIF |
| AD17.936 | Alertă pentru bun lipsă la inventariere | PARTIAL-AUTO | NOTIF |
| AD17.937 | Notificarea gospodarului | PARTIAL-AUTO | GOSP, NOTIF |
| AD17.938 | Notificarea managerului local | PARTIAL-AUTO | MGR, NOTIF |
| AD17.939 | Notificarea managerului zonal | PARTIAL-AUTO | MGR, NOTIF |
| AD17.940 | Notificarea Adminului | PARTIAL-AUTO | NOTIF |
| AD17.941 | Escaladarea către Master conform regulilor | MISSING-AUTO | – |
| AD17.942 | Confirmarea preluării alertei | PARTIAL-AUTO | DELIV, NOTIF |
| AD17.943 | Monitorizarea soluționării | PARTIAL-AUTO | LOG |
| AD17.944 | Istoricul alertelor | PARTIAL-AUTO | NOTIF |
| AD17.945 | Numărul echipamentelor funcționale | PARTIAL-AUTO | EQUIP |
| AD17.946 | Numărul echipamentelor indisponibile | PARTIAL-AUTO | EQUIP |
| AD17.947 | Numărul defecțiunilor per categorie | MISSING-AUTO | – |
| AD17.948 | Numărul defecțiunilor per gospodărie | MISSING-AUTO | doar context: GOSP |
| AD17.949 | Numărul defecțiunilor per model | MISSING-AUTO | – |
| AD17.950 | Numărul defecțiunilor per furnizor | PARTIAL-AUTO | FEED |
| AD17.951 | Numărul defecțiunilor recurente | MISSING-AUTO | – |
| AD17.952 | Durata cumulată de indisponibilitate | MISSING-AUTO | – |
| AD17.953 | Timpul mediu dintre defecțiuni unde există date suficiente | MISSING-AUTO | – |
| AD17.954 | Timpul mediu de răspuns la defecțiuni | MISSING-AUTO | – |
| AD17.955 | Timpul mediu de reparare | MISSING-AUTO | – |
| AD17.956 | Rata intervențiilor finalizate la termen | PARTIAL-AUTO | INC, TASK |
| AD17.957 | Rata reparațiilor repetate | PARTIAL-AUTO | EQUIP |
| AD17.958 | Gradul de disponibilitate tehnică | MISSING-AUTO | – |
| AD17.959 | Rata mentenanței preventive efectuate | PARTIAL-AUTO | EQUIP |
| AD17.960 | Ponderea intervențiilor corective | PARTIAL-AUTO | INC |
| AD17.961 | Identificarea echipamentelor cu fiabilitate redusă | PARTIAL-AUTO | EQUIP |
| AD17.962 | Identificarea furnizorilor cu incidente recurente | PARTIAL-AUTO | FEED, INC |
| AD17.963 | Identificarea necesarului de înlocuire | MISSING-AUTO | – |
| AD17.964 | Identificarea necesarului de instruire | MISSING-AUTO | – |
| AD17.965 | Comparația exploatării de vară cu cea de iarnă | MISSING-AUTO | – |
| AD17.966 | Evoluția istorică a fiabilității | MISSING-AUTO | – |
| AD17.967 | Transmiterea indicatorilor către Master | MISSING-AUTO | doar context: KPI |
| AD17.968 | Identificarea deficitului de infrastructură | PARTIAL-AUTO | DELIV, EQUIP |
| AD17.969 | Identificarea deficitului de echipamente | PARTIAL-AUTO | EQUIP |
| AD17.970 | Identificarea deficitului de capacitate de depozitare a furajelor | PARTIAL-AUTO | CAP, FEED, DEPOT |
| AD17.971 | Identificarea echipamentelor apropiate de limita de utilizare documentată | PARTIAL-AUTO | EQUIP, DOC |
| AD17.972 | Identificarea gospodăriilor care necesită modernizare | MISSING-AUTO | doar context: GOSP |
| AD17.973 | Identificarea gospodăriilor care necesită reparații capitale | PARTIAL-AUTO | GOSP, EQUIP |
| AD17.974 | Identificarea capacității neutilizate | PARTIAL-AUTO | CAP |
| AD17.975 | Identificarea necesarului de extindere | MISSING-AUTO | – |
| AD17.976 | Estimarea costurilor pe baza catalogului aprobat | MISSING-AUTO | doar context: ECON |
| AD17.977 | Estimarea efectului asupra capacității | PARTIAL-AUTO | CAP |
| AD17.978 | Estimarea reducerii indisponibilității | MISSING-AUTO | – |
| AD17.979 | Centralizarea propunerilor de investiție | PARTIAL-AUTO | INV |
| AD17.980 | Transmiterea propunerilor către AD07 | MISSING-AUTO | – |
| AD17.981 | Transmiterea propunerilor structurale către Master | MISSING-AUTO | – |
| AD17.982 | Monitorizarea statutului propunerilor | PARTIAL-AUTO | LOG |
| AD17.983 | Istoricul necesarului de infrastructură | PARTIAL-AUTO | DELIV, EQUIP |
| AD17.984 | Identificarea furnizorului inițial | PARTIAL-AUTO | FEED |
| AD17.985 | Identificarea documentului de achiziție | PARTIAL-AUTO | FEED, DOC |
| AD17.986 | Identificarea investiției de proveniență | PARTIAL-AUTO | INV |
| AD17.987 | Identificarea recepției inițiale | MISSING-AUTO | – |
| AD17.988 | Identificarea titularului bunului | MISSING-AUTO | – |
| AD17.989 | Identificarea instalării inițiale | MISSING-AUTO | – |
| AD17.990 | Cronologia localizărilor bunului | PARTIAL-AUTO | COLD |
| AD17.991 | Cronologia responsabililor bunului | MISSING-AUTO | – |
| AD17.992 | Cronologia verificărilor | MISSING-AUTO | – |
| AD17.993 | Cronologia defecțiunilor | MISSING-AUTO | – |
| AD17.994 | Cronologia reparațiilor | PARTIAL-AUTO | EQUIP |
| AD17.995 | Cronologia pieselor înlocuite | MISSING-AUTO | – |
| AD17.996 | Cronologia garanțiilor utilizate | MISSING-AUTO | – |
| AD17.997 | Cronologia transferurilor | MISSING-AUTO | – |
| AD17.998 | Cronologia costurilor | MISSING-AUTO | doar context: ECON |
| AD17.999 | Cronologia restricțiilor | MISSING-AUTO | – |
| AD17.1000 | Cronologia documentelor justificative | PARTIAL-AUTO | DOC |
| AD17.1001 | Cronologia modificărilor de statut | MISSING-AUTO | – |
| AD17.1002 | Legătura cu echipamentul de înlocuire | PARTIAL-AUTO | DELIV, EQUIP |
| AD17.1003 | Identificarea întreruperilor de trasabilitate | PARTIAL-AUTO | AUDIT |
| AD17.1004 | Corectarea autorizată fără pierderea istoricului | MISSING-AUTO | – |
| AD17.1005 | Dosarul complet al ciclului de viață al bunului | PARTIAL-AUTO | LOT, DOC |
| AD17.1006 | Accesul asistentului la datele autorizate prin VAMA | PARTIAL-AUTO | VAMA |
| AD17.1007 | Răspunsuri privind inventarul existent | MISSING-AUTO | – |
| AD17.1008 | Răspunsuri privind localizarea bunurilor | PARTIAL-AUTO | COLD, EQUIP |
| AD17.1009 | Răspunsuri privind garanțiile active | MISSING-AUTO | – |
| AD17.1010 | Răspunsuri privind mentenanțele programate | PARTIAL-AUTO | EQUIP |
| AD17.1011 | Răspunsuri privind defecțiunile deschise | MISSING-AUTO | – |
| AD17.1012 | Răspunsuri privind disponibilitatea echipamentelor | PARTIAL-AUTO | EQUIP |
| AD17.1013 | Răspunsuri privind costurile de mentenanță | PARTIAL-AUTO | ECON, EQUIP |
| AD17.1014 | Identificarea documentelor tehnice disponibile | PARTIAL-AUTO | DOC |
| AD17.1015 | Identificarea instrucțiunilor aprobate | MISSING-AUTO | – |
| AD17.1016 | Identificarea pieselor compatibile din catalog | MISSING-AUTO | – |
| AD17.1017 | Identificarea incidentelor istorice similare | PARTIAL-AUTO | INC |
| AD17.1018 | Identificarea defecțiunilor recurente | MISSING-AUTO | – |
| AD17.1019 | Propunerea prioritizării conform regulilor aprobate | MISSING-AUTO | – |
| AD17.1020 | Propunerea intervențiilor pentru validare umană | PARTIAL-AUTO | INC |
| AD17.1021 | Separarea ipotezelor de constatările tehnice confirmate | MISSING-AUTO | – |
| AD17.1022 | Indicarea sursei informațiilor | MISSING-AUTO | – |
| AD17.1023 | Transferul către specialistul uman | MISSING-AUTO | – |
| AD17.1024 | Interzicerea aprobării autonome a reparațiilor | PARTIAL-AUTO | EQUIP |
| AD17.1025 | Interzicerea declarării autonome a echipamentului drept sigur | PARTIAL-AUTO | EQUIP |
| AD17.1026 | Interzicerea modificării catalogului Master | MISSING-AUTO | – |
| AD17.1027 | Jurnalul solicitărilor și acțiunilor AI | MISSING | Nu există asistent AI în cod. |
| AD17.1028 | Verificarea identității prin VAMA | PARTIAL-AUTO | USER, VAMA |
| AD17.1029 | Verificarea dreptului de citire | MISSING-AUTO | – |
| AD17.1030 | Verificarea dreptului de inventariere | MISSING-AUTO | – |
| AD17.1031 | Verificarea dreptului de raportare a defecțiunilor | MISSING-AUTO | doar context: KPI |
| AD17.1032 | Verificarea dreptului de confirmare a lucrărilor | MISSING-AUTO | – |
| AD17.1033 | Verificarea dreptului de aprobare | MISSING-AUTO | – |
| AD17.1034 | Verificarea dreptului de transfer al bunurilor | PARTIAL-AUTO | EQUIP |
| AD17.1035 | Verificarea dreptului de arhivare | PARTIAL-AUTO | DOC |
| AD17.1036 | Verificarea dreptului de export | MISSING-AUTO | – |
| AD17.1037 | Limitarea accesului teritorial | PARTIAL-AUTO | GEO |
| AD17.1038 | Limitarea accesului la responsabilitățile atribuite | MISSING-AUTO | – |
| AD17.1039 | Interzicerea modificării standardelor Master | MISSING-AUTO | – |
| AD17.1040 | Interzicerea adăugării categoriilor structurale de către Admin | MISSING-AUTO | – |
| AD17.1041 | Interzicerea anulării arbitrare a restricțiilor | MISSING-AUTO | – |
| AD17.1042 | Jurnalul înregistrării bunurilor | PARTIAL-AUTO | LOG, EQUIP |
| AD17.1043 | Jurnalul modificărilor de inventar | PARTIAL-AUTO | LOG |
| AD17.1044 | Jurnalul alocărilor | PARTIAL-AUTO | LOG |
| AD17.1045 | Jurnalul transferurilor | PARTIAL-AUTO | LOG |
| AD17.1046 | Jurnalul intervențiilor | PARTIAL-AUTO | LOG, INC |
| AD17.1047 | Jurnalul aprobărilor de costuri | PARTIAL-AUTO | ECON, LOG |
| AD17.1048 | Jurnalul modificărilor de statut | PARTIAL-AUTO | LOG |
| AD17.1049 | Jurnalul instituirii restricțiilor | PARTIAL-AUTO | LOG |
| AD17.1050 | Jurnalul ridicării restricțiilor | PARTIAL-AUTO | LOG |
| AD17.1051 | Jurnalul accesului la documentele sensibile | PARTIAL-AUTO | LOG, DOC |
| AD17.1052 | Trasabilitatea versiunilor catalogului | PARTIAL-AUTO | AUDIT |
| AD17.1053 | Trasabilitatea versiunilor procedurilor | PARTIAL-AUTO | AUDIT |
| AD17.1054 | Prevenirea ștergerii neautorizate a istoricului | MISSING-AUTO | – |
| AD17.1055 | Reconcilierea inventarului cu AD02 | MISSING-AUTO | – |
| AD17.1056 | Reconcilierea țarcurilor cu AD04 | PARTIAL-AUTO | TARC |
| AD17.1057 | Reconcilierea costurilor cu AD06 | MISSING-AUTO | doar context: ECON |
| AD17.1058 | Reconcilierea bunurilor finanțate cu AD07 | PARTIAL-AUTO | EQUIP |
| AD17.1059 | Reconcilierea infrastructurii logistice cu AD08 | PARTIAL-AUTO | EQUIP |
| AD17.1060 | Reconcilierea stocurilor și capacităților cu AD09 | PARTIAL-AUTO | CAP, FEED |
| AD17.1061 | Reconcilierea restricțiilor cu AD10 | MISSING-AUTO | – |
| AD17.1062 | Reconcilierea sarcinilor cu AD11 | MISSING-AUTO | doar context: TASK |
| AD17.1063 | Reconcilierea permisiunilor cu AD16 | PARTIAL-AUTO | VAMA |
| AD17.1064 | Exportul inventarului individual al gospodăriei | MISSING-AUTO | doar context: GOSP |
| AD17.1065 | Exportul inventarului țarcului | PARTIAL-AUTO | TARC |
| AD17.1066 | Exportul dosarului individual al echipamentului | PARTIAL-AUTO | EQUIP, DOC |
| AD17.1067 | Exportul planului de infrastructură | PARTIAL-AUTO | DELIV, EQUIP |
| AD17.1068 | Exportul registrului garanțiilor | MISSING-AUTO | – |
| AD17.1069 | Exportul programului de mentenanță | PARTIAL-AUTO | EQUIP |
| AD17.1070 | Exportul registrului defecțiunilor | MISSING-AUTO | – |
| AD17.1071 | Exportul dosarului individual al intervenției | PARTIAL-AUTO | DOC, INC |
| AD17.1072 | Exportul registrului pieselor de schimb | MISSING-AUTO | – |
| AD17.1073 | Exportul istoricului transferurilor | MISSING-AUTO | – |
| AD17.1074 | Exportul raportului de inventariere fizică | MISSING-AUTO | doar context: KPI |
| AD17.1075 | Exportul costurilor de mentenanță | PARTIAL-AUTO | ECON, EQUIP |
| AD17.1076 | Exportul raportului de disponibilitate tehnică | MISSING-AUTO | doar context: KPI |
| AD17.1077 | Exportul raportului de fiabilitate | MISSING-AUTO | doar context: KPI |
| AD17.1078 | Exportul raportului consolidat AD17 | MISSING-AUTO | doar context: KPI |
