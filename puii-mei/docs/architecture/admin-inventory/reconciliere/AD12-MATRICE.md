# AD12 — matricea de reconciliere (pre-clasificare)

Generat de `scripts/docs/reconciliere-ad.mjs` din `../AD12.md` (755 ID-uri, text original). Codurile din coloana „Componente” sunt definite în `CATALOG.md`. **Pre-clasificare**: `PARTIAL-AUTO` înseamnă că o componentă din cod atinge funcționalitatea, nu că o acoperă; `IMPLEMENTED` se acordă doar la verificarea manuală. Permisiunea pentru toate rândurile: rol `admin` (`requireUser`), fără capabilitate VAMA per funcție.

| Status | Număr |
|---|---:|
| PARTIAL-AUTO | 415 |
| MISSING-AUTO | 338 |
| MISSING (confirmat) | 2 |
| **Total** | **755** |

## Acoperire pe secțiuni

| Secțiune | ID-uri | Atinse în cod |
|---|---:|---:|
| Panou central de incidente | 25 | 25 (100%) |
| Registrul central al incidentelor | 32 | 13 (41%) |
| Raportarea incidentelor | 26 | 15 (58%) |
| Clasificare și evaluare inițială | 22 | 6 (27%) |
| Incidente privind producția | 25 | 13 (52%) |
| Incidente de aprovizionare | 24 | 16 (67%) |
| Incidente sanitar-veterinare | 23 | 13 (57%) |
| Incidente de infrastructură și echipamente | 25 | 20 (80%) |
| Incidente de sacrificare | 23 | 9 (39%) |
| Incidente logistice și de livrare | 29 | 21 (72%) |
| Incidente comerciale și contractuale | 21 | 9 (43%) |
| Incidente financiare | 26 | 17 (65%) |
| Incidente investiționale | 20 | 13 (65%) |
| Incidente administrative și de personal | 22 | 9 (41%) |
| Incidente tehnice și digitale | 23 | 12 (52%) |
| Sesizările și reclamațiile clienților | 35 | 21 (60%) |
| Sesizările celorlalți participanți | 21 | 20 (95%) |
| Evaluarea impactului și corelarea incidentelor | 27 | 15 (56%) |
| Restricții și limitarea efectelor | 20 | 9 (45%) |
| Managementul intervențiilor | 31 | 15 (48%) |
| Investigația și analiza cauzei | 25 | 11 (44%) |
| Măsuri corective și preventive | 24 | 5 (21%) |
| Compensații și regularizări | 20 | 13 (65%) |
| Escaladare și termene de soluționare | 24 | 8 (33%) |
| Comunicare și notificări | 23 | 18 (78%) |
| Asistent AI pentru incidente și reclamații | 25 | 6 (24%) |
| Închiderea și redeschiderea incidentelor | 22 | 7 (32%) |
| Analiză economică a incidentelor | 23 | 9 (39%) |
| Indicatori și prevenirea recurenței | 33 | 25 (76%) |
| VAMA, audit și exporturi | 36 | 22 (61%) |

## ID-uri

