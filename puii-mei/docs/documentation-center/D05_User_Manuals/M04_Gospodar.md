# PUII MEI — D05 User Manuals

Versiune 0.1 | 30.11.2026 | Specificație de lucru. Funcțiile live, rutele și controalele trebuie confirmate prin dovezi as-built. Nu constituie autorizare de lansare.

## Profil: Gospodar
### Înainte de utilizare
Confirmă mediul și identitatea, rolul atribuit și domeniul. În DEMO folosește doar date fictive. În caz de acces lipsă contactează administratorul, nu folosi contul altcuiva.

## M04 Gospodar — aprobat prin mandatul explicit al fondatorului
Mobile Remote prioritar, desktop opțional pentru analiză. Contul gospodăriei este integrat de managerul local, nu autoactivat comercial. Acces limitat propriei gospodării și atribuțiilor; datele ICA sunt unice, mufe VAMA pe pagină. Butoane mari, limbaj simplu, stare sincronizare vizibilă; interogări detaliate la cerere. 
### G01 Astăzi/Home
Carduri cu sarcini zilnice, loturi, zi de creștere, notificări, următoarea aprovizionare și operațiuni programate. Butoane rapide: jurnal, fotografie, recepție, incident, sarcină Făcut, interogare și contact manager. Confirmarea cere date/dovezi obligatorii; fără completare fictivă.
### G02 Gospodăria mea
Fișă cu date proprii, infrastructură, cuști/țarcuri, capacitate confirmată, echipamente și status activare. Consultă documente, solicită modificări sau extindere, raportează defecte; nu modifică unilateral capacitatea autorizată. Desktop: inventar și istoric. 
### G03 Loturi
Carduri loturi cu cod, tip vară/iarnă, efectiv inițial/actual, zi, progres, zile rămase, comenzi agregate și calendar. Confirmă recepția puilor, deschide jurnalul aferent, consultă sarcini, semnalează discrepanțe; managerul planifică/deschide lotul. Date reale distincte de estimări.
### G04 Jurnal zilnic
Formular simplu pe lot: dată, efectiv, consumuri, greutăți măsurate dacă disponibile, observații, fotografii, incidente și confirmarea activităților specifice vară/iarnă (mutare țarc pe iarbă nouă sau schimbare așternut). Salvează ciornă, trimite raport, solicită corecție auditată, notifică managerul; nu înregistrează date în numele altuia. Checklisturi configurabile și validate de personal autorizat.
### G05 Aprovizionare și stocuri
Necesar, solicitări, articole, unități, cantități, stocuri, recepții, consumuri și documente proprii. Cere aprovizionare, confirmă cantitate recepționată, raportează diferențe, consultă istoric; achizițiile și distribuția sunt coordonate de M09/manager. CAPEX/OPEX distincte; fără dublare cost.
### G06 Comenzi
Comenzi alocate loturilor proprii, cantitate, tip produs, kg estimate/reale, termen, status pregătire și livrare; date client minimizate la necesarul operațional. Consultă, semnalează diferențe, confirmă pregătire; nu realocă sau modifică unilateral contractul/prețul. Desktop: calendar și tabel.
### G07 Sacrificare și cântărire
Calendar, lot, sarcini, asistenți, verificări obligatorii și documente autorizate. Înregistrează efectivul procesat, cântăriri individuale și total kg carcasă comercializabilă, ambalare și pregătirea comenzilor; manager coordonează/verifică. Costuri reale pe categorie convertite la cântărire în lei/kg, decontare după livrare. Acțiuni: completează măsurători, atașează dovezi, solicită corecție, confirmă pregătire; fără centru intermediar și fără finalizare când lipsesc condițiile obligatorii.
### G08 Predare și livrări
Listă comenzi pregătite, curier, interval, colete, kg și status; confirmă predarea din gospodărie, consultă dovada livrării, semnalează diferențe sau întârzieri. Curierul confirmă livrarea efectivă, fără dublă decontare; condițiile de transport aplicabile verificate.
### G09 Financiar și investiții
Mobil: venit estimat/realizat, cheltuieli, cost/kg, remunerații, avansuri/sold, capital și plan 3–10 lei/kg ales contractual, principal și beneficiu investitor distincte, rambursări și disponibil. Desktop: rapoarte, flux numerar, comparații loturi și simulări proprii. Consultă documente, înregistrează cheltuieli autorizate cu dovezi, solicită reconciliere, exportă. Companie 3 și manager 1 leu/kg livrat; alte tarife de stabilit; sold plafonat, profit distinct de cash flow; nu inițiază plăți neautorizate.
### G10 Documente, calitate și comunicare
Documente proprii, status/expirări, verificări, măsuri corective, mesaje interne și sarcini. Încarcă, consultă, răspunde, solicită suport/reverificare, atașează dovezi; nu validează în locul specialistului. Documente private implicit; vizibilitate publică doar aprobată. 
### G11 Rapoarte și setări
Interogări rapide VAMA, rapoarte pe lot/perioadă/tip, preferințe notificări, profil, sincronizare și suport. Desktop: istoric, comparații, costuri/kg, randament, export autorizat. Date lipsă marcate, fără acces global sau la alte gospodării. Offline doar dacă testat și aprobat; conflicte și erori vizibile.


