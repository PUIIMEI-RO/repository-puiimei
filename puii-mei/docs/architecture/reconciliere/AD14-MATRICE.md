# AD14 — matricea de reconciliere (Admin, pre-clasificare 14.12.2026)

Generat de `scripts/docs/reconciliere.mjs` din `../admin-inventory/AD14.md` (993 funcționalități, text original). Suprafața evaluată: **Admin** — contează doar componentele disponibile acestui rol. Codurile din coloana „Componente” sunt în `CATALOG.md`. `PARTIAL-AUTO` = o componentă atinge funcționalitatea, nu că o acoperă integral.

| Status | Număr |
|---|---:|
| PARTIAL-AUTO (atinsă în cod) | 698 (70%) |
| MISSING-AUTO | 267 |
| MISSING (confirmat) | 28 |
| **Total** | **993** |

## Pe secțiuni

| Secțiune | Funcționalități | Atinse în cod |
|---|---:|---:|
| Centrul de comunicare | 20 | 13 (65%) |
| Registrul conversațiilor | 24 | 8 (33%) |
| Mesagerie profesională internă | 26 | 24 (92%) |
| Canale operaționale de grup | 25 | 11 (44%) |
| Comunicare cu clienții | 29 | 19 (66%) |
| Comunicare cu gospodarii | 23 | 22 (96%) |
| Comunicare cu managerii | 24 | 23 (96%) |
| Comunicare cu furnizorii și transportatorii | 21 | 19 (90%) |
| Comunicare cu investitorii | 23 | 23 (100%) |
| Comunicare cu curierii | 21 | 19 (90%) |
| Comunicare cu specialiștii | 20 | 18 (90%) |
| Registrul central al notificărilor | 27 | 13 (48%) |
| Notificări privind gospodăriile și managerii | 20 | 19 (95%) |
| Notificări privind producția | 24 | 24 (100%) |
| Notificări privind aprovizionarea | 21 | 21 (100%) |
| Notificări privind comenzile clienților | 27 | 27 (100%) |
| Notificări financiare | 27 | 27 (100%) |
| Notificări privind investițiile | 21 | 21 (100%) |
| Notificări logistice | 23 | 23 (100%) |
| Notificări sanitar-veterinare | 21 | 21 (100%) |
| Notificări privind sarcinile și incidentele | 21 | 21 (100%) |
| Notificări documentare | 18 | 18 (100%) |
| Priorități și distribuirea notificărilor | 20 | 17 (85%) |
| Canalele de notificare | 18 | 9 (50%) |
| Șabloane și traduceri | 20 | 4 (20%) |
| Monitorizarea transmiterilor | 18 | 10 (56%) |
| Centrul operatorilor umani | 27 | 9 (33%) |
| Arhitectura Page Assistant | 24 | 11 (46%) |
| Asistentul AI al Administratorului | 30 | 18 (60%) |
| Asistenții AI ai celorlalte roluri | 21 | 11 (52%) |
| Interogarea bazei ICA prin asistent AI | 22 | 11 (50%) |
| Telecomanda mobilă și interogarea la cerere | 19 | 10 (53%) |
| Acțiuni asistate de AI | 25 | 13 (52%) |
| Transferul AI către operator uman | 21 | 14 (67%) |
| Calitatea și siguranța asistenței AI | 22 | 10 (45%) |
| Asistentul AI și documentația proiectului | 16 | 7 (44%) |
| Monitorizarea operațională a serviciilor AI | 23 | 4 (17%) |
| Căutare și navigare în comunicații | 23 | 22 (96%) |
| Preferințe individuale de comunicare | 16 | 12 (75%) |
| Comunicări colective și anunțuri | 22 | 14 (64%) |
| Confidențialitate și securitatea comunicării | 20 | 13 (65%) |
| Continuitate și sincronizare | 16 | 7 (44%) |
| Indicatori privind comunicarea | 32 | 13 (41%) |
| Audit, VAMA și exporturi | 32 | 25 (78%) |

## Funcționalități

