# PUII MEI — D05 User Manuals

Versiune 0.1 | 30.11.2026 | Specificație de lucru. Funcțiile live, rutele și controalele trebuie confirmate prin dovezi as-built. Nu constituie autorizare de lansare.

## Profil: Manager_local
### Înainte de utilizare
Confirmă mediul și identitatea, rolul atribuit și domeniul. În DEMO folosește doar date fictive. În caz de acces lipsă contactează administratorul, nu folosi contul altcuiva.

## M03 Manager local — propunere structură
Mobile Remote prioritar, desktop pentru analiză; acces doar la teritoriul și gospodăriile atribuite. Același cont și aceleași date ICA, proiecții VAMA distincte. Pagini propuse: ML01 Astăzi/Home, ML02 Gospodării și onboarding, ML03 Loturi, ML04 Comenzi, ML05 Aprovizionare, ML06 Procesare și cântărire, ML07 Livrări, ML08 Sarcini/asistenți, ML09 Financiar și remunerație, ML10 Documente/calitate, ML11 Rapoarte și setări.
### ML01 Astăzi — aprobat funcțional
Mobile-first: carduri sarcini prioritare cu termen, gospodărie/lot, acțiune și buton Făcut; hartă locală compactă; indicatori gospodării active/în onboarding, loturi, kg estimate/livrate, sacrificări/preluări azi, raportări incomplete, alerte. Acțiuni rapide: înregistrează gospodărie în teren, deschide fișa, adaugă document/fotografie, atribuie sarcină, confirmă verificare autorizată, planifică lot, consultă traseu. Interogare date detaliate la cerere cu verificarea automată a permisiunilor pe server; fără descărcarea întregului dashboard. Desktop: aceeași zonă cu analiză extinsă. Sarcinile necesită dovezi/confirmări când sunt obligatorii; butonul Făcut nu ocolește validarea. Offline doar dacă aprobat și testat, sincronizare cu stare vizibilă și conflicte gestionate.
Butoane rapide aprobate: gospodărie, fotografie, document, hartă, verificare, sarcină, interogare; carduri cu localizare, prioritate, termen, Deschide și Făcut.
### ML02 Gospodării și integrare — aprobat funcțional
Mobile-first: listă și hartă gospodării din teritoriu, filtre status și căutare; buton Înregistrează gospodărie. Formular etapizat în teren: identificare/contact, adresă și coordonate confirmate, acord/mandat și documente necesare, fotografii, capacitate propusă și verificată, infrastructură existentă, necesar investiție și observații. Salvează ciornă, încarcă documente, trimite spre verificare, programează vizită, completează checklist și deviz, urmărește investiția și stadiul activării. Statusuri conform A03; verificarea fizică și investiția finalizată sunt condiții înainte de comenzi, alături de autorizările aplicabile. Managerul nu poate ocoli aprobarea comercială. Fișă gospodărie cu loturi, sarcini și documente autorizate; desktop pentru comparare și planificare. Date sensibile private, audit, validări server-side și prevenire duplicate; actor final aprobare de stabilit.
Aprobat: formular în opt etape (identificare, GPS, documente, infrastructură, capacitate, fotografii, investiție, verificare); fișa activă include comenzi, jurnale, aprovizionare, sarcini, documente, sacrificări și livrări.
### ML03 Loturi — aprobat funcțional
Mobile Remote: carduri loturi pe gospodărie, filtre vară/iarnă și status, progres și zile rămase; fișă cu cod, țarc, efectiv inițial/actual, jurnal, raportări lipsă, kg estimate, comenzi alocate, disponibilitate, necesar aprovizionare, calendar și alerte. Managerul planifică și deschide lotul pentru gospodărie activată, gospodarul confirmă recepția și raportează zilnic; managerul verifică, solicită completări, atribuie sarcini și coordonează calendarul operațional. Acțiuni: planifică lot, deschide lot, consultă jurnal, solicită raport, verifică evidențe, consultă comenzi, programează operațiuni autorizate. Nu modifică măsurători originale fără corecție auditată; acces pe teritoriu, validare server-side, desktop pentru comparații și calendar extins. Estimări distincte de valori reale.
Aprobat: progres verde–roșu și zile rămase, AI Production semnalează abateri, managerul nu completează în mod obișnuit jurnalul în locul gospodarului.
### ML04 Comenzi — aprobat prin mandatul fondatorului
Mobil: carduri comenzi pe gospodărie/lot, filtre după termen și status, hartă destinații autorizate. Date: număr comandă, tip produs, bucăți, kg estimate/măsurate/livrate, lot, termen, status plată și pregătire, excepții. Acțiuni: consultă, verifică alocare, propune realocare, contactează prin canal autorizat, semnalează deficit, confirmă pregătire. Nu modifică prețul/contractul sau plățile fără competență; fără suprarezervare. Desktop: tabel și calendar consolidat.
### ML05 Aprovizionare — aprobat prin mandatul fondatorului
Mobil: necesar pe gospodărie/lot și articol; status solicitare, stoc, rezervare, recepție, cantitate, unitate, termen, cost disponibil și dovezi. Acțiuni: centralizează necesar, trimite solicitare M09, coordonează distribuție, verifică recepția confirmată de gospodar, semnalează diferențe. Achizițiile rămân la aprovizionare/actor autorizat; fără duplicare cost/stoc. Desktop: calendar și comparație necesar.
### ML06 Sacrificare și cântărire — aprobat prin mandatul fondatorului
Mobil: calendar operațional pe gospodării, loturi, responsabil și asistenți; checklist de autorizare și pregătire, efectiv planificat/real, greutăți individuale și totale, kg carcasă comercializabilă, comenzi, ambalare, costuri, dovezi, status predare. Manager coordonează, gospodar execută și înregistrează, asistenții sprijină; verificări autorizate obligatorii. Acțiuni: planifică, atribuie asistent, verifică măsurători, semnalează discrepanțe, confirmă pregătirea/predarea în limitele rolului. La cântărire sistemul calculează costuri reale/kg; la livrare decontări, fără plăți neaprobate. Fără centru de procesare. Desktop: planificare consolidată.
### ML07 Livrări — aprobat prin mandatul fondatorului
Mobil: listă preluări azi, hartă locală cu trasee, comenzi pregătite, kg/colete, gospodărie, curier, fereastră de livrare, status și confirmări. Acțiuni: coordonează preluare, propune grupare/alocare curier, notifică, replanifică conform permisiunii, semnalează incident, consultă dovada livrării. Curierul confirmă livrarea; manager verifică excepții, condiții de transport și cantități. Flux direct gospodărie–client, fără centru intermediar. Desktop: calendar și analiză cost/kg.
### ML08 Sarcini și asistenți — aprobat prin mandatul fondatorului
Mobil: inbox prioritizat, sarcini pe gospodărie/lot, responsabil, termen, locație, status, dovezi și istoric. Acțiuni: creează/atribuie, replanifică, solicită completare, confirmă Făcut cu dovezi obligatorii, escaladează, coordonează asistenți la volum mare. Asistenții au conturi și mufe proprii, acces limitat sarcinii. Desktop: Kanban/calendar și capacitate. Remunerația asistenților lei/kg rămâne de stabilit; sarcinile nu generează automat plată fără verificare.
### ML09 Financiar și remunerații — aprobat prin mandatul fondatorului
Mobil: kg efectiv livrate în aria atribuită, tarif 1 leu/kg contractual, venit estimat/calculat/plătit, diferențe, perioade și decontări; situația operațională a gospodăriilor numai în limite autorizate. Acțiuni: consultă detalii sursă, filtrează, semnalează diferență, solicită reconciliere, descarcă propriul raport. Desktop: grafice, comparații și export. Nu schimbă tarife/conturi sau inițiază plăți neautorizate; previne dublarea la reasignare.
### ML10 Documente și calitate — aprobat prin mandatul fondatorului
Mobil: documente pe gospodărie/lot, expirări, checklisturi, inspecții și neconformități, dovezi foto, responsabil și termen. Acțiuni: încarcă, consultă, completează verificări interne autorizate, solicită completare/remediere, programează reverificare, escaladează către inspector/medic veterinar. Nu validează în locul specialistului și nu ridică restricții automat. Desktop: registru și calendar. Document unic, permisiuni VAMA, audit.
### ML11 Rapoarte și setări — aprobat prin mandatul fondatorului
Mobil: rapoarte rapide la cerere, filtre perioadă/gospodărie/lot/tip, preferințe notificări, profil și status sincronizare. Desktop: raportare comparativă producție, comercial, operațional, calitate, remunerații; export autorizat. Acțiuni: interoghează ICA cu autorizare automată server-side, salvează preseturi, exportă, solicită suport, configurează notificări, consultă jurnal propriu. Fără acces la setări globale, secrete sau date în afara teritoriului; nu descarcă întreg dashboardul mobil. 


