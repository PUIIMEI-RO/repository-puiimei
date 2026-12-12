# PUII MEI — C01–C08: inventarul validat și sursele originale

Data sincronizării: 12.12.2026. Toate cele 8 cartonașe aprobate funcțional, 298 de funcționalități validate; nicio excludere. C02–C07: 229 de formulări originale din mesajele de validare, fiecare separat, în ordinea originală. C08: 38 formulări copiate integral din registrul consolidat existent, nu din lista originală; C01: text consolidat integral care acoperă aprobarea 31/31, fără lista originală de 31 de puncte. Numerele 1…N sunt ordinale de prezentare și nu inventează ID-uri de cerințe. Nu interpreta diferența de sursă ca lipsă de aprobare.

Sursă tehnică de referință: [CP-GC08-20261209](CHECKPOINT-G01-G09-C01-C08-2026-12-09.md), [CP-GC01-20261208](CHECKPOINT-G01-G09-C01-2026-12-08.md). Aprobarea funcțională este distinctă de implementare, testare și lansare. Nu se rescriu aprobările istorice. Deciziile ulterioare CP-PROD-APR-20261211 și ECO-MORT 12.12.2026 prevalează prospectiv: ciclul standard este acum 60 zile (mențiunea 70 din C03 rămâne literală, istorică), rezerva 11% versionată în avans, furaje integral pe țarc și depozite temporare numai furaje. Fără merge/deploy.

## C01 — Profil client (31/31 aprobate)

Confirmare originală a fondatorului: „Ok la toate punctele de la 11 si valideaza c01”.

**Sursa integrală disponibilă:** textul C01 din baseline CP-GC01/CP-GC08 este copiat integral, fără reformulare. Lista inițială de 31 rânduri și textul original al punctelor de la 11 nu sunt în sursa accesibilă; nu se inventează enumerarea sau identificatori.

ID permanent, profil unic creat în prima precomandă fără înregistrare separată obligatorie, asociază ulterior numai după verificare identitate (nu după nume/telefon neconfirmat). Acces singură comandă număr + cheie secretă stabilită la avans; profil complet prin OTP telefon/e-mail fără parolă permanentă. Chei/OTP hash, scope separat, expirare/rate limit/revocare/replay, fără secrete în URL/log, recuperare sigură. Cont opțional de utilizare, profil canonic există; comenzi simultane gospodării diferite, contracte/avansuri/plăți/facturi proprii, istoric și statistică, document preview/download distinct, date proprii editabile cu audit, adrese multiple facturare/livrare separat; schimbare adresă înainte de stabilirea traseului, reverificare GEO-80, după blocare solicitare excepție; păstrează snapshot contractual. PF/PJ suport tehnic, PJ comercial dezactivat până la validare juridică. Notificări preferințe/consimțăminte versionate, asistență și sesizări, minimizare date personale. Telecomandă web mobilă, taburi Acasă / Comenzi / Documente / Profil, acces propriu la producție, foto/jurnal filtrat, livrare, fără duplicare și fără a arăta costuri interne sau alți clienți.
VAMA: Master/Admin gestionează toate profilurile și comenzile inclusiv proprii; Master exclusiv structură. Manager/gospodar doar obiecte atribuite și câmpuri operaționale necesare; curier doar livrările atribuite/contact necesar; investitor/veterinar fără date client în lipsa autorizării specifice; vizitator public. Actor financiar/contabil acces conform mandatului, nu implicit la secrete. Audit, autorizare la fiecare interogare și fișier. Nu confunda accesul cu dreptul de modificare; client nu schimbă direct date istorice sau livrări confirmate.

## C02 — Comenzi (38/38 aprobate)
 
**Confirmarea fondatorului — text original, ordinea păstrată:**