| ID | Funcționalitate | Status | Componente / motiv |
|---|---|---|---|
| AD12.001 | Situația consolidată a incidentelor din rețea | PARTIAL-AUTO | INC |
| AD12.002 | Numărul incidentelor active | PARTIAL-AUTO | INC |
| AD12.003 | Numărul incidentelor noi | PARTIAL-AUTO | INC |
| AD12.004 | Numărul incidentelor critice | PARTIAL-AUTO | INC |
| AD12.005 | Numărul incidentelor urgente | PARTIAL-AUTO | INC |
| AD12.006 | Numărul incidentelor în evaluare | PARTIAL-AUTO | INC |
| AD12.007 | Numărul incidentelor în remediere | PARTIAL-AUTO | INC |
| AD12.008 | Numărul incidentelor în verificare | PARTIAL-AUTO | INC |
| AD12.009 | Numărul incidentelor restante | PARTIAL-AUTO | INC |
| AD12.010 | Numărul incidentelor escaladate | PARTIAL-AUTO | INC |
| AD12.011 | Numărul incidentelor soluționate | PARTIAL-AUTO | INC |
| AD12.012 | Numărul incidentelor redeschise | PARTIAL-AUTO | INC |
| AD12.013 | Numărul incidentelor recurente | PARTIAL-AUTO | INC |
| AD12.014 | Numărul reclamațiilor active | PARTIAL-AUTO | INC |
| AD12.015 | Numărul sesizărilor active | PARTIAL-AUTO | INC |
| AD12.016 | Harta incidentelor active | PARTIAL-AUTO | INC, GEO |
| AD12.017 | Harta incidentelor critice | PARTIAL-AUTO | INC, GEO |
| AD12.018 | Distribuția incidentelor pe teritorii | PARTIAL-AUTO | DELIV, INC, GEO |
| AD12.019 | Distribuția incidentelor pe gospodării | PARTIAL-AUTO | GOSP, DELIV, INC |
| AD12.020 | Distribuția incidentelor pe categorii | PARTIAL-AUTO | DELIV, INC |
| AD12.021 | Distribuția incidentelor pe responsabilități | PARTIAL-AUTO | DELIV, INC |
| AD12.022 | Calendarul intervențiilor | PARTIAL-AUTO | INC, TASK |
| AD12.023 | Alertele active | PARTIAL-AUTO | NOTIF |
| AD12.024 | Identificarea incidentelor fără responsabil | PARTIAL-AUTO | INC |
| AD12.025 | Accesul direct la dosarul incidentului | PARTIAL-AUTO | DOC, INC |
| AD12.026 | Identificatorul unic al incidentului | PARTIAL-AUTO | INC |
| AD12.027 | Titlul incidentului | PARTIAL-AUTO | INC |
| AD12.028 | Descrierea incidentului | PARTIAL-AUTO | INC |
| AD12.029 | Categoria incidentului | PARTIAL-AUTO | INC |
| AD12.030 | Subcategoria incidentului | PARTIAL-AUTO | INC |
| AD12.031 | Sursa raportării | MISSING-AUTO | doar context: KPI |
| AD12.032 | Modulul de business asociat | MISSING-AUTO | – |
| AD12.033 | Data și ora producerii dacă sunt cunoscute | MISSING-AUTO | – |
| AD12.034 | Data și ora raportării | MISSING-AUTO | doar context: KPI |
| AD12.035 | Persoana care raportează | MISSING-AUTO | doar context: KPI |
| AD12.036 | Rolul persoanei care raportează | PARTIAL-AUTO | USER, KPI |
| AD12.037 | Localizarea autorizată a incidentului | PARTIAL-AUTO | COLD, INC |
| AD12.038 | Gospodăria asociată | MISSING-AUTO | doar context: GOSP |
| AD12.039 | Țarcul asociat | PARTIAL-AUTO | TARC |
| AD12.040 | Lotul de producție asociat | MISSING-AUTO | doar context: LOT |
| AD12.041 | Comenzile asociate | MISSING-AUTO | – |
| AD12.042 | Produsele asociate | MISSING-AUTO | – |
| AD12.043 | Misiunea logistică asociată | MISSING-AUTO | – |
| AD12.044 | Investiția asociată | PARTIAL-AUTO | INV |
| AD12.045 | Resursele afectate | MISSING-AUTO | – |
| AD12.046 | Documentele asociate | PARTIAL-AUTO | DOC |
| AD12.047 | Responsabilul desemnat | MISSING-AUTO | – |
| AD12.048 | Verificatorul desemnat | MISSING-AUTO | – |
| AD12.049 | Severitatea incidentului | PARTIAL-AUTO | INC |
| AD12.050 | Prioritatea operațională | MISSING-AUTO | – |
| AD12.051 | Statutul curent | MISSING-AUTO | – |
| AD12.052 | Termenul de răspuns | MISSING-AUTO | doar context: TASK |
| AD12.053 | Termenul de remediere | MISSING-AUTO | doar context: TASK |
| AD12.054 | Termenul de verificare | MISSING-AUTO | doar context: TASK |
| AD12.055 | Dovezile aferente | PARTIAL-AUTO | LOG |
| AD12.056 | Restricțiile active asociate | MISSING-AUTO | – |
| AD12.057 | Istoricul complet al incidentului | PARTIAL-AUTO | INC |
| AD12.058 | Raportarea de către gospodar | MISSING-AUTO | doar context: GOSP, KPI |
| AD12.059 | Raportarea de către manager local | MISSING-AUTO | doar context: MGR, KPI |
| AD12.060 | Raportarea de către manager zonal | MISSING-AUTO | doar context: MGR, KPI |
| AD12.061 | Raportarea de către Admin | MISSING-AUTO | doar context: KPI |
| AD12.062 | Raportarea de către curier | PARTIAL-AUTO | DELIV, KPI |
| AD12.063 | Raportarea de către client | MISSING-AUTO | doar context: ORD, KPI |
| AD12.064 | Înregistrarea constatărilor medicului veterinar | PARTIAL-AUTO | VET |
| AD12.065 | Înregistrarea sesizărilor furnizorilor | PARTIAL-AUTO | FEED, INC |
| AD12.066 | Înregistrarea sesizărilor investitorilor | PARTIAL-AUTO | INV, INC |
| AD12.067 | Înregistrarea incidentelor comunicate de contabil | PARTIAL-AUTO | INC, LEGAL |
| AD12.068 | Generarea incidentelor din abateri detectate automat | PARTIAL-AUTO | INC |
| AD12.069 | Generarea incidentelor din sarcini critice neîndeplinite | PARTIAL-AUTO | INC, TASK |
| AD12.070 | Generarea incidentelor din controale | PARTIAL-AUTO | INC |
| AD12.071 | Generarea incidentelor din experiența clientului | PARTIAL-AUTO | ORD, INC |
| AD12.072 | Generarea incidentelor din neconcordanțe financiare | PARTIAL-AUTO | ECON, INC |
| AD12.073 | Selectarea categoriei existente | MISSING-AUTO | – |
| AD12.074 | Descrierea situației constatate | MISSING-AUTO | – |
| AD12.075 | Identificarea obiectului afectat | MISSING-AUTO | – |
| AD12.076 | Încărcarea fotografiilor | PARTIAL-AUTO | LOG |
| AD12.077 | Încărcarea înregistrărilor video autorizate | MISSING-AUTO | – |
| AD12.078 | Încărcarea documentelor | PARTIAL-AUTO | DOC |
| AD12.079 | Confirmarea înregistrării incidentului | PARTIAL-AUTO | INC |
| AD12.080 | Prevenirea pierderii raportărilor nesincronizate | PARTIAL-AUTO | MORT, KPI |
| AD12.081 | Identificarea raportărilor potențial duplicate | MISSING-AUTO | doar context: KPI |
| AD12.082 | Asocierea raportărilor multiple cu un incident comun | PARTIAL-AUTO | INC, KPI |
| AD12.083 | Păstrarea raportărilor originale | MISSING-AUTO | doar context: KPI |
| AD12.084 | Catalogul categoriilor aprobate de Master | MISSING-AUTO | – |
| AD12.085 | Catalogul nivelurilor de severitate | MISSING-AUTO | – |
| AD12.086 | Versiunea regulilor de clasificare | MISSING-AUTO | – |
| AD12.087 | Clasificarea inițială a incidentului | PARTIAL-AUTO | INC |
| AD12.088 | Evaluarea urgenței | MISSING-AUTO | – |
| AD12.089 | Evaluarea impactului asupra producției | MISSING-AUTO | – |
| AD12.090 | Evaluarea impactului asupra siguranței alimentare | MISSING-AUTO | – |
| AD12.091 | Evaluarea impactului asupra bunăstării păsărilor | PARTIAL-AUTO | VET |
| AD12.092 | Evaluarea impactului asupra comenzilor | MISSING-AUTO | – |
| AD12.093 | Evaluarea impactului asupra livrărilor | PARTIAL-AUTO | DELIV |
| AD12.094 | Evaluarea impactului financiar | MISSING-AUTO | doar context: ECON |
| AD12.095 | Evaluarea impactului asupra infrastructurii | PARTIAL-AUTO | EQUIP |
| AD12.096 | Evaluarea impactului teritorial | PARTIAL-AUTO | GEO |
| AD12.097 | Identificarea riscului de extindere | MISSING-AUTO | – |
| AD12.098 | Identificarea necesarului de intervenție specializată | PARTIAL-AUTO | INC |
| AD12.099 | Separarea suspiciunilor de constatările confirmate | MISSING-AUTO | – |
| AD12.100 | Evaluarea completitudinii informațiilor | MISSING-AUTO | – |
| AD12.101 | Solicitarea informațiilor suplimentare | MISSING-AUTO | – |
| AD12.102 | Confirmarea clasificării de către persoana autorizată | MISSING-AUTO | – |
| AD12.103 | Reclasificarea motivată | MISSING-AUTO | – |
| AD12.104 | Transmiterea situațiilor neprevăzute către Master | MISSING-AUTO | – |
| AD12.105 | Istoricul clasificărilor | MISSING-AUTO | – |
| AD12.106 | Evidența incidentelor per gospodărie | PARTIAL-AUTO | GOSP, INC |
| AD12.107 | Evidența incidentelor per țarc | PARTIAL-AUTO | TARC, INC |
| AD12.108 | Evidența incidentelor per lot | PARTIAL-AUTO | LOT, INC |
| AD12.109 | Identificarea efectivelor afectate | MISSING-AUTO | – |
| AD12.110 | Identificarea mortalității peste pragurile aprobate | PARTIAL-AUTO | MORT |
| AD12.111 | Identificarea abaterilor de creștere | MISSING-AUTO | – |
| AD12.112 | Identificarea problemelor privind accesul la apă | MISSING-AUTO | – |
| AD12.113 | Identificarea problemelor privind accesul la furaje | PARTIAL-AUTO | FEED |
| AD12.114 | Identificarea abaterilor de consum | MISSING-AUTO | – |
| AD12.115 | Identificarea problemelor de mediu | MISSING-AUTO | – |
| AD12.116 | Identificarea abaterilor de temperatură | PARTIAL-AUTO | DELIV, COLD |
| AD12.117 | Identificarea problemelor de ventilație | MISSING-AUTO | – |
| AD12.118 | Identificarea problemelor privind așternutul | MISSING-AUTO | – |
| AD12.119 | Identificarea depășirilor densității aprobate | PARTIAL-AUTO | TARC |
| AD12.120 | Identificarea mutărilor neconfirmate ale țarcurilor | PARTIAL-AUTO | TARC |
| AD12.121 | Identificarea abaterilor de la rotația celor 14 poziții | PARTIAL-AUTO | TARC |
| AD12.122 | Identificarea activităților zilnice neîndeplinite | PARTIAL-AUTO | LOG |
| AD12.123 | Identificarea jurnalelor incomplete | PARTIAL-AUTO | LOG |
| AD12.124 | Identificarea problemelor privind efectivul real | MISSING-AUTO | – |
| AD12.125 | Evaluarea impactului asupra ciclului de 60 de zile | MISSING-AUTO | doar context: LOT |
| AD12.126 | Evaluarea impactului asupra producției estimate | MISSING-AUTO | – |
| AD12.127 | Identificarea comenzilor potențial afectate | MISSING-AUTO | – |
| AD12.128 | Solicitarea verificărilor în teren | MISSING-AUTO | – |
| AD12.129 | Asocierea incidentelor cu datele originale din AD04 | PARTIAL-AUTO | INC |
| AD12.130 | Monitorizarea remedierii | PARTIAL-AUTO | LOG |
| AD12.131 | Identificarea întârzierilor furnizorilor | PARTIAL-AUTO | FEED |
| AD12.132 | Identificarea diferențelor la recepția puilor de o zi | MISSING-AUTO | – |
| AD12.133 | Identificarea neconformităților puilor recepționați | PARTIAL-AUTO | INC |
| AD12.134 | Identificarea întârzierilor de aprovizionare cu furaje | PARTIAL-AUTO | FEED |
| AD12.135 | Identificarea cantităților de furaje lipsă | PARTIAL-AUTO | FEED |
| AD12.136 | Identificarea neacoperirii necesarului integral de 60 de zile | MISSING-AUTO | – |
| AD12.137 | Identificarea erorilor de alocare per țarc | PARTIAL-AUTO | TARC |
| AD12.138 | Identificarea furajelor deteriorate | PARTIAL-AUTO | FEED |
| AD12.139 | Identificarea furajelor suspecte | PARTIAL-AUTO | FEED |
| AD12.140 | Identificarea consumurilor neobișnuite | MISSING-AUTO | – |
| AD12.141 | Identificarea pierderilor excesive | PARTIAL-AUTO | MORT |
| AD12.142 | Identificarea problemelor de depozitare în gospodărie | PARTIAL-AUTO | GOSP, DEPOT |
| AD12.143 | Identificarea incidentelor din depozitele temporare de furaje | PARTIAL-AUTO | FEED, DEPOT, INC |
| AD12.144 | Identificarea incidentelor transporturilor de aprovizionare | PARTIAL-AUTO | DELIV, FEED, INC |
| AD12.145 | Identificarea documentelor de proveniență lipsă | PARTIAL-AUTO | DOC |
| AD12.146 | Identificarea diferențelor de inventar | MISSING-AUTO | – |
| AD12.147 | Identificarea materialelor consumabile lipsă | MISSING-AUTO | – |
| AD12.148 | Identificarea resurselor restricționate | MISSING-AUTO | – |
| AD12.149 | Identificarea gospodăriilor care au primit același lot de resurse | MISSING-AUTO | doar context: GOSP, LOT |
| AD12.150 | Evaluarea impactului asupra activării loturilor | MISSING-AUTO | doar context: LOT |
| AD12.151 | Solicitarea intervenției furnizorului | PARTIAL-AUTO | FEED, INC |
| AD12.152 | Solicitarea înlocuirii produselor conform contractului | PARTIAL-AUTO | CONTR |
| AD12.153 | Solicitarea aprovizionării suplimentare excepționale | PARTIAL-AUTO | FEED |
| AD12.154 | Reconcilierea incidentelor cu AD09 | PARTIAL-AUTO | INC |
| AD12.155 | Identificarea suspiciunilor sanitare raportate | PARTIAL-AUTO | VET, KPI |
| AD12.156 | Identificarea mortalității neobișnuite | PARTIAL-AUTO | MORT |
| AD12.157 | Identificarea semnelor clinice raportate | MISSING-AUTO | doar context: KPI |
| AD12.158 | Identificarea suspiciunilor epidemiologice | MISSING-AUTO | – |
| AD12.159 | Identificarea încălcărilor de biosecuritate | PARTIAL-AUTO | VET |
| AD12.160 | Identificarea controalelor veterinare restante | PARTIAL-AUTO | VET |
| AD12.161 | Identificarea intervențiilor veterinare neconfirmate | PARTIAL-AUTO | VET, INC |
| AD12.162 | Identificarea documentelor sanitare expirate | PARTIAL-AUTO | VET, DOC |
| AD12.163 | Identificarea perioadelor de așteptare active | MISSING-AUTO | – |
| AD12.164 | Identificarea tentativelor de sacrificare neeligibilă | PARTIAL-AUTO | SLAUGHTER |
| AD12.165 | Identificarea furajelor potențial contaminate | PARTIAL-AUTO | FEED |
| AD12.166 | Identificarea incidentelor privind sursele de apă | PARTIAL-AUTO | INC |
| AD12.167 | Identificarea incidentelor de bunăstare | PARTIAL-AUTO | VET, INC |
| AD12.168 | Identificarea loturilor potențial afectate | MISSING-AUTO | doar context: LOT |
| AD12.169 | Identificarea gospodăriilor potențial asociate | MISSING-AUTO | doar context: GOSP |
| AD12.170 | Notificarea personalului veterinar competent | PARTIAL-AUTO | VET, NOTIF |
| AD12.171 | Înregistrarea concluziilor autorizate | MISSING-AUTO | – |
| AD12.172 | Înregistrarea restricțiilor dispuse | MISSING-AUTO | – |
| AD12.173 | Monitorizarea măsurilor obligatorii | PARTIAL-AUTO | LOG |
| AD12.174 | Confirmarea competentă a remedierii | MISSING-AUTO | – |
| AD12.175 | Asocierea dosarului cu AD10 | PARTIAL-AUTO | DOC |
| AD12.176 | Interzicerea diagnosticului automat neconfirmat | MISSING-AUTO | – |
| AD12.177 | Interzicerea ridicării neautorizate a restricțiilor | MISSING-AUTO | – |
| AD12.178 | Registrul defecțiunilor raportate | MISSING-AUTO | doar context: KPI |
| AD12.179 | Identificarea echipamentului afectat | PARTIAL-AUTO | EQUIP |
| AD12.180 | Identificarea țarcului afectat | PARTIAL-AUTO | TARC |
| AD12.181 | Identificarea instalațiilor de apă afectate | PARTIAL-AUTO | EQUIP |
| AD12.182 | Identificarea instalațiilor electrice afectate | PARTIAL-AUTO | EQUIP |
| AD12.183 | Identificarea echipamentelor de încălzire afectate | PARTIAL-AUTO | EQUIP |
| AD12.184 | Identificarea echipamentelor de ventilație afectate | PARTIAL-AUTO | EQUIP |
| AD12.185 | Identificarea echipamentelor de furajare afectate | PARTIAL-AUTO | FEED, EQUIP |
| AD12.186 | Identificarea echipamentelor de adăpare afectate | PARTIAL-AUTO | EQUIP |
| AD12.187 | Identificarea echipamentelor de cântărire afectate | PARTIAL-AUTO | WEIGH, EQUIP |
| AD12.188 | Identificarea echipamentelor de sacrificare afectate | PARTIAL-AUTO | EQUIP, SLAUGHTER |
| AD12.189 | Identificarea problemelor structurale ale adăposturilor | PARTIAL-AUTO | EQUIP |
| AD12.190 | Identificarea problemelor depozitului de furaje | PARTIAL-AUTO | FEED, DEPOT |
| AD12.191 | Identificarea disponibilității echipamentelor alternative | PARTIAL-AUTO | EQUIP |
| AD12.192 | Evaluarea impactului asupra continuității producției | PARTIAL-AUTO | BACKUP |
| AD12.193 | Verificarea garanției echipamentului | PARTIAL-AUTO | EQUIP |
| AD12.194 | Verificarea istoricului mentenanței | PARTIAL-AUTO | EQUIP |
| AD12.195 | Solicitarea intervenției tehnice | PARTIAL-AUTO | INC |
| AD12.196 | Solicitarea reparației | PARTIAL-AUTO | EQUIP |
| AD12.197 | Solicitarea înlocuirii autorizate | MISSING-AUTO | – |
| AD12.198 | Înregistrarea devizelor | MISSING-AUTO | – |
| AD12.199 | Înregistrarea costurilor intervenției | PARTIAL-AUTO | ECON, INC |
| AD12.200 | Confirmarea funcționalității după remediere | MISSING-AUTO | – |
| AD12.201 | Actualizarea statutului echipamentului | PARTIAL-AUTO | EQUIP |
| AD12.202 | Istoricul defecțiunilor recurente | MISSING-AUTO | – |
| AD12.203 | Identificarea loturilor neeligibile pentru sacrificare | PARTIAL-AUTO | LOT, SLAUGHTER |
| AD12.204 | Identificarea condițiilor preliminare neîndeplinite | MISSING-AUTO | – |
| AD12.205 | Identificarea lipsei personalului necesar | MISSING-AUTO | – |
| AD12.206 | Identificarea indisponibilității echipamentelor | PARTIAL-AUTO | EQUIP |
| AD12.207 | Identificarea materialelor consumabile lipsă | MISSING-AUTO | – |
| AD12.208 | Identificarea abaterilor de la procedurile aprobate | MISSING-AUTO | – |
| AD12.209 | Identificarea problemelor de igienă | MISSING-AUTO | – |
| AD12.210 | Identificarea diferențelor de efectiv | MISSING-AUTO | – |
| AD12.211 | Identificarea diferențelor de greutate | PARTIAL-AUTO | WEIGH |
| AD12.212 | Identificarea produselor neconforme | PARTIAL-AUTO | INC |
| AD12.213 | Identificarea produselor restricționate | MISSING-AUTO | – |
| AD12.214 | Identificarea erorilor de cântărire | PARTIAL-AUTO | WEIGH |
| AD12.215 | Identificarea erorilor de etichetare | MISSING-AUTO | – |
| AD12.216 | Identificarea erorilor de alocare către comenzi | MISSING-AUTO | – |
| AD12.217 | Identificarea problemelor de ambalare | PARTIAL-AUTO | SLAUGHTER |
| AD12.218 | Identificarea incidentelor privind subprodusele | PARTIAL-AUTO | INC |
| AD12.219 | Identificarea întârzierilor sacrificării | PARTIAL-AUTO | SLAUGHTER |
| AD12.220 | Evaluarea impactului asupra comenzilor | MISSING-AUTO | – |
| AD12.221 | Evaluarea impactului asupra livrărilor | PARTIAL-AUTO | DELIV |
| AD12.222 | Reprogramarea autorizată | MISSING-AUTO | doar context: TASK |
| AD12.223 | Înregistrarea deciziilor personalului competent | MISSING-AUTO | – |
| AD12.224 | Confirmarea remedierii | MISSING-AUTO | – |
| AD12.225 | Reconcilierea cu AD04 și AD10 | MISSING-AUTO | – |
| AD12.226 | Identificarea întârzierilor curierilor | PARTIAL-AUTO | DELIV |
| AD12.227 | Identificarea indisponibilității curierului | PARTIAL-AUTO | DELIV |
| AD12.228 | Identificarea defecțiunilor vehiculului | MISSING-AUTO | – |
| AD12.229 | Identificarea problemelor instalației frigorifice | PARTIAL-AUTO | COLD, EQUIP |
| AD12.230 | Identificarea vehiculelor neconforme | PARTIAL-AUTO | INC |
| AD12.231 | Identificarea coletelor lipsă | PARTIAL-AUTO | DELIV |
| AD12.232 | Identificarea coletelor deteriorate | PARTIAL-AUTO | DELIV |
| AD12.233 | Identificarea diferențelor cantitative | MISSING-AUTO | – |
| AD12.234 | Identificarea erorilor de alocare a coletelor | PARTIAL-AUTO | DELIV |
| AD12.235 | Identificarea scanărilor QR nevalide | PARTIAL-AUTO | QR |
| AD12.236 | Identificarea transferurilor neconfirmate | MISSING-AUTO | – |
| AD12.237 | Identificarea dovezilor fotografice lipsă | PARTIAL-AUTO | LOG, KPI |
| AD12.238 | Identificarea măsurătorilor de temperatură lipsă | PARTIAL-AUTO | DELIV, COLD, WEIGH |
| AD12.239 | Identificarea abaterilor frigorifice | PARTIAL-AUTO | COLD |
| AD12.240 | Identificarea întreruperii lanțului frigorific | PARTIAL-AUTO | COLD |
| AD12.241 | Identificarea produselor potențial afectate | MISSING-AUTO | – |
| AD12.242 | Identificarea accidentelor și întreruperilor transportului | PARTIAL-AUTO | DELIV |
| AD12.243 | Identificarea adreselor de livrare incorecte | PARTIAL-AUTO | DELIV |
| AD12.244 | Identificarea clienților indisponibili | MISSING-AUTO | doar context: ORD |
| AD12.245 | Identificarea refuzurilor de recepție | MISSING-AUTO | – |
| AD12.246 | Identificarea livrărilor parțiale | PARTIAL-AUTO | DELIV |
| AD12.247 | Identificarea livrărilor nereușite | PARTIAL-AUTO | DELIV |
| AD12.248 | Identificarea incidentelor de acces la interfața curierului | PARTIAL-AUTO | DELIV, INC |
| AD12.249 | Solicitarea vehiculului de înlocuire | MISSING-AUTO | – |
| AD12.250 | Realocarea autorizată către alt curier | PARTIAL-AUTO | DELIV |
| AD12.251 | Reprogramarea condiționată a livrării directe | PARTIAL-AUTO | DELIV, TASK |
| AD12.252 | Solicitarea evaluării competente a produselor afectate | MISSING-AUTO | – |
| AD12.253 | Prevenirea recurgerii la depozitare intermediară a cărnii | PARTIAL-AUTO | DEPOT |
| AD12.254 | Reconcilierea incidentelor cu AD08 | PARTIAL-AUTO | INC |
| AD12.255 | Identificarea comenzilor care nu pot fi onorate integral | MISSING-AUTO | – |
| AD12.256 | Identificarea deficitului de producție | MISSING-AUTO | – |
| AD12.257 | Identificarea comenzilor afectate de mortalitate | PARTIAL-AUTO | MORT |
| AD12.258 | Identificarea întârzierilor de producție | MISSING-AUTO | – |
| AD12.259 | Identificarea diferențelor între cantitățile estimate și reale | MISSING-AUTO | – |
| AD12.260 | Identificarea contractelor incomplete | PARTIAL-AUTO | CONTR |
| AD12.261 | Identificarea neconcordanțelor contractuale | PARTIAL-AUTO | CONTR |
| AD12.262 | Identificarea solicitărilor de anulare | MISSING-AUTO | – |
| AD12.263 | Identificarea solicitărilor de modificare | MISSING-AUTO | – |
| AD12.264 | Identificarea punctelor de livrare neeligibile | PARTIAL-AUTO | DELIV |
| AD12.265 | Identificarea erorilor de rezervare a capacității | PARTIAL-AUTO | CAP, CART |
| AD12.266 | Identificarea comenzilor duplicate | MISSING-AUTO | – |
| AD12.267 | Identificarea alocărilor comerciale duplicate | MISSING-AUTO | – |
| AD12.268 | Identificarea neîndeplinirii obligațiilor raportate | MISSING-AUTO | doar context: KPI |
| AD12.269 | Verificarea versiunii contractuale aplicabile | PARTIAL-AUTO | CONTR |
| AD12.270 | Evaluarea soluțiilor permise contractual | PARTIAL-AUTO | CONTR |
| AD12.271 | Realocarea autorizată a produselor conforme | MISSING-AUTO | – |
| AD12.272 | Programarea compensărilor permise contractual | PARTIAL-AUTO | CONTR, PAY, TASK |
| AD12.273 | Prevenirea impunerii neautorizate de costuri suplimentare clientului | MISSING-AUTO | doar context: ORD, ECON |
| AD12.274 | Comunicarea soluției către client | PARTIAL-AUTO | ORD, NOTIF |
| AD12.275 | Reconcilierea cu AD05 | MISSING-AUTO | – |
| AD12.276 | Registrul sesizărilor financiare | PARTIAL-AUTO | ECON, INC |
| AD12.277 | Identificarea încasărilor nealocate | PARTIAL-AUTO | PAY |
| AD12.278 | Identificarea avansurilor nereconciliate | PARTIAL-AUTO | PAY |
| AD12.279 | Identificarea diferențelor de plată | PARTIAL-AUTO | PAY |
| AD12.280 | Identificarea încasărilor duplicate | PARTIAL-AUTO | PAY |
| AD12.281 | Identificarea plăților duplicate | PARTIAL-AUTO | PAY |
| AD12.282 | Identificarea plăților respinse | PARTIAL-AUTO | PAY |
| AD12.283 | Identificarea tranzacțiilor cu statut neclar | MISSING-AUTO | – |
| AD12.284 | Identificarea facturilor duplicate | PARTIAL-AUTO | LEGAL |
| AD12.285 | Identificarea facturilor neconcordante | PARTIAL-AUTO | LEGAL |
| AD12.286 | Identificarea obligațiilor financiare restante | MISSING-AUTO | doar context: ECON |
| AD12.287 | Identificarea restituirilor întârziate | PARTIAL-AUTO | PAY |
| AD12.288 | Identificarea calculelor economice neconcordante | MISSING-AUTO | doar context: ECON |
| AD12.289 | Identificarea alocării duplicate a costurilor | MISSING-AUTO | doar context: ECON |
| AD12.290 | Identificarea diferențelor de remunerare | MISSING-AUTO | – |
| AD12.291 | Identificarea diferențelor de rambursare a investițiilor | PARTIAL-AUTO | INV |
| AD12.292 | Identificarea rezervelor de mortalitate neregularizate | PARTIAL-AUTO | PAY, MORT |
| AD12.293 | Identificarea riscului de includere dublă a rezervei de mortalitate | PARTIAL-AUTO | MORT |
| AD12.294 | Identificarea conturilor beneficiare neverificate | MISSING-AUTO | – |
| AD12.295 | Identificarea modificărilor suspecte ale conturilor | MISSING-AUTO | – |
| AD12.296 | Identificarea tranzacțiilor fără documente justificative | PARTIAL-AUTO | DOC |
| AD12.297 | Identificarea depășirilor mandatului financiar | PARTIAL-AUTO | CONTR, ECON |
| AD12.298 | Suspendarea operațiunilor afectate conform procedurii | PARTIAL-AUTO | USER |
| AD12.299 | Solicitarea verificării independente | MISSING-AUTO | – |
| AD12.300 | Corectarea documentată prin AD06 | PARTIAL-AUTO | DOC |
| AD12.301 | Confirmarea reconcilierii financiare | MISSING-AUTO | doar context: ECON |
| AD12.302 | Identificarea întârzierilor de finanțare | PARTIAL-AUTO | INV |
| AD12.303 | Identificarea capitalului neconfirmat | MISSING-AUTO | – |
| AD12.304 | Identificarea diferențelor între finanțarea promisă și cea transferată | PARTIAL-AUTO | INV |
| AD12.305 | Identificarea utilizării capitalului în afara destinației aprobate | MISSING-AUTO | – |
| AD12.306 | Identificarea depășirilor bugetului | MISSING-AUTO | doar context: ECON |
| AD12.307 | Identificarea achizițiilor neconforme | PARTIAL-AUTO | FEED, INC |
| AD12.308 | Identificarea întârzierilor de implementare | MISSING-AUTO | – |
| AD12.309 | Identificarea echipamentelor neremise | PARTIAL-AUTO | EQUIP |
| AD12.310 | Identificarea echipamentelor defecte | PARTIAL-AUTO | EQUIP |
| AD12.311 | Identificarea documentelor justificative lipsă | PARTIAL-AUTO | DOC |
| AD12.312 | Identificarea neconformităților fizice ale investiției | PARTIAL-AUTO | INV, INC |
| AD12.313 | Identificarea capacității rezultate sub estimarea aprobată | PARTIAL-AUTO | CAP |
| AD12.314 | Identificarea întârzierilor de rambursare | PARTIAL-AUTO | INV |
| AD12.315 | Identificarea suspendării activității gospodăriei finanțate | PARTIAL-AUTO | GOSP, USER |
| AD12.316 | Evaluarea impactului asupra investitorilor | PARTIAL-AUTO | INV |
| AD12.317 | Solicitarea verificării implementării | MISSING-AUTO | – |
| AD12.318 | Informarea părților conform procedurii | MISSING-AUTO | – |
| AD12.319 | Escaladarea situațiilor în afara mandatului Admin | PARTIAL-AUTO | CONTR |
| AD12.320 | Monitorizarea măsurilor corective | PARTIAL-AUTO | LOG |
| AD12.321 | Reconcilierea cu AD07 | MISSING-AUTO | – |
| AD12.322 | Raportarea sesizărilor privind activitatea managerilor | PARTIAL-AUTO | MGR, INC, KPI |
| AD12.323 | Raportarea sarcinilor critice neîndeplinite | MISSING-AUTO | doar context: KPI, TASK |
| AD12.324 | Identificarea vizitelor obligatorii neefectuate | MISSING-AUTO | – |
| AD12.325 | Identificarea raportărilor incomplete | MISSING-AUTO | doar context: KPI |
| AD12.326 | Identificarea documentelor profesionale expirate | PARTIAL-AUTO | DOC |
| AD12.327 | Identificarea depășirilor responsabilității teritoriale | PARTIAL-AUTO | GEO |
| AD12.328 | Identificarea conflictelor de repartizare | MISSING-AUTO | – |
| AD12.329 | Identificarea teritoriilor fără acoperire operațională | PARTIAL-AUTO | GEO |
| AD12.330 | Identificarea indisponibilității managerilor | MISSING-AUTO | doar context: MGR |
| AD12.331 | Identificarea supraîncărcării operaționale | MISSING-AUTO | – |
| AD12.332 | Identificarea abaterilor de la proceduri | MISSING-AUTO | – |
| AD12.333 | Înregistrarea sesizărilor gospodarilor privind managerii | PARTIAL-AUTO | GOSP, MGR, INC |
| AD12.334 | Înregistrarea sesizărilor managerilor privind coordonarea | PARTIAL-AUTO | MGR, INC |
| AD12.335 | Înregistrarea sesizărilor privind comportamentul colaboratorilor | PARTIAL-AUTO | INC |
| AD12.336 | Solicitarea clarificărilor persoanelor implicate | MISSING-AUTO | – |
| AD12.337 | Desemnarea verificatorului independent | PARTIAL-AUTO | CONTR |
| AD12.338 | Separarea acuzațiilor de constatările confirmate | MISSING-AUTO | – |
| AD12.339 | Protejarea accesului la informațiile sensibile | MISSING-AUTO | – |
| AD12.340 | Aplicarea măsurilor administrative autorizate | MISSING-AUTO | – |
| AD12.341 | Realocarea temporară a responsabilităților | MISSING-AUTO | – |
| AD12.342 | Escaladarea deciziilor care depășesc mandatul | PARTIAL-AUTO | CONTR |
| AD12.343 | Reconcilierea cu AD03 | MISSING-AUTO | – |
| AD12.344 | Registrul incidentelor tehnice raportate | PARTIAL-AUTO | INC, KPI |
| AD12.345 | Identificarea indisponibilității interfețelor | MISSING-AUTO | – |
| AD12.346 | Identificarea erorilor de autentificare | PARTIAL-AUTO | USER |
| AD12.347 | Identificarea erorilor de autorizare VAMA | PARTIAL-AUTO | VAMA |
| AD12.348 | Identificarea operațiunilor nesincronizate | MISSING-AUTO | – |
| AD12.349 | Identificarea dovezilor neîncărcate | PARTIAL-AUTO | LOG |
| AD12.350 | Identificarea erorilor de automatizare | MISSING-AUTO | doar context: TASK |
| AD12.351 | Identificarea evenimentelor neprocesate | MISSING-AUTO | – |
| AD12.352 | Identificarea notificărilor netransmise | PARTIAL-AUTO | NOTIF |
| AD12.353 | Identificarea calculelor software neconcordante | MISSING-AUTO | – |
| AD12.354 | Identificarea riscului de pierdere a datelor | MISSING-AUTO | – |
| AD12.355 | Identificarea suspiciunilor de acces neautorizat | MISSING-AUTO | – |
| AD12.356 | Identificarea informațiilor afișate unor roluri neautorizate | PARTIAL-AUTO | USER |
| AD12.357 | Identificarea erorilor de integrare financiară | MISSING-AUTO | doar context: ECON, TECH |
| AD12.358 | Identificarea erorilor de validare QR | PARTIAL-AUTO | QR |
| AD12.359 | Identificarea impactului asupra activităților curente | MISSING-AUTO | – |
| AD12.360 | Înregistrarea informațiilor tehnice nesensibile relevante | MISSING-AUTO | – |
| AD12.361 | Transmiterea incidentului către echipa tehnică sau Master | PARTIAL-AUTO | INC |
| AD12.362 | Monitorizarea soluționării tehnice | PARTIAL-AUTO | LOG |
| AD12.363 | Utilizarea procedurii aprobate de continuitate operațională | PARTIAL-AUTO | BACKUP |
| AD12.364 | Verificarea prevenirii înregistrărilor duplicate după recuperare | PARTIAL-AUTO | BACKUP |
| AD12.365 | Confirmarea restabilirii funcționalității | MISSING-AUTO | – |
| AD12.366 | Interzicerea modificării infrastructurii tehnice de către Admin | PARTIAL-AUTO | EQUIP |
| AD12.367 | Registrul central al reclamațiilor | PARTIAL-AUTO | INC |
| AD12.368 | Registrul sesizărilor clienților | PARTIAL-AUTO | ORD, INC |
| AD12.369 | Identificatorul unic al cazului | MISSING-AUTO | – |
| AD12.370 | Identificarea clientului | MISSING-AUTO | doar context: ORD |
| AD12.371 | Identificarea comenzii asociate | MISSING-AUTO | – |
| AD12.372 | Identificarea produselor reclamate | PARTIAL-AUTO | INC |
| AD12.373 | Identificarea lotului de proveniență | MISSING-AUTO | doar context: LOT |
| AD12.374 | Identificarea gospodăriei producătoare | MISSING-AUTO | doar context: GOSP |
| AD12.375 | Identificarea curierului când este relevant | PARTIAL-AUTO | DELIV |
| AD12.376 | Descrierea reclamației | PARTIAL-AUTO | INC |
| AD12.377 | Categoria reclamației | PARTIAL-AUTO | INC |
| AD12.378 | Data și ora înregistrării | MISSING-AUTO | – |
| AD12.379 | Canalul de comunicare utilizat | PARTIAL-AUTO | NOTIF |
| AD12.380 | Dovezile furnizate de client | PARTIAL-AUTO | ORD, LOG |
| AD12.381 | Reclamațiile privind cantitatea | PARTIAL-AUTO | INC |
| AD12.382 | Reclamațiile privind calitatea produselor | PARTIAL-AUTO | INC |
| AD12.383 | Reclamațiile privind ambalarea | PARTIAL-AUTO | SLAUGHTER, INC |
| AD12.384 | Reclamațiile privind temperatura | PARTIAL-AUTO | DELIV, COLD, INC |
| AD12.385 | Reclamațiile privind livrarea | PARTIAL-AUTO | DELIV, INC |
| AD12.386 | Reclamațiile privind documentele contractuale | PARTIAL-AUTO | CONTR, DOC, INC |
| AD12.387 | Reclamațiile privind prețul și regularizarea | PARTIAL-AUTO | PAY, PRICE, INC |
| AD12.388 | Reclamațiile privind experiența platformei | PARTIAL-AUTO | INC |
| AD12.389 | Sesizările privind transparența informațiilor | PARTIAL-AUTO | INC |
| AD12.390 | Sesizările privind siguranța alimentară | PARTIAL-AUTO | INC |
| AD12.391 | Confirmarea primirii reclamației | PARTIAL-AUTO | INC |
| AD12.392 | Desemnarea responsabilului | PARTIAL-AUTO | CONTR |
| AD12.393 | Aplicarea termenului de răspuns aprobat | MISSING-AUTO | doar context: TASK |
| AD12.394 | Solicitarea informațiilor suplimentare | MISSING-AUTO | – |
| AD12.395 | Solicitarea verificărilor în gospodărie | MISSING-AUTO | doar context: GOSP |
| AD12.396 | Solicitarea verificărilor logistice | MISSING-AUTO | – |
| AD12.397 | Escaladarea către personal competent | MISSING-AUTO | – |
| AD12.398 | Transmiterea soluției motivate | MISSING-AUTO | – |
| AD12.399 | Înregistrarea răspunsului clientului | MISSING-AUTO | doar context: ORD |
| AD12.400 | Confirmarea statutului soluționării | MISSING-AUTO | – |
| AD12.401 | Reconcilierea dosarului cu AD05 | PARTIAL-AUTO | DOC |
| AD12.402 | Registrul sesizărilor gospodarilor | PARTIAL-AUTO | GOSP, INC |
| AD12.403 | Registrul sesizărilor managerilor locali | PARTIAL-AUTO | MGR, INC |
| AD12.404 | Registrul sesizărilor managerilor zonali | PARTIAL-AUTO | MGR, INC |
| AD12.405 | Registrul sesizărilor curierilor | PARTIAL-AUTO | DELIV, INC |
| AD12.406 | Registrul sesizărilor furnizorilor | PARTIAL-AUTO | FEED, INC |
| AD12.407 | Registrul sesizărilor investitorilor | PARTIAL-AUTO | INV, INC |
| AD12.408 | Registrul sesizărilor personalului veterinar | PARTIAL-AUTO | VET, INC |
| AD12.409 | Registrul solicitărilor contabilului | PARTIAL-AUTO | LEGAL |
| AD12.410 | Identificarea participantului care sesizează | PARTIAL-AUTO | INC |
| AD12.411 | Asocierea sesizării cu obiectul de business relevant | PARTIAL-AUTO | INC |
| AD12.412 | Clasificarea sesizării conform catalogului | PARTIAL-AUTO | INC |
| AD12.413 | Confirmarea primirii sesizării | PARTIAL-AUTO | INC |
| AD12.414 | Desemnarea responsabilului pentru răspuns | PARTIAL-AUTO | CONTR |
| AD12.415 | Solicitarea clarificărilor | MISSING-AUTO | – |
| AD12.416 | Înregistrarea dovezilor | PARTIAL-AUTO | LOG |
| AD12.417 | Monitorizarea termenelor de răspuns | PARTIAL-AUTO | LOG, TASK |
| AD12.418 | Comunicarea soluției | PARTIAL-AUTO | NOTIF |
| AD12.419 | Escaladarea sesizărilor recurente | PARTIAL-AUTO | INC |
| AD12.420 | Protejarea informațiilor confidențiale | PARTIAL-AUTO | GDPR |
| AD12.421 | Evidența sesizărilor nesoluționate | PARTIAL-AUTO | INC |
| AD12.422 | Istoricul comunicărilor | PARTIAL-AUTO | NOTIF |
| AD12.423 | Identificarea tuturor obiectelor ICA afectate | PARTIAL-AUTO | VAMA |
| AD12.424 | Identificarea gospodăriilor afectate direct | MISSING-AUTO | doar context: GOSP |
| AD12.425 | Identificarea gospodăriilor potențial afectate | MISSING-AUTO | doar context: GOSP |
| AD12.426 | Identificarea țarcurilor afectate | PARTIAL-AUTO | TARC |
| AD12.427 | Identificarea loturilor afectate | MISSING-AUTO | doar context: LOT |
| AD12.428 | Identificarea comenzilor afectate | MISSING-AUTO | – |
| AD12.429 | Identificarea clienților afectați | MISSING-AUTO | doar context: ORD |
| AD12.430 | Identificarea resurselor afectate | MISSING-AUTO | – |
| AD12.431 | Identificarea furnizorilor comuni | PARTIAL-AUTO | FEED |
| AD12.432 | Identificarea loturilor comune de furaje | PARTIAL-AUTO | LOT, FEED, GEO |
| AD12.433 | Identificarea loturilor comune de pui de o zi | PARTIAL-AUTO | LOT, PUI, GEO |
| AD12.434 | Identificarea echipamentelor comune relevante | PARTIAL-AUTO | EQUIP, GEO |
| AD12.435 | Identificarea transporturilor comune relevante | PARTIAL-AUTO | DELIV, GEO |
| AD12.436 | Identificarea responsabilităților operaționale comune | PARTIAL-AUTO | GEO |
| AD12.437 | Identificarea sarcinilor dependente afectate | MISSING-AUTO | doar context: TASK |
| AD12.438 | Evaluarea capacității de producție indisponibile | PARTIAL-AUTO | CAP |
| AD12.439 | Evaluarea cantității potențial nelivrate | MISSING-AUTO | – |
| AD12.440 | Evaluarea întârzierilor estimate | MISSING-AUTO | – |
| AD12.441 | Evaluarea impactului asupra aprovizionării | PARTIAL-AUTO | FEED |
| AD12.442 | Evaluarea impactului asupra sacrificărilor | PARTIAL-AUTO | SLAUGHTER |
| AD12.443 | Evaluarea impactului asupra rambursării investițiilor | PARTIAL-AUTO | INV |
| AD12.444 | Evaluarea impactului financiar estimat | MISSING-AUTO | doar context: ECON |
| AD12.445 | Evaluarea impactului financiar confirmat | MISSING-AUTO | doar context: ECON |
| AD12.446 | Reprezentarea legăturilor dintre incidente | PARTIAL-AUTO | INC |
| AD12.447 | Identificarea incidentelor similare din istoric | PARTIAL-AUTO | INC |
| AD12.448 | Identificarea posibilității unei cauze comune | PARTIAL-AUTO | GEO |
| AD12.449 | Validarea umană a corelărilor propuse | MISSING-AUTO | – |
| AD12.450 | Identificarea restricțiilor necesare conform procedurii | MISSING-AUTO | – |
| AD12.451 | Consultarea restricțiilor deja active | MISSING-AUTO | – |
| AD12.452 | Restricționarea utilizării resurselor afectate | MISSING-AUTO | – |
| AD12.453 | Restricționarea utilizării echipamentelor neconforme | PARTIAL-AUTO | EQUIP, INC |
| AD12.454 | Restricționarea activării loturilor neeligibile | MISSING-AUTO | doar context: LOT |
| AD12.455 | Restricționarea repopulării țarcurilor | PARTIAL-AUTO | TARC |
| AD12.456 | Restricționarea sacrificării conform AD10 | PARTIAL-AUTO | SLAUGHTER |
| AD12.457 | Restricționarea expedierii produselor afectate | MISSING-AUTO | – |
| AD12.458 | Restricționarea livrării produselor afectate | PARTIAL-AUTO | DELIV |
| AD12.459 | Restricționarea operațiunilor financiare afectate conform mandatului | PARTIAL-AUTO | CONTR, ECON |
| AD12.460 | Suspendarea accesului operațional conform procedurii | PARTIAL-AUTO | USER |
| AD12.461 | Identificarea autorității care dispune restricția | MISSING-AUTO | – |
| AD12.462 | Identificarea documentului justificativ | PARTIAL-AUTO | DOC |
| AD12.463 | Identificarea obiectelor cărora li se aplică restricția | MISSING-AUTO | – |
| AD12.464 | Comunicarea restricției rolurilor autorizate | PARTIAL-AUTO | NOTIF |
| AD12.465 | Aplicarea restricției în modulele dependente | MISSING-AUTO | – |
| AD12.466 | Prevenirea ocolirii restricțiilor prin alte interfețe | MISSING-AUTO | – |
| AD12.467 | Monitorizarea condițiilor de ridicare | PARTIAL-AUTO | LOG |
| AD12.468 | Confirmarea ridicării autorizate | MISSING-AUTO | – |
| AD12.469 | Istoricul aplicării restricțiilor | MISSING-AUTO | – |
| AD12.470 | Registrul central al intervențiilor | PARTIAL-AUTO | INC |
| AD12.471 | Identificatorul intervenției | PARTIAL-AUTO | INC |
| AD12.472 | Incidentul sursă | PARTIAL-AUTO | INC |
| AD12.473 | Obiectivul intervenției | PARTIAL-AUTO | INC |
| AD12.474 | Responsabilul principal | MISSING-AUTO | – |
| AD12.475 | Participanții desemnați | MISSING-AUTO | – |
| AD12.476 | Competențele necesare | MISSING-AUTO | – |
| AD12.477 | Resursele necesare | MISSING-AUTO | – |
| AD12.478 | Echipamentele necesare | PARTIAL-AUTO | EQUIP |
| AD12.479 | Documentele necesare | PARTIAL-AUTO | DOC |
| AD12.480 | Locația intervenției | PARTIAL-AUTO | INC |
| AD12.481 | Data programată | MISSING-AUTO | – |
| AD12.482 | Termenul de finalizare | MISSING-AUTO | doar context: TASK |
| AD12.483 | Prioritatea intervenției | PARTIAL-AUTO | INC |
| AD12.484 | Verificarea disponibilității participanților | MISSING-AUTO | – |
| AD12.485 | Verificarea disponibilității resurselor | MISSING-AUTO | – |
| AD12.486 | Generarea sarcinilor prin AD11 | MISSING-AUTO | doar context: TASK |
| AD12.487 | Repartizarea sarcinilor | MISSING-AUTO | doar context: TASK |
| AD12.488 | Confirmarea preluării intervenției | PARTIAL-AUTO | DELIV, INC |
| AD12.489 | Confirmarea începerii intervenției | PARTIAL-AUTO | INC |
| AD12.490 | Monitorizarea progresului | PARTIAL-AUTO | LOG |
| AD12.491 | Înregistrarea măsurilor efectuate | MISSING-AUTO | – |
| AD12.492 | Înregistrarea rezultatelor intermediare | MISSING-AUTO | – |
| AD12.493 | Înregistrarea costurilor | MISSING-AUTO | doar context: ECON |
| AD12.494 | Înregistrarea dovezilor | PARTIAL-AUTO | LOG |
| AD12.495 | Identificarea blocajelor intervenției | PARTIAL-AUTO | INC |
| AD12.496 | Solicitarea resurselor suplimentare | MISSING-AUTO | – |
| AD12.497 | Realocarea autorizată a responsabilului | MISSING-AUTO | – |
| AD12.498 | Confirmarea finalizării intervenției | PARTIAL-AUTO | INC |
| AD12.499 | Programarea verificării rezultatului | MISSING-AUTO | doar context: TASK |
| AD12.500 | Istoricul intervențiilor | PARTIAL-AUTO | INC |
| AD12.501 | Identificarea cauzei declarate | MISSING-AUTO | – |
| AD12.502 | Identificarea cauzei suspectate | MISSING-AUTO | – |
| AD12.503 | Identificarea cauzei confirmate | MISSING-AUTO | – |
| AD12.504 | Stabilirea cronologiei incidentului | PARTIAL-AUTO | INC |
| AD12.505 | Identificarea evenimentului declanșator | MISSING-AUTO | – |
| AD12.506 | Identificarea condițiilor existente anterior incidentului | PARTIAL-AUTO | INC |
| AD12.507 | Consultarea jurnalelor operaționale relevante | PARTIAL-AUTO | LOG |
| AD12.508 | Consultarea rapoartelor de control | PARTIAL-AUTO | USER |
| AD12.509 | Consultarea documentelor de proveniență | PARTIAL-AUTO | DOC |
| AD12.510 | Consultarea istoricului echipamentelor | PARTIAL-AUTO | EQUIP |
| AD12.511 | Consultarea istoricului consumurilor | MISSING-AUTO | – |
| AD12.512 | Consultarea istoricului sarcinilor | MISSING-AUTO | doar context: TASK |
| AD12.513 | Consultarea evenimentelor logistice | MISSING-AUTO | – |
| AD12.514 | Consultarea calculelor financiare autorizate | MISSING-AUTO | doar context: ECON |
| AD12.515 | Colectarea explicațiilor persoanelor implicate | MISSING-AUTO | – |
| AD12.516 | Identificarea dovezilor contradictorii | PARTIAL-AUTO | LOG |
| AD12.517 | Identificarea informațiilor insuficiente | MISSING-AUTO | – |
| AD12.518 | Formularea ipotezelor de cauză | MISSING-AUTO | – |
| AD12.519 | Verificarea ipotezelor prin personal competent | MISSING-AUTO | – |
| AD12.520 | Identificarea factorilor contributivi | MISSING-AUTO | – |
| AD12.521 | Identificarea cauzei principale documentate | PARTIAL-AUTO | DOC |
| AD12.522 | Separarea cauzei de efectul incidentului | PARTIAL-AUTO | INC |
| AD12.523 | Evidența concluziilor investigației | PARTIAL-AUTO | INV |
| AD12.524 | Aprobarea raportului de investigație | PARTIAL-AUTO | INV, KPI |
| AD12.525 | Păstrarea versiunilor anterioare ale concluziilor | MISSING-AUTO | – |
| AD12.526 | Registrul măsurilor corective | MISSING-AUTO | – |
| AD12.527 | Registrul măsurilor preventive | MISSING-AUTO | – |
| AD12.528 | Identificatorul unic al măsurii | MISSING-AUTO | – |
| AD12.529 | Incidentul sau cauza asociată | PARTIAL-AUTO | INC |
| AD12.530 | Descrierea măsurii | MISSING-AUTO | – |
| AD12.531 | Responsabilul desemnat | MISSING-AUTO | – |
| AD12.532 | Termenul aplicabil | MISSING-AUTO | doar context: TASK |
| AD12.533 | Rezultatul așteptat | MISSING-AUTO | – |
| AD12.534 | Criteriile aprobate de verificare | MISSING-AUTO | – |
| AD12.535 | Generarea sarcinilor de remediere prin AD11 | MISSING-AUTO | doar context: TASK |
| AD12.536 | Înregistrarea resurselor utilizate | MISSING-AUTO | – |
| AD12.537 | Monitorizarea executării măsurii | PARTIAL-AUTO | LOG |
| AD12.538 | Confirmarea executării | MISSING-AUTO | – |
| AD12.539 | Încărcarea dovezilor remedierii | PARTIAL-AUTO | LOG |
| AD12.540 | Verificarea independentă unde este necesară | MISSING-AUTO | – |
| AD12.541 | Verificarea eficacității măsurii | MISSING-AUTO | – |
| AD12.542 | Monitorizarea ulterioară a situației | PARTIAL-AUTO | LOG |
| AD12.543 | Identificarea reapariției problemei | MISSING-AUTO | – |
| AD12.544 | Generarea măsurilor suplimentare autorizate | MISSING-AUTO | – |
| AD12.545 | Propunerea modificării procedurilor către Master | MISSING-AUTO | – |
| AD12.546 | Propunerea instruirii suplimentare | MISSING-AUTO | – |
| AD12.547 | Propunerea îmbunătățirii infrastructurii | PARTIAL-AUTO | EQUIP |
| AD12.548 | Confirmarea închiderii măsurii | MISSING-AUTO | – |
| AD12.549 | Istoricul măsurilor corective și preventive | MISSING-AUTO | – |
| AD12.550 | Identificarea cazurilor eligibile pentru compensare conform contractului | PARTIAL-AUTO | CONTR, PAY |
| AD12.551 | Identificarea comenzilor afectate | MISSING-AUTO | – |
| AD12.552 | Identificarea cantităților nelivrate | MISSING-AUTO | – |
| AD12.553 | Identificarea produselor potențial eligibile pentru înlocuire | MISSING-AUTO | – |
| AD12.554 | Verificarea disponibilității producției conforme alternative | MISSING-AUTO | – |
| AD12.555 | Verificarea eligibilității geografice pentru realocare | PARTIAL-AUTO | GEO, KPI |
| AD12.556 | Verificarea condițiilor contractuale aplicabile | PARTIAL-AUTO | CONTR |
| AD12.557 | Compensarea prin realocare autorizată | PARTIAL-AUTO | PAY |
| AD12.558 | Compensarea prin livrare decalată fără supliment neautorizat | PARTIAL-AUTO | PAY, DELIV |
| AD12.559 | Evidența solicitărilor de restituire | PARTIAL-AUTO | PAY |
| AD12.560 | Calculul sumelor conform regulilor financiare aprobate | MISSING-AUTO | doar context: ECON |
| AD12.561 | Evidența compensațiilor autorizate | PARTIAL-AUTO | PAY |
| AD12.562 | Identificarea entității care suportă costul | MISSING-AUTO | doar context: ECON |
| AD12.563 | Separarea rezervelor temporare de mortalitate de compensații | PARTIAL-AUTO | PAY, MORT |
| AD12.564 | Prevenirea dublei compensări | PARTIAL-AUTO | PAY |
| AD12.565 | Prevenirea restituirilor duplicate | PARTIAL-AUTO | PAY |
| AD12.566 | Transmiterea operațiunilor către AD06 | MISSING-AUTO | – |
| AD12.567 | Confirmarea compensării efective | PARTIAL-AUTO | PAY |
| AD12.568 | Comunicarea soluției financiare către client | PARTIAL-AUTO | ORD, ECON, NOTIF |
| AD12.569 | Istoricul deciziilor de compensare | PARTIAL-AUTO | PAY |
| AD12.570 | Aplicarea regulilor de escaladare aprobate | MISSING-AUTO | – |
| AD12.571 | Aplicarea nivelului de severitate confirmat | MISSING-AUTO | – |
| AD12.572 | Aplicarea termenului de preluare | PARTIAL-AUTO | DELIV, TASK |
| AD12.573 | Aplicarea termenului de răspuns | MISSING-AUTO | doar context: TASK |
| AD12.574 | Aplicarea termenului de remediere | MISSING-AUTO | doar context: TASK |
| AD12.575 | Identificarea cazurilor care necesită intervenție imediată | PARTIAL-AUTO | INC |
| AD12.576 | Escaladarea către managerul local | MISSING-AUTO | doar context: MGR |
| AD12.577 | Escaladarea către managerul zonal | MISSING-AUTO | doar context: MGR |
| AD12.578 | Escaladarea către Admin | MISSING-AUTO | – |
| AD12.579 | Escaladarea către Master | MISSING-AUTO | – |
| AD12.580 | Escaladarea către medicul veterinar | PARTIAL-AUTO | VET |
| AD12.581 | Escaladarea către specialistul tehnic | MISSING-AUTO | – |
| AD12.582 | Escaladarea către responsabilul financiar | MISSING-AUTO | doar context: ECON |
| AD12.583 | Escaladarea către consilierul juridic unde este necesar | MISSING-AUTO | – |
| AD12.584 | Înregistrarea comunicărilor către autorități prin persoana competentă | PARTIAL-AUTO | NOTIF |
| AD12.585 | Confirmarea preluării escaladării | PARTIAL-AUTO | DELIV |
| AD12.586 | Identificarea escaladărilor nepreluate | MISSING-AUTO | – |
| AD12.587 | Identificarea termenelor depășite | MISSING-AUTO | doar context: TASK |
| AD12.588 | Calculul timpului scurs de la raportare | MISSING-AUTO | doar context: KPI |
| AD12.589 | Calculul timpului scurs de la ultima intervenție | PARTIAL-AUTO | INC |
| AD12.590 | Repartizarea autorizată către un responsabil alternativ | MISSING-AUTO | – |
| AD12.591 | Documentarea motivului întârzierii | PARTIAL-AUTO | DOC |
| AD12.592 | Monitorizarea soluționării escaladării | PARTIAL-AUTO | LOG |
| AD12.593 | Istoricul escaladărilor | MISSING-AUTO | – |
| AD12.594 | Registrul comunicărilor aferente incidentului | PARTIAL-AUTO | INC, NOTIF |
| AD12.595 | Identificarea participanților autorizați | MISSING-AUTO | – |
| AD12.596 | Comunicarea internă între rolurile implicate | PARTIAL-AUTO | NOTIF |
| AD12.597 | Notificarea înregistrării incidentului | PARTIAL-AUTO | INC, NOTIF |
| AD12.598 | Notificarea desemnării responsabilului | PARTIAL-AUTO | CONTR, NOTIF |
| AD12.599 | Notificarea modificării priorității | PARTIAL-AUTO | NOTIF |
| AD12.600 | Notificarea aplicării unei restricții | PARTIAL-AUTO | NOTIF |
| AD12.601 | Notificarea începerii intervenției | PARTIAL-AUTO | INC, NOTIF |
| AD12.602 | Notificarea întârzierii intervenției | PARTIAL-AUTO | INC, NOTIF |
| AD12.603 | Notificarea necesarului de informații suplimentare | PARTIAL-AUTO | NOTIF |
| AD12.604 | Notificarea escaladării | PARTIAL-AUTO | NOTIF |
| AD12.605 | Notificarea finalizării intervenției | PARTIAL-AUTO | INC, NOTIF |
| AD12.606 | Notificarea soluționării incidentului | PARTIAL-AUTO | INC, NOTIF |
| AD12.607 | Notificarea redeschiderii cazului | PARTIAL-AUTO | NOTIF |
| AD12.608 | Comunicarea situației către clienții afectați când este autorizată | PARTIAL-AUTO | ORD, NOTIF |
| AD12.609 | Comunicarea către investitorii afectați conform procedurii | PARTIAL-AUTO | INV, NOTIF |
| AD12.610 | Comunicarea către furnizorii afectați conform procedurii | PARTIAL-AUTO | FEED, NOTIF |
| AD12.611 | Utilizarea șabloanelor aprobate în română și engleză | MISSING-AUTO | – |
| AD12.612 | Verificarea datelor publicabile | MISSING-AUTO | – |
| AD12.613 | Prevenirea divulgării informațiilor confidențiale | PARTIAL-AUTO | GDPR |
| AD12.614 | Confirmarea transmiterii | MISSING-AUTO | – |
| AD12.615 | Confirmarea recepției unde este disponibilă | MISSING-AUTO | – |
| AD12.616 | Istoricul integral al comunicărilor | PARTIAL-AUTO | NOTIF |
| AD12.617 | Preluarea inițială a sesizărilor prin asistent AI | MISSING | Nu există asistent AI în cod. |
| AD12.618 | Identificarea categoriei probabile | MISSING-AUTO | – |
| AD12.619 | Solicitarea informațiilor lipsă | MISSING-AUTO | – |
| AD12.620 | Identificarea comenzii asociate cu permisiune | PARTIAL-AUTO | VAMA |
| AD12.621 | Identificarea incidentelor similare | PARTIAL-AUTO | INC |
| AD12.622 | Consultarea procedurilor aprobate | MISSING-AUTO | – |
| AD12.623 | Explicarea etapelor de soluționare | MISSING-AUTO | – |
| AD12.624 | Propunerea priorității pentru confirmare | MISSING-AUTO | – |
| AD12.625 | Identificarea persoanei responsabile | MISSING-AUTO | – |
| AD12.626 | Propunerea sarcinilor de verificare | MISSING-AUTO | doar context: TASK |
| AD12.627 | Corelarea datelor autorizate din module | MISSING-AUTO | – |
| AD12.628 | Rezumatul cronologiei incidentului | PARTIAL-AUTO | INC |
| AD12.629 | Rezumatul dovezilor disponibile | PARTIAL-AUTO | LOG |
| AD12.630 | Semnalarea informațiilor contradictorii | MISSING-AUTO | – |
| AD12.631 | Propunerea cauzelor posibile fără a le prezenta drept confirmate | MISSING-AUTO | – |
| AD12.632 | Propunerea răspunsurilor pentru aprobarea operatorului | MISSING-AUTO | – |
| AD12.633 | Transferul către operator uman | MISSING-AUTO | – |
| AD12.634 | Escaladarea situațiilor urgente conform regulilor | MISSING-AUTO | – |
| AD12.635 | Indicarea sursei informațiilor utilizate | MISSING-AUTO | – |
| AD12.636 | Respectarea accesului prin VAMA | PARTIAL-AUTO | VAMA |
| AD12.637 | Interzicerea asumării răspunderii contractuale în numele participanților | PARTIAL-AUTO | CONTR |
| AD12.638 | Interzicerea promisiunilor financiare neautorizate | MISSING-AUTO | doar context: ECON |
| AD12.639 | Interzicerea indicațiilor medicale neautorizate | MISSING-AUTO | – |
| AD12.640 | Interzicerea închiderii autonome a cazurilor care necesită verificare umană | MISSING-AUTO | – |
| AD12.641 | Jurnalul interacțiunilor AI | MISSING | Nu există asistent AI în cod. |
| AD12.642 | Verificarea completitudinii raportării | MISSING-AUTO | doar context: KPI |
| AD12.643 | Verificarea finalizării investigației | PARTIAL-AUTO | INV |
| AD12.644 | Verificarea cauzei documentate | PARTIAL-AUTO | DOC |
| AD12.645 | Verificarea finalizării sarcinilor corective | MISSING-AUTO | doar context: TASK |
| AD12.646 | Verificarea existenței dovezilor necesare | PARTIAL-AUTO | LOG |
| AD12.647 | Verificarea rezultatului intervenției | PARTIAL-AUTO | INC |
| AD12.648 | Verificarea eficacității remedierii | MISSING-AUTO | – |
| AD12.649 | Verificarea restricțiilor active relevante | MISSING-AUTO | – |
| AD12.650 | Verificarea măsurilor oficiale dispuse | MISSING-AUTO | – |
| AD12.651 | Verificarea obligațiilor comerciale restante | MISSING-AUTO | – |
| AD12.652 | Verificarea regularizărilor financiare necesare | PARTIAL-AUTO | PAY, ECON |
| AD12.653 | Verificarea comunicării soluției | PARTIAL-AUTO | NOTIF |
| AD12.654 | Confirmarea verificatorului desemnat | MISSING-AUTO | – |
| AD12.655 | Confirmarea personalului competent unde este necesară | MISSING-AUTO | – |
| AD12.656 | Înregistrarea concluziei finale | MISSING-AUTO | – |
| AD12.657 | Înregistrarea datei și orei soluționării | MISSING-AUTO | – |
| AD12.658 | Confirmarea închiderii motivate | MISSING-AUTO | – |
| AD12.659 | Arhivarea dosarului fără pierderea istoricului | PARTIAL-AUTO | DOC |
| AD12.660 | Redeschiderea motivată a cazului | MISSING-AUTO | – |
| AD12.661 | Înregistrarea informațiilor noi | MISSING-AUTO | – |
| AD12.662 | Repartizarea sarcinilor suplimentare | MISSING-AUTO | doar context: TASK |
| AD12.663 | Păstrarea istoricului închiderilor succesive | MISSING-AUTO | – |
| AD12.664 | Costul direct al intervenției | PARTIAL-AUTO | ECON, INC |
| AD12.665 | Costul materialelor utilizate | MISSING-AUTO | doar context: ECON |
| AD12.666 | Costul serviciilor specializate | MISSING-AUTO | doar context: ECON |
| AD12.667 | Costul transportului suplimentar | PARTIAL-AUTO | ECON, DELIV |
| AD12.668 | Costul reparațiilor | PARTIAL-AUTO | ECON, EQUIP |
| AD12.669 | Costul înlocuirilor | MISSING-AUTO | doar context: ECON |
| AD12.670 | Costul aprovizionării suplimentare excepționale | PARTIAL-AUTO | ECON, FEED |
| AD12.671 | Valoarea resurselor pierdute | MISSING-AUTO | – |
| AD12.672 | Valoarea produselor neeligibile | MISSING-AUTO | – |
| AD12.673 | Valoarea compensațiilor autorizate | PARTIAL-AUTO | PAY |
| AD12.674 | Valoarea restituirilor efectuate | PARTIAL-AUTO | PAY |
| AD12.675 | Impactul estimat asupra veniturilor gospodăriei | MISSING-AUTO | doar context: GOSP, ECON |
| AD12.676 | Impactul confirmat asupra veniturilor gospodăriei | MISSING-AUTO | doar context: GOSP, ECON |
| AD12.677 | Impactul asupra profitului gospodăriei | MISSING-AUTO | doar context: GOSP, ECON |
| AD12.678 | Impactul asupra veniturilor proprii ale companiei | MISSING-AUTO | doar context: ECON |
| AD12.679 | Impactul asupra remunerației managerilor | MISSING-AUTO | doar context: MGR, ECON |
| AD12.680 | Impactul asupra rambursării investițiilor | PARTIAL-AUTO | INV |
| AD12.681 | Identificarea entității economice responsabile | MISSING-AUTO | doar context: ECON |
| AD12.682 | Separarea costurilor reale de pierderile estimate | PARTIAL-AUTO | ECON, MORT |
| AD12.683 | Prevenirea dublei contabilizări a impactului | PARTIAL-AUTO | LEGAL |
| AD12.684 | Reconcilierea costurilor prin AD06 | MISSING-AUTO | doar context: ECON |
| AD12.685 | Analiza impactului economic per lot | MISSING-AUTO | doar context: LOT, ECON, KPI |
| AD12.686 | Analiza impactului economic per gospodărie | MISSING-AUTO | doar context: GOSP, ECON, KPI |
| AD12.687 | Numărul total de incidente înregistrate | PARTIAL-AUTO | INC |
| AD12.688 | Numărul incidentelor pe categorii | PARTIAL-AUTO | INC |
| AD12.689 | Numărul incidentelor pe severitate | PARTIAL-AUTO | INC |
| AD12.690 | Numărul incidentelor pe teritorii | PARTIAL-AUTO | INC, GEO |
| AD12.691 | Numărul incidentelor pe gospodării | PARTIAL-AUTO | GOSP, INC |
| AD12.692 | Numărul incidentelor pe loturi | PARTIAL-AUTO | LOT, INC |
| AD12.693 | Numărul incidentelor pe furnizori | PARTIAL-AUTO | FEED, INC |
| AD12.694 | Numărul incidentelor pe echipamente | PARTIAL-AUTO | EQUIP, INC |
| AD12.695 | Numărul incidentelor pe etape de producție | PARTIAL-AUTO | INC |
| AD12.696 | Rata incidentelor recurente | PARTIAL-AUTO | INC |
| AD12.697 | Rata incidentelor soluționate | PARTIAL-AUTO | INC |
| AD12.698 | Rata incidentelor soluționate la termen | PARTIAL-AUTO | INC, TASK |
| AD12.699 | Rata incidentelor redeschise | PARTIAL-AUTO | INC |
| AD12.700 | Rata reclamațiilor raportată la comenzile eligibile | PARTIAL-AUTO | INC, KPI |
| AD12.701 | Rata reclamațiilor soluționate | PARTIAL-AUTO | INC |
| AD12.702 | Timpul mediu de preluare | PARTIAL-AUTO | DELIV |
| AD12.703 | Timpul mediu de răspuns | MISSING-AUTO | – |
| AD12.704 | Timpul mediu de remediere | MISSING-AUTO | – |
| AD12.705 | Timpul mediu de verificare | MISSING-AUTO | – |
| AD12.706 | Durata medie a restricțiilor | MISSING-AUTO | – |
| AD12.707 | Costul total confirmat al incidentelor | PARTIAL-AUTO | ECON, INC |
| AD12.708 | Costul mediu al unei intervenții | PARTIAL-AUTO | ECON, INC |
| AD12.709 | Comparația incidentelor între gospodării | PARTIAL-AUTO | GOSP, INC |
| AD12.710 | Comparația incidentelor între teritorii | PARTIAL-AUTO | INC, GEO |
| AD12.711 | Comparația incidentelor între exploatarea de vară și iarnă | PARTIAL-AUTO | INC |
| AD12.712 | Identificarea echipamentelor cu defecțiuni recurente | PARTIAL-AUTO | EQUIP |
| AD12.713 | Identificarea furnizorilor cu neconformități recurente | PARTIAL-AUTO | FEED, INC |
| AD12.714 | Identificarea procedurilor asociate incidentelor recurente | PARTIAL-AUTO | INC |
| AD12.715 | Identificarea necesarului de instruire | MISSING-AUTO | – |
| AD12.716 | Identificarea necesarului de investiții preventive | PARTIAL-AUTO | INV |
| AD12.717 | Identificarea tendințelor istorice | MISSING-AUTO | – |
| AD12.718 | Furnizarea analizelor către Master | MISSING-AUTO | doar context: KPI |
| AD12.719 | Verificarea formulelor indicatorilor și bazelor de calcul | MISSING-AUTO | doar context: KPI |
| AD12.720 | Verificarea dreptului de raportare a incidentului | PARTIAL-AUTO | INC, KPI |
| AD12.721 | Verificarea dreptului de citire | MISSING-AUTO | – |
| AD12.722 | Verificarea dreptului de clasificare | MISSING-AUTO | – |
| AD12.723 | Verificarea dreptului de repartizare | MISSING-AUTO | – |
| AD12.724 | Verificarea dreptului de intervenție | PARTIAL-AUTO | INC |
| AD12.725 | Verificarea dreptului de aprobare | MISSING-AUTO | – |
| AD12.726 | Verificarea dreptului de închidere | MISSING-AUTO | – |
| AD12.727 | Verificarea dreptului de redeschidere | MISSING-AUTO | – |
| AD12.728 | Verificarea dreptului de export | MISSING-AUTO | – |
| AD12.729 | Limitarea accesului teritorial conform rolurilor | PARTIAL-AUTO | GEO |
| AD12.730 | Limitarea accesului clientului la propriile cazuri | MISSING-AUTO | doar context: ORD |
| AD12.731 | Protejarea datelor personale ale participanților | PARTIAL-AUTO | GDPR |
| AD12.732 | Protejarea documentelor sensibile | PARTIAL-AUTO | DOC |
| AD12.733 | Jurnalul creării incidentelor | PARTIAL-AUTO | LOG, INC |
| AD12.734 | Jurnalul modificărilor clasificării | PARTIAL-AUTO | LOG |
| AD12.735 | Jurnalul modificărilor responsabilității | PARTIAL-AUTO | LOG |
| AD12.736 | Jurnalul modificărilor termenelor | PARTIAL-AUTO | LOG, TASK |
| AD12.737 | Jurnalul accesului la dovezi | PARTIAL-AUTO | LOG |
| AD12.738 | Jurnalul încărcării documentelor | PARTIAL-AUTO | LOG, DOC |
| AD12.739 | Jurnalul intervențiilor | PARTIAL-AUTO | LOG, INC |
| AD12.740 | Jurnalul măsurilor corective | PARTIAL-AUTO | LOG |
| AD12.741 | Jurnalul compensațiilor | PARTIAL-AUTO | PAY, LOG |
| AD12.742 | Jurnalul deciziilor de închidere | PARTIAL-AUTO | LOG |
| AD12.743 | Jurnalul redeschiderilor | PARTIAL-AUTO | LOG |
| AD12.744 | Prevenirea ștergerii neautorizate a istoricului | MISSING-AUTO | – |
| AD12.745 | Trasabilitatea versiunilor procedurilor aplicate | PARTIAL-AUTO | AUDIT |
| AD12.746 | Interzicerea modificării structurale a regulilor de către Admin | MISSING-AUTO | – |
| AD12.747 | Exportul dosarului complet al incidentului | PARTIAL-AUTO | DOC, INC |
| AD12.748 | Exportul dosarului reclamației | PARTIAL-AUTO | DOC, INC |
| AD12.749 | Exportul cronologiei intervențiilor | PARTIAL-AUTO | INC |
| AD12.750 | Exportul raportului de analiză a cauzei | MISSING-AUTO | doar context: KPI |
| AD12.751 | Exportul registrului măsurilor corective și preventive | MISSING-AUTO | – |
| AD12.752 | Exportul raportului economic al incidentelor | PARTIAL-AUTO | ECON, INC, KPI |
| AD12.753 | Exportul raportului per gospodărie | MISSING-AUTO | doar context: GOSP, KPI |
| AD12.754 | Exportul raportului per teritoriu | PARTIAL-AUTO | GEO, KPI |
| AD12.755 | Exportul raportului consolidat AD12 | MISSING-AUTO | doar context: KPI |