### As-built — 30.11.2026
Ce poate face azi managerul local (doar în comuna lui, verificat pe server):
- **Cereri în teritoriu** (`/cont/manager/cereri`): vizita de evaluare pentru cererile noi de gospodărie, recomand / nu recomand, cu constatarea. Adminul aprobă.
- **Fișa gospodăriei** (`/cont/manager/gospodarii/<slug>`): măsurătoarea suprafeței în teren (adminul o confirmă) și pașii modernizării: „Pornește implementarea” (după 100% finanțat) și „Lucrări gata: cer activarea” (adminul activează).
- Toate acțiunile sunt auditate și apar în MASTER → Proveniență. Circuitul complet: D03 `CIRCUIT_PILOT.md`.

### Încheiere și suport
Verifică starea salvării, raportează diferențele cu ID și dată (fără secrete), deconectează la terminare pe dispozitive comune. Capturi as-built, rute și procedură de recuperare: restante.


### Îngrijirea de azi pe țarc
Din **Astăzi în teritoriu**, deschide gospodăria. Rezumatul arată totalul lucrărilor confirmate; în fișa gospodăriei
vezi, pe fiecare lot, care țarc are lucrarea sezonieră **Făcut** sau **În așteptare**. Confirmarea vine din jurnalul
Gospodarului; nu confirmă automat celelalte țarcuri.