1. Identificator permanent și unic al comenzii
2. Asocierea cu profilul client C01
3. Asocierea cu gospodăria producătoare
4. Asocierea cu contractul și versiunile sale
5. Selectarea producției de vară sau iarnă
6. Verificarea automată a razei comerciale de 80 km
7. Verificarea capacității comerciale G07
8. Rezervarea temporară a capacității la checkout
9. Prevenirea rezervărilor simultane peste capacitate
10. Separarea stărilor comerciale, biologice, financiare și logistice
11. Preț/kg contractual păstrat
12. Separarea greutății estimate de cea reală
13. Calculul automat al valorii finale după cântărire și livrare
14. Evidența avansului și a soldului
15. Rezervă temporară de mortalitate inclusă în avans
16. Deducerea integrală a avansului fără dublare
17. Închiderea rezervei la decontarea finală
18. Compensarea fără supliment de preț pentru mortalitate
19. Alocarea comenzii în loturi și țarcuri
20. Trasabilitatea realocărilor
21. Gestionarea livrărilor parțiale și decalate
22. Informarea clientului despre modificări și întârzieri
23. Timeline complet al comenzii
24. Conectarea jurnalului de creștere
25. Conectarea controalelor veterinare autorizate
26. Conectarea documentelor și facturilor
27. Integrarea sistemului cu trei coduri QR
28. Conectarea dovezilor fotografice de livrare
29. Confirmarea recepției de către client
30. Solicitări de modificare sau anulare
31. Gestionarea incidentelor comerciale și reclamațiilor
32. Recomandă o nouă comandă din istoricul clientului
33. Istoric complet fără suprascriere
34. Proiecție unică în toate interfețele
35. Gestionare integrală pentru Admin
36. Configurare structurală exclusiv Master
37. Permisiuni individuale prin VAMA
38. Audit și trasabilitate completă.

Funcționalități neselectate: niciuna.

### Clarificări — text original

Clarificări C02: A — o comandă contractuală per gospodărie, coș comun posibil; B — modificări automate în etape configurate; C — alocare în mai multe țarcuri și loturi.

### Completări normative din baseline CP-GC08 (copiate din sursa existentă)

A: o comandă contractuală per gospodărie; coș comun posibil, însă contract, avans, alocare, livrări, evidență și regularizare separate. B: modificări automate numai în etapele și limitele configurate de Master; Admin gestionează excepțiile; fără anulări/rambursări financiare neautorizate. C: alocare în mai multe țarcuri și loturi, cu istoric.

- Coșul nu este contract; serverul rezervă atomic pe gospodărie/sezon/lot eligibil; expirarea hold-ului nu eliberează comenzi confirmate. Contractele/snapshoturile păstrează versiunea de preț și adresă. Nu substitui gospodăria contractuală fără procedură autorizată. Clientul află riscul biologic, compensarea și termenul alternativ înainte de precomandă.

## C03 — Producție și trasabilitate (33/33 aprobate)
 
**Confirmarea fondatorului — text original, ordinea păstrată:**

1. Conectarea automată la comanda C02
2. Afișarea tuturor loturilor și țarcurilor alocate comenzii
3. Identificarea permanentă a lotului
4. Proveniența puilor de o zi
5. Timeline de producție de 70 zile
6. Countdown dinamic
7. Separarea datei estimate de data confirmată
8. Calendar zilnic interactiv al creșterii
9. Fotografii zilnice cu dată și oră
10. Jurnal comun preluat din sursa G05
11. Monitorizarea mutării zilnice a țarcului mobil
12. Vizualizarea planului de rotație autorizat
13. Monitorizarea schimbării zilnice a așternutului pentru producția de iarnă
14. Monitorizarea alimentației
15. Monitorizarea consumului de apă
16. Evoluția greutății vii
17. Monitorizarea mortalității
18. Informarea privind compensarea și realocarea
19. Rezultatele controalelor veterinare autorizate
20. Evidența tratamentelor autorizate pentru afișare
21. Comunicarea întârzierilor și incidentelor relevante
22. Separarea greutății vii de greutatea carcasei
23. Trasabilitatea până la sacrificare și ambalare
24. Conectarea la identificatorii QR
25. Pașaport digital de proveniență
26. Istoricul complet al loturilor asociate
27. Notificări automate pentru evenimente importante
28. Proiecție identică a informațiilor în toate interfețele
29. Protejarea informațiilor private și coordonatelor exacte
30. Gestionare integrală pentru Admin
31. Configurare structurală exclusiv Master
32. Permisiuni individuale prin VAMA
33. Audit și trasabilitate până la sursă.

Funcționalități neselectate: niciuna.

### Clarificări — text original

Clarificări C03: A — toate fotografiile zilnice autorizate; B — mortalitatea reală a lotului și efectul asupra comenzii; C — tip, compoziție și consum furaje, fără costuri interne.

