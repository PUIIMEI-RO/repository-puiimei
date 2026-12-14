# PUII MEI — D05 User Manuals

Versiune 0.1 | 30.11.2026 | Specificație de lucru. Funcțiile live, rutele și controalele trebuie confirmate prin dovezi as-built. Nu constituie autorizare de lansare.

## Profil: Administrator
### Înainte de utilizare
Confirmă mediul și identitatea, rolul atribuit și domeniul. În DEMO folosește doar date fictive. În caz de acces lipsă contactează administratorul, nu folosi contul altcuiva.

## M02 — Index pagini admin (propunere de lucru)
A01 Home; A02 Producție; A03 Gospodării; A04 Loturi; A05 Comenzi; A06 Clienți; A07 Financiar; A08 Investiții; A09 Aprovizionare; A10 Procesare (în gospodărie); A11 Logistică; A12 Manageri; A13 Resurse umane; A14 Calitate; A15 Documente; A16 Analiză; A17 Simulator; A18 Agenți AI; A19 VAMA; A20 Setări și diagnostic.


### Încheiere și suport
Verifică starea salvării, raportează diferențele cu ID și dată (fără secrete), deconectează la terminare pe dispozitive comune. Capturi as-built, rute și procedură de recuperare: restante.


### Pașaportul comenzii (as-built, 30.11.2026)
Admin › Comenzi › o comandă: cronologia completă (aceeași ca la client) și starea Triple QR + Dual Photo, cu excepțiile.

## Actualizare CP-GC01 — 08.12.2026
Gestionează întregul business, inclusiv comenzile proprii, dar nu configurează reguli, roluri sau componente noi. Acces la harta curierilor activi și audit.

[Manual operațional țintă](../D03_Operational_Manual/CP-GC01-MANUAL.md). Nu presupune că funcțiile sunt deja live.

### Ce nu face administratorul obișnuit (08.12.2026, GC-01)
Nu deschide consola MASTER, nu creează alți administratori și nu gestionează conturile lor, nu pornește DEMO și nu
șterge datele de test. Acestea sunt ale MASTER (fondatorul sau conturile din `MASTER_USERS`).

### Regula de 80 km (GEO-80, 08.12.2026)
Comenzile cu livrare intră doar în loturile gospodăriilor aflate la cel mult 80 km în linie dreaptă de pinul clientului.
Dacă o comandă nu se alocă, detaliile ei arată motivul („peste limită” cu distanța sau „nedeterminat”: gospodăria ori
clientul fără coordonate). Alocarea manuală respectă aceeași regulă. Ridicarea din gospodărie nu e afectată.
Gospodăriile fără coordonate nu primesc comenzi cu livrare: completează-le înainte de pilot.

### Planul măsurat (DXF), 09.12.2026
În pagina gospodăriei, secțiunea „Planul măsurat”: vezi versiunile încărcate de managerul local (plan + arii). „Aprobă
versiunea” mută poziția gospodăriei pe centrul parcelei (folosită la regula de 80 km) și reia comenzile în așteptare.
„Anexa (de tipărit)” dă planul și tabelul ariilor pentru contract, cu amprenta fișierului sursă.

### Echipamente și incidente (09.12.2026)
În pagina gospodăriei vezi inventarul și incidentele. Un incident critic arată câte locuri sunt blocate pe lot (și un
eventual deficit: comenzile confirmate nu se anulează). „Închide și reactivează” (doar din „Verificare funcțională”, cu
notă) ridică blocarea, repune echipamentul în funcțiune și reia comenzile în așteptare.

### Completarea comenzii după mortalitate (09.12.2026)
În pagina comenzii, „Completare din alte loturi”: vezi dacă clientul a acceptat informarea și, introducând numărul de pui
lipsă, propunerea din loturile eligibile (același sezon, 80 km, locuri libere, același preț). E doar propunere.

### Conturi de client (09.12.2026)
Crearea unui cont de client nu mai leagă automat comenzile cu același e-mail (e-mailul nu e confirmat). Clientul le
leagă singur, după PIN. Dacă PIN-ul e pe canalul „manual”, îl dai doar după ce ai verificat persoana.

### Poziția curierului (09.12.2026)
În pagina turei, „Poziția curierului”: proaspătă (≤ 5 min), ultima cunoscută (cu ora și sursa: ridicare, predare,
cerere) sau indisponibilă. „Cere poziția acum” (doar cu tura în curs) îi cere curierului să trimită o singură dată
poziția telefonului; cererea expiră în 10 minute. Nu există urmărire continuă.