## Actualizare CP-GC01 — 08.12.2026
La înrolare măsoară cu Emlid RX, exportă DXF, verifică suprafață/coordonate și generează anexă; planifică 14 poziții în circuit închis, verifică jurnal, incidente, capacitate, GPS curieri atribuiți.

[Manual operațional țintă](../D03_Operational_Manual/CP-GC01-MANUAL.md). Nu presupune că funcțiile sunt deja live.

### Planul măsurat (DXF), 09.12.2026
În pagina gospodăriei, „Planul măsurat (DXF)”: încarci exportul din programul de măsurare, în Stereo70, cu parcela pe
stratul PARCELA și țarcurile pe TARC (doar segmente drepte). Dacă fișierul are o problemă, primești motivul (de exemplu,
un țarc în afara parcelei). Versiunea validă rămâne „propusă” până o aprobă adminul.

### Rotația pe 14 amplasamente (09.12.2026)
La gospodăriile din teritoriu vezi, pe țarc, dacă mutarea zilei a fost confirmată (cu poză). Poziția confirmată e
declarativă (nu e măsurătoare GPS); circuitul se stabilește pe planul măsurat la înrolare.

### Echipamente și incidente (09.12.2026)
În pagina gospodăriei, „Echipamente și incidente”: adaugi echipamentele în inventar (cele critice sunt marcate),
raportezi probleme constatate și duci incidentul prin pași (evaluat, soluție temporară, reparație, verificare funcțională,
cu notă). Închiderea și reactivarea capacității le face adminul.

## Actualizare CP-GC08 — 09.12.2026
DXF și rotație numerică 14→1 pe teren, fără cerc geometric; manager coordonează sesizări, alocări, compensări și GPS la cerere.
[Baseline integral](../../architecture/CHECKPOINT-G01-G09-C01-C08-2026-12-09.md) · [Manual](../D03_Operational_Manual/CP-GC08-MANUAL.md) · [Mandat Claude](../../architecture/CLAUDE-MANDAT-G01-G09-C01-C08-2026-12-09.md). Aprobarea funcțională nu este dovadă de implementare/testare/lansare. Fără merge sau deploy.

### Traseul țarcurilor (09.12.2026)
Pe pagina gospodăriei, „Traseul țarcurilor” arată:
- planul aprobat, cu cele 14 poziții simulate în zona fiecărui țarc și poziția de azi;
- câte mutări s-au confirmat din 14;
- traseul confirmat;
- câte mutări lipsesc față de calendar.