### Completări normative din baseline CP-GC08 (copiate din sursa existentă)

A: toate fotografiile zilnice autorizate. B: mortalitatea reală a lotului și efectul pe comanda proprie, nu datele altor clienți. C: tip, compoziție și consum furaje, fără costuri interne.

- Clientul nu editează jurnalul; proiecția reflectă corecțiile aprobate fără a șterge originea. Nu expune costuri, coordonate exacte, documente veterinare brute sau alte comenzi. Calendarul nu promite sacrificare automată la ziua 70.

## C04 — Plăți și documente (34/34 aprobate)
 
**Confirmarea fondatorului — text original, ordinea păstrată:**

1. Cartonaș financiar unic pentru fiecare comandă contractuală
2. Identificarea gospodăriei beneficiare a plăților
3. Separarea valorii estimate de valoarea finală
4. Păstrarea prețului/kg contractual
5. Preluarea automată a greutății reale după sacrificare
6. Calcularea automată a valorii finale
7. Evidența avansului solicitat și achitat
8. Includerea rezervei temporare de mortalitate în avans
9. Deducerea integrală a avansului fără dublare
10. Închiderea rezervei la decontarea finală
11. Compensarea mortalității fără majorarea prețului contractual
12. Calcularea automată a soldului
13. Gestionarea eventualelor diferențe de rambursat
14. Evidența financiară a livrărilor parțiale și decalate
15. Separarea inițierii plății de confirmarea încasării
16. Confirmarea plăților prin reconciliere
17. Prevenirea dublării tranzacțiilor
18. Istoricul cronologic al tuturor plăților
19. Notificări privind termenele și confirmările de plată
20. Acces la contract și la versiunile acceptate
21. Acces la documentele aferente avansului
22. Acces la documentele fiscale finale
23. Acces la fișa de cântărire
24. Acces la documentele de livrare și recepție
25. Previzualizare și descărcare distincte
26. Gestionarea solicitărilor de rambursare
27. Semnalarea diferențelor financiare de către client
28. Protejarea costurilor și remunerațiilor interne
29. Protejarea datelor bancare sensibile
30. Proiecție financiară identică în toate interfețele
31. Gestionare integrală pentru Admin
32. Configurare structurală exclusiv Master
33. Permisiuni individuale prin VAMA
34. Istoric fără suprascriere și audit complet.

Funcționalități neselectate: niciuna.

### Clarificări — text original

Clarificări C04: A — La livrare; B — La fiecare livrare parțială; C — Transfer bancar și plată online.

Validez integral C04, toate cele 34 de funcționalități, clarificările A, B, C, repartizarea proporțională a avansului după numărul de pui livrați și regularizarea finală.

### Completări normative din baseline CP-GC08 (copiate din sursa existentă)

A: sold la livrare. B: decontarea fiecărei livrări parțiale, regularizare la ultima. C: transfer bancar și plată online (fără numerar). Avansul se repartizează proporțional cu numărul de pui livrați și se regularizează integral la final.

- Logică: valoare livrare = kg carcasă efectiv livrată × preț contractual/kg; credit avans cumulativ proporțional cu numărul de pui livrați raportat la cantitatea contractuală; diferența dintre ținta cumulativă și creditul anterior este creditul tranșei; ultimul decont regularizează întreg avansul și eventualul refund. Folosește bani în unități minore, rotunjire deterministă și tranzacții idempotente, suma creditelor nu depășește avansul verificat. Nu credita de două ori, nu muta rezerva la altă comandă. Dacă valoarea este mai mică decât avansul, diferența intră în regularizare conform procedurii aprobate; nu executa refund automat neautorizat. Rezerva rămâne temporară până la decontul final, sold zero. Costul efectiv al mortalității contează o dată, nu rezerva în sine.
- Exemplu sintetic 10 pui, 30 lei/kg, avans 450 lei (include rezerva): 8 pui/28 kg=840 lei, credit 360, sold 480; 2 pui/7 kg=210, credit 90, sold 120; total 1050, avans 450, solduri 600. Greutatea vie nu e facturată. Confirmarea încasării se face prin reconciliere bancară/procesator, nu prin click sau fotografie. Beneficiarul contractual este gospodăria; modelul mandatului și procesarea plăților/documentelor fiscale se validează profesional înainte de live.