### Completarea comenzii după mortalitate (09.12.2026)
În pagina comenzii, „Completare din alte loturi”: vezi dacă clientul a acceptat informarea și, introducând numărul de pui
lipsă, propunerea din loturile eligibile (același sezon, 80 km, locuri libere, același preț). E doar propunere.

## Actualizare CP-GC08 — 09.12.2026
Admin integral operațional, inclusiv comenzi proprii, fără configurare structurală; gestionează excepții C02–C08.
[Baseline integral](../../architecture/CHECKPOINT-G01-G09-C01-C08-2026-12-09.md) · [Manual](../D03_Operational_Manual/CP-GC08-MANUAL.md) · [Mandat Claude](../../architecture/CLAUDE-MANDAT-G01-G09-C01-C08-2026-12-09.md). Aprobarea funcțională nu este dovadă de implementare/testare/lansare. Fără merge sau deploy.

### Contracte versionate (09.12.2026)
La alocare, contractul comenzii se îngheață automat. Dacă muți o comandă cu contract pe un lot al ALTEI gospodării,
trebuie să scrii motivul în câmpul de lângă „Alocă lotul”. Fără motiv, nu se schimbă nimic. Cu motiv, apare versiunea
nouă „schimbarea gospodăriei”, clientul e anunțat, iar versiunea veche rămâne în istoricul de pe pagina contractului.

### Decont pe livrare (09.12.2026)
În pagina comenzii, la „Plăți”, apare „Decont pe livrare (C04)” după cântărirea și predarea coletului: valoarea, avansul
creditat proporțional cu puii livrați (doar dacă avansul e confirmat „primit”) și soldul. După confirmarea primirii,
„Decont final” arată regularizarea: restul de avans creditat și suma de plată. Nu există restituiri: o „Anomalie: avans peste
valoarea livrată” înseamnă date greșite, de verificat. „Avansul recalculat la final” arată costurile confirmate ale lotului
(pui, furaj, transport) pe puii comenzii și diferența scăzută din rest. Ce trece peste avans rămâne la gospodărie.

### Incidente la livrare (09.12.2026)
În pagina turei, fiecare colet arată excepțiile GPS (cu motivul scris de curier) și incidentele de temperatură. Un
incident deschis blochează predarea. Îl închizi cu o notă de evaluare (cine a evaluat și ce a constatat) și alegi o
decizie. „Conform după evaluare” permite predarea, iar temperatura reală rămâne în dovezi. „Retrage coletul” îl
scoate din predare. Decizia intră în jurnalul turei și în auditul tău.

### Locația recepției (09.12.2026)
În pagina turei, după confirmarea clientului, linkul „Locul recepției” arată unde au fost trimise fotografiile clientului
și la câți metri e de locul predării înregistrat de curier. Este dovadă de rezervă: dacă clientul a refuzat locația,
apare „indisponibilă”.
La un colet predat cu excepție GPS, pagina turei arată una din trei stări: „confirmată de client” (cu motivul
clientului), „NU e susținută” (telefonul clientului a trimis locația; primești și e-mail) sau „așteaptă confirmarea
clientului”.

### Incidente raportate de curier (09.12.2026)
Pe pagina turei apar și incidentele de predare: client absent, refuz, colet lipsă sau deteriorat. Fiecare are descrierea
curierului, fotografia și locul (GPS sau motivul lipsei). Decizia se ia cu notă și are două variante:
- „Reîncearcă predarea” (pentru lipsă: „Coletul a fost găsit”) deblochează predarea;
- „Retrage coletul” o oprește.
Deblocarea unui incident care nu e de temperatură nu permite predarea la temperatură neconformă: aceea cere decizie
separată.

### Sesizări (09.12.2026)
„Sesizări” arată coada cazurilor deschise, după prioritate, cu termenul și marcajul de escaladare. Pe un caz:
- răspunzi clientului (public) sau scrii o notă internă, pe care clientul nu o vede;
- treci pașii: în analiză → soluție propusă. Clientul acceptă sau contestă. După execuție, închizi;
- poți schimba prioritatea, cu motiv.

Pentru P1 (siguranță alimentară), coletele nepredate din același lot sunt blocate automat. Decizia o iei pe pagina
livrării, la incident. Coletele deja predate apar în caz, ca să contactezi clienții. Rambursările nu se aprobă aici.

### Locuri ținute la checkout (09.12.2026)
Locurile ținute de clienți în propunerea de împărțire (15 minute) se scad din locurile libere ale loturilor. După
expirare se eliberează singure, iar comenzile confirmate nu sunt niciodată afectate.