Țarcul trece pe poziția următoare la fiecare mutare confirmată de gospodar. Verifică în teren că traseul corespunde
celui proiectat, din ziua 1 până se închide circuitul (14 mutări), apoi apasă „Traseu verificat în teren”. Zona se
marchează în teren, pentru ghidaj.

## Sarcinile mele (13.12.2026)
- În „Sarcinile mele” (`/cont/manager/sarcini`) găsești sarcinile primite de la companie, cu termen și prioritate.
- Le poți începe, bloca sau finaliza:
  - **Blochează:** scrii ce te oprește.
  - **Finalizează:** dacă sarcina cere verificare, adminul o acceptă sau ți-o întoarce cu motivul.
- Sarcinile restante apar marcate „escaladată”.

## Sarcini automate (13.12.2026)
- Când o gospodărie din comuna dumneavoastră are o mutare lipsă pe pășune sau nu a pus poza săptămânii, primiți automat o sarcină.
- Sunați gospodarul sau verificați în teren. Sarcina se închide singură când jurnalul e completat.

## Incidente raportate din teren (13.12.2026)
- În fișa gospodăriei (Gospodării › gospodăria), la „Incidente în gospodărie”, raportați ce constatați la vizită:
  - mortalitate neobișnuită;
  - semne de boală;
  - probleme cu furajele sau apa;
  - biosecuritate.
- Alegeți categoria, gravitatea și, dacă e cazul, lotul și țarcul.
- Incidentul intră în registrul companiei, cu număr. Gospodarul e anunțat și îl vede la „Incidente”.
- La suspiciune de boală, livrările și pornirea țarcurilor se opresc preventiv până la verificarea medicului veterinar.
- Puteți raporta doar pentru gospodăriile din comunele dumneavoastră. Analiza, măsurile și închiderea rămân la Admin.

## Traseul țarcului și zilele la interior (13.12.2026)
- În fișa gospodăriei, la traseul fiecărui țarc, vezi și câte zile a rămas la interior din cauza vremii. Ele nu se
  socotesc mutări lipsă.

## Spațiul pentru furaje (14.12.2026)
În fișa gospodăriei (Gospodăriile mele › gospodăria), secțiunea „Spațiul pentru furaje, verificat în teren”, vezi:
- capacitatea declarată de gospodar;
- capacitatea verificată (cine și când);
- necesarul integral de furaje al lotului curent (cu fereastra de sacrificare).

La vizită scrii capacitatea pe care ai constatat-o și apeși „Confirmă verificarea”. Poate fi mai mică decât cea declarată. La pornirea țarcurilor contează doar capacitatea verificată. Gospodarul primește o notificare, iar acțiunea intră în audit (`manager.furaje.verifyStorage`). Doar gospodăriile din teritoriul tău.

## Sacrificare și livrare (14.12.2026)
Meniul „Sacrificare și livrare” (`/cont/manager/sacrificare`; ML09 / MZ09) arată loturile din teritoriu care intră în fereastra de sacrificare în următoarele 21 de zile, sunt în ea sau au depășit-o. Fereastra vine din setarea MASTER (zilele după ziua 60).
- **Calendar**: loturile grupate pe prima zi a ferestrei. Ziua cu 3+ gospodării sau 600+ pui e marcată „aglomerată”: verifici programarea la abator și transportul.
- **Pe fiecare lot**:
  - puii porniți, pierderile notate în jurnal și puii vii estimați;
  - puii comandați, deficitul sau disponibilul și kilogramele estimate (carcasă medie).
- **Verificări premergătoare**:
  - fără restricție sanitară pe livrare (pe gospodărie sau pe lot);
  - documentele gospodăriei în termen;
  - fără incident critic deschis;
  - efectivul acoperă comenzile;
  - avansul primit pe toate comenzile;
  - etichetele generate (cerute doar din fereastră).
- **Coletele**: etichetate, predate din gospodărie, încărcate, livrate și incidentele de livrare deschise.
- Managerul zonal vede loturile grupate pe comune.

Pagina doar arată și semnalează. Sacrificarea se face la abatorul autorizat, iar decizia rămâne la gospodar. Loturile livrate complet dispar din listă.