### Încheiere și suport
Verifică starea salvării, raportează diferențele cu ID și dată (fără secrete), deconectează la terminare pe dispozitive comune. Capturi as-built, rute și procedură de recuperare: restante.


### Triple QR — predarea coletului (as-built, 30.11.2026)
Eticheta are 3 coduri: GOSPODAR, CURIER, CLIENT. La predare scanezi QR-ul „Gospodar” (deschide `/cont/gospodar/colet/…`,
cu contul tău), fotografiezi coletul închis și confirmi. Dacă eticheta se regenerează, codul vechi nu mai merge.

### Îngrijirea pe sezon și pe țarc
În **Azi → Îngrijirea de azi**, deschide jurnalul din dreptul țarcului. Vara, butonul **Am mutat țarcul** apare după
ce acel țarc ajunge la ziua 21. Iarna, din ziua pornirii țarcului, folosește **Am schimbat așternutul**; nu se
cere GPS pentru această operațiune. Jurnalul afișează confirmarea și ora notării. Fiecare țarc se confirmă separat.
Confirmarea unei lucrări nu trimite un raport zilnic complet.

## Actualizare CP-GC01 — 08.12.2026
Vara confirmă mutarea zilnică pe poziția afișată în circuitul de 14, cu fotografie și oră, fără GPS zilnic; iarna așternut zilnic. Raportează pierderi/defecțiuni și cere rectificare fără ștergere. Checklist repopulare.

[Manual operațional țintă](../D03_Operational_Manual/CP-GC01-MANUAL.md). Nu presupune că funcțiile sunt deja live.

### Mutarea țarcului pe circuitul de 14 (09.12.2026, CP-GC01 G05)
Vara, jurnalul arată pentru fiecare țarc **amplasamentul zilei** din circuitul de 14 (ziua 1 → 1, … ziua 14 → 14, ziua 15
→ din nou 1). Muți țarcul acolo, faci o poză și apeși **Am mutat țarcul pe poziția N**. Nu se cere GPS: poziția notată e
cea planificată, iar poza și ora sunt dovada.

### Echipamente și probleme (09.12.2026)
Din pagina principală, cartonașul „Echipamente” → „raportează”: alegi echipamentul, gravitatea și descrii ce s-a întâmplat. O problemă critică
oprește temporar vânzarea locurilor libere ale lotului deschis (comenzile deja confirmate rămân); managerul local o
evaluează, iar adminul o închide după verificare.

## Actualizare CP-GC08 — 09.12.2026
Confirmă mutare foto/oră, declarativ fără GNSS zilnic; ridicare foto curier, GPS și temperatură; jurnal G05 unic.
[Baseline integral](../../architecture/CHECKPOINT-G01-G09-C01-C08-2026-12-09.md) · [Manual](../D03_Operational_Manual/CP-GC08-MANUAL.md) · [Mandat Claude](../../architecture/CLAUDE-MANDAT-G01-G09-C01-C08-2026-12-09.md). Aprobarea funcțională nu este dovadă de implementare/testare/lansare. Fără merge sau deploy.

### Mutarea țarcului pe traseu (09.12.2026)
Când notezi „Am mutat țarcul”, țarcul trece pe poziția următoare din traseul de 14 (prima mutare: poziția 2; după 14
urmează 1). Pe fiecare țarc se notează o singură mutare pe zi. O zi fără mutare nu sare peste nicio poziție.

### Furaje pe țarc (11.12.2026)
Din pagina principală, la „Loturi”, deschizi „Furaje pe țarc”.
- **Spațiul de depozitare:** declari câte kg de furaj poți ține. Managerul sau Adminul îl verifică în teren.
- **Necesarul:** vezi câte kg de furaj trebuie aduse pe fiecare țarc, pentru tot ciclul, pe faze (starter, creștere,
  finisare). Cantitatea e exactă: puii confirmați × necesarul pe pui, fără rezervă în plus (de exemplu, 40 de pui ×
  7,5 kg = 300 kg).