### Comunicări (10.12.2026)
„Comunicări” arată ultimele mesaje către clienți și starea fiecăruia pe canal: în aplicație citit / necitit, e-mail și
SMS expediat / în curs / eșuat / canal neconfigurat. Mesajele eșuate se retrimit din „Mesaje netrimise”. De aici:
- trimiți rezumatele restante: rezumatul săptămânal pleacă automat după ultima îngrijire a săptămânii. Dacă
  îngrijirea de la sfârșitul săptămânii n-a fost confirmată complet, aici trimiți ce a rămas. O a doua rulare nu mai
  trimite nimic;
- trimiți preanunțul sau anunțul de deschidere a precomenzilor pentru un sezon. Scrii sezonul de două ori, pentru
  confirmare. Pleacă doar către clienții care au optat, o singură dată pe sezon, fără nicio rezervare.

### Cereri de cont (10.12.2026)
„Cereri de cont” arată cererile de dezactivare trimise de clienți, cu obligațiile active (comenzi în curs, sesizări
deschise). La „Dezactivează contul” obligațiile se verifică din nou. Dacă mai există, cererea rămâne în așteptare.
Dacă nu, contul se dezactivează (nu se șterge) și toate sesiunile lui se închid. Poți și respinge cererea, cu o notă.

### Loturi cu durata veche (11.12.2026)
Durata implicită a unui lot e acum de 60 de zile. În „Loturi”, secțiunea „Loturi neîncepute cu durata veche” arată
loturile încă nepornite care au altă durată (de exemplu 70 de zile):
- **fără rezervări:** scrii codul lotului și apeși „Trece la 60 de zile”; schimbarea rămâne în audit;
- **cu rezervări:** nu se schimbă de aici, pentru că termenele sunt în contractele clienților și e nevoie de o
  modificare de contract.

Loturile deja începute nu se schimbă.

### Furaje (11.12.2026)
„Furaje” arată, pe fiecare lot, necesarul și recepția pe țarc, plus starea pornirii. Aici:
- verifici spațiul de depozitare declarat de gospodării, scriind capacitatea verificată în teren;
- documentezi o excepție pentru un țarc (cu motiv), ca să poată porni fără recepția integrală. Excepția rămâne în
  evidență.

## Profilul tău de acces (13.12.2026)
Meniul îți arată doar secțiunile incluse în profilul tău de administrator (complet, operațional, financiar sau doar citire). Dacă ai nevoie de o secțiune care nu apare, cere-o fondatorului: profilul se schimbă din consola MASTER, nu din Admin.

## Onorarii ECORATE (13.12.2026)
„Onorarii ECORATE” (`/admin/onorarii`) arată:
- loturile decontate al căror onorariu nu e încă facturat;
- facturile existente.

Pașii:
1. Apeși „Creează ciorna” pe un lot.
2. Dacă emiterea e blocată, ciorna arată ce lipsește:
   - datele ECORATE le completează fondatorul în MASTER;
   - datele fiscale ale gospodăriei le completezi pe pagina gospodăriei, secțiunea „Datele fiscale ale entității”.
3. Apeși „Emite factura”. Factura primește numărul din serie și TVA-ul.
4. Când gospodăria plătește, apeși „Marchează plătită”, cu data și referința ordinului de plată.

O ciornă se poate anula, cu motiv. O factură emisă nu se șterge: corecturile se fac prin storno, la contabilitate.

Ai nevoie de profilul financiar: citirea cere `admin.financiar.citire`, iar acțiunile cer `admin.financiar.scriere`.

## Sarcini și Aprobări (13.12.2026)
- **Sarcini** (`/admin/sarcini`):
  - Creezi o sarcină și alegi responsabilul:
    - un rol (ex. toți managerii locali);
    - o persoană;
    - o gospodărie, pentru gospodar.
  - Stabilești termenul (ora României), prioritatea și dacă vrei să verifici finalizarea.
  - Cifrele de sus deschid filtrele: restante, escaladate, de verificat, blocate.
  - O sarcină restantă devine „escaladată”. După 48 de ore, sau imediat dacă e urgentă, devine „critică” și urcă în capul listei.
- **Sarcini generate automat** (secțiunea „Sarcini generate automat” din aceeași pagină):
  - **Document care expiră:** cu cel mult 30 de zile înainte, sau după expirare, gospodarul primește sarcina „Reînnoiește documentul”. Când încarcă documentul nou, sarcina se închide singură.
  - **Jurnal întârziat** (mutare lipsă pe pășune, poza săptămânii lipsă): sarcina merge la managerul local al comunei; dacă nu există manager, vine la Admin. Se închide singură când jurnalul e completat.
  - Regulile rulează zilnic, odată cu alertele de documente. Le poți rula și imediat, cu „Rulează regulile acum”.
  - O situație are cel mult o sarcină deschisă. În istoric, închiderile automate apar cu „Sistem (regulă automată)”.