## C05 — Livrare și recepție (44/44 aprobate)
 
**Confirmarea fondatorului — text original, ordinea păstrată:**

1. Identificator unic pentru fiecare livrare
2. Asocierea cu comanda contractuală C02
3. Asocierea cu gospodăria producătoare
4. Asocierea cu loturile și țarcurile sursă
5. Gestionarea livrărilor integrale și parțiale
6. Identificarea individuală a coletelor
7. Afișarea cantității și greutății reale expediate
8. Afișarea cantității rămase de livrat
9. Calendar și interval estimat de livrare
10. Identificarea curierului alocat
11. Integrarea sistemului cu trei coduri QR
12. Acces securizat al curierului prin browser și PIN
13. Prevenirea reutilizării neautorizate a confirmărilor QR
14. Confirmarea predării către curier
15. Fotografie obligatorie la ridicare
16. Înregistrarea orei și poziției la ridicare
17. Înregistrarea poziției GPS la fiecare livrare
18. Interogarea poziției curierului la cerere
19. Afișarea vechimii ultimei poziții GPS
20. Estimarea dinamică a orei de sosire
21. Notificarea clientului înainte de sosire
22. Protejarea adreselor celorlalți clienți
23. Înregistrarea temperaturii la ridicare și fiecare livrare
24. Alerte pentru neconformitatea temperaturii
25. Verificarea produselor la recepție
26. Fotografie obligatorie la recepție
27. Confirmarea recepției prin QR
28. Conectarea soldului aferent livrării la C04
29. Transfer bancar și plată online la livrare
30. Separarea recepției fizice de confirmarea financiară
31. Gestionarea absenței clientului
32. Gestionarea refuzului recepției
33. Gestionarea produselor lipsă sau deteriorate
34. Gestionarea întârzierilor și reprogramărilor
35. Trasabilitatea incidentelor logistice
36. Conectarea la modulul de reclamații C06
37. Conectarea la harta operațională G09
38. Protejarea datelor personale și a poziției în afara cursei active
39. Istoricul integral al livrărilor
40. Proiecție unică în toate interfețele
41. Gestionare integrală pentru Admin
42. Configurare structurală exclusiv Master
43. Permisiuni individuale prin VAMA
44. Audit și trasabilitate completă.

Funcționalități neselectate: niciuna.

### Clarificări — text original

Clarificări C05: A — Poziție la fiecare livrare și interogare la cerere; B — Fotografii obligatorii la ridicare și recepție; C — Temperatură înregistrată la ridicare și fiecare livrare.

Confirm și clarificările A, B, C.

### Completări normative din baseline CP-GC08 (copiate din sursa existentă)

A: GPS la fiecare livrare și interogare la cerere, plus ridicare; fără obligație GPS continuu. B: fotografii obligatorii de curier la ridicare și client la recepție. C: temperatură înregistrată la ridicare și la fiecare livrare, nu senzor conectat obligatoriu.

- Scanare inițială QR gospodar, acces curier web/PIN, verificare colet QR curier, QR client la predare; tokenuri distincte, legate de obiect/scop/rol, expirabile și protejate la replay; fiecare expediție parțială are ID și confirmări distincte. Fără chei sensibile în QR public. Foto, temperatură, poziție, ora și actor la fiecare stop. Interogare autorizată numai în cursa activă; răspuns nou sau ultima poziție marcată veche/indisponibilă, oră, acuratețe; nu pretinde urmărire live când browserul nu răspunde. ETA estimativ. Neconformitate temperatură/produse → incident, blocaj predare normală și evaluare veterinară după procedura aprobată. Nu se inventează praguri. Recepția fizică și plata reconciliată sunt stări independente; excepția foto/GPS se documentează și se escaladează, nu se falsifică.

## C06 — Asistență și reclamații (42/42 aprobate)
 
**Confirmarea fondatorului — text original, ordinea păstrată:**