| ID | Funcționalitate | Status | Componente / motiv |
|---|---|---|---|
| AD14.001 | Panoul central de comunicare al Adminului | PARTIAL-AUTO | NOTIF, DASH |
| AD14.002 | Situația mesajelor primite | PARTIAL-AUTO | NOTIF |
| AD14.003 | Situația mesajelor trimise | PARTIAL-AUTO | NOTIF |
| AD14.004 | Mesajele necitite | PARTIAL-AUTO | NOTIF |
| AD14.005 | Conversațiile active | MISSING-AUTO | – |
| AD14.006 | Conversațiile urgente | MISSING-AUTO | – |
| AD14.007 | Conversațiile în așteptarea unui răspuns | MISSING-AUTO | – |
| AD14.008 | Conversațiile repartizate operatorilor | PARTIAL-AUTO | ALLOC |
| AD14.009 | Conversațiile asistate de AI | MISSING | Nu există asistent / agent AI în cod. |
| AD14.010 | Conversațiile transferate către operator uman | MISSING-AUTO | – |
| AD14.011 | Solicitările soluționate | MISSING-AUTO | – |
| AD14.012 | Solicitările restante | MISSING-AUTO | – |
| AD14.013 | Notificările active | PARTIAL-AUTO | NOTIF |
| AD14.014 | Notificările critice | PARTIAL-AUTO | NOTIF |
| AD14.015 | Notificările netransmise | PARTIAL-AUTO | NOTIF |
| AD14.016 | Distribuția comunicărilor pe categorii | PARTIAL-AUTO | DELIV, NOTIF |
| AD14.017 | Distribuția comunicărilor pe roluri | PARTIAL-AUTO | DELIV, NOTIF, USER |
| AD14.018 | Distribuția comunicărilor pe teritorii | PARTIAL-AUTO | TERR, DELIV, NOTIF |
| AD14.019 | Filtrarea comunicărilor după perioadă | PARTIAL-AUTO | NOTIF, FILTER |
| AD14.020 | Accesul direct la obiectul ICA asociat | PARTIAL-AUTO | VAMA |
| AD14.021 | Identificatorul unic al conversației | MISSING-AUTO | – |
| AD14.022 | Titlul conversației | MISSING-AUTO | – |
| AD14.023 | Categoria din catalogul aprobat | MISSING-AUTO | – |
| AD14.024 | Data și ora inițierii | MISSING-AUTO | – |
| AD14.025 | Participantul inițiator | MISSING-AUTO | – |
| AD14.026 | Rolul inițiatorului | PARTIAL-AUTO | USER |
| AD14.027 | Participanții autorizați | PARTIAL-AUTO | DOC |
| AD14.028 | Responsabilul conversației | MISSING-AUTO | – |
| AD14.029 | Canalul de comunicare utilizat | PARTIAL-AUTO | NOTIF |
| AD14.030 | Statutul conversației | MISSING-AUTO | – |
| AD14.031 | Prioritatea conversației | MISSING-AUTO | – |
| AD14.032 | Limba conversației | MISSING-AUTO | – |
| AD14.033 | Gospodăria asociată | MISSING-AUTO | doar context: GOSP |
| AD14.034 | Țarcul asociat | PARTIAL-AUTO | TARC |
| AD14.035 | Lotul asociat | MISSING-AUTO | doar context: LOT |
| AD14.036 | Comanda asociată | MISSING-AUTO | doar context: ORD |
| AD14.037 | Investiția asociată | PARTIAL-AUTO | INV |
| AD14.038 | Incidentul asociat | PARTIAL-AUTO | INC |
| AD14.039 | Sarcina asociată | PARTIAL-AUTO | TASK |
| AD14.040 | Documentele asociate | PARTIAL-AUTO | DOC |
| AD14.041 | Misiunea logistică asociată | MISSING-AUTO | – |
| AD14.042 | Data ultimei interacțiuni | MISSING-AUTO | – |
| AD14.043 | Termenul de răspuns aplicabil | MISSING-AUTO | – |
| AD14.044 | Istoricul integral al conversației | MISSING-AUTO | – |
| AD14.045 | Comunicarea directă între participanții autorizați | PARTIAL-AUTO | DOC, NOTIF |
| AD14.046 | Comunicarea individuală între Admin și manager zonal | PARTIAL-AUTO | MGR, NOTIF |
| AD14.047 | Comunicarea individuală între Admin și manager local | PARTIAL-AUTO | MGR, NOTIF |
| AD14.048 | Comunicarea dintre managerii zonali și managerii locali repartizați | PARTIAL-AUTO | MGR, ALLOC, NOTIF |
| AD14.049 | Comunicarea dintre managerul local și gospodarii repartizați | PARTIAL-AUTO | GOSP, MGR, ALLOC, NOTIF |
| AD14.050 | Comunicarea operațională cu curierul desemnat | PARTIAL-AUTO | DELIV, NOTIF |
| AD14.051 | Comunicarea autorizată cu investitorii | PARTIAL-AUTO | INV, DOC, NOTIF |
| AD14.052 | Comunicarea autorizată cu furnizorii | PARTIAL-AUTO | SUPPLY, DOC, NOTIF |
| AD14.053 | Comunicarea autorizată cu contabilul | PARTIAL-AUTO | DOC, NOTIF, LEGAL |
| AD14.054 | Comunicarea autorizată cu medicul veterinar | PARTIAL-AUTO | VET, DOC, NOTIF |
| AD14.055 | Comunicarea cu Masterul | PARTIAL-AUTO | NOTIF |
| AD14.056 | Transmiterea mesajelor text | PARTIAL-AUTO | NOTIF |
| AD14.057 | Atașarea documentelor autorizate | PARTIAL-AUTO | DOC |
| AD14.058 | Atașarea fotografiilor | PARTIAL-AUTO | LOG |
| AD14.059 | Atașarea înregistrărilor video autorizate | PARTIAL-AUTO | DOC |
| AD14.060 | Atașarea rapoartelor existente | MISSING-AUTO | – |
| AD14.061 | Referirea directă la cartonașele ICA | PARTIAL-AUTO | VAMA |
| AD14.062 | Referirea directă la sarcini | PARTIAL-AUTO | TASK |
| AD14.063 | Referirea directă la incidente | PARTIAL-AUTO | INC |
| AD14.064 | Confirmarea transmiterii mesajului | PARTIAL-AUTO | NOTIF |
| AD14.065 | Confirmarea recepției unde este disponibilă | PARTIAL-AUTO | SUPPLY |
| AD14.066 | Confirmarea citirii unde este aplicabilă | MISSING-AUTO | – |
| AD14.067 | Răspunsul la un mesaj individual | PARTIAL-AUTO | NOTIF |
| AD14.068 | Căutarea în conversațiile autorizate | PARTIAL-AUTO | DOC, FILTER |
| AD14.069 | Arhivarea conversațiilor | PARTIAL-AUTO | DOC |
| AD14.070 | Prevenirea accesului la conversațiile neautorizate | PARTIAL-AUTO | DOC |
| AD14.071 | Registrul canalelor profesionale existente | MISSING-AUTO | – |
| AD14.072 | Identificatorul canalului | MISSING-AUTO | – |
| AD14.073 | Denumirea canalului | MISSING-AUTO | – |
| AD14.074 | Scopul operațional al canalului | MISSING-AUTO | – |
| AD14.075 | Participanții autorizați | PARTIAL-AUTO | DOC |
| AD14.076 | Responsabilul canalului | MISSING-AUTO | – |
| AD14.077 | Canalele managerilor locali | MISSING-AUTO | doar context: MGR |
| AD14.078 | Canalele managerilor zonali | MISSING-AUTO | doar context: MGR |
| AD14.079 | Canalele teritoriale | MISSING-AUTO | doar context: TERR |
| AD14.080 | Canalele aferente gospodăriilor | MISSING-AUTO | doar context: GOSP |
| AD14.081 | Canalele aferente loturilor | MISSING-AUTO | doar context: LOT |
| AD14.082 | Canalele aferente investițiilor | PARTIAL-AUTO | INV |
| AD14.083 | Canalele aferente intervențiilor | PARTIAL-AUTO | INC |
| AD14.084 | Canalele aferente incidentelor majore | PARTIAL-AUTO | INC |
| AD14.085 | Canalele aferente misiunilor logistice | MISSING-AUTO | – |
| AD14.086 | Canalele aferente aprovizionării | PARTIAL-AUTO | SUPPLY |
| AD14.087 | Repartizarea participanților în limitele responsabilității | PARTIAL-AUTO | ALLOC |
| AD14.088 | Retragerea accesului când responsabilitatea încetează | MISSING-AUTO | – |
| AD14.089 | Transmiterea anunțurilor operaționale | PARTIAL-AUTO | NOTIF |
| AD14.090 | Distribuirea documentelor autorizate | PARTIAL-AUTO | DOC |
| AD14.091 | Fixarea comunicărilor importante | PARTIAL-AUTO | NOTIF |
| AD14.092 | Identificarea mesajelor care necesită confirmare | PARTIAL-AUTO | NOTIF |
| AD14.093 | Confirmarea luării la cunoștință | MISSING-AUTO | – |
| AD14.094 | Istoricul comunicărilor canalului | PARTIAL-AUTO | NOTIF |
| AD14.095 | Interzicerea creării de structuri organizaționale noi de către Admin | MISSING-AUTO | – |
| AD14.096 | Registrul conversațiilor cu clienții | MISSING-AUTO | doar context: ORD |
| AD14.097 | Identificarea clientului autorizat | PARTIAL-AUTO | ORD, DOC |
| AD14.098 | Identificarea comenzii asociate | MISSING-AUTO | – |
| AD14.099 | Solicitările privind precomenzile | MISSING-AUTO | – |
| AD14.100 | Solicitările privind contractul | PARTIAL-AUTO | CONTR |
| AD14.101 | Solicitările privind avansul | PARTIAL-AUTO | PAY |
| AD14.102 | Solicitările privind progresul producției | MISSING-AUTO | – |
| AD14.103 | Solicitările privind data estimată a sacrificării | PARTIAL-AUTO | SLAUGHTER |
| AD14.104 | Solicitările privind data estimată a livrării | PARTIAL-AUTO | DELIV |
| AD14.105 | Solicitările privind greutatea reală | PARTIAL-AUTO | WEIGH |
| AD14.106 | Solicitările privind prețul final | PARTIAL-AUTO | PRICE |
| AD14.107 | Solicitările privind regularizarea avansului integral | PARTIAL-AUTO | PAY |
| AD14.108 | Solicitările privind restituirile | MISSING-AUTO | – |
| AD14.109 | Solicitările privind modificarea comenzii | MISSING-AUTO | – |
| AD14.110 | Solicitările privind anularea comenzii | PARTIAL-AUTO | CANCEL |
| AD14.111 | Solicitările privind livrările parțiale | PARTIAL-AUTO | DELIV |
| AD14.112 | Solicitările privind livrările decalate | PARTIAL-AUTO | DELIV |
| AD14.113 | Solicitările privind proveniența produselor | PARTIAL-AUTO | PUI, TRACE |
| AD14.114 | Solicitările privind fotografiile și informațiile autorizate ale lotului | PARTIAL-AUTO | LOT, LOG, DOC |
| AD14.115 | Sesizările clienților conectate cu AD12 | PARTIAL-AUTO | ORD, INC |
| AD14.116 | Reclamațiile clienților conectate cu AD12 | PARTIAL-AUTO | ORD, INC |
| AD14.117 | Solicitările privind documentele proprii | PARTIAL-AUTO | DOC |
| AD14.118 | Transmiterea informațiilor autorizate privind comanda | PARTIAL-AUTO | ORD, DOC |
| AD14.119 | Transmiterea răspunsurilor aprobate | MISSING-AUTO | – |
| AD14.120 | Confirmarea primirii solicitării | MISSING-AUTO | – |
| AD14.121 | Monitorizarea termenelor de răspuns | MISSING-AUTO | – |
| AD14.122 | Comunicarea statutului soluționării | PARTIAL-AUTO | NOTIF |
| AD14.123 | Accesul clientului exclusiv la propriile conversații | MISSING-AUTO | doar context: ORD |
| AD14.124 | Istoricul comunicării cu clientul | PARTIAL-AUTO | ORD, NOTIF |
| AD14.125 | Registrul conversațiilor cu gospodarii | MISSING-AUTO | doar context: GOSP |
| AD14.126 | Comunicările privind înrolarea | PARTIAL-AUTO | ENROL, NOTIF |
| AD14.127 | Comunicările privind completarea documentelor | PARTIAL-AUTO | MORT, DOC, NOTIF |
| AD14.128 | Comunicările privind eligibilitatea gospodăriei | PARTIAL-AUTO | GOSP, NOTIF, GEO |
| AD14.129 | Comunicările privind investițiile aprobate | PARTIAL-AUTO | INV, NOTIF |
| AD14.130 | Comunicările privind activarea țarcurilor | PARTIAL-AUTO | TARC, NOTIF |
| AD14.131 | Comunicările privind planificarea loturilor | PARTIAL-AUTO | LOT, NOTIF |
| AD14.132 | Comunicările privind aprovizionarea integrală cu furaje | PARTIAL-AUTO | FEED, SUPPLY, NOTIF |
| AD14.133 | Comunicările privind recepția puilor de o zi | PARTIAL-AUTO | NOTIF |
| AD14.134 | Comunicările privind sarcinile zilnice | PARTIAL-AUTO | TASK, NOTIF |
| AD14.135 | Comunicările privind consumurile și cântăririle | PARTIAL-AUTO | WEIGH, NOTIF |
| AD14.136 | Comunicările privind rotația țarcurilor | PARTIAL-AUTO | TARC, NOTIF |
| AD14.137 | Comunicările privind controalele programate | PARTIAL-AUTO | NOTIF |
| AD14.138 | Comunicările privind măsurile corective | PARTIAL-AUTO | NOTIF |
| AD14.139 | Comunicările privind incidentele | PARTIAL-AUTO | INC, NOTIF |
| AD14.140 | Comunicările privind restricțiile active | PARTIAL-AUTO | NOTIF |
| AD14.141 | Comunicările privind sacrificarea | PARTIAL-AUTO | SLAUGHTER, NOTIF |
| AD14.142 | Comunicările privind predarea către curier | PARTIAL-AUTO | DELIV, NOTIF |
| AD14.143 | Comunicările privind rezultatul economic al lotului | PARTIAL-AUTO | LOT, ECON, NOTIF |
| AD14.144 | Comunicările privind obligațiile financiare | PARTIAL-AUTO | ECON, NOTIF |
| AD14.145 | Comunicările privind transferurile către gospodar | PARTIAL-AUTO | GOSP, NOTIF |
| AD14.146 | Distribuirea documentelor proprii autorizate | PARTIAL-AUTO | DOC |
| AD14.147 | Istoricul comunicărilor individuale | PARTIAL-AUTO | NOTIF |
| AD14.148 | Centralizarea comunicărilor managerilor | PARTIAL-AUTO | MGR, NOTIF |
| AD14.149 | Comunicarea responsabilităților teritoriale | PARTIAL-AUTO | TERR, NOTIF |
| AD14.150 | Comunicarea gospodăriilor repartizate | PARTIAL-AUTO | GOSP, ALLOC, NOTIF |
| AD14.151 | Comunicarea sarcinilor noi | PARTIAL-AUTO | TASK, NOTIF |
| AD14.152 | Comunicarea modificărilor de sarcini | PARTIAL-AUTO | TASK, NOTIF |
| AD14.153 | Comunicarea vizitelor programate | PARTIAL-AUTO | NOTIF |
| AD14.154 | Comunicarea controalelor independente | PARTIAL-AUTO | NOTIF |
| AD14.155 | Comunicarea incidentelor din responsabilitate | PARTIAL-AUTO | INC, NOTIF |
| AD14.156 | Comunicarea neconformităților constatate | PARTIAL-AUTO | INC, NOTIF |
| AD14.157 | Comunicarea măsurilor corective | PARTIAL-AUTO | NOTIF |
| AD14.158 | Comunicarea priorităților operaționale | PARTIAL-AUTO | NOTIF |
| AD14.159 | Comunicarea întârzierilor | PARTIAL-AUTO | NOTIF |
| AD14.160 | Comunicarea realocărilor autorizate | PARTIAL-AUTO | ALLOC, DOC, NOTIF |
| AD14.161 | Comunicarea necesarului de resurse | PARTIAL-AUTO | NOTIF |
| AD14.162 | Comunicarea pregătirii sacrificărilor | PARTIAL-AUTO | SLAUGHTER, NOTIF |
| AD14.163 | Comunicarea programării livrărilor | PARTIAL-AUTO | DELIV, NOTIF |
| AD14.164 | Comunicarea modificărilor procedurale aprobate | PARTIAL-AUTO | NOTIF |
| AD14.165 | Comunicarea necesarului de instruire | PARTIAL-AUTO | NOTIF |
| AD14.166 | Comunicarea rapoartelor de performanță autorizate | PARTIAL-AUTO | DOC, NOTIF |
| AD14.167 | Comunicarea remunerațiilor individuale | PARTIAL-AUTO | NOTIF |
| AD14.168 | Comunicarea deciziilor administrative autorizate | PARTIAL-AUTO | DOC, NOTIF |
| AD14.169 | Confirmarea primirii instrucțiunilor | MISSING-AUTO | – |
| AD14.170 | Escaladarea solicitărilor către Admin | PARTIAL-AUTO | INC |
| AD14.171 | Istoricul comunicărilor manageriale | PARTIAL-AUTO | MGR, NOTIF |
| AD14.172 | Registrul comunicărilor furnizorilor | PARTIAL-AUTO | SUPPLY, NOTIF |
| AD14.173 | Solicitarea disponibilității resurselor | MISSING-AUTO | – |
| AD14.174 | Solicitarea ofertelor conform procedurilor | MISSING-AUTO | – |
| AD14.175 | Comunicarea cantităților aprobate | PARTIAL-AUTO | NOTIF |
| AD14.176 | Comunicarea comenzilor de pui de o zi | PARTIAL-AUTO | PUI, NOTIF |
| AD14.177 | Comunicarea comenzilor de furaje | PARTIAL-AUTO | FEED, NOTIF |
| AD14.178 | Comunicarea necesarului per gospodărie | PARTIAL-AUTO | GOSP, NOTIF |
| AD14.179 | Comunicarea termenelor de livrare | PARTIAL-AUTO | DELIV, NOTIF |
| AD14.180 | Comunicarea punctelor de recepție | PARTIAL-AUTO | SUPPLY, NOTIF |
| AD14.181 | Confirmarea comenzilor furnizorilor | PARTIAL-AUTO | SUPPLY |
| AD14.182 | Comunicarea documentelor necesare | PARTIAL-AUTO | DOC, NOTIF |
| AD14.183 | Comunicarea diferențelor la recepție | PARTIAL-AUTO | SUPPLY, NOTIF |
| AD14.184 | Comunicarea neconformităților produselor | PARTIAL-AUTO | INC, NOTIF |
| AD14.185 | Solicitarea clarificărilor documentare | PARTIAL-AUTO | DOC |
| AD14.186 | Solicitarea înlocuirilor contractuale | PARTIAL-AUTO | CONTR |
| AD14.187 | Comunicarea retururilor autorizate | PARTIAL-AUTO | DOC, NOTIF |
| AD14.188 | Comunicarea regularizărilor financiare autorizate | PARTIAL-AUTO | PAY, ECON, DOC, NOTIF |
| AD14.189 | Comunicarea incidentelor de transport | PARTIAL-AUTO | DELIV, INC, NOTIF |
| AD14.190 | Comunicarea programării depozitelor temporare exclusiv pentru furaje | PARTIAL-AUTO | FEED, DEPOT, NOTIF |
| AD14.191 | Comunicarea recepțiilor confirmate | PARTIAL-AUTO | NOTIF |
| AD14.192 | Istoricul comunicărilor cu furnizorii | PARTIAL-AUTO | SUPPLY, NOTIF |
| AD14.193 | Registrul conversațiilor investitorilor | PARTIAL-AUTO | INV |
| AD14.194 | Comunicarea oportunităților autorizate | PARTIAL-AUTO | DOC, NOTIF |
| AD14.195 | Comunicarea informațiilor gospodăriei beneficiare permise prin VAMA | PARTIAL-AUTO | GOSP, NOTIF, VAMA |
| AD14.196 | Comunicarea necesarului de finanțare documentat | PARTIAL-AUTO | INV, DOC, NOTIF |
| AD14.197 | Comunicarea contractelor aprobate | PARTIAL-AUTO | CONTR, NOTIF |
| AD14.198 | Comunicarea statutului finanțării | PARTIAL-AUTO | INV, NOTIF |
| AD14.199 | Comunicarea confirmării transferurilor | PARTIAL-AUTO | NOTIF |
| AD14.200 | Comunicarea progresului fizic al investiției | PARTIAL-AUTO | INV, NOTIF |
| AD14.201 | Comunicarea progresului financiar al investiției | PARTIAL-AUTO | ECON, INV, NOTIF |
| AD14.202 | Comunicarea finalizării investiției | PARTIAL-AUTO | INV, NOTIF |
| AD14.203 | Comunicarea activării gospodăriei | PARTIAL-AUTO | GOSP, NOTIF |
| AD14.204 | Comunicarea producției eligibile pentru rambursare | PARTIAL-AUTO | INV, NOTIF, GEO |
| AD14.205 | Comunicarea rambursărilor calculate | PARTIAL-AUTO | INV, NOTIF |
| AD14.206 | Comunicarea rambursărilor confirmate | PARTIAL-AUTO | INV, NOTIF |
| AD14.207 | Comunicarea soldului contractual restant | PARTIAL-AUTO | CONTR, PAY, NOTIF |
| AD14.208 | Comunicarea estimărilor distincte de rezultatele confirmate | PARTIAL-AUTO | NOTIF |
| AD14.209 | Comunicarea întârzierilor | PARTIAL-AUTO | NOTIF |
| AD14.210 | Comunicarea riscurilor documentate | PARTIAL-AUTO | DOC, NOTIF |
| AD14.211 | Comunicarea incidentelor relevante | PARTIAL-AUTO | INC, NOTIF |
| AD14.212 | Comunicarea stingerii obligațiilor contractuale | PARTIAL-AUTO | CONTR, NOTIF |
| AD14.213 | Distribuirea rapoartelor individuale autorizate | PARTIAL-AUTO | DOC |
| AD14.214 | Prevenirea promisiunilor de randament neautorizate | PARTIAL-AUTO | DOC |
| AD14.215 | Istoricul comunicărilor cu investitorii | PARTIAL-AUTO | INV, NOTIF |
| AD14.216 | Registrul comunicărilor logistice individuale | PARTIAL-AUTO | NOTIF |
| AD14.217 | Comunicarea misiunii atribuite | PARTIAL-AUTO | NOTIF |
| AD14.218 | Comunicarea rutei directe aprobate | PARTIAL-AUTO | NOTIF |
| AD14.219 | Comunicarea punctelor de ridicare | PARTIAL-AUTO | NOTIF |
| AD14.220 | Comunicarea punctelor de livrare | PARTIAL-AUTO | DELIV, NOTIF |
| AD14.221 | Comunicarea intervalelor orare | PARTIAL-AUTO | NOTIF |
| AD14.222 | Comunicarea coletelor atribuite | PARTIAL-AUTO | DELIV, NOTIF |
| AD14.223 | Comunicarea instrucțiunilor de ridicare | PARTIAL-AUTO | NOTIF |
| AD14.224 | Comunicarea instrucțiunilor de predare | PARTIAL-AUTO | DELIV, NOTIF |
| AD14.225 | Comunicarea instrucțiunilor privind codurile QR | PARTIAL-AUTO | QR, NOTIF |
| AD14.226 | Comunicarea cerințelor fotografice | PARTIAL-AUTO | LOG, NOTIF, ANALYT |
| AD14.227 | Comunicarea cerințelor de temperatură | PARTIAL-AUTO | DELIV, COLD, NOTIF |
| AD14.228 | Comunicarea modificărilor autorizate ale traseului | PARTIAL-AUTO | DOC, NOTIF |
| AD14.229 | Comunicarea întârzierilor | PARTIAL-AUTO | NOTIF |
| AD14.230 | Comunicarea incidentelor logistice | PARTIAL-AUTO | INC, NOTIF |
| AD14.231 | Comunicarea restricțiilor privind produsele | PARTIAL-AUTO | NOTIF |
| AD14.232 | Comunicarea solicitărilor de intervenție | PARTIAL-AUTO | INC, NOTIF |
| AD14.233 | Comunicarea anulării sau realocării misiunii | PARTIAL-AUTO | ALLOC, CANCEL, NOTIF |
| AD14.234 | Confirmarea primirii instrucțiunilor | MISSING-AUTO | – |
| AD14.235 | Accesul temporar la conversațiile misiunii atribuite | MISSING-AUTO | – |
| AD14.236 | Istoricul comunicării curierului | PARTIAL-AUTO | DELIV, NOTIF |
| AD14.237 | Registrul comunicărilor cu specialiștii autorizați | PARTIAL-AUTO | DOC, NOTIF |
| AD14.238 | Comunicarea cu medicul veterinar responsabil | PARTIAL-AUTO | VET, NOTIF |
| AD14.239 | Transmiterea observațiilor raportate în gospodărie | PARTIAL-AUTO | GOSP, ANALYT |
| AD14.240 | Transmiterea informațiilor autorizate privind lotul | PARTIAL-AUTO | LOT, DOC |
| AD14.241 | Solicitarea evaluării veterinare | PARTIAL-AUTO | VET |
| AD14.242 | Comunicarea programării controalelor | PARTIAL-AUTO | NOTIF |
| AD14.243 | Comunicarea măsurilor consemnate de medicul veterinar | PARTIAL-AUTO | VET, NOTIF |
| AD14.244 | Comunicarea restricțiilor oficiale documentate | PARTIAL-AUTO | DOC, NOTIF |
| AD14.245 | Comunicarea cu contabilul responsabil | PARTIAL-AUTO | NOTIF, LEGAL |
| AD14.246 | Transmiterea autorizată a documentelor financiare | PARTIAL-AUTO | ECON, DOC |
| AD14.247 | Primirea solicitărilor de clarificare contabilă | PARTIAL-AUTO | LEGAL |
| AD14.248 | Comunicarea obligațiilor fiscale confirmate | PARTIAL-AUTO | NOTIF, LEGAL |
| AD14.249 | Comunicarea cu specialistul juridic | PARTIAL-AUTO | NOTIF, LEGAL |
| AD14.250 | Transmiterea documentelor contractuale autorizate | PARTIAL-AUTO | CONTR, DOC |
| AD14.251 | Înregistrarea clarificărilor specialistului juridic | PARTIAL-AUTO | LEGAL |
| AD14.252 | Comunicarea cu specialistul tehnic | PARTIAL-AUTO | NOTIF |
| AD14.253 | Transmiterea incidentelor tehnice documentate | PARTIAL-AUTO | INC, DOC |
| AD14.254 | Monitorizarea solicitărilor de specialitate | MISSING-AUTO | – |
| AD14.255 | Separarea recomandărilor de deciziile confirmate | MISSING-AUTO | doar context: ORD |
| AD14.256 | Istoricul comunicărilor de specialitate | PARTIAL-AUTO | NOTIF |
| AD14.257 | Identificatorul unic al notificării | PARTIAL-AUTO | NOTIF |
| AD14.258 | Titlul notificării | PARTIAL-AUTO | NOTIF |
| AD14.259 | Conținutul notificării | PARTIAL-AUTO | NOTIF |
| AD14.260 | Categoria notificării | PARTIAL-AUTO | NOTIF |
| AD14.261 | Evenimentul declanșator | MISSING-AUTO | – |
| AD14.262 | Modulul sursă | MISSING-AUTO | – |
| AD14.263 | Obiectul ICA asociat | PARTIAL-AUTO | VAMA |
| AD14.264 | Versiunea regulii aplicabile | MISSING-AUTO | – |
| AD14.265 | Versiunea șablonului utilizat | MISSING-AUTO | – |
| AD14.266 | Prioritatea notificării | PARTIAL-AUTO | NOTIF |
| AD14.267 | Destinatarul autorizat | PARTIAL-AUTO | DOC |
| AD14.268 | Rolul destinatarului | PARTIAL-AUTO | USER |
| AD14.269 | Canalul utilizat | MISSING-AUTO | – |
| AD14.270 | Limba notificării | PARTIAL-AUTO | NOTIF |
| AD14.271 | Data și ora generării | MISSING-AUTO | – |
| AD14.272 | Data programată pentru transmitere | MISSING-AUTO | – |
| AD14.273 | Data transmiterii efective | MISSING-AUTO | doar context: LOT |
| AD14.274 | Statutul transmiterii | MISSING-AUTO | – |
| AD14.275 | Statutul recepției | PARTIAL-AUTO | SUPPLY |
| AD14.276 | Statutul citirii unde este disponibil | MISSING-AUTO | – |
| AD14.277 | Necesitatea confirmării explicite | MISSING-AUTO | – |
| AD14.278 | Data confirmării explicite | MISSING-AUTO | – |
| AD14.279 | Numărul încercărilor de transmitere | MISSING-AUTO | – |
| AD14.280 | Motivul eșecului de transmitere | MISSING-AUTO | – |
| AD14.281 | Data expirării notificării unde este aplicabilă | PARTIAL-AUTO | DOC, NOTIF |
| AD14.282 | Acțiunea asociată notificării | PARTIAL-AUTO | NOTIF |
| AD14.283 | Istoricul notificării | PARTIAL-AUTO | NOTIF |
| AD14.284 | Notificarea înregistrării dosarului gospodăriei | PARTIAL-AUTO | GOSP, DOC, NOTIF |
| AD14.285 | Notificarea necesarului de documente suplimentare | PARTIAL-AUTO | DOC, NOTIF |
| AD14.286 | Notificarea programării vizitei în teren | PARTIAL-AUTO | NOTIF |
| AD14.287 | Notificarea aprobării eligibilității | PARTIAL-AUTO | TASK, NOTIF, GEO |
| AD14.288 | Notificarea respingerii motivate | PARTIAL-AUTO | NOTIF |
| AD14.289 | Notificarea activării gospodăriei | PARTIAL-AUTO | GOSP, NOTIF |
| AD14.290 | Notificarea suspendării gospodăriei | PARTIAL-AUTO | GOSP, NOTIF, USER |
| AD14.291 | Notificarea reactivării gospodăriei | PARTIAL-AUTO | GOSP, NOTIF |
| AD14.292 | Notificarea repartizării managerului local | PARTIAL-AUTO | MGR, ALLOC, NOTIF |
| AD14.293 | Notificarea repartizării managerului zonal | PARTIAL-AUTO | MGR, ALLOC, NOTIF |
| AD14.294 | Notificarea modificării responsabilității teritoriale | PARTIAL-AUTO | TERR, NOTIF |
| AD14.295 | Notificarea realocării gospodăriei | PARTIAL-AUTO | GOSP, ALLOC, NOTIF |
| AD14.296 | Notificarea documentelor managerului apropiate de expirare | PARTIAL-AUTO | MGR, DOC, NOTIF |
| AD14.297 | Notificarea sarcinilor managerului | PARTIAL-AUTO | MGR, TASK, NOTIF |
| AD14.298 | Notificarea vizitelor restante | PARTIAL-AUTO | NOTIF |
| AD14.299 | Notificarea supraîncărcării operaționale | PARTIAL-AUTO | NOTIF |
| AD14.300 | Notificarea măsurilor corective administrative | PARTIAL-AUTO | NOTIF |
| AD14.301 | Notificarea instruirilor programate | PARTIAL-AUTO | NOTIF |
| AD14.302 | Notificarea actualizărilor de proceduri aprobate | PARTIAL-AUTO | NOTIF |
| AD14.303 | Confirmarea luării la cunoștință unde este necesară | MISSING-AUTO | – |
| AD14.304 | Notificarea programării unui lot | PARTIAL-AUTO | LOT, NOTIF |
| AD14.305 | Notificarea pregătirii țarcului | PARTIAL-AUTO | TARC, NOTIF |
| AD14.306 | Notificarea condițiilor de activare neîndeplinite | PARTIAL-AUTO | NOTIF |
| AD14.307 | Notificarea activării lotului | PARTIAL-AUTO | LOT, NOTIF |
| AD14.308 | Notificarea începerii ciclului de 60 de zile | PARTIAL-AUTO | LOT, NOTIF |
| AD14.309 | Notificarea progresului ciclului | PARTIAL-AUTO | LOT, NOTIF |
| AD14.310 | Notificarea etapelor de creștere aprobate | PARTIAL-AUTO | NOTIF |
| AD14.311 | Notificarea sarcinilor zilnice obligatorii | PARTIAL-AUTO | TASK, NOTIF |
| AD14.312 | Notificarea jurnalului necompletat | PARTIAL-AUTO | LOG, NOTIF |
| AD14.313 | Notificarea cântăririlor săptămânale | PARTIAL-AUTO | WEIGH, NOTIF |
| AD14.314 | Notificarea abaterilor de greutate | PARTIAL-AUTO | WEIGH, INC, NOTIF |
| AD14.315 | Notificarea abaterilor de consum | PARTIAL-AUTO | INC, NOTIF |
| AD14.316 | Notificarea mortalității peste pragurile aprobate | PARTIAL-AUTO | MORT, NOTIF |
| AD14.317 | Notificarea densității estimate peste limita internă | PARTIAL-AUTO | TARC, NOTIF |
| AD14.318 | Notificarea mutărilor de țarc neconfirmate | PARTIAL-AUTO | TARC, NOTIF |
| AD14.319 | Notificarea abaterilor de la rotația celor 14 poziții | PARTIAL-AUTO | TARC, INC, NOTIF |
| AD14.320 | Notificarea problemelor de mediu | PARTIAL-AUTO | NOTIF |
| AD14.321 | Notificarea problemelor privind așternutul de iarnă | PARTIAL-AUTO | STOCK, NOTIF |
| AD14.322 | Notificarea riscului de deficit al producției | PARTIAL-AUTO | NOTIF |
| AD14.323 | Notificarea apropierii de ziua 60 | PARTIAL-AUTO | NOTIF |
| AD14.324 | Notificarea pregătirii sacrificării | PARTIAL-AUTO | SLAUGHTER, NOTIF |
| AD14.325 | Notificarea rezultatelor finale ale lotului | PARTIAL-AUTO | LOT, NOTIF |
| AD14.326 | Notificarea începerii repausului sanitar | PARTIAL-AUTO | VET, NOTIF |
| AD14.327 | Notificarea eligibilității pentru repopulare | PARTIAL-AUTO | NOTIF, GEO |
| AD14.328 | Notificarea calculării necesarului integral per țarc | PARTIAL-AUTO | TARC, NOTIF |
| AD14.329 | Notificarea lipsei resurselor necesare activării | PARTIAL-AUTO | NOTIF |
| AD14.330 | Notificarea disponibilității furnizorului | PARTIAL-AUTO | SUPPLY, NOTIF |
| AD14.331 | Notificarea confirmării comenzilor de achiziție | PARTIAL-AUTO | SUPPLY, NOTIF |
| AD14.332 | Notificarea programării transporturilor de aprovizionare | PARTIAL-AUTO | SUPPLY, DELIV, NOTIF |
| AD14.333 | Notificarea expedierii puilor de o zi | PARTIAL-AUTO | NOTIF |
| AD14.334 | Notificarea expedierii furajelor | PARTIAL-AUTO | FEED, NOTIF |
| AD14.335 | Notificarea recepției puilor de o zi | PARTIAL-AUTO | SUPPLY, NOTIF |
| AD14.336 | Notificarea recepției furajelor | PARTIAL-AUTO | FEED, SUPPLY, NOTIF |
| AD14.337 | Notificarea diferențelor cantitative | PARTIAL-AUTO | NOTIF |
| AD14.338 | Notificarea documentelor de proveniență lipsă | PARTIAL-AUTO | PUI, TRACE, DOC, NOTIF |
| AD14.339 | Notificarea neconformităților la recepție | PARTIAL-AUTO | SUPPLY, INC, NOTIF |
| AD14.340 | Notificarea aprovizionării integrale per țarc | PARTIAL-AUTO | TARC, SUPPLY, NOTIF |
| AD14.341 | Notificarea capacității insuficiente a depozitului propriu | PARTIAL-AUTO | CAP, DEPOT, NOTIF |
| AD14.342 | Notificarea disponibilității depozitelor temporare de furaje | PARTIAL-AUTO | FEED, DEPOT, NOTIF |
| AD14.343 | Notificarea stocurilor deteriorate | PARTIAL-AUTO | STOCK, NOTIF |
| AD14.344 | Notificarea stocurilor apropiate de termenul de utilizare | PARTIAL-AUTO | STOCK, NOTIF |
| AD14.345 | Notificarea diferențelor de inventar | PARTIAL-AUTO | NOTIF |
| AD14.346 | Notificarea riscului de epuizare a furajelor | PARTIAL-AUTO | FEED, NOTIF |
| AD14.347 | Notificarea necesarului de intervenție excepțională | PARTIAL-AUTO | INC, NOTIF |
| AD14.348 | Notificarea stocurilor reziduale după finalizarea ciclului | PARTIAL-AUTO | LOT, STOCK, NOTIF |
| AD14.349 | Notificarea înregistrării precomenzii | PARTIAL-AUTO | NOTIF |
| AD14.350 | Notificarea disponibilității contractului | PARTIAL-AUTO | CONTR, NOTIF |
| AD14.351 | Notificarea necesarului de acceptare contractuală | PARTIAL-AUTO | CONTR, NOTIF |
| AD14.352 | Notificarea avansului solicitat | PARTIAL-AUTO | PAY, NOTIF |
| AD14.353 | Notificarea confirmării avansului | PARTIAL-AUTO | PAY, NOTIF |
| AD14.354 | Notificarea expirării rezervării neconfirmate | PARTIAL-AUTO | CART, DOC, NOTIF |
| AD14.355 | Notificarea confirmării precomenzii | PARTIAL-AUTO | NOTIF |
| AD14.356 | Notificarea asocierii comenzii cu lotul | PARTIAL-AUTO | LOT, NOTIF |
| AD14.357 | Notificarea activării accesului la comandă | PARTIAL-AUTO | ORD, NOTIF |
| AD14.358 | Notificarea activării producției | PARTIAL-AUTO | NOTIF |
| AD14.359 | Notificarea progresului săptămânal al producției | PARTIAL-AUTO | NOTIF |
| AD14.360 | Notificarea evenimentelor importante imediat conform regulilor | PARTIAL-AUTO | NOTIF |
| AD14.361 | Notificarea modificării termenului estimativ | PARTIAL-AUTO | NOTIF |
| AD14.362 | Notificarea comenzilor afectate de incidente relevante | PARTIAL-AUTO | INC, NOTIF |
| AD14.363 | Notificarea realocării autorizate | PARTIAL-AUTO | ALLOC, DOC, NOTIF |
| AD14.364 | Notificarea livrării decalate | PARTIAL-AUTO | DELIV, NOTIF |
| AD14.365 | Notificarea pregătirii produselor | PARTIAL-AUTO | NOTIF |
| AD14.366 | Notificarea greutății reale confirmate | PARTIAL-AUTO | WEIGH, NOTIF |
| AD14.367 | Notificarea prețului final calculat | PARTIAL-AUTO | PRICE, NOTIF |
| AD14.368 | Notificarea regularizării avansului integral | PARTIAL-AUTO | PAY, NOTIF |
| AD14.369 | Notificarea diferenței de plată | PARTIAL-AUTO | PAY, NOTIF |
| AD14.370 | Notificarea sumelor de restituit | PARTIAL-AUTO | NOTIF |
| AD14.371 | Notificarea confirmării restituirii | PARTIAL-AUTO | NOTIF |
| AD14.372 | Notificarea livrării programate | PARTIAL-AUTO | DELIV, NOTIF |
| AD14.373 | Notificarea finalizării comenzii | PARTIAL-AUTO | NOTIF |
| AD14.374 | Notificarea anulării autorizate | PARTIAL-AUTO | CANCEL, DOC, NOTIF |
| AD14.375 | Notificarea soluționării reclamației | PARTIAL-AUTO | INC, NOTIF |
| AD14.376 | Notificarea încasărilor confirmate | PARTIAL-AUTO | PAY, NOTIF |
| AD14.377 | Notificarea încasărilor nealocate | PARTIAL-AUTO | ALLOC, PAY, NOTIF |
| AD14.378 | Notificarea plăților parțiale | PARTIAL-AUTO | PAY, NOTIF |
| AD14.379 | Notificarea plăților excedentare | PARTIAL-AUTO | PAY, NOTIF |
| AD14.380 | Notificarea facturilor primite | PARTIAL-AUTO | FEE, NOTIF |
| AD14.381 | Notificarea facturilor care necesită verificare | PARTIAL-AUTO | FEE, NOTIF |
| AD14.382 | Notificarea facturilor apropiate de scadență | PARTIAL-AUTO | FEE, NOTIF |
| AD14.383 | Notificarea facturilor restante | PARTIAL-AUTO | FEE, NOTIF |
| AD14.384 | Notificarea solicitărilor de plată | PARTIAL-AUTO | PAY, NOTIF |
| AD14.385 | Notificarea necesarului de aprobare financiară | PARTIAL-AUTO | ECON, TASK, NOTIF |
| AD14.386 | Notificarea plăților confirmate de bancă | PARTIAL-AUTO | PAY, NOTIF |
| AD14.387 | Notificarea plăților respinse | PARTIAL-AUTO | PAY, NOTIF |
| AD14.388 | Notificarea tranzacțiilor cu statut neclar | PARTIAL-AUTO | NOTIF |
| AD14.389 | NotificareaDiferențelor de reconciliere | PARTIAL-AUTO | NOTIF |
| AD14.390 | Notificarea suspiciunilor de tranzacții duplicate | PARTIAL-AUTO | VET, NOTIF |
| AD14.391 | Notificarea modificărilor conturilor beneficiare | PARTIAL-AUTO | NOTIF, USER |
| AD14.392 | Notificarea mandatelor financiare apropiate de expirare | PARTIAL-AUTO | CONTR, ECON, DOC, NOTIF |
| AD14.393 | Notificarea mandatelor financiare expirate | PARTIAL-AUTO | CONTR, ECON, DOC, NOTIF |
| AD14.394 | Notificarea remunerațiilor confirmate | PARTIAL-AUTO | NOTIF |
| AD14.395 | Notificarea remunerațiilor scadente | PARTIAL-AUTO | NOTIF |
| AD14.396 | Notificarea rambursărilor investițiilor scadente | PARTIAL-AUTO | INV, NOTIF |
| AD14.397 | Notificarea obligațiilor fiscale confirmate | PARTIAL-AUTO | NOTIF, LEGAL |
| AD14.398 | Notificarea transferurilor aprobate către gospodari | PARTIAL-AUTO | GOSP, NOTIF |
| AD14.399 | Notificarea transferurilor executate | PARTIAL-AUTO | NOTIF |
| AD14.400 | Notificarea solicitărilor contabilului | PARTIAL-AUTO | NOTIF, LEGAL |
| AD14.401 | Notificarea închiderii financiare a lotului | PARTIAL-AUTO | LOT, ECON, NOTIF |
| AD14.402 | Notificarea anomaliilor financiare documentate | PARTIAL-AUTO | ECON, DOC, NOTIF |
| AD14.403 | Notificarea aprobării investiției | PARTIAL-AUTO | INV, TASK, NOTIF |
| AD14.404 | Notificarea necesarului de completare a dosarului | PARTIAL-AUTO | MORT, DOC, NOTIF |
| AD14.405 | Notificarea bugetului aprobat | PARTIAL-AUTO | ECON, NOTIF |
| AD14.406 | Notificarea rezervării capitalului | PARTIAL-AUTO | CART, NOTIF |
| AD14.407 | Notificarea semnării contractului de finanțare | PARTIAL-AUTO | CONTR, INV, NOTIF |
| AD14.408 | Notificarea confirmării capitalului transferat | PARTIAL-AUTO | NOTIF |
| AD14.409 | Notificarea finanțării integrale | PARTIAL-AUTO | INV, NOTIF |
| AD14.410 | Notificarea începerii implementării | PARTIAL-AUTO | NOTIF |
| AD14.411 | Notificarea achizițiilor programate | PARTIAL-AUTO | SUPPLY, NOTIF |
| AD14.412 | Notificarea recepției echipamentelor | PARTIAL-AUTO | SUPPLY, EQUIP, NOTIF |
| AD14.413 | Notificarea instalării echipamentelor | PARTIAL-AUTO | EQUIP, NOTIF |
| AD14.414 | Notificarea progresului investiției | PARTIAL-AUTO | INV, NOTIF |
| AD14.415 | Notificarea întârzierilor de implementare | PARTIAL-AUTO | NOTIF |
| AD14.416 | Notificarea depășirilor de buget | PARTIAL-AUTO | ECON, NOTIF |
| AD14.417 | Notificarea neconformităților investiționale | PARTIAL-AUTO | INV, INC, NOTIF |
| AD14.418 | Notificarea verificării finale | PARTIAL-AUTO | NOTIF |
| AD14.419 | Notificarea finalizării investiției | PARTIAL-AUTO | INV, NOTIF |
| AD14.420 | Notificarea activării capacității rezultate | PARTIAL-AUTO | CAP, NOTIF |
| AD14.421 | Notificarea începerii rambursării | PARTIAL-AUTO | INV, NOTIF |
| AD14.422 | Notificarea abaterilor față de estimări | PARTIAL-AUTO | INC, NOTIF |
| AD14.423 | Notificarea rambursării integrale | PARTIAL-AUTO | INV, NOTIF |
| AD14.424 | Notificarea pregătirii comenzii pentru transport | PARTIAL-AUTO | DELIV, NOTIF |
| AD14.425 | Notificarea repartizării misiunii curierului | PARTIAL-AUTO | ALLOC, DELIV, NOTIF |
| AD14.426 | Notificarea acceptării misiunii | PARTIAL-AUTO | NOTIF |
| AD14.427 | Notificarea refuzului misiunii | PARTIAL-AUTO | NOTIF |
| AD14.428 | Notificarea înlocuirii curierului | PARTIAL-AUTO | DELIV, NOTIF |
| AD14.429 | Notificarea intervalului de ridicare | PARTIAL-AUTO | NOTIF |
| AD14.430 | Notificarea intervalului de livrare | PARTIAL-AUTO | DELIV, NOTIF |
| AD14.431 | Notificarea apropierii curierului când datele sunt disponibile | PARTIAL-AUTO | DELIV, NOTIF |
| AD14.432 | Notificarea ridicării coletelor | PARTIAL-AUTO | DELIV, NOTIF |
| AD14.433 | Notificarea începerii transportului direct | PARTIAL-AUTO | DELIV, NOTIF |
| AD14.434 | Notificarea întârzierilor estimate | PARTIAL-AUTO | NOTIF |
| AD14.435 | Notificarea abaterilor de temperatură | PARTIAL-AUTO | DELIV, COLD, INC, NOTIF |
| AD14.436 | Notificarea incidentelor frigorifice | PARTIAL-AUTO | COLD, INC, NOTIF |
| AD14.437 | Notificarea coletelor deteriorate | PARTIAL-AUTO | DELIV, NOTIF |
| AD14.438 | Notificarea restricțiilor aplicate produselor | PARTIAL-AUTO | NOTIF |
| AD14.439 | Notificarea modificării autorizate a rutei | PARTIAL-AUTO | DOC, NOTIF |
| AD14.440 | Notificarea sosirii la destinație | PARTIAL-AUTO | NOTIF |
| AD14.441 | Notificarea predării produselor | PARTIAL-AUTO | DELIV, NOTIF |
| AD14.442 | Notificarea confirmării recepției clientului | PARTIAL-AUTO | SUPPLY, ORD, NOTIF |
| AD14.443 | Notificarea livrărilor parțiale | PARTIAL-AUTO | DELIV, NOTIF |
| AD14.444 | Notificarea livrărilor nereușite | PARTIAL-AUTO | DELIV, NOTIF |
| AD14.445 | Notificarea reprogramării autorizate | PARTIAL-AUTO | DOC, NOTIF |
| AD14.446 | Notificarea finalizării misiunii | PARTIAL-AUTO | NOTIF |
| AD14.447 | Notificarea controalelor programate | PARTIAL-AUTO | NOTIF |
| AD14.448 | Notificarea apropierii termenului unui control | PARTIAL-AUTO | NOTIF |
| AD14.449 | Notificarea controalelor restante | PARTIAL-AUTO | NOTIF |
| AD14.450 | Notificarea documentelor obligatorii lipsă | PARTIAL-AUTO | DOC, NOTIF |
| AD14.451 | Notificarea documentelor apropiate de expirare | PARTIAL-AUTO | DOC, NOTIF |
| AD14.452 | Notificarea suspiciunilor sanitare raportate | PARTIAL-AUTO | VET, NOTIF, ANALYT |
| AD14.453 | Notificarea mortalității neobișnuite | PARTIAL-AUTO | MORT, NOTIF |
| AD14.454 | Notificarea necesarului de evaluare veterinară | PARTIAL-AUTO | VET, NOTIF |
| AD14.455 | Notificarea rezultatelor consemnate de personal competent | PARTIAL-AUTO | NOTIF |
| AD14.456 | Notificarea măsurilor corective impuse | PARTIAL-AUTO | NOTIF |
| AD14.457 | Notificarea tratamentelor consemnate de personal autorizat | PARTIAL-AUTO | VET, DOC, NOTIF |
| AD14.458 | Notificarea perioadelor de așteptare active | PARTIAL-AUTO | NOTIF |
| AD14.459 | Notificarea condițiilor de sacrificare neîndeplinite | PARTIAL-AUTO | SLAUGHTER, NOTIF |
| AD14.460 | Notificarea aplicării restricțiilor | PARTIAL-AUTO | NOTIF |
| AD14.461 | Notificarea restricționării resurselor | PARTIAL-AUTO | NOTIF |
| AD14.462 | Notificarea blocării expedierii produselor | PARTIAL-AUTO | NOTIF |
| AD14.463 | Notificarea incidentelor de siguranță alimentară | PARTIAL-AUTO | INC, NOTIF |
| AD14.464 | Notificarea măsurilor de retragere autorizate | PARTIAL-AUTO | DOC, NOTIF |
| AD14.465 | Notificarea ridicării competente a restricțiilor | PARTIAL-AUTO | NOTIF |
| AD14.466 | Notificarea remedierii neconformităților | PARTIAL-AUTO | INC, NOTIF |
| AD14.467 | Notificarea eligibilității confirmate | PARTIAL-AUTO | NOTIF, GEO |
| AD14.468 | Notificarea generării unei sarcini noi | PARTIAL-AUTO | TASK, NOTIF |
| AD14.469 | Notificarea repartizării responsabilității | PARTIAL-AUTO | ALLOC, NOTIF |
| AD14.470 | Notificarea modificării termenului | PARTIAL-AUTO | NOTIF |
| AD14.471 | Notificarea apropierii termenului | PARTIAL-AUTO | NOTIF |
| AD14.472 | Notificarea depășirii termenului | PARTIAL-AUTO | NOTIF |
| AD14.473 | Notificarea blocării sarcinii | PARTIAL-AUTO | TASK, NOTIF |
| AD14.474 | Notificarea necesarului de verificare | PARTIAL-AUTO | NOTIF |
| AD14.475 | Notificarea respingerii confirmării | PARTIAL-AUTO | NOTIF |
| AD14.476 | Notificarea finalizării sarcinii | PARTIAL-AUTO | TASK, NOTIF |
| AD14.477 | Notificarea înregistrării incidentului | PARTIAL-AUTO | INC, NOTIF |
| AD14.478 | Notificarea clasificării incidentului | PARTIAL-AUTO | INC, NOTIF |
| AD14.479 | Notificarea cazurilor critice | PARTIAL-AUTO | NOTIF |
| AD14.480 | Notificarea desemnării responsabilului | PARTIAL-AUTO | CONTR, NOTIF |
| AD14.481 | Notificarea începerii intervenției | PARTIAL-AUTO | INC, NOTIF |
| AD14.482 | Notificarea escaladării | PARTIAL-AUTO | INC, NOTIF |
| AD14.483 | Notificarea măsurilor corective | PARTIAL-AUTO | NOTIF |
| AD14.484 | Notificarea termenelor de remediere | PARTIAL-AUTO | NOTIF |
| AD14.485 | Notificarea verificării remedierii | PARTIAL-AUTO | NOTIF |
| AD14.486 | Notificarea soluționării incidentului | PARTIAL-AUTO | INC, NOTIF |
| AD14.487 | Notificarea redeschiderii incidentului | PARTIAL-AUTO | INC, NOTIF |
| AD14.488 | Accesul direct din notificare la AD11 sau AD12 | PARTIAL-AUTO | NOTIF |
| AD14.489 | Notificarea disponibilității unui document nou | PARTIAL-AUTO | DOC, NOTIF |
| AD14.490 | Notificarea documentului în curs de verificare | PARTIAL-AUTO | DOC, NOTIF |
| AD14.491 | Notificarea necesarului de completare | PARTIAL-AUTO | MORT, NOTIF |
| AD14.492 | Notificarea respingerii documentului | PARTIAL-AUTO | DOC, NOTIF |
| AD14.493 | Notificarea verificării documentului | PARTIAL-AUTO | DOC, NOTIF |
| AD14.494 | Notificarea solicitării de semnare | PARTIAL-AUTO | CONTR, NOTIF |
| AD14.495 | Notificarea semnăturilor lipsă | PARTIAL-AUTO | NOTIF |
| AD14.496 | Notificarea finalizării semnării | PARTIAL-AUTO | CONTR, NOTIF |
| AD14.497 | Notificarea termenelor de expirare | PARTIAL-AUTO | DOC, NOTIF |
| AD14.498 | Notificarea documentelor expirate | PARTIAL-AUTO | DOC, NOTIF |
| AD14.499 | Notificarea necesarului de reînnoire | PARTIAL-AUTO | NOTIF |
| AD14.500 | Notificarea blocajelor documentare | PARTIAL-AUTO | DOC, NOTIF, READY |
| AD14.501 | Notificarea disponibilității versiunii noi aprobate | PARTIAL-AUTO | NOTIF |
| AD14.502 | Notificarea actelor adiționale autorizate | PARTIAL-AUTO | DOC, NOTIF |
| AD14.503 | Notificarea revocării mandatelor | PARTIAL-AUTO | CONTR, NOTIF |
| AD14.504 | Notificarea recepției documentelor de către contabil | PARTIAL-AUTO | SUPPLY, DOC, NOTIF, LEGAL |
| AD14.505 | Notificarea remedierii dosarelor incomplete | PARTIAL-AUTO | DOC, NOTIF |
| AD14.506 | Accesul direct la documentul autorizat AD13 | PARTIAL-AUTO | DOC |
| AD14.507 | Aplicarea catalogului de priorități Master | MISSING-AUTO | – |
| AD14.508 | Identificarea notificărilor critice | PARTIAL-AUTO | NOTIF |
| AD14.509 | Identificarea notificărilor urgente | PARTIAL-AUTO | NOTIF |
| AD14.510 | Identificarea notificărilor importante | PARTIAL-AUTO | NOTIF |
| AD14.511 | Identificarea notificărilor informative | PARTIAL-AUTO | NOTIF |
| AD14.512 | Transmiterea imediată a notificărilor critice | PARTIAL-AUTO | NOTIF |
| AD14.513 | Transmiterea imediată a evenimentelor importante către client conform regulilor | MISSING-AUTO | doar context: ORD |
| AD14.514 | Consolidarea notificărilor informative | PARTIAL-AUTO | NOTIF |
| AD14.515 | Generarea rezumatelor zilnice pentru rolurile aplicabile | PARTIAL-AUTO | NOTIF, USER |
| AD14.516 | Generarea rezumatelor săptămânale pentru clienți | PARTIAL-AUTO | ORD, NOTIF |
| AD14.517 | Respectarea preferințelor permise utilizatorului | PARTIAL-AUTO | USER |
| AD14.518 | Respectarea regulilor privind comunicările obligatorii | PARTIAL-AUTO | NOTIF |
| AD14.519 | Identificarea notificărilor duplicate | PARTIAL-AUTO | NOTIF |
| AD14.520 | Consolidarea notificărilor aferente aceluiași eveniment | PARTIAL-AUTO | NOTIF |
| AD14.521 | Prevenirea omiterii alertelor critice prin consolidare | PARTIAL-AUTO | NOTIF |
| AD14.522 | Identificarea destinatarului responsabil | MISSING-AUTO | – |
| AD14.523 | Identificarea destinatarilor suplimentari autorizați | PARTIAL-AUTO | DOC |
| AD14.524 | Escaladarea notificărilor neconfirmate | PARTIAL-AUTO | INC, NOTIF |
| AD14.525 | Aplicarea regulilor de expirare | PARTIAL-AUTO | DOC |
| AD14.526 | Jurnalul deciziilor de distribuire | PARTIAL-AUTO | LOG |
| AD14.527 | Registrul canalelor aprobate de Master | MISSING-AUTO | – |
| AD14.528 | Notificările în interfața web | PARTIAL-AUTO | NOTIF |
| AD14.529 | Notificările în interfața mobilă | PARTIAL-AUTO | NOTIF |
| AD14.530 | Notificările push unde sunt implementate | PARTIAL-AUTO | NOTIF |
| AD14.531 | Notificările prin e-mail unde sunt autorizate | PARTIAL-AUTO | DOC, NOTIF |
| AD14.532 | Notificările prin SMS unde sunt autorizate | PARTIAL-AUTO | DOC, NOTIF |
| AD14.533 | Identificarea canalului disponibil destinatarului | MISSING-AUTO | – |
| AD14.534 | Verificarea datelor de contact | MISSING-AUTO | – |
| AD14.535 | Verificarea eligibilității transmiterii pe canal | PARTIAL-AUTO | GEO |
| AD14.536 | Verificarea preferinței utilizatorului | PARTIAL-AUTO | USER |
| AD14.537 | Aplicarea ordinii canalelor aprobate | MISSING-AUTO | – |
| AD14.538 | Utilizarea canalului alternativ aprobat la eșec | MISSING-AUTO | – |
| AD14.539 | Monitorizarea disponibilității canalelor | MISSING-AUTO | – |
| AD14.540 | Identificarea erorilor furnizorilor de comunicații | PARTIAL-AUTO | SUPPLY |
| AD14.541 | Prevenirea expunerii datelor sensibile în notificări externe | PARTIAL-AUTO | NOTIF |
| AD14.542 | Utilizarea legăturilor securizate către platformă | MISSING-AUTO | – |
| AD14.543 | Limitarea transmiterii către destinatarii verificați | MISSING-AUTO | – |
| AD14.544 | Istoricul transmiterilor pe fiecare canal | MISSING-AUTO | – |
| AD14.545 | Catalogul șabloanelor de comunicare aprobate | PARTIAL-AUTO | NOTIF |
| AD14.546 | Identificatorul șablonului | MISSING-AUTO | – |
| AD14.547 | Categoria șablonului | MISSING-AUTO | – |
| AD14.548 | Versiunea șablonului | MISSING-AUTO | – |
| AD14.549 | Titlul aprobat | MISSING-AUTO | – |
| AD14.550 | Conținutul aprobat | MISSING-AUTO | – |
| AD14.551 | Șablonul în limba română | MISSING-AUTO | – |
| AD14.552 | Șablonul în limba engleză | MISSING | Platforma e doar în română. |
| AD14.553 | Variabilele permise | MISSING-AUTO | – |
| AD14.554 | Verificarea disponibilității valorilor variabile | MISSING-AUTO | – |
| AD14.555 | Verificarea concordanței traducerilor | MISSING | Platforma e doar în română. |
| AD14.556 | Previzualizarea mesajului final | PARTIAL-AUTO | NOTIF |
| AD14.557 | Previzualizarea notificării pentru fiecare rol | PARTIAL-AUTO | NOTIF, USER |
| AD14.558 | Utilizarea șabloanelor existente de către Admin | MISSING-AUTO | – |
| AD14.559 | Completarea autorizată a câmpurilor variabile | PARTIAL-AUTO | MORT, DOC |
| AD14.560 | Identificarea șabloanelor indisponibile | MISSING-AUTO | – |
| AD14.561 | Prevenirea transmiterii conținutului incomplet | MISSING-AUTO | – |
| AD14.562 | Propunerea modificărilor către Master | MISSING-AUTO | – |
| AD14.563 | Interzicerea modificării structurale a șabloanelor de către Admin | MISSING-AUTO | – |
| AD14.564 | Istoricul versiunilor utilizate | MISSING-AUTO | – |
| AD14.565 | Registrul transmiterilor efective | MISSING-AUTO | doar context: LOT |
| AD14.566 | Numărul mesajelor transmise | PARTIAL-AUTO | NOTIF |
| AD14.567 | Numărul mesajelor recepționate confirmat | PARTIAL-AUTO | NOTIF |
| AD14.568 | Numărul mesajelor citite unde este disponibil | PARTIAL-AUTO | NOTIF |
| AD14.569 | Numărul notificărilor în așteptare | PARTIAL-AUTO | NOTIF |
| AD14.570 | Numărul transmiterilor eșuate | MISSING-AUTO | – |
| AD14.571 | Identificarea cauzei eșecului | MISSING-AUTO | – |
| AD14.572 | Identificarea datelor de contact invalide | MISSING-AUTO | – |
| AD14.573 | Identificarea canalelor indisponibile | MISSING-AUTO | – |
| AD14.574 | Identificarea notificărilor critice netransmise | PARTIAL-AUTO | NOTIF |
| AD14.575 | Identificarea notificărilor obligatorii neconfirmate | PARTIAL-AUTO | NOTIF |
| AD14.576 | Reluarea autorizată a transmiterilor eșuate | PARTIAL-AUTO | DOC |
| AD14.577 | Prevenirea transmiterii duplicate la reluare | MISSING-AUTO | – |
| AD14.578 | Solicitarea utilizării canalului alternativ aprobat | MISSING-AUTO | – |
| AD14.579 | Escaladarea erorilor critice către Admin și Master | PARTIAL-AUTO | INC |
| AD14.580 | Confirmarea remedierii problemelor de comunicare | PARTIAL-AUTO | NOTIF |
| AD14.581 | Istoricul încercărilor de transmitere | MISSING-AUTO | – |
| AD14.582 | Raportarea costurilor canalelor prin AD06 | PARTIAL-AUTO | ECON, ANALYT |
| AD14.583 | Registrul solicitărilor care necesită operator | MISSING-AUTO | – |
| AD14.584 | Identificatorul solicitării | MISSING-AUTO | – |
| AD14.585 | Participantul solicitant | MISSING-AUTO | – |
| AD14.586 | Categoria solicitării | MISSING-AUTO | – |
| AD14.587 | Contextul conversației autorizate | PARTIAL-AUTO | DOC |
| AD14.588 | Obiectele ICA relevante | PARTIAL-AUTO | VAMA |
| AD14.589 | Prioritatea solicitării | MISSING-AUTO | – |
| AD14.590 | Responsabilul desemnat | MISSING-AUTO | – |
| AD14.591 | Competențele necesare soluționării | MISSING-AUTO | – |
| AD14.592 | Statutul solicitării | MISSING-AUTO | – |
| AD14.593 | Termenul de preluare | MISSING-AUTO | – |
| AD14.594 | Termenul de răspuns | MISSING-AUTO | – |
| AD14.595 | Repartizarea către operatorul autorizat | PARTIAL-AUTO | ALLOC, DOC |
| AD14.596 | Identificarea operatorilor disponibili | MISSING-AUTO | – |
| AD14.597 | Identificarea solicitărilor nerepartizate | PARTIAL-AUTO | ALLOC |
| AD14.598 | Identificarea solicitărilor restante | MISSING-AUTO | – |
| AD14.599 | Confirmarea preluării | MISSING-AUTO | – |
| AD14.600 | Consultarea istoricului înainte de răspuns | MISSING-AUTO | – |
| AD14.601 | Solicitarea informațiilor suplimentare | MISSING-AUTO | – |
| AD14.602 | Transferul către alt operator autorizat | PARTIAL-AUTO | DOC |
| AD14.603 | Transferul către specialistul competent | MISSING-AUTO | – |
| AD14.604 | Generarea unei sarcini prin AD11 | PARTIAL-AUTO | TASK |
| AD14.605 | Generarea unui incident prin AD12 | PARTIAL-AUTO | INC |
| AD14.606 | Transmiterea răspunsului autorizat | PARTIAL-AUTO | DOC |
| AD14.607 | Confirmarea soluționării | MISSING-AUTO | – |
| AD14.608 | Redeschiderea motivată a solicitării | MISSING-AUTO | – |
| AD14.609 | Istoricul intervențiilor operatorului | PARTIAL-AUTO | INC |
| AD14.610 | Asistent contextual disponibil pe fiecare pagină | MISSING-AUTO | – |
| AD14.611 | Identificarea interfeței curente | MISSING-AUTO | – |
| AD14.612 | Identificarea rolului utilizatorului | PARTIAL-AUTO | USER |
| AD14.613 | Identificarea cartonașului ICA vizualizat | PARTIAL-AUTO | VAMA |
| AD14.614 | Identificarea obiectului selectat | MISSING-AUTO | – |
| AD14.615 | Identificarea informațiilor accesibile utilizatorului | PARTIAL-AUTO | USER |
| AD14.616 | Consultarea contextului curent al paginii | MISSING-AUTO | – |
| AD14.617 | Răspunsuri despre datele paginii curente | MISSING-AUTO | – |
| AD14.618 | Explicarea indicatorilor afișați | PARTIAL-AUTO | ANALYT |
| AD14.619 | Explicarea statutelor operaționale | MISSING-AUTO | – |
| AD14.620 | Explicarea sarcinilor disponibile | PARTIAL-AUTO | TASK |
| AD14.621 | Explicarea documentelor asociate | PARTIAL-AUTO | DOC |
| AD14.622 | Explicarea acțiunilor permise | MISSING-AUTO | – |
| AD14.623 | Ghidarea utilizatorului către funcționalitatea relevantă | PARTIAL-AUTO | USER, HELP |
| AD14.624 | Identificarea informațiilor lipsă | MISSING-AUTO | – |
| AD14.625 | Identificarea contradicțiilor din datele afișate | MISSING-AUTO | – |
| AD14.626 | Indicarea cartonașelor utilizate ca sursă | PARTIAL-AUTO | VAMA |
| AD14.627 | Indicarea datei ultimei actualizări a informațiilor | MISSING-AUTO | – |
| AD14.628 | Separarea explicațiilor de datele confirmate | MISSING-AUTO | – |
| AD14.629 | Navigarea asistată către alte pagini autorizate | PARTIAL-AUTO | DOC |
| AD14.630 | Păstrarea contextului relevant între pagini | MISSING-AUTO | – |
| AD14.631 | Prevenirea transferului contextului între utilizatori diferiți | PARTIAL-AUTO | USER |
| AD14.632 | Interzicerea accesului la date neautorizate | PARTIAL-AUTO | DOC |
| AD14.633 | Istoricul interacțiunilor contextualizate | MISSING-AUTO | – |
| AD14.634 | Interogarea datelor autorizate AD01–AD13 | PARTIAL-AUTO | DOC |
| AD14.635 | Răspunsuri despre situația generală a rețelei | MISSING-AUTO | – |
| AD14.636 | Răspunsuri despre gospodării | MISSING-AUTO | doar context: GOSP |
| AD14.637 | Răspunsuri despre responsabilitățile managerilor | MISSING-AUTO | doar context: MGR |
| AD14.638 | Răspunsuri despre producție | MISSING-AUTO | – |
| AD14.639 | Răspunsuri despre capacitatea disponibilă | PARTIAL-AUTO | CAP |
| AD14.640 | Răspunsuri despre precomenzi și comenzi | MISSING-AUTO | – |
| AD14.641 | Răspunsuri despre evidența financiară autorizată | PARTIAL-AUTO | ECON, DOC |
| AD14.642 | Răspunsuri despre investiții | PARTIAL-AUTO | INV |
| AD14.643 | Răspunsuri despre livrări directe | PARTIAL-AUTO | DELIV |
| AD14.644 | Răspunsuri despre aprovizionarea per țarc | PARTIAL-AUTO | TARC, SUPPLY |
| AD14.645 | Răspunsuri despre stocuri | PARTIAL-AUTO | STOCK |
| AD14.646 | Răspunsuri despre consumuri | MISSING-AUTO | – |
| AD14.647 | Răspunsuri despre documentația sanitar-veterinară autorizată | PARTIAL-AUTO | VET, DOC |
| AD14.648 | Răspunsuri despre sarcini | PARTIAL-AUTO | TASK |
| AD14.649 | Răspunsuri despre incidente | PARTIAL-AUTO | INC |
| AD14.650 | Răspunsuri despre contracte | PARTIAL-AUTO | CONTR |
| AD14.651 | Răspunsuri despre documentele obligatorii | PARTIAL-AUTO | DOC |
| AD14.652 | Generarea rezumatului operațional zilnic | PARTIAL-AUTO | NOTIF |
| AD14.653 | Generarea rezumatului operațional săptămânal | PARTIAL-AUTO | NOTIF |
| AD14.654 | Identificarea priorităților conform regulilor aprobate | MISSING-AUTO | – |
| AD14.655 | Identificarea blocajelor operaționale | PARTIAL-AUTO | READY |
| AD14.656 | Identificarea obligațiilor restante | MISSING-AUTO | – |
| AD14.657 | Propunerea intervențiilor pentru verificare umană | PARTIAL-AUTO | INC |
| AD14.658 | Propunerea sarcinilor din catalogul aprobat | PARTIAL-AUTO | TASK |
| AD14.659 | Pregătirea rapoartelor de management | MISSING-AUTO | – |
| AD14.660 | Pregătirea proiectelor de răspuns către participanți | MISSING-AUTO | – |
| AD14.661 | Escaladarea situațiilor care depășesc mandatul Admin | PARTIAL-AUTO | CONTR, INC |
| AD14.662 | Indicarea surselor și versiunilor datelor utilizate | MISSING-AUTO | – |
| AD14.663 | Separarea estimărilor de rezultatele confirmate | MISSING-AUTO | – |
| AD14.664 | Asistentul AI al managerului zonal | MISSING | Nu există asistent / agent AI în cod. |
| AD14.665 | Asistentul AI al managerului local | MISSING | Nu există asistent / agent AI în cod. |
| AD14.666 | Asistentul AI al gospodarului | MISSING | Nu există asistent / agent AI în cod. |
| AD14.667 | Asistentul AI al clientului | MISSING | Nu există asistent / agent AI în cod. |
| AD14.668 | Asistentul AI al curierului | MISSING | Nu există asistent / agent AI în cod. |
| AD14.669 | Asistentul AI al investitorului unde este disponibilă interfața | MISSING | Nu există asistent / agent AI în cod. |
| AD14.670 | Limitarea asistentului managerului zonal la responsabilitățile autorizate | PARTIAL-AUTO | MGR, DOC |
| AD14.671 | Limitarea asistentului managerului local la gospodăriile repartizate | PARTIAL-AUTO | GOSP, MGR, ALLOC |
| AD14.672 | Limitarea asistentului gospodarului la gospodăria proprie | MISSING-AUTO | doar context: GOSP |
| AD14.673 | Limitarea asistentului clientului la datele proprii și publice | MISSING-AUTO | doar context: ORD |
| AD14.674 | Limitarea asistentului curierului la misiunea atribuită | PARTIAL-AUTO | DELIV |
| AD14.675 | Limitarea asistentului investitorului la investițiile autorizate | PARTIAL-AUTO | INV, DOC |
| AD14.676 | Explicarea sarcinilor individuale | PARTIAL-AUTO | TASK |
| AD14.677 | Explicarea formularelor și câmpurilor disponibile | MISSING-AUTO | – |
| AD14.678 | Ghidarea completării jurnalelor | PARTIAL-AUTO | LOG, MORT, HELP |
| AD14.679 | Ghidarea accesării documentelor proprii | PARTIAL-AUTO | DOC, HELP |
| AD14.680 | Ghidarea urmăririi comenzilor | PARTIAL-AUTO | HELP |
| AD14.681 | Ghidarea urmăririi livrărilor | PARTIAL-AUTO | DELIV, HELP |
| AD14.682 | Ghidarea raportării incidentelor | PARTIAL-AUTO | INC, ANALYT, HELP |
| AD14.683 | Transferul către operator uman | MISSING-AUTO | – |
| AD14.684 | Monitorizarea disponibilității asistenților fără expunerea conversațiilor neautorizate | PARTIAL-AUTO | DOC |
| AD14.685 | Identificarea informației solicitate | MISSING-AUTO | – |
| AD14.686 | Identificarea cartonașelor relevante | PARTIAL-AUTO | VAMA |
| AD14.687 | Verificarea drepturilor VAMA înaintea interogării | PARTIAL-AUTO | VAMA |
| AD14.688 | Interogarea datelor autorizate în timp real | PARTIAL-AUTO | DOC |
| AD14.689 | Interogarea datelor istorice autorizate | PARTIAL-AUTO | DOC |
| AD14.690 | Identificarea sursei originale | MISSING-AUTO | – |
| AD14.691 | Identificarea versiunii informației | MISSING-AUTO | – |
| AD14.692 | Identificarea datei actualizării | MISSING-AUTO | – |
| AD14.693 | Aplicarea filtrelor teritoriale | PARTIAL-AUTO | TERR, FILTER |
| AD14.694 | Aplicarea filtrelor individuale | PARTIAL-AUTO | FILTER |
| AD14.695 | Aplicarea filtrelor temporale | PARTIAL-AUTO | FILTER |
| AD14.696 | Corelarea cartonașelor prin identificatori comuni | PARTIAL-AUTO | VAMA |
| AD14.697 | Agregarea informațiilor fără duplicarea înregistrărilor | MISSING-AUTO | – |
| AD14.698 | Executarea calculelor pe baza formulelor aprobate | MISSING-AUTO | – |
| AD14.699 | Indicarea formulei aplicate | MISSING-AUTO | – |
| AD14.700 | Verificarea unităților de măsură | MISSING-AUTO | – |
| AD14.701 | Identificarea datelor incomplete | MISSING-AUTO | – |
| AD14.702 | Identificarea datelor contradictorii | MISSING-AUTO | – |
| AD14.703 | Diferențierea datelor măsurate de estimări | MISSING-AUTO | – |
| AD14.704 | Refuzul interogărilor care depășesc permisiunile | PARTIAL-AUTO | VAMA |
| AD14.705 | Prevenirea dezvăluirii existenței obiectelor neautorizate | PARTIAL-AUTO | DOC |
| AD14.706 | Jurnalul interogărilor relevante | PARTIAL-AUTO | LOG |
| AD14.707 | Accesul la funcțiile AI din interfața mobilă | MISSING | Nu există asistent / agent AI în cod. |
| AD14.708 | Interogarea punctuală a datelor dashboardului desktop | MISSING-AUTO | doar context: DASH |
| AD14.709 | Verificarea automată a permisiunilor prin VAMA | PARTIAL-AUTO | VAMA |
| AD14.710 | Aprobarea automată exclusiv pentru interogările deja autorizate | PARTIAL-AUTO | TASK, DOC |
| AD14.711 | Solicitarea unui rezumat al datelor desktop | PARTIAL-AUTO | NOTIF |
| AD14.712 | Solicitarea indicatorilor unei gospodării autorizate | PARTIAL-AUTO | GOSP, DOC, ANALYT |
| AD14.713 | Solicitarea indicatorilor unui țarc autorizat | PARTIAL-AUTO | TARC, DOC, ANALYT |
| AD14.714 | Solicitarea situației unui lot autorizat | PARTIAL-AUTO | LOT, DOC |
| AD14.715 | Solicitarea situației unei comenzi autorizate | PARTIAL-AUTO | DOC |
| AD14.716 | Solicitarea sarcinilor urgente | PARTIAL-AUTO | TASK |
| AD14.717 | Solicitarea documentelor relevante autorizate | PARTIAL-AUTO | DOC |
| AD14.718 | Transmiterea numai a datelor necesare interogării | MISSING-AUTO | – |
| AD14.719 | Limitarea volumului datelor transferate către mobil | MISSING-AUTO | – |
| AD14.720 | Încărcarea treptată a detaliilor solicitate | MISSING-AUTO | – |
| AD14.721 | Afișarea datei ultimei sincronizări | MISSING-AUTO | – |
| AD14.722 | Semnalarea informațiilor memorate local și neactualizate | MISSING-AUTO | – |
| AD14.723 | Prevenirea copierii integrale a bazei pe dispozitiv | MISSING-AUTO | – |
| AD14.724 | Accesul la obiectul original unde este permis | MISSING-AUTO | – |
| AD14.725 | Jurnalul interogărilor mobile | PARTIAL-AUTO | LOG |
| AD14.726 | Identificarea intenției utilizatorului | PARTIAL-AUTO | USER |
| AD14.727 | Identificarea acțiunii disponibile în catalogul existent | MISSING-AUTO | – |
| AD14.728 | Verificarea permisiunii de executare | PARTIAL-AUTO | VAMA |
| AD14.729 | Previzualizarea acțiunii propuse | MISSING-AUTO | – |
| AD14.730 | Identificarea obiectelor care vor fi afectate | MISSING-AUTO | – |
| AD14.731 | Explicarea consecințelor acțiunii | MISSING-AUTO | – |
| AD14.732 | Pregătirea unei sarcini pentru aprobare | PARTIAL-AUTO | TASK |
| AD14.733 | Pregătirea unei solicitări de intervenție | PARTIAL-AUTO | INC |
| AD14.734 | Pregătirea unei raportări de incident | PARTIAL-AUTO | INC, ANALYT |
| AD14.735 | Pregătirea unui document din model aprobat | PARTIAL-AUTO | DOC |
| AD14.736 | Pregătirea unui proiect de comunicare | PARTIAL-AUTO | NOTIF |
| AD14.737 | Pregătirea unei solicitări de verificare financiară | MISSING-AUTO | doar context: ECON |
| AD14.738 | Pregătirea unei solicitări de clarificare documentară | PARTIAL-AUTO | DOC |
| AD14.739 | Solicitarea confirmării umane înainte de acțiunile care o necesită | MISSING-AUTO | – |
| AD14.740 | Reverificarea permisiunilor înaintea executării | PARTIAL-AUTO | VAMA |
| AD14.741 | Confirmarea rezultatului efectiv al operațiunii | MISSING-AUTO | doar context: LOT |
| AD14.742 | Identificarea operațiunilor eșuate | MISSING-AUTO | – |
| AD14.743 | Prevenirea executării duplicate | MISSING-AUTO | – |
| AD14.744 | Prevenirea executării acțiunilor neautorizate | PARTIAL-AUTO | DOC |
| AD14.745 | Interzicerea modificării regulilor economice de către AI | MISSING | Nu există asistent / agent AI în cod. |
| AD14.746 | Interzicerea autorizării medicale de către AI | MISSING | Nu există asistent / agent AI în cod. |
| AD14.747 | Interzicerea semnării autonome de contracte | PARTIAL-AUTO | CONTR |
| AD14.748 | Interzicerea efectuării plăților fără aprobările necesare | PARTIAL-AUTO | PAY, TASK |
| AD14.749 | Interzicerea modificării structurale a businessului de către asistentul Admin | MISSING-AUTO | – |
| AD14.750 | Jurnalul acțiunilor asistate | PARTIAL-AUTO | LOG |
| AD14.751 | Identificarea cazurilor care necesită intervenție umană | PARTIAL-AUTO | INC |
| AD14.752 | Transferul solicitat explicit de utilizator | PARTIAL-AUTO | USER |
| AD14.753 | Transferul cazurilor nesoluționate de asistent | MISSING-AUTO | – |
| AD14.754 | Transferul cazurilor cu informații contradictorii | MISSING-AUTO | – |
| AD14.755 | Transferul reclamațiilor care necesită o decizie | PARTIAL-AUTO | INC |
| AD14.756 | Transferul suspiciunilor privind siguranța alimentară | PARTIAL-AUTO | VET |
| AD14.757 | Transferul solicitărilor financiare care necesită aprobare | PARTIAL-AUTO | ECON, TASK |
| AD14.758 | Transferul solicitărilor juridice către specialist | PARTIAL-AUTO | LEGAL |
| AD14.759 | Transferul solicitărilor veterinare către personal competent | PARTIAL-AUTO | VET |
| AD14.760 | Transferul incidentelor tehnice către responsabil | PARTIAL-AUTO | INC |
| AD14.761 | Transferul contextului autorizat al conversației | PARTIAL-AUTO | DOC |
| AD14.762 | Generarea rezumatului pentru operator | PARTIAL-AUTO | NOTIF |
| AD14.763 | Atașarea referințelor la documente și cartonașe relevante | PARTIAL-AUTO | DOC, VAMA |
| AD14.764 | Marcarea informațiilor neverificate | MISSING-AUTO | – |
| AD14.765 | Desemnarea responsabilului uman | PARTIAL-AUTO | CONTR |
| AD14.766 | Confirmarea preluării solicitării | MISSING-AUTO | – |
| AD14.767 | Informarea utilizatorului despre transfer | PARTIAL-AUTO | USER |
| AD14.768 | Monitorizarea termenului de răspuns | MISSING-AUTO | – |
| AD14.769 | Prevenirea pierderii istoricului la transfer | PARTIAL-AUTO | MORT |
| AD14.770 | Înregistrarea soluției operatorului | MISSING-AUTO | – |
| AD14.771 | Istoricul transferurilor AI–operator | MISSING | Nu există asistent / agent AI în cod. |
| AD14.772 | Indicarea surselor informațiilor afișate | MISSING-AUTO | – |
| AD14.773 | Indicarea informațiilor indisponibile | MISSING-AUTO | – |
| AD14.774 | Indicarea nivelului de incertitudine când este relevant | MISSING-AUTO | – |
| AD14.775 | Prevenirea inventării datelor de business | MISSING-AUTO | – |
| AD14.776 | Prevenirea inventării documentelor | PARTIAL-AUTO | DOC |
| AD14.777 | Prevenirea inventării rezultatelor financiare | MISSING-AUTO | doar context: ECON |
| AD14.778 | Prevenirea prezentării estimărilor drept rezultate confirmate | MISSING-AUTO | – |
| AD14.779 | Prevenirea diagnosticelor veterinare neconfirmate | PARTIAL-AUTO | VET |
| AD14.780 | Prevenirea promisiunilor comerciale neautorizate | PARTIAL-AUTO | DOC |
| AD14.781 | Prevenirea modificării neautorizate a informațiilor | PARTIAL-AUTO | DOC |
| AD14.782 | Prevenirea accesului prin solicitări care încearcă ocolirea VAMA | PARTIAL-AUTO | VAMA |
| AD14.783 | Prevenirea executării instrucțiunilor neautorizate din documente sau mesaje | PARTIAL-AUTO | DOC, NOTIF |
| AD14.784 | Marcarea răspunsurilor care necesită verificare umană | MISSING-AUTO | – |
| AD14.785 | Raportarea răspunsurilor incorecte | PARTIAL-AUTO | ANALYT |
| AD14.786 | Corectarea documentată a răspunsurilor eronate | PARTIAL-AUTO | DOC |
| AD14.787 | Legarea corecției de sursa originală | MISSING-AUTO | – |
| AD14.788 | Evaluarea utilității răspunsurilor | MISSING-AUTO | – |
| AD14.789 | Evaluarea cazurilor transferate operatorilor | MISSING-AUTO | – |
| AD14.790 | Escaladarea erorilor recurente către Master | PARTIAL-AUTO | INC |
| AD14.791 | Separarea datelor DEMO de datele PRODUCTION | MISSING-AUTO | – |
| AD14.792 | Monitorizarea incidentelor asociate AI | MISSING | Nu există asistent / agent AI în cod. |
| AD14.793 | Interzicerea utilizării neautorizate a conversațiilor pentru instruirea modelelor | PARTIAL-AUTO | DOC |
| AD14.794 | Consultarea procedurilor aprobate | MISSING-AUTO | – |
| AD14.795 | Consultarea manualelor rolului curent | MISSING-AUTO | – |
| AD14.796 | Consultarea versiunilor procedurale aplicabile | MISSING-AUTO | – |
| AD14.797 | Explicarea funcționării interfețelor | MISSING-AUTO | – |
| AD14.798 | Explicarea regulilor operaționale aprobate | MISSING-AUTO | – |
| AD14.799 | Identificarea procedurii relevante unei sarcini | PARTIAL-AUTO | TASK |
| AD14.800 | Identificarea procedurii relevante unui incident | PARTIAL-AUTO | INC |
| AD14.801 | Identificarea documentelor justificative necesare | PARTIAL-AUTO | DOC |
| AD14.802 | Identificarea contradicțiilor între versiunile documentare | PARTIAL-AUTO | DOC |
| AD14.803 | Identificarea regulii prevalente când este documentată | PARTIAL-AUTO | DOC |
| AD14.804 | Identificarea deciziilor Master aplicabile | MISSING-AUTO | – |
| AD14.805 | Semnalarea regulilor care necesită clarificare | MISSING-AUTO | – |
| AD14.806 | Transmiterea propunerilor de îmbunătățire către Master | MISSING-AUTO | – |
| AD14.807 | Prevenirea prezentării proiectelor neaprobate drept proceduri active | MISSING-AUTO | – |
| AD14.808 | Accesul la sursa documentară autorizată | PARTIAL-AUTO | DOC |
| AD14.809 | Istoricul consultărilor documentare relevante | PARTIAL-AUTO | DOC |
| AD14.810 | Registrul asistenților aprobați de Master | MISSING-AUTO | – |
| AD14.811 | Identificatorul asistentului | MISSING-AUTO | – |
| AD14.812 | Rolul deservit | PARTIAL-AUTO | USER |
| AD14.813 | Pagina sau modulul deservit | MISSING-AUTO | – |
| AD14.814 | Versiunea configurației aplicabile | MISSING-AUTO | – |
| AD14.815 | Statutul disponibilității | MISSING-AUTO | – |
| AD14.816 | Numărul solicitărilor procesate | MISSING-AUTO | – |
| AD14.817 | Numărul solicitărilor eșuate | MISSING-AUTO | – |
| AD14.818 | Numărul răspunsurilor care necesită verificare | MISSING-AUTO | – |
| AD14.819 | Numărul transferurilor către operatori | MISSING-AUTO | – |
| AD14.820 | Timpul mediu de răspuns | MISSING-AUTO | – |
| AD14.821 | Consumurile tehnice disponibile | MISSING-AUTO | – |
| AD14.822 | Costurile serviciilor AI autorizate pentru consultare | MISSING | Nu există asistent / agent AI în cod. |
| AD14.823 | Identificarea indisponibilității serviciilor | MISSING-AUTO | – |
| AD14.824 | Identificarea erorilor de interogare | MISSING-AUTO | – |
| AD14.825 | Identificarea erorilor de autorizare | MISSING-AUTO | – |
| AD14.826 | Identificarea limitelor de utilizare atinse | MISSING-AUTO | – |
| AD14.827 | Monitorizarea intervențiilor tehnice | PARTIAL-AUTO | INC |
| AD14.828 | Escaladarea problemelor către Master | PARTIAL-AUTO | INC |
| AD14.829 | Activarea procedurii de continuitate umană unde există | PARTIAL-AUTO | BACKUP |
| AD14.830 | Interzicerea configurării modelelor AI de către Admin | MISSING | Nu există asistent / agent AI în cod. |
| AD14.831 | Interzicerea modificării cheilor și conectoarelor tehnice de către Admin | MISSING-AUTO | – |
| AD14.832 | Jurnalul incidentelor serviciilor AI | MISSING | Nu există asistent / agent AI în cod. |
| AD14.833 | Căutarea după identificatorul conversației | PARTIAL-AUTO | FILTER |
| AD14.834 | Căutarea după participant autorizat | PARTIAL-AUTO | DOC, FILTER |
| AD14.835 | Căutarea după gospodărie | PARTIAL-AUTO | GOSP, FILTER |
| AD14.836 | Căutarea după țarc | PARTIAL-AUTO | TARC, FILTER |
| AD14.837 | Căutarea după lot | PARTIAL-AUTO | LOT, FILTER |
| AD14.838 | Căutarea după comandă | PARTIAL-AUTO | ORD, FILTER |
| AD14.839 | Căutarea după investiție | PARTIAL-AUTO | INV, FILTER |
| AD14.840 | Căutarea după incident | PARTIAL-AUTO | INC, FILTER |
| AD14.841 | Căutarea după sarcină | PARTIAL-AUTO | TASK, FILTER |
| AD14.842 | Căutarea după document | PARTIAL-AUTO | DOC, FILTER |
| AD14.843 | Căutarea după misiune logistică | PARTIAL-AUTO | FILTER |
| AD14.844 | Căutarea în conținutul mesajelor autorizate | PARTIAL-AUTO | DOC, NOTIF, FILTER |
| AD14.845 | Filtrarea după canal | PARTIAL-AUTO | FILTER |
| AD14.846 | Filtrarea după rol | PARTIAL-AUTO | USER, FILTER |
| AD14.847 | Filtrarea după teritoriu | PARTIAL-AUTO | TERR, FILTER |
| AD14.848 | Filtrarea după prioritate | PARTIAL-AUTO | FILTER |
| AD14.849 | Filtrarea după statut | PARTIAL-AUTO | FILTER |
| AD14.850 | Filtrarea după interval temporal | PARTIAL-AUTO | FILTER |
| AD14.851 | Filtrarea conversațiilor asistate de AI | MISSING | Nu există asistent / agent AI în cod. |
| AD14.852 | Filtrarea conversațiilor transferate operatorilor | PARTIAL-AUTO | FILTER |
| AD14.853 | Identificarea atașamentelor autorizate | PARTIAL-AUTO | DOC |
| AD14.854 | Navigarea către obiectul ICA asociat | PARTIAL-AUTO | VAMA |
| AD14.855 | Limitarea rezultatelor conform VAMA | PARTIAL-AUTO | VAMA |
| AD14.856 | Identificarea limbii preferate | MISSING-AUTO | – |
| AD14.857 | Utilizarea limbii române | MISSING-AUTO | – |
| AD14.858 | Utilizarea limbii engleze | MISSING-AUTO | – |
| AD14.859 | Preferințele privind canalele permise | MISSING-AUTO | – |
| AD14.860 | Preferințele privind notificările informative | PARTIAL-AUTO | NOTIF |
| AD14.861 | Preferințele privind rezumatele periodice | PARTIAL-AUTO | NOTIF |
| AD14.862 | Preferințele privind intervalele de comunicare necritică | PARTIAL-AUTO | NOTIF |
| AD14.863 | Gestionarea notificărilor citite | PARTIAL-AUTO | NOTIF |
| AD14.864 | Gestionarea notificărilor necitite | PARTIAL-AUTO | NOTIF |
| AD14.865 | Marcarea notificărilor importante | PARTIAL-AUTO | NOTIF |
| AD14.866 | Arhivarea notificărilor informative | PARTIAL-AUTO | DOC, NOTIF |
| AD14.867 | Prevenirea dezactivării notificărilor obligatorii | PARTIAL-AUTO | NOTIF |
| AD14.868 | Separarea comunicărilor operaționale de cele promoționale | PARTIAL-AUTO | NOTIF |
| AD14.869 | Evidența consimțămintelor aplicabile comunicărilor | PARTIAL-AUTO | NOTIF, GDPR |
| AD14.870 | Respectarea retragerii consimțămintelor unde este aplicabilă | PARTIAL-AUTO | GDPR |
| AD14.871 | Istoricul modificărilor preferințelor | PARTIAL-AUTO | AUDIT |
| AD14.872 | Registrul anunțurilor operaționale | PARTIAL-AUTO | NOTIF |
| AD14.873 | Identificatorul anunțului | PARTIAL-AUTO | NOTIF |
| AD14.874 | Denumirea anunțului | PARTIAL-AUTO | NOTIF |
| AD14.875 | Categoria aprobată | MISSING-AUTO | – |
| AD14.876 | Inițiatorul anunțului | PARTIAL-AUTO | NOTIF |
| AD14.877 | Selectarea grupului autorizat de destinatari | PARTIAL-AUTO | DOC |
| AD14.878 | Selectarea teritoriilor vizate | MISSING-AUTO | doar context: TERR |
| AD14.879 | Selectarea rolurilor vizate | PARTIAL-AUTO | USER |
| AD14.880 | Selectarea gospodăriilor vizate | MISSING-AUTO | doar context: GOSP |
| AD14.881 | Comunicarea procedurilor aprobate | PARTIAL-AUTO | NOTIF |
| AD14.882 | Comunicarea modificărilor operaționale autorizate | PARTIAL-AUTO | DOC, NOTIF |
| AD14.883 | Comunicarea incidentelor cu impact comun | PARTIAL-AUTO | INC, NOTIF |
| AD14.884 | Comunicarea întreruperilor programate | PARTIAL-AUTO | NOTIF |
| AD14.885 | Comunicarea informațiilor de instruire | PARTIAL-AUTO | NOTIF |
| AD14.886 | Previzualizarea anunțului | PARTIAL-AUTO | NOTIF |
| AD14.887 | Verificarea destinatarilor înainte de transmitere | MISSING-AUTO | – |
| AD14.888 | Confirmarea transmiterilor externe unde este necesară | MISSING-AUTO | – |
| AD14.889 | Prevenirea divulgării datelor individuale în comunicări colective | PARTIAL-AUTO | NOTIF |
| AD14.890 | Programarea transmiterii conform regulilor existente | MISSING-AUTO | – |
| AD14.891 | Urmărirea confirmărilor de primire | MISSING-AUTO | – |
| AD14.892 | Urmărirea confirmărilor de luare la cunoștință | MISSING-AUTO | – |
| AD14.893 | Istoricul anunțurilor | PARTIAL-AUTO | NOTIF |
| AD14.894 | Verificarea identității participanților | PARTIAL-AUTO | USER |
| AD14.895 | Verificarea relației operaționale dintre participanți | MISSING-AUTO | – |
| AD14.896 | Verificarea permisiunii de inițiere a conversației | PARTIAL-AUTO | VAMA |
| AD14.897 | Verificarea permisiunii de citire | PARTIAL-AUTO | VAMA |
| AD14.898 | Verificarea permisiunii de transmitere | PARTIAL-AUTO | VAMA |
| AD14.899 | Verificarea permisiunii de distribuire a atașamentelor | PARTIAL-AUTO | VAMA |
| AD14.900 | Verificarea permisiunii de acces la conversațiile istorice | PARTIAL-AUTO | VAMA |
| AD14.901 | Limitarea accesului teritorial | MISSING-AUTO | doar context: TERR |
| AD14.902 | Limitarea accesului clientului la conversațiile proprii | MISSING-AUTO | doar context: ORD |
| AD14.903 | Limitarea accesului curierului la misiunile autorizate | PARTIAL-AUTO | DELIV, DOC |
| AD14.904 | Protejarea datelor personale | PARTIAL-AUTO | GDPR |
| AD14.905 | Protejarea datelor bancare | MISSING-AUTO | – |
| AD14.906 | Protejarea informațiilor comerciale confidențiale | PARTIAL-AUTO | GDPR |
| AD14.907 | Protejarea informațiilor de autentificare | PARTIAL-AUTO | USER |
| AD14.908 | Prevenirea transmiterii PIN-urilor și cheilor de acces în conversații neautorizate | PARTIAL-AUTO | QR, DOC |
| AD14.909 | Identificarea raportărilor de acces neautorizat | PARTIAL-AUTO | DOC, ANALYT |
| AD14.910 | Revocarea accesului când responsabilitatea încetează | MISSING-AUTO | – |
| AD14.911 | Aplicarea politicilor de păstrare a conversațiilor | MISSING-AUTO | – |
| AD14.912 | Gestionarea solicitărilor privind datele personale prin procedura aprobată | MISSING-AUTO | – |
| AD14.913 | Escaladarea incidentelor de securitate prin AD12 | PARTIAL-AUTO | INC |
| AD14.914 | Identificarea mesajelor în curs de transmitere | PARTIAL-AUTO | NOTIF |
| AD14.915 | Identificarea mesajelor nesincronizate | PARTIAL-AUTO | NOTIF |
| AD14.916 | Identificarea atașamentelor neîncărcate | MISSING-AUTO | – |
| AD14.917 | Păstrarea temporară locală a mesajelor unde este implementată | PARTIAL-AUTO | NOTIF |
| AD14.918 | Reluarea sincronizării după restabilirea conexiunii | MISSING-AUTO | – |
| AD14.919 | Prevenirea pierderii mesajelor | PARTIAL-AUTO | MORT, NOTIF |
| AD14.920 | Prevenirea transmiterilor duplicate | MISSING-AUTO | – |
| AD14.921 | Identificarea conflictelor de sincronizare | MISSING-AUTO | – |
| AD14.922 | Separarea orei redactării de ora transmiterii | MISSING-AUTO | – |
| AD14.923 | Semnalarea indisponibilității temporare a canalelor | MISSING-AUTO | – |
| AD14.924 | Semnalarea indisponibilității asistentului AI | MISSING | Nu există asistent / agent AI în cod. |
| AD14.925 | Utilizarea procedurilor aprobate de continuitate | PARTIAL-AUTO | BACKUP |
| AD14.926 | Transferul către operator uman când AI este indisponibil | MISSING | Nu există asistent / agent AI în cod. |
| AD14.927 | Monitorizarea notificărilor critice în timpul incidentelor tehnice | PARTIAL-AUTO | INC, NOTIF |
| AD14.928 | Confirmarea restabilirii serviciului | MISSING-AUTO | – |
| AD14.929 | Istoricul incidentelor de comunicare | PARTIAL-AUTO | INC, NOTIF |
| AD14.930 | Numărul total de conversații | MISSING-AUTO | – |
| AD14.931 | Numărul conversațiilor active | MISSING-AUTO | – |
| AD14.932 | Numărul mesajelor primite | PARTIAL-AUTO | NOTIF |
| AD14.933 | Numărul mesajelor transmise | PARTIAL-AUTO | NOTIF |
| AD14.934 | Numărul mesajelor necitite | PARTIAL-AUTO | NOTIF |
| AD14.935 | Numărul solicitărilor soluționate | MISSING-AUTO | – |
| AD14.936 | Numărul solicitărilor restante | MISSING-AUTO | – |
| AD14.937 | Numărul solicitărilor escaladate | PARTIAL-AUTO | INC |
| AD14.938 | Timpul mediu de prim răspuns | MISSING-AUTO | – |
| AD14.939 | Timpul mediu de soluționare | MISSING-AUTO | – |
| AD14.940 | Rata răspunsurilor la termen | MISSING-AUTO | – |
| AD14.941 | Rata solicitărilor redeschise | MISSING-AUTO | – |
| AD14.942 | Numărul notificărilor generate | PARTIAL-AUTO | NOTIF |
| AD14.943 | Rata transmiterilor reușite | MISSING-AUTO | – |
| AD14.944 | Rata transmiterilor eșuate | MISSING-AUTO | – |
| AD14.945 | Rata confirmărilor obligatorii | MISSING-AUTO | – |
| AD14.946 | Numărul notificărilor critice neconfirmate | PARTIAL-AUTO | NOTIF |
| AD14.947 | Distribuția comunicărilor pe roluri | PARTIAL-AUTO | DELIV, NOTIF, USER |
| AD14.948 | Distribuția comunicărilor pe teritorii | PARTIAL-AUTO | TERR, DELIV, NOTIF |
| AD14.949 | Distribuția solicitărilor pe categorii | PARTIAL-AUTO | DELIV |
| AD14.950 | Numărul conversațiilor asistate de AI | MISSING | Nu există asistent / agent AI în cod. |
| AD14.951 | Rata solicitărilor preluate de operatori umani | MISSING-AUTO | – |
| AD14.952 | Rata solicitărilor soluționate prin AI confirmată unde există evaluare | MISSING | Nu există asistent / agent AI în cod. |
| AD14.953 | Timpul mediu de răspuns AI | MISSING | Nu există asistent / agent AI în cod. |
| AD14.954 | Costul comunicațiilor conform datelor disponibile | MISSING-AUTO | doar context: ECON |
| AD14.955 | Costul serviciilor AI conform datelor disponibile | MISSING | Nu există asistent / agent AI în cod. |
| AD14.956 | Nivelul de satisfacție raportat de utilizatori | PARTIAL-AUTO | USER, ANALYT |
| AD14.957 | Identificarea solicitărilor recurente | MISSING-AUTO | – |
| AD14.958 | Identificarea blocajelor de comunicare | PARTIAL-AUTO | NOTIF, READY |
| AD14.959 | Identificarea necesarului de instruire | MISSING-AUTO | – |
| AD14.960 | Evoluția istorică a indicatorilor | PARTIAL-AUTO | ANALYT |
| AD14.961 | Furnizarea analizelor autorizate către Master | PARTIAL-AUTO | DOC, ANALYT |
| AD14.962 | Jurnalul inițierii conversațiilor | PARTIAL-AUTO | LOG |
| AD14.963 | Jurnalul participanților autorizați | PARTIAL-AUTO | LOG, DOC |
| AD14.964 | Jurnalul modificărilor de acces | PARTIAL-AUTO | LOG |
| AD14.965 | Jurnalul mesajelor transmise | PARTIAL-AUTO | LOG, NOTIF |
| AD14.966 | Jurnalul distribuirii atașamentelor | PARTIAL-AUTO | LOG |
| AD14.967 | Jurnalul notificărilor generate automat | PARTIAL-AUTO | LOG, NOTIF |
| AD14.968 | Jurnalul versiunilor șabloanelor | PARTIAL-AUTO | LOG |
| AD14.969 | Jurnalul transmiterilor eșuate | PARTIAL-AUTO | LOG |
| AD14.970 | Jurnalul reluărilor de transmitere | PARTIAL-AUTO | LOG |
| AD14.971 | Jurnalul confirmărilor de recepție | PARTIAL-AUTO | LOG, SUPPLY |
| AD14.972 | Jurnalul confirmărilor obligatorii | PARTIAL-AUTO | LOG |
| AD14.973 | Jurnalul intervențiilor operatorilor | PARTIAL-AUTO | LOG, INC |
| AD14.974 | Jurnalul transferurilor între operatori | PARTIAL-AUTO | LOG |
| AD14.975 | Jurnalul transferurilor AI–operator | MISSING | Nu există asistent / agent AI în cod. |
| AD14.976 | Jurnalul acțiunilor asistate de AI | MISSING | Nu există asistent / agent AI în cod. |
| AD14.977 | Jurnalul aprobărilor umane | PARTIAL-AUTO | LOG, TASK |
| AD14.978 | Jurnalul interogărilor datelor sensibile | PARTIAL-AUTO | LOG |
| AD14.979 | Jurnalul refuzurilor de acces relevante | PARTIAL-AUTO | LOG |
| AD14.980 | Identificarea utilizatorului responsabil | PARTIAL-AUTO | USER |
| AD14.981 | Identificarea datei și orei operațiunii | MISSING-AUTO | – |
| AD14.982 | Identificarea regulii și versiunii aplicate | MISSING-AUTO | – |
| AD14.983 | Trasabilitatea surselor utilizate de AI | MISSING | Nu există asistent / agent AI în cod. |
| AD14.984 | Protejarea jurnalelor împotriva modificării neautorizate | PARTIAL-AUTO | LOG, DOC |
| AD14.985 | Interzicerea configurării structurale a comunicării de către Admin | PARTIAL-AUTO | NOTIF |
| AD14.986 | Verificarea drepturilor de export | MISSING-AUTO | – |
| AD14.987 | Exportul conversațiilor individuale autorizate | PARTIAL-AUTO | DOC |
| AD14.988 | Exportul comunicărilor aferente unui incident | PARTIAL-AUTO | INC, NOTIF |
| AD14.989 | Exportul istoricului notificărilor unei comenzi | PARTIAL-AUTO | NOTIF |
| AD14.990 | Exportul raportului transmiterilor eșuate | PARTIAL-AUTO | ANALYT |
| AD14.991 | Exportul raportului operatorilor | PARTIAL-AUTO | ANALYT |
| AD14.992 | Exportul raportului operațional AI | MISSING | Nu există asistent / agent AI în cod. |
| AD14.993 | Exportul raportului consolidat AD14 | PARTIAL-AUTO | ANALYT |