- **Verificarea:** o finalizare care cere verificare ajunge în „Aprobări”.
  - O accepți, sau o respingi scriind motivul. Responsabilul vede motivul și reface sarcina.
  - Istoricul complet e pe pagina sarcinii.
- **Aprobări** (`/admin/aprobari`): toate deciziile care te așteaptă, cele mai vechi primele:
  - loturi, conturi bancare, prelungiri de tură;
  - cereri de cont, gospodării noi, documente;
  - facturi de onorariu, sarcini de verificat.
  - „Decide” te duce în fluxul în care se ia decizia.

## Incidente și restricții sanitar-veterinare (13.12.2026)
- **Registrul central** (`/admin/incidente`) adună într-o listă:
  - incidentele raportate de gospodării sau înregistrate de tine;
  - sesizările clienților (P1 = critică);
  - incidentele echipamentelor;
  - incidentele din livrări (colete).
  Filtrezi pe sursă; implicit vezi doar ce e deschis („Include închise” arată tot). „Deschide” te duce în fluxul în care
  se tratează.
- **Un incident** (`/admin/incidente/[id]`) trece prin: raportat → în analiză → măsuri în curs → închis.
  - Nu treci la măsuri fără cauză (cel puțin 5 caractere).
  - Fiecare măsură devine sarcină cu responsabil și termen (vezi „Sarcini”).
  - Nu închizi fără cel puțin o măsură și fără rezultat scris. Redeschiderea cere motiv.
  - Incidentele noi apar și în „Aprobări”, până le preiei în analiză.
- **Restricțiile** (`/admin/incidente/restrictii`): carantină, suspiciune de boală, perioadă de așteptare după tratament,
  interdicție de livrare, interdicție de populare.
  - Fiecare oprește pe server ce scrie în dreptul ei: livrarea (ture și ridicarea coletelor), pornirea țarcurilor,
    precomenzile noi pe lot.
  - Se pune pe toată gospodăria sau pe un lot; pentru populare, și doar pe anumite țarcuri.
  - Perioada de așteptare cere data de sfârșit și expiră singură.
  - O ridici doar cu motiv și cu actul veterinar (număr, dată, emitent).
- **Automat:** o suspiciune de boală raportată pune, preventiv, restricția „suspiciune de boală” pe lot (sau pe
  gospodărie). Adminii primesc mesaj. Restricția rămâne până o ridici cu actul medicului veterinar.

## Aprovizionare (13.12.2026)
- **Furnizori** (`/admin/aprovizionare/furnizori`): registrul central, cu cod unic `FUR-0001`, ce livrează, județ și
  contact. Un furnizor inactiv nu mai poate primi comenzi.
- **Comenzile** (`/admin/aprovizionare`):
  - Pregătești comanda pentru o gospodărie: furnizorul, lotul (obligatoriu la furaje), data estimată și liniile
    (furaje pe fază, pui de o zi, materiale), cu prețul estimat dacă îl știi.
  - Comanda rămâne ciornă până o **aprobă gospodăria**: ea cumpără. Tu nu o poți aproba în locul ei.
  - Comanda aprobată apare în „Aprobări”. Apeși „Furnizorul a confirmat” după ce o trimiți furnizorului. Fără datele
    entității gospodăriei (Gospodărie › Date fiscale) nu merge: comanda pleacă pe numele gospodăriei.
  - Apoi: „Marfa e în drum”, recepția (de obicei la gospodărie), plata notată de gospodărie.
  - Cifrele de sus deschid filtrele: planificate, confirmate, în transport, recepționate, restante, cu neconformități.
- **Stocul** pe lot: necesar, primit, consumat, pierdut, stoc. **Pierderile** apar pe motiv (deteriorat, expirat,
  vărsat, rozătoare).
- ECORATE nu plătește și nu încasează nimic din aprovizionare.

## Harta operațională (13.12.2026)
- `/admin/harta` arată fiecare gospodărie pe hartă, colorată după starea ei:
  - **roșu (critic):** restricție sanitar-veterinară activă sau incident critic deschis;
  - **portocaliu (atenție):** incident deschis, comandă de aprovizionare restantă sau sarcină restantă;
  - **verde (în producție):** lot în creștere;
  - **gri:** activă, fără lot în creștere; **maro:** inactivă sau în integrare.
- Straturile schimbă ce se vede și cifra de pe punct: starea (numărul de probleme), producția (puii în creștere),
  incidente și restricții, aprovizionare (comenzi deschise), livrări (colete în ture).