1. Identificator unic și permanent pentru fiecare sesizare
2. Asocierea cu profilul client C01
3. Asocierea cu comanda contractuală C02
4. Asocierea cu lotul și țarcul sursă
5. Asocierea cu livrarea și coletul afectat
6. Asocierea cu plățile și documentele C04
7. Categorii și subcategorii configurabile
8. Clasificarea incidentelor după prioritate
9. Distribuirea automată către responsabil
10. Asistent contextual pentru client
11. Transfer către operator uman
12. Crearea sesizărilor direct din cartonașele sursă
13. Preluarea automată a informațiilor existente
14. Atașarea fotografiilor și documentelor
15. Comunicare între client și responsabil în cadrul sesizării
16. Separarea conversației publice de notele interne
17. Termene de răspuns și soluționare configurabile
18. Escaladarea automată a termenelor depășite
19. Notificarea clientului la modificarea stării
20. Vizualizarea progresului soluționării
21. Gestionarea incidentelor privind siguranța alimentară
22. Identificarea tuturor comenzilor potențial afectate
23. Conectarea cu responsabilul veterinar
24. Conectarea incidentelor cu harta operațională G09
25. Blocarea operațiunilor afectate conform procedurii aprobate
26. Gestionarea completării produselor lipsă
27. Gestionarea compensărilor și livrărilor decalate
28. Gestionarea solicitărilor de rambursare prin C04
29. Aprobarea soluțiilor financiare conform permisiunilor
30. Prevenirea compensărilor și rambursărilor duplicate
31. Confirmarea soluționării de către client
32. Posibilitatea contestării sau redeschiderii sesizării
33. Evaluarea satisfacției clientului
34. Integrarea evaluărilor în indicatorii G08
35. Analiza cauzelor și incidentelor recurente
36. Istoric complet fără suprascriere
37. Protejarea informațiilor private
38. Proiecție unică în toate interfețele
39. Gestionare integrală pentru Admin
40. Configurare structurală exclusiv Master
41. Permisiuni individuale prin VAMA
42. Audit și trasabilitate completă.

Funcționalități neselectate: niciuna.

### Clarificări — text original

Clarificări C06: A — Asistent AI și transfer către operator; B — Automată, în funcție de categorie și gospodărie; C — Evaluare după fiecare comandă și fiecare reclamație soluționată.

### Completări normative din baseline CP-GC08 (copiate din sursa existentă)

A: asistent AI contextual cu transfer către operator. B: distribuire automată după categorie și gospodărie. C: evaluare după fiecare comandă și fiecare reclamație soluționată.

- Sesizare→clasificare→responsabil→analiză→soluție propusă→confirmare/contestație→execuție autorizată→verificare/închidere. P1 critic (siguranță), P2 urgent, P3 normal, P4 informativ; SLA și escaladare configurabile. AI răspunde numai din surse autorizate, nu decide refund, nu prescrie tratamente, nu închide incident critic; trimite omul/veterinarul. Notele interne nu sunt expuse clientului. P1 identifică toate comenzile/coletele afectate și controlează blocajele, fără a aștepta confirmarea clientului pentru intervenția de siguranță.

## C07 — Notificări (38/38 aprobate)
 
**Confirmarea fondatorului — text original, ordinea păstrată:**

1. Identificator unic pentru fiecare notificare
2. Centralizarea automată a evenimentelor autorizate
3. Asocierea cu profilul client C01
4. Asocierea cu comanda sau cartonașul sursă
5. Acces direct la informația care a generat notificarea
6. Clasificarea notificărilor pe categorii
7. Clasificarea după prioritate
8. Separarea notificărilor informative de cele care necesită acțiune
9. Notificări privind siguranța alimentară
10. Notificări privind securitatea contului
11. Notificări privind evoluția producției
12. Notificări privind mortalitatea și compensările
13. Notificări financiare și contractuale
14. Notificări privind livrarea
15. Notificări privind soluționarea reclamațiilor
16. Notificări privind loturile viitoare
17. Recomandări bazate pe istoricul clientului
18. Gestionarea preferințelor de notificare
19. Separarea comunicărilor esențiale de cele comerciale
20. Gestionarea consimțământului pentru comunicări comerciale
21. Configurație individuală a canalelor de comunicare
22. Rezumat periodic al evenimentelor
23. Programarea notificărilor
24. Prevenirea notificărilor duplicate
25. Evidența notificărilor citite și necitite
26. Marcarea individuală sau colectivă drept citite
27. Monitorizarea expedierii și confirmărilor disponibile
28. Gestionarea erorilor și reîncercarea transmiterii
29. Escaladarea comunicărilor critice nerecepționate conform procedurii
30. Șabloane centralizate în română și engleză
31. Protejarea datelor private în notificările externe
32. Verificarea permisiunilor inclusiv la deschiderea notificării
33. Istoricul integral al comunicărilor
34. Proiecție unică în toate interfețele
35. Gestionare integrală pentru Admin
36. Configurare structurală exclusiv Master
37. Permisiuni individuale prin VAMA
38. Audit și trasabilitate completă.

