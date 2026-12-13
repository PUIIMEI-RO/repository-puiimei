# PUII MEI — D05 User Manuals

Versiune 0.1 | 30.11.2026 | Specificație de lucru. Funcțiile live, rutele și controalele trebuie confirmate prin dovezi as-built. Nu constituie autorizare de lansare.

## Profil: Aprovizionare
### Înainte de utilizare
Confirmă mediul și identitatea, rolul atribuit și domeniul. În DEMO folosește doar date fictive. În caz de acces lipsă contactează administratorul, nu folosi contul altcuiva.

## M09 Aprovizionare — aprobat anticipat
Desktop centru achiziții, mobil pentru recepții și sarcini; VAMA pe zonă, furnizor și mandat.
- AP01 Home: necesar integral per țarc pentru 60 zile; prognoză de consum și alerte de excepție, stocuri, comenzi, întârzieri, alertă deficit; filtre și detalii.
- AP02 Necesar: articol, unitate, lot/gospodărie, cantitate solicitată/rezervată/disponibilă, termen; centralizează, validează, propune distribuție.
- AP03 Furnizori: fișă, contact, produse, documente, condiții, termene, istoric; adaugă, actualizează, compară, suspendă.
- AP04 Catalog: categorii CAPEX/OPEX, variante, unitate, preț istoric/ofertă/cost real, transport, versiune; propune actualizări, compară, păstrează istoric.
- AP05 Oferte și achiziții: solicitări, ofertă, cantitate, preț, beneficiar, deviz, documentație, status; solicită, compară, propune comandă și aprobă numai autorizat.
- AP06 Stocuri și distribuție: mișcări, loturi de materiale, locație, rezervări, cantități; alocă, transferă, planifică distribuția, urmărește recepția.
- AP07 Recepții și diferențe: document, cantitate efectivă, dată, gospodar, diferențe; validează dovezi și reconciliază cu factura; fără dublare stoc/cost.
- AP08 Analiză și rapoarte: costuri, variație preț, economii comparabile, lei/kg, furnizori/zone; export, preset, analiză AI.
- AP09 Sarcini și setări: inbox, alerte, responsabilități, notificări, preferințe și acces propriu; aprobări conform mandatului, fără plăți neautorizate.



### Încheiere și suport
Verifică starea salvării, raportează diferențele cu ID și dată (fără secrete), deconectează la terminare pe dispozitive comune. Capturi as-built, rute și procedură de recuperare: restante.


## Revizie 11.12.2026
- GL-PROD-001: ciclu biologic planificat 60 zile, nu 70. Zilele 1–21 interior; zilele 22–60 exterior vara sau interior cu spațiu mărit iarna. Sacrificarea, livrarea și repausul sanitar sunt distincte; sacrificarea nu este autorizată automat la ziua 60. Rotația rămâne 14 poziții în circuit închis, calculată după faza de interior și mutările confirmate, nu cinci rotații obligatorii.
- GL-APR-001: aprovizionare integrală cu furaje per țarc pentru toate cele 60 zile, cantitatea exactă calculată din efectivul inițial real/confirmat și schema versionată pe faze. Fără rezervă procentuală implicită sau reaprovizionare periodică standard. Excepții documentate. Recepție și alocare distincte per țarc, cântărire consum și pierderi separat; trasabilitate lot furaj → țarc → lot pui. Spațiul de depozitare din gospodărie este obligatoriu în investiția inițială și verificarea activării, dimensionat pentru necesarul integral simultan. Poate fi comun fizic, cu alocare distinctă. Nu inventa cantități kg/pui: schema 60 zile trebuie calibrată de Master și validată competent.
- GL-LOG-001: pui după sacrificare exclusiv gospodărie → curier frigorific → client, fără depozit sau procesare intermediară. Depozitele temporare contractate sunt numai pentru furaje, înainte de livrarea integrală în gospodărie. Transport direct sau grupat de furaje permis; fără depozitare a puilor.

## As-built (11.12.2026, ADR-029)
- Schema versionată FURAJ-60 (MASTER).
- Necesarul exact pe țarc și fază.
- Recepția pe țarc / fază, cu lotul de furaj și furnizorul.
- Consumul și pierderile, separat.
- Spațiul declarat și verificat.
- Gărzile pornirii țarcului și excepțiile documentate.

Rutele: `/cont/gospodar/furaje`, `/admin/furaje`, `/master/furaje`.

## As-built (13.12.2026, pasul 5)
- Cumpărătorul fiecărei comenzi este gospodăria (entitatea ei juridică), care plătește furnizorul direct, din contul propriu. ECORATE pregătește și urmărește comanda pe bază de contract și mandat; nu cumpără, nu încasează și nu plătește nimic din producție.
- Registrul furnizorilor (`/admin/aprovizionare/furnizori`), cod unic `FUR-0001`.
- Comenzi de aprovizionare `CA-AAAA-NNNNN`: ciornă (companie) → aprobată (gospodărie) → confirmată de furnizor (pe
  numele entității gospodăriei) → în transport → recepționată; anularea cere motiv și nu mai e posibilă după prima
  recepție.
- Recepție pe linie: fără depășirea cantității; lotul furnizorului obligatoriu la furaje și pui; furajele intră direct
  în stocul țarcului (trasabilitate comandă → lot furaj → țarc → lot pui); neconformități notate.
- Situația centralizată: planificate, confirmate, în transport, recepționate, restante, neconforme, valoare estimată;
  stocul live pe lot și pierderile pe motiv.

## Stocul de pui, așternut și materiale (13.12.2026)
- Comenzile pot avea acum și linii de **așternut** (în kg), pe lângă furaje, pui de o zi și materiale.
- La recepție, liniile care nu sunt furaje intră în stocul gospodăriei. Furajele intră, ca până acum, în stocul țarcului.
- Admin › Aprovizionare arată stocul și pierderile pe fiecare gospodărie. Ieșirile le declară gospodarul.
- **Furajele nu au termen de valabilitate în platformă** (decizia fondatorului, 13.12.2026). Se cumpără exact necesarul unui ciclu de creștere, pe fiecare țarc, la începutul ciclului, într-o singură aprovizionare.