- Filtrezi pe județ. Sub hartă e aceeași listă, cu motivele fiecărei culori și legătura spre fișa gospodăriei.
- „Poziții de completat”: gospodăriile care apar doar aproximativ (reședința județului). Poziția exactă vine din
  planul măsurat aprobat.
- Harta arată doar gospodăriile, niciodată adresele clienților.

## Analize (13.12.2026)
- `/admin/analize` arată, din datele reale (fără simulări):
  - gospodăriile active / total, loturile (în pregătire, în creștere, încheiate), puii în creștere și țarcurile active;
  - comenzile (confirmate, livrate, anulate) și clienții distincți;
  - kg livrate (din decont, nu estimări); cu profil financiar și valorile în lei: producția gospodăriilor, partea
    companiei, onorariile facturate;
  - incidentele deschise și cele raportate în perioadă.
- Filtrezi pe județ, gospodărie și perioadă; „Resetează” le șterge. Perioada se aplică doar fluxurilor (comenzi, livrări,
  facturi, incidente); loturile și puii sunt starea de azi.
- Fiecare cifră e un link spre lista din care vine. Tabelul compară județele sau gospodăriile.
- „Descarcă raportul (CSV)” dă același tabel, cu aceleași filtre, pentru Excel (separator „;”). Fără date ale clienților.

## Pregătire operațională (13.12.2026)
- `/admin/pregatire` verifică, pentru fiecare gospodărie, 11 criterii din datele platformei (contul gospodarului,
  entitatea juridică, contul bancar, înregistrarea sanitar-veterinară, restricțiile, terenul, spațiul de furaje,
  poziția exactă, documentele, sarcinile, incidentele critice).
- Fiecare criteriu e „îndeplinit”, „neîndeplinit”, „neverificat” (declarat, dar nevalidat) sau „neaplicabil”.
- **Un criteriu critic neîndeplinit sau neverificat blochează gospodăria**, oricât de mare ar fi procentul.
- „Intervenții prioritare” grupează blocajele pe criteriu, cu locul de unde se rezolvă.
- Criteriile sunt în cod, versionate; Adminul nu le poate schimba. Versiunea actuală e propusă și se aprobă de MASTER.

## Stocul de pui, așternut și materiale (13.12.2026)
- Admin › Aprovizionare › „Pui, așternut și materiale, pe gospodărie”: stocul și pierderile fiecărei gospodării. Treceți cu mouse-ul peste o celulă ca să vedeți motivele pierderilor.
- Intrările vin doar din recepția comenzilor. Folosirile și pierderile le notează gospodarul; adminul nu le poate nota în locul lui.

## Prețul pe kg (13.12.2026)
- Admin › Prețuri: scrii direct **prețul pe kg** (5–500 lei) și, opțional, sezonul, apoi salvezi.
- Prețul nu se mai calculează din „prețul pieței + adaos”. Istoricul păstrează și schimbările vechi, afișate cu prețul pe kg rezultat.
- Prețul nou se aplică precomenzilor noi. Comenzile existente își păstrează prețul.

## Mesajele critice necitite (14.12.2026)
- Un mesaj critic către client (siguranță alimentară, securitatea contului) necitit de **4 ore** ajunge la Admin: în
  aplicație și pe e-mailul de alertă, o singură dată pe mesaj. În Admin › Comunicări apare „escaladat la Admin”.
- Verificarea rulează în jobul zilnic și de fiecare dată când deschizi Admin › Comunicări. Cronul gratuit Vercel e doar
  zilnic; o verificare la fiecare oră cere planul plătit.
- Fără cont de client, citirea nu se poate confirma, deci mesajul se escaladează la termen: sună clientul.

## Cereri de anulare și preluări (14.12.2026)
- Cererile de anulare vin pe e-mail / în aplicație („Cerere de anulare: <număr>”). Ele apar în fișa comenzii (Admin › Comenzi › <număr>), secțiunea „Anulare”.
- Lista de candidați cuprinde precomenzile fără lot, cu cel mult atâția pui, aflate în limita GEO-80 față de gospodăria lotului.
- Pentru preluare scrii numărul precomenzii și apeși „Preia comanda” (capabilitatea `admin.comenzi.scriere`). Apoi:
  - comanda inițială se anulează;
  - precomanda care preia primește lotul și același loc în țarcuri, plus un contract nou;
  - gospodăria e anunțată că avansul inițial se rambursează, din contul ei.
- Cererile fără preluare se închid automat la sacrificare, prin jobul zilnic, și avansul se pierde.