Funcționalități neselectate: niciuna.

### Clarificări — text original

Confirm C07: A — În platformă, push, e-mail și SMS pentru evenimente importante; B — Rezumat săptămânal și notificări importante imediate; C — Notificare înainte și la deschiderea precomenzilor.

### Completări normative din baseline CP-GC08 (copiate din sursa existentă)

A: platformă, push, e-mail; SMS pentru evenimente importante. B: rezumat săptămânal producție și notificări importante imediate. C: notificare înainte de deschidere și la deschiderea precomenzilor, pentru clienți care au optat; fără comandă/rezervare automată.

- Eveniment canonic + outbox, cheie de deduplicare pe eveniment/destinatar/canal/șablon, retry limitat și stare reală de transmitere (expediat nu înseamnă citit). Rezumatul nu amână alerte importante; consent revocat oprește marketingul, verificat și la expediere. Mesajele externe minimaliste, link autentificat cu revalidare VAMA; nu include coordonate, date bancare ori secrete. Momentul exact al preanunțului și canalele/temeiurile esențiale configurate și validate juridic.

## C08 — Setări, securitate și preferințe (38/38 aprobate)

Confirmare originală a fondatorului: „Validez integral C08 cu toate cele 38 de funcționalități și clarificările A, B, C.”

Clarificări C08: A — Autentificare la fiecare sesiune; B — Interfață mobilă și desktop; C — Solicitare de dezactivare cu verificarea obligațiilor active.

**Inventarul de 38 de puncte copiat în ordinea și cu formularea existente în baseline CP-GC08.** Formularea inițială completă a fiecărui punct din conversație nu este recuperată, deci aceasta este copia registrului consolidat, nu o pretinsă transcriere literală a listei inițiale.

1. C01 profil unic
2. fără duplicare
3. date personale
4. telefon/e-mail
5. verificare schimbări contact
6. adrese multiple
7. verificare eligibilitate
8. adresă preferată
9. istoric contracte/comenzi păstrat
10. gospodării favorite
11. sezon preferat
12. cantitate preferată
13. recomandări fără comandă automată
14. C07 preferințe
15. consimțăminte
16. RO/EN
17. temă deschisă/închisă
18. sincronizare preferințe
19. autentificare la fiecare sesiune
20. sesiuni active
21. evidență dispozitive fără exceptare
22. revocare individuală
23. recuperare securizată
24. reverificare acțiuni sensibile
25. alerte securitate
26. istoric relevant
27. condiții/versionare
28. export date
29. rectificare date
30. solicitare dezactivare/ștergere
31. verificare obligații active
32. păstrare conform retenției aprobate
33. C06
34. proiecție unică
35. Admin operațional
36. Master structural
37. VAMA individual
38. audit.

Funcționalități neselectate: niciuna.

### Completări normative din baseline CP-GC08 (copiate integral)

A: autentificare la fiecare sesiune, nu la fiecare cartonaș; fără exceptare prin dispozitiv autorizat. B: mobil și desktop. C: solicitare de dezactivare direct din cont cu verificare obligații active.

- C08 este proiecție/acțiuni asupra C01, C07 și autentificării, nu profil separat. Cheia comenzii rămâne acces limitat unei singure comenzi; profilul complet necesită identitate verificată (OTP conform C01), sesiune nouă necesită autentificare; nu folosi remember-me care ocolește. Durata/timeout/reautentificarea configurabile, expirare și revocare server-side. Schimbare contact prin verificare, adrese versionate; schimbarea adresei reevaluează 80 km înainte de rutare; contractele existente nu se suprascriu. Cererea de închidere nu șterge automat obligații/acte; procesează distinct acces, export, rectificare, retenție și drepturile clientului conform procedurii juridice validate.
