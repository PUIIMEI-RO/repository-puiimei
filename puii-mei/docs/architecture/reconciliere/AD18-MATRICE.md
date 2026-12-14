# AD18 — matricea de reconciliere (Admin, pre-clasificare 14.12.2026)

Generat de `scripts/docs/reconciliere.mjs` din `../admin-inventory/AD18.md` (1228 funcționalități, text original). Suprafața evaluată: **Admin** — contează doar componentele disponibile acestui rol. Codurile din coloana „Componente” sunt în `CATALOG.md`. `PARTIAL-AUTO` = o componentă atinge funcționalitatea, nu că o acoperă integral.

| Status | Număr |
|---|---:|
| PARTIAL-AUTO (atinsă în cod) | 613 (50%) |
| MISSING-AUTO | 612 |
| MISSING (confirmat) | 3 |
| **Total** | **1228** |

## Pe secțiuni

| Secțiune | Funcționalități | Atinse în cod |
|---|---:|---:|
| Centrul de comandă | 24 | 10 (42%) |
| Criterii de pregătire | 23 | 4 (17%) |
| Pregătirea generală a businessului | 19 | 11 (58%) |
| Pregătirea gospodăriilor | 25 | 17 (68%) |
| Pregătirea personalului | 20 | 7 (35%) |
| Pregătirea țarcurilor | 24 | 7 (29%) |
| Pregătirea exploatării de vară | 18 | 6 (33%) |
| Pregătirea exploatării de iarnă | 17 | 7 (41%) |
| Pregătirea ciclului de producție | 25 | 10 (40%) |
| Pregătirea aprovizionării cu pui de o zi | 19 | 10 (53%) |
| Pregătirea aprovizionării integrale cu furaje | 25 | 17 (68%) |
| Pregătirea resurselor complementare | 16 | 9 (56%) |
| Pregătirea comercială | 18 | 10 (56%) |
| Pregătirea financiară | 20 | 11 (55%) |
| Pregătirea investițiilor | 20 | 10 (50%) |
| Pregătirea sanitar-veterinară | 18 | 11 (61%) |
| Pregătirea monitorizării zilnice | 18 | 14 (78%) |
| Pregătirea sacrificării | 22 | 9 (41%) |
| Pregătirea livrărilor directe | 25 | 18 (72%) |
| Pregătirea sistemelor informatice | 24 | 15 (63%) |
| Controlul dependențelor | 21 | 5 (24%) |
| Planificarea capacității operaționale | 21 | 18 (86%) |
| Prognoze și scenarii | 21 | 7 (33%) |
| Registrul riscurilor | 22 | 3 (14%) |
| Continuitatea alimentării cu apă | 16 | 8 (50%) |
| Continuitatea alimentării cu energie | 16 | 9 (56%) |
| Continuitatea aprovizionării cu furaje | 20 | 13 (65%) |
| Continuitatea aprovizionării generale | 16 | 8 (50%) |
| Continuitatea infrastructurii | 17 | 7 (41%) |
| Continuitatea personalului | 18 | 8 (44%) |
| Continuitatea financiară | 17 | 8 (47%) |
| Continuitatea logistică | 20 | 12 (60%) |
| Continuitatea sanitar-veterinară | 18 | 11 (61%) |
| Continuitatea în condiții meteorologice nefavorabile | 17 | 10 (59%) |
| Continuitatea informatică | 23 | 8 (35%) |
| Continuitatea comunicațiilor | 14 | 8 (57%) |
| Gestionarea deficitului de producție | 20 | 13 (65%) |
| Gestionarea deficitului de capacitate | 16 | 9 (56%) |
| Registrul incidentelor de continuitate | 27 | 9 (33%) |
| Activarea procedurilor de continuitate | 20 | 7 (35%) |
| Coordonarea intervențiilor simultane | 18 | 10 (56%) |
| Suspendarea operațională controlată | 19 | 14 (74%) |
| Reluarea activității | 20 | 6 (30%) |
| Pregătirea și administrarea pilotului | 23 | 11 (48%) |
| Testarea fluxurilor operaționale | 25 | 19 (76%) |
| Testarea scenariilor de excepție | 25 | 15 (60%) |
| Evaluarea rezultatelor testelor | 23 | 1 (4%) |
| Porți de control operațional | 18 | 7 (39%) |
| Centralizarea blocajelor | 24 | 9 (38%) |
| Alerte preventive și predictive | 22 | 21 (95%) |
| Comunicare în situații critice | 22 | 9 (41%) |
| Monitorizarea pregătirii în timp | 20 | 9 (45%) |
| Indicatori de continuitate | 23 | 11 (48%) |
| Analiza ulterioară incidentelor | 20 | 4 (20%) |
| Închiderea și pregătirea ciclului următor | 24 | 10 (42%) |
| Asistent AI pentru continuitate | 24 | 11 (46%) |
| Autoritate și permisiuni | 20 | 7 (35%) |
| Audit și trasabilitate | 28 | 25 (89%) |
| Reconciliere și exporturi | 30 | 20 (67%) |

## Funcționalități