- **Recepția:** la fiecare livrare de furaje notezi țarcul, faza, kg, lotul de furaj (de pe sac sau aviz) și
  furnizorul.
- **Consumul și pierderile** le notezi separat.

După ce schema de furaje e aprobată, un țarc pornește doar dacă furajele lui au fost recepționate integral și
spațiul de depozitare e verificat.

## Facturile de onorariu ECORATE (13.12.2026)
- ECORATE vă facturează serviciile de consultanță și administrare, pe bază de contract și mandat.
- Facturile emise sunt la „Facturile de onorariu ECORATE” (`/cont/gospodar/onorarii`). Le găsiți și în pagina
  principală, la „Administrează loturile”.
- Plătiți din contul gospodăriei, în contul ECORATE de pe factură.
- Banii clienților și ai producției rămân în contul gospodăriei.

## Sarcinile mele (13.12.2026)
- În „De făcut azi” și la „Sarcini” (`/cont/gospodar/sarcini`), pe pagina principală, găsiți sarcinile primite de la companie pentru gospodăria
  dumneavoastră, de exemplu un document de încărcat.
- Le începeți sau le finalizați. Dacă ceva vă oprește, apăsați „Blochează” și scrieți motivul.

## Incidente (13.12.2026)
- La „Incident”, pe pagina principală (`/cont/gospodar/incidente`), raportați ce s-a întâmplat: mortalitate
  neobișnuită, semne de boală, probleme cu furajele, apa sau echipamentele.
- La **suspiciune de boală**, platforma oprește preventiv, pe lot (sau pe gospodărie), livrările, pornirea țarcurilor și
  precomenzile noi, până când medicul veterinar verifică. Restricția apare sus în „De făcut azi”.
- Restricția o ridică doar compania, cu actul medicului veterinar.
- Măsurile cerute de companie vă vin ca sarcini, la „Sarcini”.

## Comenzile de aprovizionare (13.12.2026)
- La „Furaje”, sus, găsiți comenzile pregătite de companie pentru gospodărie. Apar și în „De făcut azi”.
- **Aprobați** comanda: gospodăria e cumpărătorul. Furnizorul vă facturează dumneavoastră, iar plata o faceți din
  contul gospodăriei, direct furnizorului.
- La sosire, **recepționați pe comandă**: alegeți linia, cantitatea, țarcul (la furaje) și lotul furnizorului de pe sac
  sau aviz. Furajul intră direct în stocul țarcului. Nu puteți recepționa mai mult decât s-a comandat; ce e în plus
  sau stricat scrieți la „Neconformitate”.
- După plată, notați data și ordinul de plată.
- La „Consum sau pierdere”, pentru o pierdere alegeți și motivul (deteriorat, expirat, vărsat, rozătoare).

## Sarcini automate (13.12.2026)
- Când un document al gospodăriei expiră în cel mult 30 de zile, sau a expirat deja, primiți în „Sarcini” sarcina „Reînnoiește documentul”.
- Încărcați documentul nou la Documente. Sarcina se închide singură, nu trebuie să o marcați voi.

## Pui, așternut și materiale (13.12.2026)
- În pagina Furaje, secțiunea „Pui, așternut și materiale” arată stocul gospodăriei: cât a intrat, cât s-a folosit, cât s-a pierdut și cât a rămas.
- Stocul crește singur la recepția comenzii de aprovizionare, cu numărul comenzii și lotul furnizorului.
- Când folosiți ceva (de exemplu așternutul schimbat) sau se pierde (pui morți la sosire, materiale ude), notați cantitatea. La o pierdere alegeți și motivul.
- Nu puteți scoate mai mult decât e în stoc.
- La pornirea țarcului, puii așezați ies **automat** din stoc, dacă stocul îi acoperă în întregime. Dacă puii au venit altfel decât prin comandă, nu se scade nimic.

## Rotația țarcului afară și vremea (13.12.2026)
- Rotația pe cele 14 amplasamente e doar pentru țarcul de afară, după ziua 21. Prima zi afară = amplasamentul 1.
- Dacă vremea nu permite, în Jurnal › țarcul apeși „Rămâne la interior azi (vremea)”. Ziua ține locul mutării: nu apare
  ca restanță, iar circuitul nu avansează (a doua zi continui de pe același amplasament).
- Pentru o zi se notează fie mutarea, fie rămânerea la interior.

## Fereastra de sacrificare în necesarul de furaje (14.12.2026)
- Necesarul fiecărui țarc include și furajul pentru fereastra de sacrificare (zilele 61–65, 1,15 kg / pui), ca fază separată la recepție. Cu 40 de pui, necesarul e 346 kg.
- Avansul pe care îl primești de la client acoperă exact acest necesar, la prețurile tale.