| ID | Funcționalitate | Status | Componente / motiv |
|---|---|---|---|
| AD18.001 | Situația consolidată a pregătirii operaționale | MISSING-AUTO | – |
| AD18.002 | Harta gospodăriilor pregătite | PARTIAL-AUTO | GOSP, MAP |
| AD18.003 | Harta gospodăriilor cu condiții restante | PARTIAL-AUTO | GOSP, MAP |
| AD18.004 | Harta gospodăriilor blocate | PARTIAL-AUTO | GOSP, MAP |
| AD18.005 | Numărul gospodăriilor pregătite pentru activare | MISSING-AUTO | doar context: GOSP |
| AD18.006 | Numărul țarcurilor pregătite | PARTIAL-AUTO | TARC |
| AD18.007 | Numărul loturilor programate | MISSING-AUTO | doar context: LOT |
| AD18.008 | Numărul loturilor active | MISSING-AUTO | doar context: LOT |
| AD18.009 | Numărul loturilor cu riscuri operaționale | MISSING-AUTO | doar context: LOT |
| AD18.010 | Numărul condițiilor obligatorii îndeplinite | MISSING-AUTO | – |
| AD18.011 | Numărul condițiilor obligatorii neîndeplinite | MISSING-AUTO | – |
| AD18.012 | Numărul condițiilor neaplicabile | MISSING-AUTO | – |
| AD18.013 | Numărul condițiilor neverificate | MISSING-AUTO | – |
| AD18.014 | Numărul blocajelor critice | PARTIAL-AUTO | READY |
| AD18.015 | Numărul incidentelor de continuitate | PARTIAL-AUTO | INC, BACKUP |
| AD18.016 | Gradul general de pregătire | MISSING-AUTO | – |
| AD18.017 | Gradul de pregătire pe gospodărie | MISSING-AUTO | doar context: GOSP |
| AD18.018 | Gradul de pregătire pe teritoriu | MISSING-AUTO | doar context: TERR |
| AD18.019 | Gradul de pregătire pe ciclu | MISSING-AUTO | doar context: LOT |
| AD18.020 | Calendarul evenimentelor critice | MISSING-AUTO | – |
| AD18.021 | Distribuția riscurilor pe categorii | PARTIAL-AUTO | DELIV |
| AD18.022 | Lista intervențiilor prioritare | PARTIAL-AUTO | INC |
| AD18.023 | Navigarea către sursa fiecărui indicator | PARTIAL-AUTO | ANALYT |
| AD18.024 | Filtrarea pe gospodărie, teritoriu, lot și perioadă | PARTIAL-AUTO | GOSP, TERR, LOT, FILTER |
| AD18.025 | Registrul criteriilor aprobate de Master | MISSING-AUTO | – |
| AD18.026 | Identificatorul unic al criteriului | MISSING-AUTO | – |
| AD18.027 | Categoria criteriului | MISSING-AUTO | – |
| AD18.028 | Descrierea condiției obligatorii | MISSING-AUTO | – |
| AD18.029 | Versiunea criteriului aplicabil | MISSING-AUTO | – |
| AD18.030 | Data intrării în vigoare | MISSING-AUTO | – |
| AD18.031 | Identificarea obiectului evaluat | MISSING-AUTO | – |
| AD18.032 | Identificarea sursei informaționale ICA | PARTIAL-AUTO | VAMA |
| AD18.033 | Identificarea responsabilului verificării | MISSING-AUTO | – |
| AD18.034 | Identificarea dovezilor necesare | MISSING-AUTO | – |
| AD18.035 | Identificarea criteriilor critice | MISSING-AUTO | – |
| AD18.036 | Identificarea criteriilor necritice | MISSING-AUTO | – |
| AD18.037 | Identificarea condițiilor de blocare | MISSING-AUTO | – |
| AD18.038 | Identificarea condițiilor de deblocare | MISSING-AUTO | – |
| AD18.039 | Identificarea regulii de aplicabilitate | MISSING-AUTO | – |
| AD18.040 | Identificarea criteriilor neaplicabile | MISSING-AUTO | – |
| AD18.041 | Separarea criteriilor neverificate de cele neîndeplinite | MISSING-AUTO | – |
| AD18.042 | Calculul gradului de pregătire conform formulei aprobate | MISSING-AUTO | – |
| AD18.043 | Limitarea indicatorului procentual la intervalul 0–100% | PARTIAL-AUTO | ANALYT |
| AD18.044 | Prevenirea dublei contabilizări a criteriilor | PARTIAL-AUTO | LEGAL |
| AD18.045 | Interzicerea compensării unei condiții critice prin alte condiții îndeplinite | PARTIAL-AUTO | PAY |
| AD18.046 | Interzicerea modificării metodologiei Master de către Admin | MISSING-AUTO | – |
| AD18.047 | Istoricul versiunilor criteriilor | MISSING-AUTO | – |
| AD18.048 | Verificarea procedurilor aprobate | MISSING-AUTO | – |
| AD18.049 | Verificarea documentației juridice | PARTIAL-AUTO | DOC, LEGAL |
| AD18.050 | Verificarea confirmărilor juridice necesare lansării | PARTIAL-AUTO | LEGAL |
| AD18.051 | Verificarea confirmărilor fiscale și contabile | PARTIAL-AUTO | LEGAL |
| AD18.052 | Verificarea contractelor operaționale | PARTIAL-AUTO | CONTR |
| AD18.053 | Verificarea mandatelor gospodăriilor | PARTIAL-AUTO | GOSP, CONTR |
| AD18.054 | Verificarea infrastructurii | PARTIAL-AUTO | EQUIP |
| AD18.055 | Verificarea disponibilității personalului | MISSING-AUTO | – |
| AD18.056 | Verificarea furnizorilor | PARTIAL-AUTO | SUPPLY |
| AD18.057 | Verificarea resurselor logistice | MISSING-AUTO | – |
| AD18.058 | Verificarea sistemelor informatice | MISSING-AUTO | – |
| AD18.059 | Verificarea procedurilor de intervenție | PARTIAL-AUTO | INC |
| AD18.060 | Verificarea canalelor de comunicare | PARTIAL-AUTO | NOTIF |
| AD18.061 | Verificarea accesului prin VAMA | PARTIAL-AUTO | VAMA |
| AD18.062 | Identificarea dependențelor nerezolvate | MISSING-AUTO | – |
| AD18.063 | Identificarea deciziilor Master restante | MISSING-AUTO | – |
| AD18.064 | Centralizarea confirmărilor specialiștilor | MISSING-AUTO | – |
| AD18.065 | Pregătirea raportului de disponibilitate | PARTIAL-AUTO | ANALYT |
| AD18.066 | Urmărirea deciziei Master de lansare | MISSING-AUTO | – |
| AD18.067 | Verificarea statutului gospodăriei | MISSING-AUTO | doar context: GOSP |
| AD18.068 | Verificarea profilului gospodarului | MISSING-AUTO | doar context: GOSP |
| AD18.069 | Verificarea identității gospodarului | PARTIAL-AUTO | GOSP, USER |
| AD18.070 | Verificarea coordonatelor geografice | PARTIAL-AUTO | MAP, ANALYT |
| AD18.071 | Verificarea apartenenței teritoriale | MISSING-AUTO | doar context: TERR |
| AD18.072 | Verificarea managerului local responsabil | MISSING-AUTO | doar context: MGR |
| AD18.073 | Verificarea managerului zonal responsabil | MISSING-AUTO | doar context: MGR |
| AD18.074 | Verificarea dosarului de înrolare | PARTIAL-AUTO | ENROL, DOC |
| AD18.075 | Verificarea documentelor contractuale | PARTIAL-AUTO | CONTR, DOC |
| AD18.076 | Verificarea mandatelor existente | PARTIAL-AUTO | CONTR |
| AD18.077 | Verificarea documentelor sanitar-veterinare | PARTIAL-AUTO | VET, DOC |
| AD18.078 | Verificarea infrastructurii | PARTIAL-AUTO | EQUIP |
| AD18.079 | Verificarea capacității aprobate | PARTIAL-AUTO | CAP |
| AD18.080 | Verificarea investițiilor necesare | PARTIAL-AUTO | INV |
| AD18.081 | Verificarea finalizării investițiilor | PARTIAL-AUTO | INV |
| AD18.082 | Verificarea depozitului propriu de furaje | PARTIAL-AUTO | FEED, DEPOT |
| AD18.083 | Verificarea instalațiilor de apă | PARTIAL-AUTO | EQUIP |
| AD18.084 | Verificarea instalațiilor electrice | PARTIAL-AUTO | EQUIP |
| AD18.085 | Verificarea echipamentelor de încălzire | PARTIAL-AUTO | EQUIP |
| AD18.086 | Verificarea echipamentelor de furajare | PARTIAL-AUTO | FEED, EQUIP |
| AD18.087 | Verificarea echipamentelor de adăpare | PARTIAL-AUTO | EQUIP |
| AD18.088 | Verificarea cântarelor | PARTIAL-AUTO | WEIGH |
| AD18.089 | Verificarea pregătirii gospodarului | MISSING-AUTO | doar context: GOSP |
| AD18.090 | Identificarea condițiilor neîndeplinite | MISSING-AUTO | – |
| AD18.091 | Confirmarea pregătirii prin AD02 | MISSING-AUTO | – |
| AD18.092 | Disponibilitatea managerilor locali | MISSING-AUTO | doar context: MGR |
| AD18.093 | Disponibilitatea managerilor zonali | MISSING-AUTO | doar context: MGR |
| AD18.094 | Disponibilitatea gospodarilor | MISSING-AUTO | doar context: GOSP |
| AD18.095 | Disponibilitatea personalului veterinar | PARTIAL-AUTO | VET |
| AD18.096 | Disponibilitatea curierilor | PARTIAL-AUTO | DELIV |
| AD18.097 | Disponibilitatea specialiștilor tehnici | MISSING-AUTO | – |
| AD18.098 | Disponibilitatea serviciilor contabile | PARTIAL-AUTO | LEGAL |
| AD18.099 | Verificarea documentelor profesionale | PARTIAL-AUTO | DOC |
| AD18.100 | Verificarea contractelor de colaborare | PARTIAL-AUTO | CONTR |
| AD18.101 | Verificarea instruirilor obligatorii | MISSING-AUTO | – |
| AD18.102 | Verificarea evaluărilor existente | MISSING-AUTO | – |
| AD18.103 | Verificarea drepturilor operaționale | MISSING-AUTO | – |
| AD18.104 | Identificarea responsabilităților neacoperite | MISSING-AUTO | – |
| AD18.105 | Identificarea teritoriilor fără acoperire | MISSING-AUTO | doar context: TERR |
| AD18.106 | Identificarea supraîncărcării personalului | MISSING-AUTO | – |
| AD18.107 | Identificarea înlocuitorilor autorizați | PARTIAL-AUTO | DOC |
| AD18.108 | Verificarea posibilității de preluare temporară | MISSING-AUTO | – |
| AD18.109 | Programarea instruirilor restante | MISSING-AUTO | – |
| AD18.110 | Escaladarea deficitului de personal | PARTIAL-AUTO | INC |
| AD18.111 | Confirmarea pregătirii personalului | MISSING-AUTO | – |
| AD18.112 | Verificarea identificatorului țarcului | PARTIAL-AUTO | TARC |
| AD18.113 | Verificarea gospodăriei de apartenență | MISSING-AUTO | doar context: GOSP |
| AD18.114 | Verificarea suprafeței utile | MISSING-AUTO | – |
| AD18.115 | Verificarea capacității aprobate | PARTIAL-AUTO | CAP |
| AD18.116 | Verificarea disponibilității fizice | MISSING-AUTO | – |
| AD18.117 | Verificarea finalizării ciclului anterior | MISSING-AUTO | doar context: LOT |
| AD18.118 | Verificarea depopulării | MISSING-AUTO | – |
| AD18.119 | Verificarea curățării | MISSING-AUTO | – |
| AD18.120 | Verificarea dezinfecției | MISSING-AUTO | – |
| AD18.121 | Verificarea repausului sanitar | PARTIAL-AUTO | VET |
| AD18.122 | Verificarea stării tehnice | MISSING-AUTO | – |
| AD18.123 | Verificarea sistemelor de adăpare | MISSING-AUTO | – |
| AD18.124 | Verificarea sistemelor de furajare | PARTIAL-AUTO | FEED |
| AD18.125 | Verificarea accesului la apă | MISSING-AUTO | – |
| AD18.126 | Verificarea sursei de energie | MISSING-AUTO | – |
| AD18.127 | Verificarea condițiilor de mediu | MISSING-AUTO | – |
| AD18.128 | Verificarea restricțiilor active | MISSING-AUTO | – |
| AD18.129 | Verificarea densității planificate | PARTIAL-AUTO | TARC |
| AD18.130 | Verificarea limitei interne de 22 kg/mp la maturitate | MISSING-AUTO | – |
| AD18.131 | Verificarea capacității rezervate | PARTIAL-AUTO | CAP |
| AD18.132 | Identificarea lucrărilor restante | MISSING-AUTO | – |
| AD18.133 | Confirmarea pregătirii tehnice prin AD17 | MISSING-AUTO | – |
| AD18.134 | Confirmarea pregătirii sanitare prin AD10 | PARTIAL-AUTO | VET |
| AD18.135 | Confirmarea disponibilității prin AD04 | MISSING-AUTO | – |
| AD18.136 | Disponibilitatea spațiului interior inițial | MISSING-AUTO | – |
| AD18.137 | Disponibilitatea țarcurilor mobile | PARTIAL-AUTO | TARC |
| AD18.138 | Verificarea suprafețelor exterioare | MISSING-AUTO | – |
| AD18.139 | Verificarea planului celor 14 poziții | PARTIAL-AUTO | TARC |
| AD18.140 | Verificarea accesibilității pozițiilor | PARTIAL-AUTO | TARC |
| AD18.141 | Verificarea traseului de deplasare | MISSING-AUTO | – |
| AD18.142 | Verificarea sistemului de deplasare | MISSING-AUTO | – |
| AD18.143 | Verificarea integrității structurii | MISSING-AUTO | – |
| AD18.144 | Verificarea protecției exterioare | MISSING-AUTO | – |
| AD18.145 | Verificarea disponibilității apei | MISSING-AUTO | – |
| AD18.146 | Verificarea echipamentelor de furajare | PARTIAL-AUTO | FEED, EQUIP |
| AD18.147 | Verificarea biosecurității | PARTIAL-AUTO | VET |
| AD18.148 | Identificarea suprafețelor restricționate | MISSING-AUTO | – |
| AD18.149 | Identificarea lucrărilor preventive restante | MISSING-AUTO | – |
| AD18.150 | Verificarea calendarului mutărilor zilnice | MISSING-AUTO | – |
| AD18.151 | Verificarea pregătirii gospodarului pentru rotație | PARTIAL-AUTO | GOSP, TARC |
| AD18.152 | Verificarea condițiilor tranziției către exterior | MISSING-AUTO | – |
| AD18.153 | Confirmarea pregătirii sezoniere | MISSING-AUTO | – |
| AD18.154 | Disponibilitatea spațiului interior | MISSING-AUTO | – |
| AD18.155 | Verificarea suprafeței necesare la maturitate | MISSING-AUTO | – |
| AD18.156 | Verificarea configurației interioare | MISSING-AUTO | – |
| AD18.157 | Verificarea integrității adăpostului | PARTIAL-AUTO | EQUIP |
| AD18.158 | Verificarea încălzirii | MISSING-AUTO | – |
| AD18.159 | Verificarea ventilației | MISSING-AUTO | – |
| AD18.160 | Verificarea instalațiilor electrice | PARTIAL-AUTO | EQUIP |
| AD18.161 | Verificarea disponibilității apei | MISSING-AUTO | – |
| AD18.162 | Verificarea echipamentelor de adăpare | PARTIAL-AUTO | EQUIP |
| AD18.163 | Verificarea echipamentelor de furajare | PARTIAL-AUTO | FEED, EQUIP |
| AD18.164 | Disponibilitatea materialelor de așternut | PARTIAL-AUTO | STOCK |
| AD18.165 | Capacitatea de depozitare a consumabilelor | PARTIAL-AUTO | CAP, DEPOT, STOCK |
| AD18.166 | Verificarea programului de întreținere zilnică a așternutului | PARTIAL-AUTO | STOCK |
| AD18.167 | Verificarea condițiilor de igienizare | MISSING-AUTO | – |
| AD18.168 | Identificarea riscurilor de întrerupere a utilităților | MISSING-AUTO | – |
| AD18.169 | Verificarea soluțiilor de rezervă aprobate | MISSING-AUTO | – |
| AD18.170 | Confirmarea pregătirii pentru iarnă | MISSING-AUTO | – |
| AD18.171 | Identificarea ciclului planificat | MISSING-AUTO | doar context: LOT |
| AD18.172 | Identificarea țarcului beneficiar | PARTIAL-AUTO | TARC |
| AD18.173 | Identificarea efectivului planificat | MISSING-AUTO | doar context: LOT |
| AD18.174 | Identificarea efectivului confirmat | MISSING-AUTO | doar context: LOT |
| AD18.175 | Identificarea tipului de pui | MISSING-AUTO | – |
| AD18.176 | Identificarea datei de populare | MISSING-AUTO | – |
| AD18.177 | Identificarea datei estimate de finalizare | MISSING-AUTO | – |
| AD18.178 | Verificarea duratei standard de 60 de zile | MISSING-AUTO | – |
| AD18.179 | Verificarea disponibilității puilor de o zi | MISSING-AUTO | – |
| AD18.180 | Verificarea documentelor furnizorului | PARTIAL-AUTO | SUPPLY, DOC |
| AD18.181 | Verificarea aprovizionării integrale cu furaje | PARTIAL-AUTO | FEED, SUPPLY |
| AD18.182 | Verificarea disponibilității consumabilelor | PARTIAL-AUTO | STOCK |
| AD18.183 | Verificarea disponibilității financiare | MISSING-AUTO | doar context: ECON |
| AD18.184 | Verificarea comenzilor asociate | MISSING-AUTO | – |
| AD18.185 | Verificarea capacității de producție | PARTIAL-AUTO | CAP |
| AD18.186 | Verificarea calendarului veterinar | PARTIAL-AUTO | VET |
| AD18.187 | Verificarea calendarului cântăririlor | PARTIAL-AUTO | WEIGH |
| AD18.188 | Verificarea sarcinilor zilnice generate | PARTIAL-AUTO | TASK |
| AD18.189 | Verificarea managerului responsabil | MISSING-AUTO | doar context: MGR |
| AD18.190 | Verificarea condițiilor de sacrificare planificate | PARTIAL-AUTO | SLAUGHTER |
| AD18.191 | Verificarea capacității logistice estimate | PARTIAL-AUTO | CAP |
| AD18.192 | Verificarea dependențelor preliminare | MISSING-AUTO | – |
| AD18.193 | Identificarea loturilor pregătite | MISSING-AUTO | doar context: LOT |
| AD18.194 | Identificarea loturilor blocate | MISSING-AUTO | doar context: LOT |
| AD18.195 | Confirmarea activării prin AD04 | MISSING-AUTO | – |
| AD18.196 | Verificarea furnizorului confirmat | PARTIAL-AUTO | SUPPLY |
| AD18.197 | Verificarea comenzii de achiziție | PARTIAL-AUTO | SUPPLY |
| AD18.198 | Verificarea tipului de pui comandat | MISSING-AUTO | doar context: ORD |
| AD18.199 | Verificarea efectivului comandat | MISSING-AUTO | doar context: LOT, ORD |
| AD18.200 | Verificarea efectivului confirmat de furnizor | PARTIAL-AUTO | LOT, SUPPLY |
| AD18.201 | Verificarea documentelor de proveniență | PARTIAL-AUTO | PUI, TRACE, DOC |
| AD18.202 | Verificarea documentelor sanitar-veterinare | PARTIAL-AUTO | VET, DOC |
| AD18.203 | Verificarea datei de expediere | MISSING-AUTO | – |
| AD18.204 | Verificarea condițiilor de transport documentate | PARTIAL-AUTO | DELIV, DOC |
| AD18.205 | Verificarea rutei de aprovizionare | PARTIAL-AUTO | SUPPLY |
| AD18.206 | Verificarea datei de recepție | PARTIAL-AUTO | SUPPLY |
| AD18.207 | Verificarea pregătirii țarcului | PARTIAL-AUTO | TARC |
| AD18.208 | Verificarea disponibilității gospodarului | MISSING-AUTO | doar context: GOSP |
| AD18.209 | Verificarea disponibilității managerului | MISSING-AUTO | doar context: MGR |
| AD18.210 | Verificarea responsabilităților la recepție | PARTIAL-AUTO | SUPPLY |
| AD18.211 | Identificarea riscurilor de întârziere | MISSING-AUTO | – |
| AD18.212 | Identificarea alternativelor aprobate | MISSING-AUTO | – |
| AD18.213 | Reconcilierea efectivului recepționat cu cel comandat | MISSING-AUTO | doar context: LOT, ORD |
| AD18.214 | Transmiterea diferențelor către AD04 și AD09 | MISSING-AUTO | – |
| AD18.215 | Identificarea efectivului confirmat per țarc | PARTIAL-AUTO | LOT, TARC |
| AD18.216 | Verificarea formulei aprobate de consum | MISSING-AUTO | – |
| AD18.217 | Verificarea necesarului fiecărui tip de furaj | PARTIAL-AUTO | FEED |
| AD18.218 | Verificarea necesarului pentru toate cele 60 de zile | MISSING-AUTO | – |
| AD18.219 | Verificarea cantității exacte per țarc | PARTIAL-AUTO | TARC |
| AD18.220 | Verificarea cantității totale per gospodărie | MISSING-AUTO | doar context: GOSP |
| AD18.221 | Verificarea stocurilor reziduale eligibile | PARTIAL-AUTO | STOCK, GEO |
| AD18.222 | Verificarea alocărilor existente | PARTIAL-AUTO | ALLOC |
| AD18.223 | Prevenirea dublei alocări | PARTIAL-AUTO | ALLOC |
| AD18.224 | Verificarea cantității nete de aprovizionat | PARTIAL-AUTO | SUPPLY |
| AD18.225 | Verificarea disponibilității furnizorului | PARTIAL-AUTO | SUPPLY |
| AD18.226 | Verificarea comenzii confirmate | MISSING-AUTO | – |
| AD18.227 | Verificarea disponibilității financiare | MISSING-AUTO | doar context: ECON |
| AD18.228 | Verificarea transportului resurselor | PARTIAL-AUTO | DELIV |
| AD18.229 | Disponibilitatea depozitului temporar exclusiv pentru furaje dacă este utilizat | PARTIAL-AUTO | FEED, DEPOT |
| AD18.230 | Disponibilitatea depozitului propriu al gospodăriei | PARTIAL-AUTO | GOSP, DEPOT |
| AD18.231 | Verificarea capacității de păstrare a cantității integrale | PARTIAL-AUTO | CAP |
| AD18.232 | Verificarea documentelor de conformitate | PARTIAL-AUTO | DOC |
| AD18.233 | Verificarea termenelor de utilizare | MISSING-AUTO | – |
| AD18.234 | Verificarea recepției cantitative | PARTIAL-AUTO | SUPPLY |
| AD18.235 | Verificarea alocării individuale pe țarcuri | PARTIAL-AUTO | TARC, ALLOC |
| AD18.236 | Verificarea acoperirii integrale a necesarului | MISSING-AUTO | – |
| AD18.237 | Identificarea diferențelor de aprovizionat | PARTIAL-AUTO | SUPPLY |
| AD18.238 | Blocarea activării fără aprovizionare integrală | PARTIAL-AUTO | SUPPLY |
| AD18.239 | Confirmarea pregătirii prin AD09 | MISSING-AUTO | – |
| AD18.240 | Necesarul de așternut | PARTIAL-AUTO | STOCK |
| AD18.241 | Disponibilitatea așternutului | PARTIAL-AUTO | STOCK |
| AD18.242 | Materialele de igienizare | MISSING-AUTO | – |
| AD18.243 | Materialele de biosecuritate | PARTIAL-AUTO | VET |
| AD18.244 | Materialele de ambalare | PARTIAL-AUTO | SLAUGHTER |
| AD18.245 | Materialele necesare sacrificării | PARTIAL-AUTO | SLAUGHTER |
| AD18.246 | Disponibilitatea utilităților | MISSING-AUTO | – |
| AD18.247 | Resursele veterinare stabilite de personal autorizat | PARTIAL-AUTO | VET, DOC |
| AD18.248 | Disponibilitatea pieselor de schimb | MISSING-AUTO | – |
| AD18.249 | Comenzile de aprovizionare | PARTIAL-AUTO | SUPPLY |
| AD18.250 | Stocurile existente | PARTIAL-AUTO | STOCK |
| AD18.251 | Identificarea deficitului de materiale | MISSING-AUTO | – |
| AD18.252 | Identificarea resurselor restricționate | MISSING-AUTO | – |
| AD18.253 | Verificarea termenelor de utilizare | MISSING-AUTO | – |
| AD18.254 | Generarea sarcinilor de completare | PARTIAL-AUTO | MORT, TASK |
| AD18.255 | Confirmarea disponibilității resurselor obligatorii | MISSING-AUTO | – |
| AD18.256 | Verificarea capacității disponibile pentru precomenzi | PARTIAL-AUTO | CAP |
| AD18.257 | Verificarea gospodăriilor eligibile | PARTIAL-AUTO | GOSP, GEO |
| AD18.258 | Verificarea punctelor de livrare | PARTIAL-AUTO | DELIV |
| AD18.259 | Verificarea limitei interne de 80 km în linie dreaptă | PARTIAL-AUTO | GEO |
| AD18.260 | Verificarea restricțiilor teritoriale | MISSING-AUTO | doar context: TERR |
| AD18.261 | Verificarea disponibilității produsului | MISSING-AUTO | – |
| AD18.262 | Verificarea precomenzilor confirmate | MISSING-AUTO | – |
| AD18.263 | Verificarea rezervărilor temporare | PARTIAL-AUTO | CART |
| AD18.264 | Verificarea expirării rezervărilor | PARTIAL-AUTO | CART, DOC |
| AD18.265 | Verificarea contractelor tripartite | PARTIAL-AUTO | CONTR |
| AD18.266 | Verificarea avansurilor încasate | PARTIAL-AUTO | PAY |
| AD18.267 | Verificarea asocierii precomenzilor cu loturile | MISSING-AUTO | doar context: LOT |
| AD18.268 | Prevenirea suprarezervării capacității | PARTIAL-AUTO | CAP, CART |
| AD18.269 | Verificarea termenelor estimate de livrare | PARTIAL-AUTO | DELIV |
| AD18.270 | Identificarea comenzilor potențial neacoperite | MISSING-AUTO | – |
| AD18.271 | Identificarea obligațiilor comerciale restante | MISSING-AUTO | – |
| AD18.272 | Verificarea accesului clienților la comenzile proprii | MISSING-AUTO | doar context: ORD |
| AD18.273 | Reconcilierea pregătirii comerciale prin AD05 | MISSING-AUTO | – |
| AD18.274 | Disponibilitățile financiare per gospodărie | MISSING-AUTO | doar context: GOSP, ECON |
| AD18.275 | Separarea fondurilor gospodăriilor de fondurile companiei | MISSING-AUTO | doar context: GOSP |
| AD18.276 | Verificarea conturilor bancare autorizate | PARTIAL-AUTO | DOC, USER |
| AD18.277 | Verificarea mandatelor financiare | PARTIAL-AUTO | CONTR, ECON |
| AD18.278 | Verificarea valabilității mandatelor | PARTIAL-AUTO | CONTR |
| AD18.279 | Verificarea avansurilor încasate | PARTIAL-AUTO | PAY |
| AD18.280 | Verificarea obligațiilor către furnizori | PARTIAL-AUTO | SUPPLY |
| AD18.281 | Disponibilul pentru achiziția puilor de o zi | PARTIAL-AUTO | SUPPLY |
| AD18.282 | Disponibilul pentru achiziția integrală a furajelor | PARTIAL-AUTO | FEED, SUPPLY |
| AD18.283 | Disponibilul pentru consumabile | PARTIAL-AUTO | STOCK |
| AD18.284 | Disponibilul pentru servicii veterinare | PARTIAL-AUTO | VET |
| AD18.285 | Verificarea costurilor operaționale estimate | MISSING-AUTO | doar context: ECON |
| AD18.286 | Verificarea finanțării investițiilor | PARTIAL-AUTO | INV |
| AD18.287 | Verificarea obligațiilor scadente | MISSING-AUTO | – |
| AD18.288 | Identificarea deficitelor de lichiditate | MISSING-AUTO | – |
| AD18.289 | Identificarea tranzacțiilor nereconciliate | MISSING-AUTO | – |
| AD18.290 | Identificarea obligațiilor neacoperite | MISSING-AUTO | – |
| AD18.291 | Verificarea prognozei fluxului de numerar | MISSING-AUTO | există în alt panou: SIM |
| AD18.292 | Escaladarea deficitelor către persoanele autorizate | PARTIAL-AUTO | INC, DOC |
| AD18.293 | Confirmarea pregătirii financiare prin AD06 | MISSING-AUTO | doar context: ECON |
| AD18.294 | Verificarea eligibilității gospodăriei | PARTIAL-AUTO | GOSP, GEO |
| AD18.295 | Verificarea proiectului de investiție | PARTIAL-AUTO | INV |
| AD18.296 | Verificarea catalogului aprobat | MISSING-AUTO | – |
| AD18.297 | Verificarea bugetului confirmat | MISSING-AUTO | doar context: ECON |
| AD18.298 | Verificarea documentelor de finanțare | PARTIAL-AUTO | INV, DOC |
| AD18.299 | Verificarea capitalului angajat | MISSING-AUTO | – |
| AD18.300 | Verificarea capitalului transferat | MISSING-AUTO | – |
| AD18.301 | Verificarea achizițiilor necesare | PARTIAL-AUTO | SUPPLY |
| AD18.302 | Verificarea recepției echipamentelor | PARTIAL-AUTO | SUPPLY, EQUIP |
| AD18.303 | Verificarea instalării echipamentelor | PARTIAL-AUTO | EQUIP |
| AD18.304 | Verificarea amenajării țarcurilor | PARTIAL-AUTO | TARC |
| AD18.305 | Verificarea amenajării spațiilor interioare | MISSING-AUTO | – |
| AD18.306 | Verificarea amenajării depozitului propriu de furaje | PARTIAL-AUTO | FEED, DEPOT |
| AD18.307 | Verificarea punerii în funcțiune | MISSING-AUTO | – |
| AD18.308 | Verificarea evaluării finale | MISSING-AUTO | – |
| AD18.309 | Identificarea componentelor nefinalizate | MISSING-AUTO | – |
| AD18.310 | Identificarea depășirilor de buget | MISSING-AUTO | doar context: ECON |
| AD18.311 | Identificarea întârzierilor | MISSING-AUTO | – |
| AD18.312 | Verificarea capacității efectiv obținute | PARTIAL-AUTO | LOT, CAP |
| AD18.313 | Confirmarea pregătirii investiționale prin AD07 | PARTIAL-AUTO | INV |
| AD18.314 | Verificarea documentelor gospodăriei | PARTIAL-AUTO | GOSP, DOC |
| AD18.315 | Verificarea criteriilor de conformitate | MISSING-AUTO | – |
| AD18.316 | Verificarea valabilității documentelor | PARTIAL-AUTO | DOC |
| AD18.317 | Disponibilitatea medicului veterinar | PARTIAL-AUTO | VET |
| AD18.318 | Verificarea calendarului controalelor | MISSING-AUTO | – |
| AD18.319 | Verificarea planului de biosecuritate | PARTIAL-AUTO | VET |
| AD18.320 | Verificarea instruirii gospodarului | MISSING-AUTO | doar context: GOSP |
| AD18.321 | Verificarea condițiilor de creștere | MISSING-AUTO | – |
| AD18.322 | Verificarea infrastructurii conforme | PARTIAL-AUTO | EQUIP |
| AD18.323 | Verificarea condițiilor de păstrare a furajelor | PARTIAL-AUTO | FEED |
| AD18.324 | Verificarea documentelor puilor de o zi | PARTIAL-AUTO | DOC |
| AD18.325 | Verificarea repausului sanitar | PARTIAL-AUTO | VET |
| AD18.326 | Verificarea restricțiilor epidemiologice | MISSING-AUTO | – |
| AD18.327 | Verificarea neconformităților deschise | PARTIAL-AUTO | INC |
| AD18.328 | Verificarea măsurilor corective restante | MISSING-AUTO | – |
| AD18.329 | Verificarea confirmărilor personalului competent | MISSING-AUTO | – |
| AD18.330 | Prevenirea activării în condiții sanitare neeligibile | PARTIAL-AUTO | VET, GEO |
| AD18.331 | Confirmarea pregătirii sanitar-veterinare prin AD10 | PARTIAL-AUTO | VET |
| AD18.332 | Generarea sarcinilor pentru întregul ciclu | PARTIAL-AUTO | LOT, TASK |
| AD18.333 | Repartizarea sarcinilor gospodarului | PARTIAL-AUTO | GOSP, ALLOC, TASK |
| AD18.334 | Disponibilitatea jurnalului zilnic | PARTIAL-AUTO | LOG |
| AD18.335 | Funcționalitatea încărcării fotografiilor | PARTIAL-AUTO | LOG |
| AD18.336 | Evidența efectivului zilnic | MISSING-AUTO | doar context: LOT |
| AD18.337 | Evidența mortalității | PARTIAL-AUTO | MORT |
| AD18.338 | Evidența consumului de furaje | PARTIAL-AUTO | FEED |
| AD18.339 | Evidența furajelor aruncate | PARTIAL-AUTO | FEED |
| AD18.340 | Disponibilitatea măsurătorilor de apă aplicabile | MISSING-AUTO | – |
| AD18.341 | Calendarul cântăririlor săptămânale | PARTIAL-AUTO | WEIGH |
| AD18.342 | Disponibilitatea cântarelor | PARTIAL-AUTO | WEIGH |
| AD18.343 | Generarea sarcinilor sezoniere | PARTIAL-AUTO | TASK |
| AD18.344 | Generarea sarcinilor de rotație | PARTIAL-AUTO | TARC, TASK |
| AD18.345 | Generarea sarcinilor pentru așternutul de iarnă | PARTIAL-AUTO | STOCK, TASK |
| AD18.346 | Funcționarea sistemului de alerte | PARTIAL-AUTO | NOTIF |
| AD18.347 | Funcționarea mecanismului de escaladare | PARTIAL-AUTO | INC |
| AD18.348 | Sincronizarea confirmărilor | MISSING-AUTO | – |
| AD18.349 | Confirmarea pregătirii monitorizării prin AD11 | MISSING-AUTO | – |
| AD18.350 | Identificarea loturilor apropiate de ziua 60 | MISSING-AUTO | doar context: LOT |
| AD18.351 | Verificarea efectivului disponibil | MISSING-AUTO | doar context: LOT |
| AD18.352 | Verificarea efectivului eligibil | PARTIAL-AUTO | LOT, GEO |
| AD18.353 | Verificarea calendarului sacrificării | PARTIAL-AUTO | SLAUGHTER |
| AD18.354 | Verificarea comenzilor asociate | MISSING-AUTO | – |
| AD18.355 | Verificarea personalului responsabil | MISSING-AUTO | – |
| AD18.356 | Verificarea documentației aplicabile | PARTIAL-AUTO | DOC |
| AD18.357 | Verificarea controalelor veterinare | PARTIAL-AUTO | VET |
| AD18.358 | Verificarea perioadelor de așteptare | MISSING-AUTO | – |
| AD18.359 | Verificarea restricțiilor active | MISSING-AUTO | – |
| AD18.360 | Verificarea echipamentelor de sacrificare | PARTIAL-AUTO | SLAUGHTER, EQUIP |
| AD18.361 | Verificarea condițiilor de igienă | MISSING-AUTO | – |
| AD18.362 | Verificarea disponibilității apei | MISSING-AUTO | – |
| AD18.363 | Verificarea echipamentelor de cântărire | PARTIAL-AUTO | WEIGH, EQUIP |
| AD18.364 | Verificarea materialelor de ambalare | PARTIAL-AUTO | SLAUGHTER |
| AD18.365 | Verificarea etichetării aplicabile | MISSING-AUTO | – |
| AD18.366 | Verificarea gestionării subproduselor | MISSING-AUTO | – |
| AD18.367 | Verificarea capacității logistice confirmate | PARTIAL-AUTO | CAP |
| AD18.368 | Verificarea calendarului de ridicare | MISSING-AUTO | – |
| AD18.369 | Identificarea condițiilor neîndeplinite | MISSING-AUTO | – |
| AD18.370 | Prevenirea sacrificării neeligibile | PARTIAL-AUTO | SLAUGHTER, GEO |
| AD18.371 | Confirmarea pregătirii prin AD04 și AD10 | MISSING-AUTO | – |
| AD18.372 | Verificarea comenzilor pregătite | MISSING-AUTO | – |
| AD18.373 | Verificarea cantităților reale | MISSING-AUTO | – |
| AD18.374 | Verificarea identificatorilor produselor | MISSING-AUTO | – |
| AD18.375 | Verificarea identificatorilor coletelor | PARTIAL-AUTO | DELIV |
| AD18.376 | Verificarea punctelor de livrare | PARTIAL-AUTO | DELIV |
| AD18.377 | Verificarea adreselor confirmate | PARTIAL-AUTO | ADDR |
| AD18.378 | Verificarea limitei geografice interne | PARTIAL-AUTO | MAP, ANALYT |
| AD18.379 | Verificarea disponibilității curierului | PARTIAL-AUTO | DELIV |
| AD18.380 | Verificarea acceptării misiunii | MISSING-AUTO | – |
| AD18.381 | Verificarea vehiculului frigorific | PARTIAL-AUTO | COLD |
| AD18.382 | Verificarea capacității utile | PARTIAL-AUTO | CAP |
| AD18.383 | Verificarea instalației frigorifice | PARTIAL-AUTO | COLD, EQUIP |
| AD18.384 | Verificarea echipamentelor de măsurare a temperaturii | PARTIAL-AUTO | COLD, EQUIP |
| AD18.385 | Verificarea igienizării vehiculului | MISSING-AUTO | – |
| AD18.386 | Verificarea rutei directe | MISSING-AUTO | – |
| AD18.387 | Verificarea intervalelor de livrare | PARTIAL-AUTO | DELIV |
| AD18.388 | Verificarea celor trei coduri QR | PARTIAL-AUTO | QR |
| AD18.389 | Verificarea accesului curierului prin browser și PIN | PARTIAL-AUTO | DELIV, QR |
| AD18.390 | Verificarea încărcării dovezilor fotografice | PARTIAL-AUTO | LOG, ANALYT |
| AD18.391 | Verificarea confirmării temperaturilor | PARTIAL-AUTO | COLD |
| AD18.392 | Verificarea localizării evenimentelor autorizate | PARTIAL-AUTO | COLD, DOC |
| AD18.393 | Verificarea notificării clienților | PARTIAL-AUTO | ORD, NOTIF |
| AD18.394 | Verificarea soluțiilor autorizate pentru incidente | PARTIAL-AUTO | INC, DOC |
| AD18.395 | Interzicerea depozitării intermediare a cărnii | PARTIAL-AUTO | DEPOT |
| AD18.396 | Confirmarea pregătirii prin AD08 | MISSING-AUTO | – |
| AD18.397 | Disponibilitatea platformei | MISSING-AUTO | – |
| AD18.398 | Disponibilitatea interfeței Admin | MISSING-AUTO | – |
| AD18.399 | Disponibilitatea interfețelor managerilor | MISSING-AUTO | doar context: MGR |
| AD18.400 | Disponibilitatea interfeței gospodarului | MISSING-AUTO | doar context: GOSP |
| AD18.401 | Disponibilitatea interfeței clientului | MISSING-AUTO | doar context: ORD |
| AD18.402 | Disponibilitatea interfeței curierului | PARTIAL-AUTO | DELIV |
| AD18.403 | Funcționarea autentificării | PARTIAL-AUTO | USER |
| AD18.404 | Funcționarea VAMA | PARTIAL-AUTO | VAMA |
| AD18.405 | Conectarea cartonașelor la ICA | PARTIAL-AUTO | VAMA |
| AD18.406 | Funcționarea încărcării documentelor | PARTIAL-AUTO | DOC |
| AD18.407 | Funcționarea încărcării fotografiilor | PARTIAL-AUTO | LOG |
| AD18.408 | Funcționarea notificărilor | PARTIAL-AUTO | NOTIF |
| AD18.409 | Funcționarea automatizărilor aprobate | PARTIAL-AUTO | TASK |
| AD18.410 | Sincronizarea datelor | MISSING-AUTO | – |
| AD18.411 | Funcționarea integrărilor bancare autorizate | PARTIAL-AUTO | DOC, TECH |
| AD18.412 | Disponibilitatea serviciilor de hartă | PARTIAL-AUTO | MAP |
| AD18.413 | Funcționarea serviciilor QR și PIN | PARTIAL-AUTO | QR |
| AD18.414 | Disponibilitatea asistenților AI | MISSING | Nu există asistent / agent AI în cod. |
| AD18.415 | Verificarea copiilor de siguranță raportate | PARTIAL-AUTO | ANALYT |
| AD18.416 | Verificarea rezultatelor testelor de restaurare | PARTIAL-AUTO | BACKUP |
| AD18.417 | Separarea mediilor DEMO și PRODUCTION | MISSING-AUTO | – |
| AD18.418 | Identificarea incidentelor tehnice active | PARTIAL-AUTO | INC |
| AD18.419 | Solicitarea remedierii tehnice | MISSING-AUTO | – |
| AD18.420 | Confirmarea pregătirii informatice documentate | PARTIAL-AUTO | DOC |
| AD18.421 | Registrul dependențelor aprobate | MISSING-AUTO | – |
| AD18.422 | Identificarea activităților premergătoare | MISSING-AUTO | – |
| AD18.423 | Identificarea activităților dependente | MISSING-AUTO | – |
| AD18.424 | Identificarea condițiilor obligatorii | MISSING-AUTO | – |
| AD18.425 | Identificarea condițiilor alternative aprobate | MISSING-AUTO | – |
| AD18.426 | Dependențele între module | MISSING-AUTO | – |
| AD18.427 | Dependențele între gospodării | MISSING-AUTO | doar context: GOSP |
| AD18.428 | Dependențele de furnizori comuni | PARTIAL-AUTO | SUPPLY |
| AD18.429 | Dependențele de personal comun | MISSING-AUTO | – |
| AD18.430 | Dependențele de echipamente comune | PARTIAL-AUTO | TERR, EQUIP |
| AD18.431 | Dependențele financiare | MISSING-AUTO | doar context: ECON |
| AD18.432 | Dependențele logistice | MISSING-AUTO | – |
| AD18.433 | Dependențele sanitar-veterinare | PARTIAL-AUTO | VET |
| AD18.434 | Reprezentarea grafică a dependențelor | PARTIAL-AUTO | ANALYT |
| AD18.435 | Identificarea dependențelor nerezolvate | MISSING-AUTO | – |
| AD18.436 | Identificarea blocajelor în lanț | PARTIAL-AUTO | READY |
| AD18.437 | Estimarea impactului asupra evenimentelor viitoare | MISSING-AUTO | – |
| AD18.438 | Identificarea responsabilului remedierii | MISSING-AUTO | – |
| AD18.439 | Actualizarea condițiilor după remediere | MISSING-AUTO | – |
| AD18.440 | Prevenirea ocolirii dependențelor obligatorii | MISSING-AUTO | – |
| AD18.441 | Istoricul dependențelor evaluate | MISSING-AUTO | – |
| AD18.442 | Capacitatea fizică aprobată | PARTIAL-AUTO | CAP |
| AD18.443 | Capacitatea tehnică disponibilă | PARTIAL-AUTO | CAP |
| AD18.444 | Capacitatea sanitar-veterinară eligibilă | PARTIAL-AUTO | CAP, VET, GEO |
| AD18.445 | Capacitatea acoperită financiar | PARTIAL-AUTO | CAP, ECON |
| AD18.446 | Capacitatea acoperită cu furaje | PARTIAL-AUTO | CAP, FEED |
| AD18.447 | Capacitatea acoperită cu personal | PARTIAL-AUTO | CAP |
| AD18.448 | Capacitatea acoperită logistic | PARTIAL-AUTO | CAP |
| AD18.449 | Capacitatea efectiv disponibilă pentru activare | PARTIAL-AUTO | LOT, CAP |
| AD18.450 | Capacitatea rezervată prin precomenzi | PARTIAL-AUTO | CAP |
| AD18.451 | Capacitatea comercială nealocată | PARTIAL-AUTO | CAP, ALLOC |
| AD18.452 | Capacitatea temporar indisponibilă | PARTIAL-AUTO | CAP |
| AD18.453 | Capacitatea afectată de restricții | PARTIAL-AUTO | CAP |
| AD18.454 | Capacitatea viitoare estimată | PARTIAL-AUTO | CAP |
| AD18.455 | Calendarul eliberării țarcurilor | PARTIAL-AUTO | TARC |
| AD18.456 | Calendarul repausului sanitar | PARTIAL-AUTO | VET |
| AD18.457 | Calendarul următoarelor populări | MISSING-AUTO | – |
| AD18.458 | Identificarea deficitului de capacitate | PARTIAL-AUTO | CAP |
| AD18.459 | Identificarea capacității neutilizate | PARTIAL-AUTO | CAP |
| AD18.460 | Identificarea resurselor limitative | MISSING-AUTO | – |
| AD18.461 | Corelarea capacității cu cererea | PARTIAL-AUTO | CAP, ORD |
| AD18.462 | Transmiterea necesarului suplimentar către Master | MISSING-AUTO | – |
| AD18.463 | Prognoza loturilor active pentru următoarele 7 zile | MISSING-AUTO | doar context: LOT; există în alt panou: SIM |
| AD18.464 | Prognoza loturilor active pentru următoarele 30 de zile | MISSING-AUTO | doar context: LOT; există în alt panou: SIM |
| AD18.465 | Prognoza loturilor active pentru următoarele 60 de zile | MISSING-AUTO | doar context: LOT; există în alt panou: SIM |
| AD18.466 | Prognoza necesarului de pui de o zi | PARTIAL-AUTO | PUI |
| AD18.467 | Prognoza necesarului de furaje | PARTIAL-AUTO | FEED |
| AD18.468 | Prognoza necesarului de materiale | MISSING-AUTO | există în alt panou: SIM |
| AD18.469 | Prognoza disponibilității țarcurilor | PARTIAL-AUTO | TARC |
| AD18.470 | Prognoza volumului sacrificărilor | PARTIAL-AUTO | SLAUGHTER |
| AD18.471 | Prognoza volumului livrărilor | PARTIAL-AUTO | DELIV |
| AD18.472 | Prognoza necesarului de curieri | PARTIAL-AUTO | DELIV |
| AD18.473 | Prognoza necesarului de vehicule frigorifice | PARTIAL-AUTO | COLD |
| AD18.474 | Prognoza necesarului de personal | MISSING-AUTO | există în alt panou: SIM |
| AD18.475 | Prognoza necesarului de lichidități | MISSING-AUTO | există în alt panou: SIM |
| AD18.476 | Identificarea perioadelor de suprasolicitare | MISSING-AUTO | – |
| AD18.477 | Identificarea riscurilor sezoniere | MISSING-AUTO | – |
| AD18.478 | Compararea scenariilor aprobate | MISSING-AUTO | există în alt panou: SIM |
| AD18.479 | Utilizarea datelor istorice confirmate | MISSING-AUTO | – |
| AD18.480 | Identificarea ipotezelor | MISSING-AUTO | – |
| AD18.481 | Evidențierea incertitudinii estimărilor | MISSING-AUTO | – |
| AD18.482 | Separarea prognozelor de obligațiile confirmate | MISSING-AUTO | există în alt panou: SIM |
| AD18.483 | Transmiterea scenariilor către simulatorul Master | MISSING-AUTO | există în alt panou: SIM |
| AD18.484 | Identificatorul unic al riscului | MISSING-AUTO | – |
| AD18.485 | Categoria aprobată a riscului | MISSING-AUTO | – |
| AD18.486 | Descrierea riscului | MISSING-AUTO | – |
| AD18.487 | Data identificării | MISSING-AUTO | – |
| AD18.488 | Sursa identificării | MISSING-AUTO | – |
| AD18.489 | Gospodăriile potențial afectate | MISSING-AUTO | doar context: GOSP |
| AD18.490 | Țarcurile potențial afectate | PARTIAL-AUTO | TARC |
| AD18.491 | Loturile potențial afectate | MISSING-AUTO | doar context: LOT |
| AD18.492 | Comenzile potențial afectate | MISSING-AUTO | – |
| AD18.493 | Resursele potențial afectate | MISSING-AUTO | – |
| AD18.494 | Responsabilul desemnat | MISSING-AUTO | – |
| AD18.495 | Probabilitatea evaluată | MISSING-AUTO | – |
| AD18.496 | Impactul evaluat | MISSING-AUTO | – |
| AD18.497 | Nivelul de prioritate | MISSING-AUTO | – |
| AD18.498 | Măsurile preventive aprobate | MISSING-AUTO | – |
| AD18.499 | Data următoarei reevaluări | MISSING-AUTO | – |
| AD18.500 | Identificarea riscurilor fără măsuri preventive | MISSING-AUTO | – |
| AD18.501 | Identificarea riscurilor recurente | MISSING-AUTO | – |
| AD18.502 | Identificarea riscurilor comune mai multor gospodării | MISSING-AUTO | doar context: GOSP, TERR |
| AD18.503 | Escaladarea riscurilor care depășesc mandatul Adminului | PARTIAL-AUTO | CONTR, INC |
| AD18.504 | Separarea riscurilor de incidentele produse | PARTIAL-AUTO | INC |
| AD18.505 | Istoricul evaluării riscurilor | MISSING-AUTO | – |
| AD18.506 | Identificarea gospodăriilor afectate | MISSING-AUTO | doar context: GOSP |
| AD18.507 | Identificarea țarcurilor afectate | PARTIAL-AUTO | TARC |
| AD18.508 | Identificarea loturilor afectate | MISSING-AUTO | doar context: LOT |
| AD18.509 | Identificarea sursei defecțiunii | MISSING-AUTO | – |
| AD18.510 | Identificarea duratei întreruperii | MISSING-AUTO | – |
| AD18.511 | Disponibilitatea surselor de rezervă aprobate | MISSING-AUTO | – |
| AD18.512 | Verificarea eligibilității sursei alternative | PARTIAL-AUTO | GEO |
| AD18.513 | Solicitarea intervenției specialistului | PARTIAL-AUTO | INC |
| AD18.514 | Generarea sarcinilor urgente | PARTIAL-AUTO | TASK |
| AD18.515 | Notificarea managerului local | PARTIAL-AUTO | MGR, NOTIF |
| AD18.516 | Notificarea personalului veterinar unde este necesar | PARTIAL-AUTO | VET, NOTIF |
| AD18.517 | Monitorizarea măsurilor autorizate | PARTIAL-AUTO | DOC |
| AD18.518 | Actualizarea statutului operațional | MISSING-AUTO | – |
| AD18.519 | Confirmarea restabilirii alimentării | MISSING-AUTO | – |
| AD18.520 | Verificarea condițiilor înainte de reluare | MISSING-AUTO | – |
| AD18.521 | Istoricul incidentelor privind apa | PARTIAL-AUTO | INC |
| AD18.522 | Identificarea întreruperilor de energie | MISSING-AUTO | – |
| AD18.523 | Identificarea gospodăriilor afectate | MISSING-AUTO | doar context: GOSP |
| AD18.524 | Identificarea echipamentelor afectate | PARTIAL-AUTO | EQUIP |
| AD18.525 | Identificarea încălzirii afectate | MISSING-AUTO | – |
| AD18.526 | Identificarea ventilației afectate | MISSING-AUTO | – |
| AD18.527 | Identificarea instalațiilor de adăpare afectate | PARTIAL-AUTO | EQUIP |
| AD18.528 | Identificarea echipamentelor digitale afectate | PARTIAL-AUTO | EQUIP |
| AD18.529 | Identificarea soluțiilor de rezervă aprobate | MISSING-AUTO | – |
| AD18.530 | Verificarea disponibilității soluțiilor de rezervă | MISSING-AUTO | – |
| AD18.531 | Solicitarea intervenției personalului calificat | PARTIAL-AUTO | INC |
| AD18.532 | Notificarea responsabililor | PARTIAL-AUTO | NOTIF |
| AD18.533 | Escaladarea riscurilor pentru bunăstarea păsărilor | PARTIAL-AUTO | VET, INC |
| AD18.534 | Monitorizarea intervenției | PARTIAL-AUTO | INC |
| AD18.535 | Confirmarea restabilirii alimentării | MISSING-AUTO | – |
| AD18.536 | Verificarea funcționalității echipamentelor | PARTIAL-AUTO | EQUIP |
| AD18.537 | Confirmarea reluării autorizate a activității | PARTIAL-AUTO | DOC |
| AD18.538 | Identificarea deficitului neprevăzut | MISSING-AUTO | – |
| AD18.539 | Identificarea țarcului afectat | PARTIAL-AUTO | TARC |
| AD18.540 | Identificarea cantității rămase | MISSING-AUTO | – |
| AD18.541 | Calculul necesarului pentru perioada rămasă | MISSING-AUTO | – |
| AD18.542 | Identificarea cauzei documentate a deficitului | PARTIAL-AUTO | DOC |
| AD18.543 | Identificarea stocurilor deteriorate | PARTIAL-AUTO | STOCK |
| AD18.544 | Identificarea stocurilor restricționate | PARTIAL-AUTO | STOCK |
| AD18.545 | Identificarea diferențelor de inventar | MISSING-AUTO | – |
| AD18.546 | Identificarea furnizorilor alternativi aprobați | PARTIAL-AUTO | SUPPLY |
| AD18.547 | Identificarea stocurilor eligibile nealocate | PARTIAL-AUTO | STOCK, ALLOC, GEO |
| AD18.548 | Verificarea disponibilității transportului | PARTIAL-AUTO | DELIV |
| AD18.549 | Verificarea disponibilității financiare | MISSING-AUTO | doar context: ECON |
| AD18.550 | Solicitarea aprovizionării suplimentare excepționale | PARTIAL-AUTO | SUPPLY |
| AD18.551 | Verificarea aprobării necesare | PARTIAL-AUTO | TASK |
| AD18.552 | Prevenirea modificării neautorizate a schemei de furajare | PARTIAL-AUTO | FEED, DOC |
| AD18.553 | Prevenirea utilizării furajelor restricționate | PARTIAL-AUTO | FEED |
| AD18.554 | Confirmarea recepției suplimentare | PARTIAL-AUTO | SUPPLY |
| AD18.555 | Reconcilierea costurilor prin AD06 | MISSING-AUTO | doar context: ECON |
| AD18.556 | Confirmarea acoperirii necesarului rămas | MISSING-AUTO | – |
| AD18.557 | Istoricul incidentelor de furajare | PARTIAL-AUTO | FEED, INC |
| AD18.558 | Identificarea întârzierilor furnizorilor | PARTIAL-AUTO | SUPPLY |
| AD18.559 | Identificarea resurselor indisponibile | MISSING-AUTO | – |
| AD18.560 | Identificarea comenzilor de achiziție afectate | PARTIAL-AUTO | SUPPLY |
| AD18.561 | Identificarea gospodăriilor afectate | MISSING-AUTO | doar context: GOSP |
| AD18.562 | Identificarea loturilor afectate | MISSING-AUTO | doar context: LOT |
| AD18.563 | Identificarea furnizorilor de rezervă aprobați | PARTIAL-AUTO | SUPPLY |
| AD18.564 | Identificarea ofertelor contractuale existente | PARTIAL-AUTO | CONTR |
| AD18.565 | Verificarea compatibilității alternativelor | MISSING-AUTO | – |
| AD18.566 | Verificarea disponibilității financiare | MISSING-AUTO | doar context: ECON |
| AD18.567 | Coordonarea transportului alternativ autorizat | PARTIAL-AUTO | DELIV, DOC |
| AD18.568 | Reprogramarea recepțiilor | MISSING-AUTO | – |
| AD18.569 | Verificarea documentelor resurselor alternative | PARTIAL-AUTO | DOC |
| AD18.570 | Evaluarea impactului asupra populării | MISSING-AUTO | – |
| AD18.571 | Evaluarea impactului asupra producției active | MISSING-AUTO | – |
| AD18.572 | Escaladarea excepțiilor către Master | PARTIAL-AUTO | INC |
| AD18.573 | Confirmarea restabilirii aprovizionării | PARTIAL-AUTO | SUPPLY |
| AD18.574 | Identificarea echipamentelor critice indisponibile | PARTIAL-AUTO | EQUIP |
| AD18.575 | Identificarea gospodăriilor afectate | MISSING-AUTO | doar context: GOSP |
| AD18.576 | Identificarea țarcurilor afectate | PARTIAL-AUTO | TARC |
| AD18.577 | Identificarea activităților dependente | MISSING-AUTO | – |
| AD18.578 | Identificarea echipamentelor de rezervă aprobate | PARTIAL-AUTO | EQUIP |
| AD18.579 | Identificarea pieselor compatibile | MISSING-AUTO | – |
| AD18.580 | Identificarea specialiștilor disponibili | MISSING-AUTO | – |
| AD18.581 | Evaluarea posibilității de reparare | MISSING-AUTO | – |
| AD18.582 | Evaluarea posibilității de înlocuire | MISSING-AUTO | – |
| AD18.583 | Verificarea garanțiilor | MISSING-AUTO | – |
| AD18.584 | Solicitarea intervențiilor prin AD17 | PARTIAL-AUTO | INC |
| AD18.585 | Generarea sarcinilor prioritare | PARTIAL-AUTO | TASK |
| AD18.586 | Monitorizarea duratei indisponibilității | MISSING-AUTO | – |
| AD18.587 | Aplicarea restricțiilor operaționale | MISSING-AUTO | – |
| AD18.588 | Confirmarea remedierii tehnice | MISSING-AUTO | – |
| AD18.589 | Confirmarea ridicării autorizate a restricțiilor | PARTIAL-AUTO | DOC |
| AD18.590 | Actualizarea capacității disponibile | PARTIAL-AUTO | CAP |
| AD18.591 | Identificarea indisponibilității gospodarului | MISSING-AUTO | doar context: GOSP |
| AD18.592 | Identificarea indisponibilității managerului local | MISSING-AUTO | doar context: MGR |
| AD18.593 | Identificarea indisponibilității managerului zonal | MISSING-AUTO | doar context: MGR |
| AD18.594 | Identificarea indisponibilității medicului veterinar | PARTIAL-AUTO | VET |
| AD18.595 | Identificarea indisponibilității curierului | PARTIAL-AUTO | DELIV |
| AD18.596 | Identificarea indisponibilității specialistului tehnic | MISSING-AUTO | – |
| AD18.597 | Identificarea responsabilităților afectate | MISSING-AUTO | – |
| AD18.598 | Identificarea sarcinilor urgente neacoperite | PARTIAL-AUTO | TASK |
| AD18.599 | Identificarea înlocuitorilor autorizați | PARTIAL-AUTO | DOC |
| AD18.600 | Verificarea disponibilității înlocuitorului | MISSING-AUTO | – |
| AD18.601 | Verificarea competențelor aplicabile | MISSING-AUTO | – |
| AD18.602 | Verificarea drepturilor prin VAMA | PARTIAL-AUTO | VAMA |
| AD18.603 | Realocarea temporară conform mandatului | PARTIAL-AUTO | ALLOC, CONTR |
| AD18.604 | Predarea documentată a responsabilităților | PARTIAL-AUTO | DELIV, DOC |
| AD18.605 | Monitorizarea sarcinilor realocate | PARTIAL-AUTO | ALLOC, TASK |
| AD18.606 | Revocarea accesului temporar | MISSING-AUTO | – |
| AD18.607 | Confirmarea revenirii responsabilului inițial | MISSING-AUTO | – |
| AD18.608 | Istoricul înlocuirilor temporare | MISSING-AUTO | – |
| AD18.609 | Identificarea deficitului financiar per gospodărie | MISSING-AUTO | doar context: GOSP, ECON |
| AD18.610 | Identificarea obligațiilor scadente neacoperite | MISSING-AUTO | – |
| AD18.611 | Identificarea achizițiilor afectate | PARTIAL-AUTO | SUPPLY |
| AD18.612 | Identificarea loturilor afectate | MISSING-AUTO | doar context: LOT |
| AD18.613 | Identificarea remunerațiilor potențial afectate | MISSING-AUTO | – |
| AD18.614 | Identificarea rambursărilor potențial afectate | PARTIAL-AUTO | INV |
| AD18.615 | Identificarea restituirilor afectate | MISSING-AUTO | – |
| AD18.616 | Verificarea tranzacțiilor în așteptare | MISSING-AUTO | – |
| AD18.617 | Verificarea plăților respinse de bancă | PARTIAL-AUTO | PAY |
| AD18.618 | Verificarea statutului mandatelor | PARTIAL-AUTO | CONTR |
| AD18.619 | Identificarea indisponibilității integrărilor financiare | MISSING-AUTO | doar context: ECON, TECH |
| AD18.620 | Solicitarea reconcilierii manuale autorizate | PARTIAL-AUTO | DOC |
| AD18.621 | Prevenirea executării duplicate a plăților | PARTIAL-AUTO | PAY |
| AD18.622 | Prevenirea utilizării neautorizate a fondurilor altor gospodării | PARTIAL-AUTO | GOSP, DOC |
| AD18.623 | Escaladarea deficitului către Master și responsabilii financiari | PARTIAL-AUTO | ECON, INC |
| AD18.624 | Monitorizarea soluționării | MISSING-AUTO | – |
| AD18.625 | Confirmarea reluării operațiunilor financiare | MISSING-AUTO | doar context: ECON |
| AD18.626 | Identificarea indisponibilității curierului | PARTIAL-AUTO | DELIV |
| AD18.627 | Identificarea defecțiunii vehiculului | MISSING-AUTO | – |
| AD18.628 | Identificarea defecțiunii frigorifice | PARTIAL-AUTO | COLD |
| AD18.629 | Identificarea rutei întrerupte | MISSING-AUTO | – |
| AD18.630 | Identificarea punctelor de livrare inaccesibile | PARTIAL-AUTO | DELIV |
| AD18.631 | Identificarea comenzilor afectate | MISSING-AUTO | – |
| AD18.632 | Identificarea coletelor afectate | PARTIAL-AUTO | DELIV |
| AD18.633 | Identificarea responsabilului curent pentru produse | MISSING-AUTO | – |
| AD18.634 | Identificarea vehiculelor conforme disponibile | MISSING-AUTO | – |
| AD18.635 | Identificarea curierilor autorizați disponibili | PARTIAL-AUTO | DELIV, DOC |
| AD18.636 | Verificarea capacității alternative de transport | PARTIAL-AUTO | CAP, DELIV |
| AD18.637 | Verificarea continuității lanțului frigorific | PARTIAL-AUTO | COLD, BACKUP |
| AD18.638 | Solicitarea evaluării produselor potențial afectate | MISSING-AUTO | – |
| AD18.639 | Realocarea autorizată a misiunii | PARTIAL-AUTO | ALLOC, DOC |
| AD18.640 | Replanificarea traseului direct | MISSING-AUTO | – |
| AD18.641 | Notificarea clienților conform procedurii | PARTIAL-AUTO | ORD, NOTIF |
| AD18.642 | Prevenirea depozitării intermediare a cărnii | PARTIAL-AUTO | DEPOT |
| AD18.643 | Prevenirea livrării produselor restricționate | PARTIAL-AUTO | DELIV |
| AD18.644 | Evidența transferurilor autorizate de responsabilitate | PARTIAL-AUTO | DOC |
| AD18.645 | Confirmarea rezultatului prin AD08 | MISSING-AUTO | – |
| AD18.646 | Identificarea incidentelor sanitare critice | PARTIAL-AUTO | VET, INC |
| AD18.647 | Identificarea suspiciunilor epidemiologice | PARTIAL-AUTO | VET |
| AD18.648 | Identificarea gospodăriilor potențial afectate | MISSING-AUTO | doar context: GOSP |
| AD18.649 | Identificarea loturilor potențial afectate | MISSING-AUTO | doar context: LOT |
| AD18.650 | Identificarea furnizorilor comuni | PARTIAL-AUTO | SUPPLY |
| AD18.651 | Identificarea loturilor comune de furaje | PARTIAL-AUTO | TERR, LOT, FEED |
| AD18.652 | Identificarea transporturilor comune relevante | PARTIAL-AUTO | TERR, DELIV |
| AD18.653 | Notificarea personalului competent | PARTIAL-AUTO | NOTIF |
| AD18.654 | Verificarea măsurilor dispuse | MISSING-AUTO | – |
| AD18.655 | Aplicarea restricțiilor autorizate | PARTIAL-AUTO | DOC |
| AD18.656 | Identificarea capacității devenite indisponibile | PARTIAL-AUTO | CAP, ECON |
| AD18.657 | Identificarea comenzilor afectate | MISSING-AUTO | – |
| AD18.658 | Interzicerea substituirii deciziilor veterinare prin decizii administrative | PARTIAL-AUTO | VET |
| AD18.659 | Monitorizarea măsurilor corective | MISSING-AUTO | – |
| AD18.660 | Evidența comunicărilor către autorități | PARTIAL-AUTO | NOTIF |
| AD18.661 | Verificarea confirmării ridicării restricțiilor | MISSING-AUTO | – |
| AD18.662 | Actualizarea capacității după eliberarea autorizată | PARTIAL-AUTO | CAP, DOC |
| AD18.663 | Confirmarea reluării prin AD10 | MISSING-AUTO | – |
| AD18.664 | Identificarea avertizărilor meteorologice disponibile | PARTIAL-AUTO | WEATHER |
| AD18.665 | Identificarea gospodăriilor potențial afectate | MISSING-AUTO | doar context: GOSP |
| AD18.666 | Identificarea țarcurilor exterioare expuse | PARTIAL-AUTO | TARC |
| AD18.667 | Identificarea riscurilor asupra infrastructurii | PARTIAL-AUTO | EQUIP |
| AD18.668 | Identificarea riscurilor asupra alimentării cu apă | MISSING-AUTO | – |
| AD18.669 | Identificarea riscurilor asupra alimentării cu energie | MISSING-AUTO | – |
| AD18.670 | Identificarea riscurilor asupra transporturilor | PARTIAL-AUTO | DELIV |
| AD18.671 | Identificarea suprafețelor de rotație indisponibile | PARTIAL-AUTO | TARC |
| AD18.672 | Identificarea măsurilor preventive aprobate | MISSING-AUTO | – |
| AD18.673 | Identificarea echipamentelor de protecție disponibile | PARTIAL-AUTO | EQUIP |
| AD18.674 | Notificarea responsabililor | PARTIAL-AUTO | NOTIF |
| AD18.675 | Solicitarea verificărilor în teren | MISSING-AUTO | – |
| AD18.676 | Monitorizarea condițiilor raportate | PARTIAL-AUTO | ANALYT |
| AD18.677 | Reprogramarea activităților în limitele procedurilor | MISSING-AUTO | – |
| AD18.678 | Escaladarea situațiilor care necesită decizie competentă | PARTIAL-AUTO | INC |
| AD18.679 | Documentarea incidentelor | PARTIAL-AUTO | INC, DOC |
| AD18.680 | Confirmarea restabilirii condițiilor operaționale | MISSING-AUTO | – |
| AD18.681 | Registrul întreruperilor informatice | MISSING-AUTO | – |
| AD18.682 | Identificarea serviciului indisponibil | MISSING-AUTO | – |
| AD18.683 | Identificarea interfețelor afectate | MISSING-AUTO | – |
| AD18.684 | Identificarea utilizatorilor afectați | PARTIAL-AUTO | USER |
| AD18.685 | Identificarea operațiunilor neprocesate | MISSING-AUTO | – |
| AD18.686 | Identificarea confirmărilor nesincronizate | MISSING-AUTO | – |
| AD18.687 | Identificarea documentelor neîncărcate | PARTIAL-AUTO | DOC |
| AD18.688 | Identificarea fotografiilor neîncărcate | PARTIAL-AUTO | LOG |
| AD18.689 | Identificarea notificărilor netransmise | PARTIAL-AUTO | NOTIF |
| AD18.690 | Identificarea automatizărilor eșuate | PARTIAL-AUTO | TASK |
| AD18.691 | Identificarea plăților cu statut neclar | PARTIAL-AUTO | PAY |
| AD18.692 | Identificarea misiunilor logistice afectate | MISSING-AUTO | – |
| AD18.693 | Activarea procedurii alternative aprobate | MISSING-AUTO | – |
| AD18.694 | Înregistrarea temporară locală unde este implementată | MISSING-AUTO | – |
| AD18.695 | Separarea orei executării de ora sincronizării | MISSING-AUTO | – |
| AD18.696 | Solicitarea intervenției tehnice | PARTIAL-AUTO | INC |
| AD18.697 | Monitorizarea remedierii | MISSING-AUTO | – |
| AD18.698 | Confirmarea disponibilității serviciului | MISSING-AUTO | – |
| AD18.699 | Reluarea autorizată a sincronizării | PARTIAL-AUTO | DOC |
| AD18.700 | Prevenirea operațiunilor duplicate | MISSING-AUTO | – |
| AD18.701 | Reconcilierea evenimentelor după restabilire | MISSING-AUTO | – |
| AD18.702 | Confirmarea integrității datelor de către responsabilul tehnic | MISSING-AUTO | – |
| AD18.703 | Istoricul indisponibilităților informatice | MISSING-AUTO | – |
| AD18.704 | Identificarea canalului indisponibil | MISSING-AUTO | – |
| AD18.705 | Identificarea destinatarilor afectați | MISSING-AUTO | – |
| AD18.706 | Identificarea notificărilor critice netransmise | PARTIAL-AUTO | NOTIF |
| AD18.707 | Identificarea notificărilor comerciale netransmise | PARTIAL-AUTO | NOTIF |
| AD18.708 | Identificarea comunicărilor operaționale restante | PARTIAL-AUTO | NOTIF |
| AD18.709 | Identificarea canalelor alternative aprobate | MISSING-AUTO | – |
| AD18.710 | Verificarea accesului la datele de contact autorizate | PARTIAL-AUTO | DOC |
| AD18.711 | Retransmiterea autorizată a mesajelor critice | PARTIAL-AUTO | DOC, NOTIF |
| AD18.712 | Prevenirea divulgării informațiilor sensibile | MISSING-AUTO | – |
| AD18.713 | Prevenirea notificărilor duplicate | PARTIAL-AUTO | NOTIF |
| AD18.714 | Monitorizarea confirmărilor de primire | MISSING-AUTO | – |
| AD18.715 | Escaladarea comunicărilor urgente neconfirmate | PARTIAL-AUTO | INC, NOTIF |
| AD18.716 | Reconcilierea istoricului comunicărilor | PARTIAL-AUTO | NOTIF |
| AD18.717 | Confirmarea restabilirii canalelor | MISSING-AUTO | – |
| AD18.718 | Identificarea efectivului real disponibil | MISSING-AUTO | doar context: LOT |
| AD18.719 | Identificarea efectivului eligibil estimat | PARTIAL-AUTO | LOT, GEO |
| AD18.720 | Identificarea mortalității confirmate | PARTIAL-AUTO | MORT |
| AD18.721 | Identificarea abaterilor de greutate | PARTIAL-AUTO | WEIGH, INC |
| AD18.722 | Identificarea diferențelor dintre producția estimată și cea reală | MISSING-AUTO | – |
| AD18.723 | Identificarea comenzilor afectate | MISSING-AUTO | – |
| AD18.724 | Identificarea cantităților contractuale neacoperite | PARTIAL-AUTO | CONTR |
| AD18.725 | Identificarea capacității alternative eligibile | PARTIAL-AUTO | CAP, GEO |
| AD18.726 | Verificarea posibilității realocării autorizate | PARTIAL-AUTO | ALLOC, DOC |
| AD18.727 | Verificarea limitei geografice pentru alternativa propusă | PARTIAL-AUTO | MAP, ANALYT |
| AD18.728 | Verificarea compatibilității produsului | MISSING-AUTO | – |
| AD18.729 | Verificarea trasabilității loturilor alternative | PARTIAL-AUTO | LOT, TRACE |
| AD18.730 | Verificarea condițiilor contractuale | PARTIAL-AUTO | CONTR |
| AD18.731 | Verificarea posibilității livrării decalate | PARTIAL-AUTO | DELIV |
| AD18.732 | Verificarea posibilității livrării parțiale | PARTIAL-AUTO | DELIV |
| AD18.733 | Prevenirea suplimentelor de preț pentru compensarea deficitului | PARTIAL-AUTO | PAY, PRICE |
| AD18.734 | Notificarea clientului conform procedurii | PARTIAL-AUTO | ORD, NOTIF |
| AD18.735 | Monitorizarea îndeplinirii obligațiilor comerciale | MISSING-AUTO | – |
| AD18.736 | Reconcilierea cantităților prin AD05 | MISSING-AUTO | – |
| AD18.737 | Reconcilierea impactului financiar prin AD06 | MISSING-AUTO | doar context: ECON |
| AD18.738 | Identificarea deficitului per țarc | PARTIAL-AUTO | TARC |
| AD18.739 | Identificarea deficitului per gospodărie | MISSING-AUTO | doar context: GOSP |
| AD18.740 | Identificarea deficitului per teritoriu | MISSING-AUTO | doar context: TERR |
| AD18.741 | Identificarea deficitului sezonier | MISSING-AUTO | – |
| AD18.742 | Identificarea cauzei deficitului | MISSING-AUTO | – |
| AD18.743 | Identificarea capacității temporar indisponibile | PARTIAL-AUTO | CAP |
| AD18.744 | Identificarea capacității alternative | PARTIAL-AUTO | CAP |
| AD18.745 | Verificarea eligibilității capacității alternative | PARTIAL-AUTO | CAP, GEO |
| AD18.746 | Evaluarea impactului asupra comenzilor confirmate | MISSING-AUTO | – |
| AD18.747 | Evaluarea impactului asupra precomenzilor viitoare | MISSING-AUTO | – |
| AD18.748 | Blocarea rezervărilor neacoperite | PARTIAL-AUTO | CART |
| AD18.749 | Propunerea realocărilor în businessul existent | PARTIAL-AUTO | ALLOC |
| AD18.750 | Solicitarea reparațiilor necesare | PARTIAL-AUTO | EQUIP |
| AD18.751 | Solicitarea investițiilor deja aprobate | PARTIAL-AUTO | INV |
| AD18.752 | Transmiterea propunerilor de extindere către Master | MISSING-AUTO | – |
| AD18.753 | Actualizarea capacității după remediere | PARTIAL-AUTO | CAP |
| AD18.754 | Identificatorul unic al incidentului | PARTIAL-AUTO | INC |
| AD18.755 | Categoria incidentului | PARTIAL-AUTO | INC |
| AD18.756 | Data și ora începerii | MISSING-AUTO | – |
| AD18.757 | Data și ora identificării | MISSING-AUTO | – |
| AD18.758 | Persoana care raportează | PARTIAL-AUTO | ANALYT |
| AD18.759 | Descrierea situației constatate | MISSING-AUTO | – |
| AD18.760 | Sursele informaționale asociate | MISSING-AUTO | – |
| AD18.761 | Gospodăriile afectate | MISSING-AUTO | doar context: GOSP |
| AD18.762 | Țarcurile afectate | PARTIAL-AUTO | TARC |
| AD18.763 | Loturile afectate | MISSING-AUTO | doar context: LOT |
| AD18.764 | Comenzile afectate | MISSING-AUTO | – |
| AD18.765 | Echipamentele afectate | PARTIAL-AUTO | EQUIP |
| AD18.766 | Serviciile afectate | MISSING-AUTO | – |
| AD18.767 | Persoanele responsabile | MISSING-AUTO | – |
| AD18.768 | Nivelul de prioritate | MISSING-AUTO | – |
| AD18.769 | Statutul curent | MISSING-AUTO | – |
| AD18.770 | Dovezile asociate | MISSING-AUTO | – |
| AD18.771 | Evaluările competente înregistrate | MISSING-AUTO | – |
| AD18.772 | Măsurile autorizate | PARTIAL-AUTO | DOC |
| AD18.773 | Sarcinile generate | PARTIAL-AUTO | TASK |
| AD18.774 | Termenele de remediere | MISSING-AUTO | – |
| AD18.775 | Restricțiile instituite | MISSING-AUTO | – |
| AD18.776 | Impactul operațional confirmat | MISSING-AUTO | – |
| AD18.777 | Impactul financiar confirmat | MISSING-AUTO | doar context: ECON |
| AD18.778 | Data și ora soluționării | MISSING-AUTO | – |
| AD18.779 | Durata totală a incidentului | PARTIAL-AUTO | INC |
| AD18.780 | Dosarul complet al incidentului | PARTIAL-AUTO | INC, DOC |
| AD18.781 | Registrul procedurilor aprobate | MISSING-AUTO | – |
| AD18.782 | Identificatorul procedurii | MISSING-AUTO | – |
| AD18.783 | Versiunea aplicabilă | MISSING-AUTO | – |
| AD18.784 | Evenimentul declanșator | MISSING-AUTO | – |
| AD18.785 | Condițiile necesare activării | MISSING-AUTO | – |
| AD18.786 | Identificarea persoanei autorizate să activeze procedura | PARTIAL-AUTO | DOC |
| AD18.787 | Identificarea incidentului asociat | PARTIAL-AUTO | INC |
| AD18.788 | Verificarea condițiilor de activare | MISSING-AUTO | – |
| AD18.789 | Confirmarea activării autorizate | PARTIAL-AUTO | DOC |
| AD18.790 | Generarea sarcinilor prevăzute | PARTIAL-AUTO | TASK |
| AD18.791 | Repartizarea responsabilităților | PARTIAL-AUTO | ALLOC |
| AD18.792 | Notificarea participanților | PARTIAL-AUTO | NOTIF |
| AD18.793 | Monitorizarea executării măsurilor | MISSING-AUTO | – |
| AD18.794 | Verificarea termenelor | MISSING-AUTO | – |
| AD18.795 | Identificarea măsurilor neexecutate | MISSING-AUTO | – |
| AD18.796 | Monitorizarea obiectivelor de restabilire | MISSING-AUTO | – |
| AD18.797 | Escaladarea excepțiilor către Master | PARTIAL-AUTO | INC |
| AD18.798 | Verificarea condițiilor de dezactivare | MISSING-AUTO | – |
| AD18.799 | Confirmarea închiderii procedurii | MISSING-AUTO | – |
| AD18.800 | Istoricul activărilor | MISSING-AUTO | – |
| AD18.801 | Registrul intervențiilor active | PARTIAL-AUTO | INC |
| AD18.802 | Identificarea incidentelor cu resurse comune | PARTIAL-AUTO | TERR, INC |
| AD18.803 | Identificarea responsabililor implicați în mai multe intervenții | PARTIAL-AUTO | INC |
| AD18.804 | Identificarea conflictelor de programare | MISSING-AUTO | – |
| AD18.805 | Identificarea deficitului de specialiști | MISSING-AUTO | – |
| AD18.806 | Identificarea deficitului de vehicule | MISSING-AUTO | – |
| AD18.807 | Identificarea deficitului de echipamente | PARTIAL-AUTO | EQUIP |
| AD18.808 | Identificarea deficitului de materiale | MISSING-AUTO | – |
| AD18.809 | Aplicarea priorităților aprobate | MISSING-AUTO | – |
| AD18.810 | Identificarea intervențiilor executabile în paralel | PARTIAL-AUTO | INC |
| AD18.811 | Identificarea intervențiilor dependente | PARTIAL-AUTO | INC |
| AD18.812 | Realocarea autorizată a resurselor | PARTIAL-AUTO | ALLOC, DOC |
| AD18.813 | Coordonarea managerilor locali | MISSING-AUTO | doar context: MGR |
| AD18.814 | Coordonarea managerilor zonali | MISSING-AUTO | doar context: MGR |
| AD18.815 | Escaladarea intervențiilor neacoperite | PARTIAL-AUTO | INC |
| AD18.816 | Monitorizarea progresului consolidat | MISSING-AUTO | – |
| AD18.817 | Identificarea blocajelor secundare | PARTIAL-AUTO | READY |
| AD18.818 | Confirmarea închiderii intervențiilor | PARTIAL-AUTO | INC |
| AD18.819 | Identificarea obiectului care necesită suspendare | PARTIAL-AUTO | USER |
| AD18.820 | Identificarea motivului documentat | PARTIAL-AUTO | DOC |
| AD18.821 | Identificarea persoanei competente care dispune suspendarea | PARTIAL-AUTO | USER |
| AD18.822 | Identificarea categoriei suspendării | PARTIAL-AUTO | USER |
| AD18.823 | Stabilirea domeniului afectat conform deciziei autorizate | PARTIAL-AUTO | DOC |
| AD18.824 | Identificarea activităților care trebuie oprite | MISSING-AUTO | – |
| AD18.825 | Identificarea activităților obligatorii care trebuie continuate | MISSING-AUTO | – |
| AD18.826 | Menținerea îngrijirii păsărilor conform indicațiilor competente | PARTIAL-AUTO | LOG |
| AD18.827 | Blocarea precomenzilor neeligibile | PARTIAL-AUTO | GEO |
| AD18.828 | Blocarea activărilor neeligibile | PARTIAL-AUTO | GEO |
| AD18.829 | Blocarea sacrificărilor restricționate | PARTIAL-AUTO | SLAUGHTER |
| AD18.830 | Blocarea livrărilor restricționate | PARTIAL-AUTO | DELIV |
| AD18.831 | Identificarea obligațiilor financiare care rămân aplicabile | MISSING-AUTO | doar context: ECON |
| AD18.832 | Notificarea responsabililor | PARTIAL-AUTO | NOTIF |
| AD18.833 | Notificarea clienților afectați conform procedurii | PARTIAL-AUTO | ORD, NOTIF |
| AD18.834 | Monitorizarea condițiilor de remediere | MISSING-AUTO | – |
| AD18.835 | Păstrarea datelor istorice | MISSING-AUTO | – |
| AD18.836 | Prevenirea suspendării arbitrare a activităților obligatorii | PARTIAL-AUTO | USER |
| AD18.837 | Istoricul suspendărilor | PARTIAL-AUTO | USER |
| AD18.838 | Identificarea incidentului soluționat | PARTIAL-AUTO | INC |
| AD18.839 | Verificarea măsurilor de remediere | MISSING-AUTO | – |
| AD18.840 | Verificarea dovezilor de executare | MISSING-AUTO | – |
| AD18.841 | Verificarea confirmărilor personalului competent | MISSING-AUTO | – |
| AD18.842 | Verificarea funcționalității echipamentelor | PARTIAL-AUTO | EQUIP |
| AD18.843 | Verificarea disponibilității resurselor | MISSING-AUTO | – |
| AD18.844 | Verificarea condițiilor sanitar-veterinare | PARTIAL-AUTO | VET |
| AD18.845 | Verificarea restricțiilor rămase active | MISSING-AUTO | – |
| AD18.846 | Verificarea disponibilității financiare | MISSING-AUTO | doar context: ECON |
| AD18.847 | Verificarea disponibilității personalului | MISSING-AUTO | – |
| AD18.848 | Verificarea situației efectivului | MISSING-AUTO | doar context: LOT |
| AD18.849 | Verificarea comenzilor afectate | MISSING-AUTO | – |
| AD18.850 | Verificarea sarcinilor restante | PARTIAL-AUTO | TASK |
| AD18.851 | Verificarea integrității informațiilor | MISSING-AUTO | – |
| AD18.852 | Reconcilierea operațiunilor din perioada întreruperii | MISSING-AUTO | – |
| AD18.853 | Actualizarea calendarului operațional | MISSING-AUTO | – |
| AD18.854 | Actualizarea prognozelor | MISSING-AUTO | există în alt panou: SIM |
| AD18.855 | Confirmarea reluării în limitele mandatului | PARTIAL-AUTO | CONTR |
| AD18.856 | Notificarea participanților autorizați | PARTIAL-AUTO | DOC, NOTIF |
| AD18.857 | Istoricul reluărilor | MISSING-AUTO | – |
| AD18.858 | Identificarea gospodăriilor selectate pentru pilot | MISSING-AUTO | doar context: GOSP |
| AD18.859 | Identificarea managerilor desemnați | MISSING-AUTO | doar context: MGR |
| AD18.860 | Identificarea țarcurilor participante | PARTIAL-AUTO | TARC |
| AD18.861 | Identificarea efectivului aprobat | MISSING-AUTO | doar context: LOT |
| AD18.862 | Identificarea furnizorilor participanți | PARTIAL-AUTO | SUPPLY |
| AD18.863 | Identificarea personalului veterinar responsabil | PARTIAL-AUTO | VET |
| AD18.864 | Identificarea operatorilor logistici participanți | MISSING-AUTO | – |
| AD18.865 | Verificarea bugetului pilotului | MISSING-AUTO | doar context: ECON |
| AD18.866 | Verificarea condițiilor juridice confirmate | PARTIAL-AUTO | LEGAL |
| AD18.867 | Verificarea condițiilor fiscale confirmate | PARTIAL-AUTO | LEGAL |
| AD18.868 | Verificarea condițiilor operaționale | MISSING-AUTO | – |
| AD18.869 | Verificarea infrastructurii | PARTIAL-AUTO | EQUIP |
| AD18.870 | Verificarea aprovizionării integrale | PARTIAL-AUTO | SUPPLY |
| AD18.871 | Verificarea documentelor contractuale | PARTIAL-AUTO | CONTR, DOC |
| AD18.872 | Verificarea sistemelor informatice | MISSING-AUTO | – |
| AD18.873 | Verificarea accesului participanților | MISSING-AUTO | – |
| AD18.874 | Verificarea instruirii participanților | MISSING-AUTO | – |
| AD18.875 | Monitorizarea obiectivelor aprobate de Master | MISSING-AUTO | – |
| AD18.876 | Monitorizarea abaterilor | PARTIAL-AUTO | INC |
| AD18.877 | Înregistrarea constatărilor reale | MISSING-AUTO | – |
| AD18.878 | Documentarea rezultatelor pilotului | PARTIAL-AUTO | DOC |
| AD18.879 | Transmiterea raportului către Master | PARTIAL-AUTO | ANALYT |
| AD18.880 | Interzicerea lansării sau extinderii autonome a pilotului de către Admin | MISSING-AUTO | – |
| AD18.881 | Testarea înrolării gospodăriei | PARTIAL-AUTO | GOSP, ENROL |
| AD18.882 | Testarea fluxului de investiții | PARTIAL-AUTO | INV |
| AD18.883 | Testarea recepției echipamentelor | PARTIAL-AUTO | SUPPLY, EQUIP |
| AD18.884 | Testarea aprovizionării cu pui de o zi | PARTIAL-AUTO | PUI, SUPPLY |
| AD18.885 | Testarea aprovizionării integrale cu furaje | PARTIAL-AUTO | FEED, SUPPLY |
| AD18.886 | Testarea precomenzilor | MISSING-AUTO | – |
| AD18.887 | Testarea încasării avansului | PARTIAL-AUTO | PAY |
| AD18.888 | Testarea activării lotului | MISSING-AUTO | doar context: LOT |
| AD18.889 | Testarea jurnalului zilnic | PARTIAL-AUTO | LOG |
| AD18.890 | Testarea raportării mortalității | PARTIAL-AUTO | MORT, ANALYT |
| AD18.891 | Testarea cântăririlor | PARTIAL-AUTO | WEIGH |
| AD18.892 | Testarea controalelor veterinare | PARTIAL-AUTO | VET |
| AD18.893 | Testarea restricțiilor | MISSING-AUTO | – |
| AD18.894 | Testarea sacrificării | PARTIAL-AUTO | SLAUGHTER |
| AD18.895 | Testarea alocării produselor | PARTIAL-AUTO | ALLOC |
| AD18.896 | Testarea calculării prețului final | PARTIAL-AUTO | PRICE |
| AD18.897 | Testarea regularizării integrale a avansului | PARTIAL-AUTO | PAY |
| AD18.898 | Testarea celor trei coduri QR | PARTIAL-AUTO | QR |
| AD18.899 | Testarea livrării directe | PARTIAL-AUTO | DELIV |
| AD18.900 | Testarea recepției de către client | PARTIAL-AUTO | SUPPLY, ORD |
| AD18.901 | Testarea reclamațiilor | PARTIAL-AUTO | INC |
| AD18.902 | Testarea remunerațiilor | MISSING-AUTO | – |
| AD18.903 | Testarea rambursării investițiilor | PARTIAL-AUTO | INV |
| AD18.904 | Testarea închiderii lotului | MISSING-AUTO | doar context: LOT |
| AD18.905 | Înregistrarea rezultatului fiecărui test | MISSING-AUTO | – |
| AD18.906 | Simularea unui furnizor indisponibil | PARTIAL-AUTO | SUPPLY |
| AD18.907 | Simularea diferențelor la recepția puilor de o zi | MISSING-AUTO | există în alt panou: SIM |
| AD18.908 | Simularea aprovizionării incomplete cu furaje | PARTIAL-AUTO | FEED, SUPPLY |
| AD18.909 | Simularea deteriorării unui lot de furaje | PARTIAL-AUTO | LOT, FEED |
| AD18.910 | Simularea unei defecțiuni a adăpării | MISSING-AUTO | există în alt panou: SIM |
| AD18.911 | Simularea întreruperii energiei | MISSING-AUTO | există în alt panou: SIM |
| AD18.912 | Simularea indisponibilității unui manager | MISSING-AUTO | doar context: MGR; există în alt panou: SIM |
| AD18.913 | Simularea indisponibilității unui curier | PARTIAL-AUTO | DELIV |
| AD18.914 | Simularea unei defecțiuni frigorifice | PARTIAL-AUTO | COLD |
| AD18.915 | Simularea unei restricții veterinare | PARTIAL-AUTO | VET |
| AD18.916 | Simularea mortalității peste pragurile aprobate | PARTIAL-AUTO | MORT |
| AD18.917 | Simularea deficitului de producție | MISSING-AUTO | există în alt panou: SIM |
| AD18.918 | Simularea livrării parțiale | PARTIAL-AUTO | DELIV |
| AD18.919 | Simularea livrării nereușite | PARTIAL-AUTO | DELIV |
| AD18.920 | Simularea unei plăți respinse | PARTIAL-AUTO | PAY |
| AD18.921 | Simularea unei tranzacții potențial duplicate | MISSING-AUTO | există în alt panou: SIM |
| AD18.922 | Simularea întreruperii internetului | MISSING-AUTO | există în alt panou: SIM |
| AD18.923 | Simularea unei confirmări nesincronizate | MISSING-AUTO | există în alt panou: SIM |
| AD18.924 | Simularea accesului neautorizat | PARTIAL-AUTO | DOC |
| AD18.925 | Simularea recuperării după un incident tehnic | PARTIAL-AUTO | INC, BACKUP |
| AD18.926 | Verificarea reacțiilor automate aprobate | MISSING-AUTO | – |
| AD18.927 | Verificarea notificărilor generate | PARTIAL-AUTO | NOTIF |
| AD18.928 | Verificarea blocajelor obligatorii | PARTIAL-AUTO | READY |
| AD18.929 | Verificarea trasabilității testului | PARTIAL-AUTO | TRACE |
| AD18.930 | Separarea strictă a simulării de producția reală | MISSING-AUTO | există în alt panou: SIM |
| AD18.931 | Registrul testelor efectuate | MISSING-AUTO | – |
| AD18.932 | Identificatorul unic al testului | MISSING-AUTO | – |
| AD18.933 | Identificarea scenariului testat | MISSING-AUTO | există în alt panou: SIM |
| AD18.934 | Identificarea versiunii procedurii | MISSING-AUTO | – |
| AD18.935 | Identificarea mediului de testare | MISSING-AUTO | – |
| AD18.936 | Identificarea datelor demonstrative utilizate | MISSING-AUTO | – |
| AD18.937 | Rezultatul așteptat | MISSING-AUTO | – |
| AD18.938 | Rezultatul efectiv | MISSING-AUTO | doar context: LOT |
| AD18.939 | Identificarea executantului | MISSING-AUTO | – |
| AD18.940 | Identificarea verificatorului | MISSING-AUTO | – |
| AD18.941 | Înregistrarea dovezilor | MISSING-AUTO | – |
| AD18.942 | Clasificarea rezultatului ca reușit | MISSING-AUTO | – |
| AD18.943 | Clasificarea rezultatului ca eșuat | MISSING-AUTO | – |
| AD18.944 | Clasificarea rezultatului ca neexecutat | MISSING-AUTO | – |
| AD18.945 | Clasificarea rezultatului ca blocat | MISSING-AUTO | – |
| AD18.946 | Înregistrarea deficiențelor | MISSING-AUTO | – |
| AD18.947 | Generarea solicitărilor de remediere | MISSING-AUTO | – |
| AD18.948 | Desemnarea responsabilului autorizat | PARTIAL-AUTO | CONTR, DOC |
| AD18.949 | Monitorizarea remedierii | MISSING-AUTO | – |
| AD18.950 | Programarea retestării | MISSING-AUTO | – |
| AD18.951 | Confirmarea retestării | MISSING-AUTO | – |
| AD18.952 | Verificarea regresiilor asupra fluxurilor existente | MISSING-AUTO | – |
| AD18.953 | Transmiterea rezultatelor către Master | MISSING-AUTO | – |
| AD18.954 | Verificarea condițiilor înainte de activarea gospodăriei | PARTIAL-AUTO | GOSP, ENROL |
| AD18.955 | Verificarea condițiilor înainte de publicarea capacității | PARTIAL-AUTO | CAP |
| AD18.956 | Verificarea condițiilor înainte de confirmarea precomenzii | MISSING-AUTO | – |
| AD18.957 | Verificarea condițiilor înainte de comandarea resurselor | MISSING-AUTO | doar context: ORD |
| AD18.958 | Verificarea condițiilor înainte de recepția puilor de o zi | MISSING-AUTO | – |
| AD18.959 | Verificarea condițiilor înainte de activarea lotului | MISSING-AUTO | doar context: LOT |
| AD18.960 | Verificarea condițiilor înainte de tranziția sezonieră | MISSING-AUTO | – |
| AD18.961 | Verificarea condițiilor înainte de sacrificare | PARTIAL-AUTO | SLAUGHTER |
| AD18.962 | Verificarea condițiilor înainte de alocarea produselor | PARTIAL-AUTO | ALLOC |
| AD18.963 | Verificarea condițiilor înainte de predarea către curier | PARTIAL-AUTO | DELIV |
| AD18.964 | Verificarea condițiilor înainte de livrare | PARTIAL-AUTO | DELIV |
| AD18.965 | Verificarea condițiilor înainte de închiderea financiară | MISSING-AUTO | doar context: ECON |
| AD18.966 | Verificarea condițiilor înainte de distribuirea disponibilului gospodăriei | MISSING-AUTO | doar context: GOSP |
| AD18.967 | Verificarea condițiilor înainte de închiderea lotului | MISSING-AUTO | doar context: LOT |
| AD18.968 | Verificarea condițiilor înainte de repopulare | MISSING-AUTO | – |
| AD18.969 | Identificarea condițiilor critice neîndeplinite | MISSING-AUTO | – |
| AD18.970 | Înregistrarea rezultatului fiecărei porți de control | MISSING-AUTO | – |
| AD18.971 | Prevenirea depășirii neautorizate a porților obligatorii | PARTIAL-AUTO | DOC |
| AD18.972 | Registrul central al blocajelor | PARTIAL-AUTO | READY |
| AD18.973 | Identificatorul unic al blocajului | PARTIAL-AUTO | READY |
| AD18.974 | Identificarea modulului sursă | MISSING-AUTO | – |
| AD18.975 | Identificarea criteriului neîndeplinit | MISSING-AUTO | – |
| AD18.976 | Identificarea activității blocate | MISSING-AUTO | – |
| AD18.977 | Identificarea gospodăriei afectate | MISSING-AUTO | doar context: GOSP |
| AD18.978 | Identificarea lotului afectat | MISSING-AUTO | doar context: LOT |
| AD18.979 | Identificarea comenzii afectate | MISSING-AUTO | – |
| AD18.980 | Identificarea responsabilului | MISSING-AUTO | – |
| AD18.981 | Identificarea cauzei documentate | PARTIAL-AUTO | DOC |
| AD18.982 | Identificarea dovezilor lipsă | MISSING-AUTO | – |
| AD18.983 | Identificarea dependențelor nerezolvate | MISSING-AUTO | – |
| AD18.984 | Identificarea aprobărilor restante | PARTIAL-AUTO | TASK |
| AD18.985 | Identificarea resurselor indisponibile | MISSING-AUTO | – |
| AD18.986 | Data apariției blocajului | PARTIAL-AUTO | READY |
| AD18.987 | Durata blocajului | PARTIAL-AUTO | READY |
| AD18.988 | Termenul de soluționare | MISSING-AUTO | – |
| AD18.989 | Prioritatea aplicabilă | MISSING-AUTO | – |
| AD18.990 | Generarea sarcinilor de remediere | PARTIAL-AUTO | TASK |
| AD18.991 | Monitorizarea progresului | MISSING-AUTO | – |
| AD18.992 | Escaladarea blocajelor critice | PARTIAL-AUTO | INC, READY |
| AD18.993 | Confirmarea eliminării cauzei | MISSING-AUTO | – |
| AD18.994 | Verificarea condițiilor înainte de deblocare | MISSING-AUTO | – |
| AD18.995 | Istoricul blocajelor | PARTIAL-AUTO | READY |
| AD18.996 | Alertă privind activarea apropiată a unui lot nepregătit | PARTIAL-AUTO | LOT, NOTIF |
| AD18.997 | Alertă privind aprovizionarea incompletă | PARTIAL-AUTO | SUPPLY, NOTIF |
| AD18.998 | Alertă privind capacitatea insuficientă de depozitare a furajelor | PARTIAL-AUTO | CAP, FEED, DEPOT, NOTIF |
| AD18.999 | Alertă privind indisponibilitatea unui țarc | PARTIAL-AUTO | TARC, NOTIF |
| AD18.1000 | Alertă privind documentele apropiate de expirare | PARTIAL-AUTO | DOC, NOTIF |
| AD18.1001 | Alertă privind deficitul financiar estimat | PARTIAL-AUTO | ECON, NOTIF |
| AD18.1002 | Alertă privind abaterile de consum | PARTIAL-AUTO | INC, NOTIF |
| AD18.1003 | Alertă privind deficitul potențial de producție | PARTIAL-AUTO | NOTIF |
| AD18.1004 | Alertă privind suprasolicitarea managerilor | PARTIAL-AUTO | MGR, NOTIF |
| AD18.1005 | Alertă privind suprasolicitarea capacității logistice | PARTIAL-AUTO | CAP, NOTIF |
| AD18.1006 | Alertă privind conflictele de programare | PARTIAL-AUTO | NOTIF |
| AD18.1007 | Alertă privind controalele veterinare restante | PARTIAL-AUTO | VET, NOTIF |
| AD18.1008 | Alertă privind mentenanța critică restantă | PARTIAL-AUTO | EQUIP, NOTIF |
| AD18.1009 | Alertă privind indisponibilitatea unei integrări | PARTIAL-AUTO | NOTIF, TECH |
| AD18.1010 | Alertă privind automatizările eșuate | PARTIAL-AUTO | TASK, NOTIF |
| AD18.1011 | Alertă privind riscurile meteorologice disponibile | PARTIAL-AUTO | WEATHER, NOTIF |
| AD18.1012 | Alertă privind incidentele recurente | PARTIAL-AUTO | INC, NOTIF |
| AD18.1013 | Verificarea pragului aprobat care a generat alerta | PARTIAL-AUTO | NOTIF |
| AD18.1014 | Separarea alertelor predictive de incidentele confirmate | PARTIAL-AUTO | INC, NOTIF |
| AD18.1015 | Identificarea surselor informaționale | MISSING-AUTO | – |
| AD18.1016 | Notificarea responsabililor relevanți | PARTIAL-AUTO | NOTIF |
| AD18.1017 | Monitorizarea răspunsului la alertă | PARTIAL-AUTO | NOTIF |
| AD18.1018 | Identificarea destinatarilor autorizați | PARTIAL-AUTO | DOC |
| AD18.1019 | Informarea gospodarului afectat | MISSING-AUTO | doar context: GOSP |
| AD18.1020 | Informarea managerului local | MISSING-AUTO | doar context: MGR |
| AD18.1021 | Informarea managerului zonal | MISSING-AUTO | doar context: MGR |
| AD18.1022 | Informarea Adminului | MISSING-AUTO | – |
| AD18.1023 | Informarea Masterului | MISSING-AUTO | – |
| AD18.1024 | Informarea personalului veterinar competent | PARTIAL-AUTO | VET |
| AD18.1025 | Informarea specialistului tehnic | MISSING-AUTO | – |
| AD18.1026 | Informarea furnizorului conform contractului | PARTIAL-AUTO | SUPPLY, CONTR |
| AD18.1027 | Informarea curierului afectat | PARTIAL-AUTO | DELIV |
| AD18.1028 | Informarea clienților conform procedurii | MISSING-AUTO | doar context: ORD |
| AD18.1029 | Informarea responsabilului financiar | MISSING-AUTO | doar context: ECON |
| AD18.1030 | Identificarea persoanei autorizate să comunice extern | PARTIAL-AUTO | DOC |
| AD18.1031 | Utilizarea șabloanelor aprobate | MISSING-AUTO | – |
| AD18.1032 | Utilizarea canalelor aprobate | MISSING-AUTO | – |
| AD18.1033 | Verificarea limbii destinatarului | MISSING-AUTO | – |
| AD18.1034 | Confirmarea transmiterii | MISSING-AUTO | – |
| AD18.1035 | Confirmarea recepției unde este disponibilă | PARTIAL-AUTO | SUPPLY |
| AD18.1036 | Identificarea comunicărilor critice neconfirmate | PARTIAL-AUTO | NOTIF |
| AD18.1037 | Escaladarea comunicărilor restante | PARTIAL-AUTO | INC, NOTIF |
| AD18.1038 | Actualizarea informațiilor comunicate | MISSING-AUTO | – |
| AD18.1039 | Jurnalul complet al comunicărilor | PARTIAL-AUTO | LOG, NOTIF |
| AD18.1040 | Gradul de pregătire la planificare | MISSING-AUTO | – |
| AD18.1041 | Gradul de pregătire înainte de activare | MISSING-AUTO | – |
| AD18.1042 | Gradul de pregătire înainte de sacrificare | PARTIAL-AUTO | SLAUGHTER |
| AD18.1043 | Gradul de pregătire înainte de livrare | PARTIAL-AUTO | DELIV |
| AD18.1044 | Evoluția zilnică a criteriilor îndeplinite | MISSING-AUTO | – |
| AD18.1045 | Evoluția criteriilor restante | MISSING-AUTO | – |
| AD18.1046 | Evoluția condițiilor critice | MISSING-AUTO | – |
| AD18.1047 | Numărul blocajelor nou apărute | PARTIAL-AUTO | READY |
| AD18.1048 | Numărul blocajelor eliminate | PARTIAL-AUTO | READY |
| AD18.1049 | Durata medie a blocajelor | PARTIAL-AUTO | READY |
| AD18.1050 | Numărul activărilor efectuate la termen | MISSING-AUTO | – |
| AD18.1051 | Numărul activărilor amânate | MISSING-AUTO | – |
| AD18.1052 | Numărul sacrificărilor reprogramate | PARTIAL-AUTO | SLAUGHTER |
| AD18.1053 | Numărul livrărilor reprogramate | PARTIAL-AUTO | DELIV |
| AD18.1054 | Compararea pregătirii între gospodării | MISSING-AUTO | doar context: GOSP |
| AD18.1055 | Compararea pregătirii între teritorii | MISSING-AUTO | doar context: TERR |
| AD18.1056 | Compararea pregătirii între sezoane | MISSING-AUTO | – |
| AD18.1057 | Identificarea tendințelor de deteriorare | MISSING-AUTO | – |
| AD18.1058 | Identificarea necesarului de intervenție preventivă | PARTIAL-AUTO | INC |
| AD18.1059 | Transmiterea indicatorilor către Master | PARTIAL-AUTO | ANALYT |
| AD18.1060 | Numărul total de incidente de continuitate | PARTIAL-AUTO | INC, BACKUP |
| AD18.1061 | Numărul incidentelor critice | PARTIAL-AUTO | INC |
| AD18.1062 | Numărul incidentelor deschise | PARTIAL-AUTO | INC |
| AD18.1063 | Numărul incidentelor soluționate | PARTIAL-AUTO | INC |
| AD18.1064 | Numărul incidentelor recurente | PARTIAL-AUTO | INC |
| AD18.1065 | Durata totală a întreruperilor | MISSING-AUTO | – |
| AD18.1066 | Durata medie a întreruperilor | MISSING-AUTO | – |
| AD18.1067 | Timpul mediu de identificare | MISSING-AUTO | – |
| AD18.1068 | Timpul mediu de răspuns | MISSING-AUTO | – |
| AD18.1069 | Timpul mediu de restabilire | MISSING-AUTO | – |
| AD18.1070 | Rata intervențiilor finalizate la termen | PARTIAL-AUTO | INC |
| AD18.1071 | Rata incidentelor soluționate | PARTIAL-AUTO | INC |
| AD18.1072 | Capacitatea de producție indisponibilă | PARTIAL-AUTO | CAP |
| AD18.1073 | Numărul loturilor afectate | MISSING-AUTO | doar context: LOT |
| AD18.1074 | Numărul comenzilor afectate | MISSING-AUTO | – |
| AD18.1075 | Cantitatea de producție afectată | MISSING-AUTO | – |
| AD18.1076 | Costurile directe confirmate | MISSING-AUTO | doar context: ECON |
| AD18.1077 | Costurile estimate distincte de cele confirmate | MISSING-AUTO | doar context: ECON |
| AD18.1078 | Numărul procedurilor de continuitate activate | PARTIAL-AUTO | BACKUP |
| AD18.1079 | Rata procedurilor executate integral | MISSING-AUTO | – |
| AD18.1080 | Evoluția istorică a incidentelor | PARTIAL-AUTO | INC |
| AD18.1081 | Compararea performanței intervențiilor între teritorii | PARTIAL-AUTO | TERR, INC |
| AD18.1082 | Identificarea punctelor vulnerabile recurente | MISSING-AUTO | – |
| AD18.1083 | Identificarea incidentelor care necesită analiză | PARTIAL-AUTO | INC, ANALYT |
| AD18.1084 | Identificarea cauzei inițiale confirmate | MISSING-AUTO | – |
| AD18.1085 | Identificarea factorilor contributivi | MISSING-AUTO | – |
| AD18.1086 | Identificarea momentului detectării | MISSING-AUTO | – |
| AD18.1087 | Identificarea întârzierilor de reacție | MISSING-AUTO | – |
| AD18.1088 | Identificarea deficiențelor de comunicare | PARTIAL-AUTO | NOTIF |
| AD18.1089 | Identificarea deficiențelor de coordonare | MISSING-AUTO | – |
| AD18.1090 | Identificarea deficiențelor de resurse | MISSING-AUTO | – |
| AD18.1091 | Identificarea deficiențelor tehnice | MISSING-AUTO | – |
| AD18.1092 | Evaluarea eficacității măsurilor aplicate | MISSING-AUTO | – |
| AD18.1093 | Evaluarea efectelor comerciale | MISSING-AUTO | – |
| AD18.1094 | Evaluarea efectelor financiare | MISSING-AUTO | doar context: ECON |
| AD18.1095 | Identificarea măsurilor preventive suplimentare propuse | MISSING-AUTO | – |
| AD18.1096 | Identificarea necesarului de instruire | MISSING-AUTO | – |
| AD18.1097 | Identificarea necesarului de investiții | PARTIAL-AUTO | INV |
| AD18.1098 | Identificarea necesarului de modificare a procedurilor | MISSING-AUTO | – |
| AD18.1099 | Transmiterea propunerilor către Master | MISSING-AUTO | – |
| AD18.1100 | Monitorizarea măsurilor aprobate ulterior | MISSING-AUTO | – |
| AD18.1101 | Verificarea reducerii recurenței | MISSING-AUTO | – |
| AD18.1102 | Arhivarea raportului de analiză | PARTIAL-AUTO | DOC, ANALYT |
| AD18.1103 | Verificarea finalizării ciclului de 60 de zile | MISSING-AUTO | doar context: LOT |
| AD18.1104 | Verificarea reconcilierii efectivului | MISSING-AUTO | doar context: LOT |
| AD18.1105 | Verificarea reconcilierii mortalității | PARTIAL-AUTO | MORT |
| AD18.1106 | Verificarea cantităților produse | MISSING-AUTO | – |
| AD18.1107 | Verificarea cantităților livrate | MISSING-AUTO | – |
| AD18.1108 | Verificarea comenzilor restante | MISSING-AUTO | – |
| AD18.1109 | Verificarea reclamațiilor asociate | PARTIAL-AUTO | INC |
| AD18.1110 | Verificarea regularizării avansurilor | PARTIAL-AUTO | PAY |
| AD18.1111 | Verificarea remunerațiilor | MISSING-AUTO | – |
| AD18.1112 | Verificarea rambursărilor aferente | PARTIAL-AUTO | INV |
| AD18.1113 | Verificarea obligațiilor financiare restante | MISSING-AUTO | doar context: ECON |
| AD18.1114 | Verificarea documentelor contabile | PARTIAL-AUTO | DOC, LEGAL |
| AD18.1115 | Verificarea stocurilor reziduale de furaje | PARTIAL-AUTO | FEED, STOCK |
| AD18.1116 | Verificarea destinației stocurilor reziduale | PARTIAL-AUTO | STOCK |
| AD18.1117 | Verificarea incidentelor deschise | PARTIAL-AUTO | INC |
| AD18.1118 | Verificarea măsurilor corective restante | MISSING-AUTO | – |
| AD18.1119 | Verificarea stării tehnice a țarcului | PARTIAL-AUTO | TARC |
| AD18.1120 | Verificarea curățării | MISSING-AUTO | – |
| AD18.1121 | Verificarea dezinfecției | MISSING-AUTO | – |
| AD18.1122 | Verificarea repausului sanitar | PARTIAL-AUTO | VET |
| AD18.1123 | Verificarea închiderii operaționale | MISSING-AUTO | – |
| AD18.1124 | Verificarea închiderii financiare | MISSING-AUTO | doar context: ECON |
| AD18.1125 | Pregătirea condiționată a ciclului următor | MISSING-AUTO | doar context: LOT |
| AD18.1126 | Actualizarea disponibilității pentru precomenzi | MISSING-AUTO | – |
| AD18.1127 | Accesul la informațiile autorizate prin VAMA | PARTIAL-AUTO | DOC, VAMA |
| AD18.1128 | Explicarea statutului de pregătire | MISSING-AUTO | – |
| AD18.1129 | Identificarea criteriilor restante | MISSING-AUTO | – |
| AD18.1130 | Identificarea blocajelor critice | PARTIAL-AUTO | READY |
| AD18.1131 | Identificarea responsabilului unui blocaj | PARTIAL-AUTO | READY |
| AD18.1132 | Identificarea lanțului de dependențe | MISSING-AUTO | – |
| AD18.1133 | Identificarea incidentelor similare istorice | PARTIAL-AUTO | INC |
| AD18.1134 | Identificarea procedurilor aprobate aplicabile | MISSING-AUTO | – |
| AD18.1135 | Rezumatul situației zilnice | PARTIAL-AUTO | NOTIF |
| AD18.1136 | Rezumatul riscurilor active | PARTIAL-AUTO | NOTIF |
| AD18.1137 | Rezumatul obligațiilor apropiate de termen | PARTIAL-AUTO | NOTIF |
| AD18.1138 | Identificarea datelor lipsă | MISSING-AUTO | – |
| AD18.1139 | Identificarea contradicțiilor între module | MISSING-AUTO | – |
| AD18.1140 | Identificarea capacității potențial afectate | PARTIAL-AUTO | CAP |
| AD18.1141 | Identificarea comenzilor potențial afectate | MISSING-AUTO | – |
| AD18.1142 | Propunerea prioritizării conform regulilor existente | MISSING-AUTO | – |
| AD18.1143 | Propunerea măsurilor pentru aprobare umană | PARTIAL-AUTO | TASK |
| AD18.1144 | Indicarea sursei informațiilor | MISSING-AUTO | – |
| AD18.1145 | Separarea estimărilor AI de constatările confirmate | MISSING | Nu există asistent / agent AI în cod. |
| AD18.1146 | Interzicerea anulării autonome a restricțiilor | PARTIAL-AUTO | CANCEL |
| AD18.1147 | Interzicerea aprobării autonome a lansării | PARTIAL-AUTO | TASK |
| AD18.1148 | Interzicerea modificării regulilor Master | MISSING-AUTO | – |
| AD18.1149 | Transferul către operatorul sau specialistul uman | MISSING-AUTO | – |
| AD18.1150 | Jurnalul solicitărilor și acțiunilor AI | MISSING | Nu există asistent / agent AI în cod. |
| AD18.1151 | Verificarea identității solicitantului | PARTIAL-AUTO | USER |
| AD18.1152 | Verificarea rolului activ | MISSING-AUTO | – |
| AD18.1153 | Verificarea dreptului de consultare | MISSING-AUTO | – |
| AD18.1154 | Verificarea dreptului de confirmare a pregătirii | MISSING-AUTO | – |
| AD18.1155 | Verificarea dreptului de repartizare a sarcinilor | PARTIAL-AUTO | ALLOC, TASK |
| AD18.1156 | Verificarea dreptului de intervenție | PARTIAL-AUTO | INC |
| AD18.1157 | Verificarea dreptului de autorizare | MISSING-AUTO | – |
| AD18.1158 | Verificarea dreptului de suspendare | PARTIAL-AUTO | USER |
| AD18.1159 | Verificarea dreptului de reactivare | MISSING-AUTO | – |
| AD18.1160 | Verificarea dreptului de export | MISSING-AUTO | – |
| AD18.1161 | Limitarea accesului teritorial | MISSING-AUTO | doar context: TERR |
| AD18.1162 | Limitarea accesului la responsabilitățile existente | MISSING-AUTO | – |
| AD18.1163 | Verificarea mandatului financiar | PARTIAL-AUTO | CONTR, ECON |
| AD18.1164 | Separarea autorității administrative de cea medicală | MISSING-AUTO | – |
| AD18.1165 | Separarea autorității administrative de cea tehnică | MISSING-AUTO | – |
| AD18.1166 | Rezervarea deciziei de lansare structurală pentru Master | PARTIAL-AUTO | CART |
| AD18.1167 | Interzicerea modificării criteriilor aprobate de către Admin | MISSING-AUTO | – |
| AD18.1168 | Interzicerea inventării derogărilor operaționale | MISSING-AUTO | – |
| AD18.1169 | Interzicerea extinderii structurale a businessului de către Admin | MISSING-AUTO | – |
| AD18.1170 | Verificarea tuturor permisiunilor prin VAMA | PARTIAL-AUTO | VAMA |
| AD18.1171 | Jurnalul evaluărilor de pregătire | PARTIAL-AUTO | LOG |
| AD18.1172 | Jurnalul criteriilor confirmate | PARTIAL-AUTO | LOG |
| AD18.1173 | Jurnalul criteriilor respinse | PARTIAL-AUTO | LOG |
| AD18.1174 | Jurnalul condițiilor neaplicabile | PARTIAL-AUTO | LOG |
| AD18.1175 | Jurnalul blocajelor instituite | PARTIAL-AUTO | LOG, READY |
| AD18.1176 | Jurnalul blocajelor eliminate | PARTIAL-AUTO | LOG, READY |
| AD18.1177 | Jurnalul incidentelor de continuitate | PARTIAL-AUTO | LOG, INC, BACKUP |
| AD18.1178 | Jurnalul activărilor procedurilor | PARTIAL-AUTO | LOG |
| AD18.1179 | Jurnalul suspendărilor | PARTIAL-AUTO | LOG, USER |
| AD18.1180 | Jurnalul reactivărilor | PARTIAL-AUTO | LOG |
| AD18.1181 | Jurnalul repartizărilor temporare | PARTIAL-AUTO | LOG, ALLOC |
| AD18.1182 | Jurnalul realocărilor de resurse | PARTIAL-AUTO | LOG, ALLOC |
| AD18.1183 | Jurnalul intervențiilor administrative | PARTIAL-AUTO | LOG, INC |
| AD18.1184 | Jurnalul deciziilor competente | PARTIAL-AUTO | LOG |
| AD18.1185 | Jurnalul aprobărilor Master | PARTIAL-AUTO | LOG, TASK |
| AD18.1186 | Jurnalul testelor operaționale | PARTIAL-AUTO | LOG |
| AD18.1187 | Jurnalul rezultatelor retestării | PARTIAL-AUTO | LOG |
| AD18.1188 | Jurnalul notificărilor | PARTIAL-AUTO | LOG, NOTIF |
| AD18.1189 | Jurnalul accesului la informațiile sensibile | PARTIAL-AUTO | LOG |
| AD18.1190 | Trasabilitatea versiunilor criteriilor | PARTIAL-AUTO | TRACE |
| AD18.1191 | Trasabilitatea versiunilor procedurilor | PARTIAL-AUTO | TRACE |
| AD18.1192 | Trasabilitatea formulelor indicatorilor | PARTIAL-AUTO | TRACE, ANALYT |
| AD18.1193 | Identificarea autorului fiecărei acțiuni | MISSING-AUTO | – |
| AD18.1194 | Identificarea datei și orei fiecărei acțiuni | MISSING-AUTO | – |
| AD18.1195 | Identificarea documentelor justificative | PARTIAL-AUTO | DOC |
| AD18.1196 | Prevenirea modificării directe a istoricului validat | MISSING-AUTO | – |
| AD18.1197 | Corectarea documentată și autorizată | PARTIAL-AUTO | DOC |
| AD18.1198 | Prevenirea ștergerii neautorizate a istoricului | PARTIAL-AUTO | DOC |
| AD18.1199 | Reconcilierea indicatorilor cu AD01 | PARTIAL-AUTO | ANALYT |
| AD18.1200 | Reconcilierea pregătirii gospodăriilor cu AD02 | MISSING-AUTO | doar context: GOSP |
| AD18.1201 | Reconcilierea responsabilităților cu AD03 | MISSING-AUTO | – |
| AD18.1202 | Reconcilierea capacității și loturilor cu AD04 | PARTIAL-AUTO | LOT, CAP |
| AD18.1203 | Reconcilierea obligațiilor comerciale cu AD05 | MISSING-AUTO | – |
| AD18.1204 | Reconcilierea obligațiilor financiare cu AD06 | MISSING-AUTO | doar context: ECON |
| AD18.1205 | Reconcilierea investițiilor cu AD07 | PARTIAL-AUTO | INV |
| AD18.1206 | Reconcilierea disponibilității logistice cu AD08 | MISSING-AUTO | – |
| AD18.1207 | Reconcilierea aprovizionării cu AD09 | PARTIAL-AUTO | SUPPLY |
| AD18.1208 | Reconcilierea restricțiilor cu AD10 | MISSING-AUTO | – |
| AD18.1209 | Reconcilierea sarcinilor cu AD11 | PARTIAL-AUTO | TASK |
| AD18.1210 | Reconcilierea documentelor, incidentelor și comunicărilor cu modulele ICA sursă | PARTIAL-AUTO | INC, DOC, NOTIF, VAMA |
| AD18.1211 | Reconcilierea permisiunilor cu AD16 | PARTIAL-AUTO | VAMA |
| AD18.1212 | Reconcilierea infrastructurii cu AD17 | PARTIAL-AUTO | EQUIP |
| AD18.1213 | Identificarea indicatorilor contradictorii | PARTIAL-AUTO | ANALYT |
| AD18.1214 | Identificarea obiectelor fără legături ICA | PARTIAL-AUTO | VAMA |
| AD18.1215 | Identificarea informațiilor duplicate | MISSING-AUTO | – |
| AD18.1216 | Identificarea datelor neactualizate | MISSING-AUTO | – |
| AD18.1217 | Exportul raportului de pregătire al gospodăriei | PARTIAL-AUTO | GOSP, ANALYT |
| AD18.1218 | Exportul raportului de pregătire al țarcului | PARTIAL-AUTO | TARC, ANALYT |
| AD18.1219 | Exportul raportului de pregătire al lotului | PARTIAL-AUTO | LOT, ANALYT |
| AD18.1220 | Exportul raportului de pregătire teritorială | PARTIAL-AUTO | TERR, ANALYT |
| AD18.1221 | Exportul registrului blocajelor | PARTIAL-AUTO | READY |
| AD18.1222 | Exportul registrului riscurilor | MISSING-AUTO | – |
| AD18.1223 | Exportul raportului incidentelor de continuitate | PARTIAL-AUTO | INC, ANALYT, BACKUP |
| AD18.1224 | Exportul rezultatelor testelor | MISSING-AUTO | – |
| AD18.1225 | Exportul raportului operațional al pilotului | PARTIAL-AUTO | ANALYT |
| AD18.1226 | Exportul raportului de analiză ulterioară incidentului | PARTIAL-AUTO | INC, ANALYT |
| AD18.1227 | Exportul raportului consolidat AD18 | PARTIAL-AUTO | ANALYT |
| AD18.1228 | Transmiterea raportului final de pregătire către Master | PARTIAL-AUTO | ANALYT |
