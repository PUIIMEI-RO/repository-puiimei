# PUII MEI — D05 User Manuals

Versiune 0.1 | 30.11.2026 | Specificație de lucru. Funcțiile live, rutele și controalele trebuie confirmate prin dovezi as-built. Nu constituie autorizare de lansare.

## Profil: Client
### Înainte de utilizare
Confirmă mediul și identitatea, rolul atribuit și domeniul. În DEMO folosește doar date fictive. În caz de acces lipsă contactează administratorul, nu folosi contul altcuiva.

## M05 Client — aprobat anticipat prin mandatul explicit al fondatorului
Interfață mobilă și web responsive pentru urmărire, distinctă de website public M01. Comanda se plasează prin website; accesul la urmărire prin număr comandă + cheie secretă individuală, verificată server-side, cu limitare încercări, expirare/revocare și recuperare sigură. Cheia nu apare în rapoarte, URL-uri publice sau jurnale. Cont opțional pentru istoric, fără a impune cont la prima comandă. VAMA oferă exclusiv proiecția propriilor comenzi și informații autorizate/publice ale gospodăriei/lotului; fără date personale ale altor clienți, costuri interne sau acces la jurnalul brut.
### C01 Acasă / Comanda mea
Design cald, luminos, simplu; card principal cu stadiu, tip vară/iarnă, bucăți, termen estimat, ziua ciclului și countdown; sumar avans/sold, acțiune Urmărește, Ajutor, Comandă din nou. Etichete clare între estimări și confirmări; acces doar prin autentificare adecvată.
### C02 Comenzile mele
Listă active/finalizate/anulate, filtre și detalii: ID, data, tip produs, bucăți, kg estimate/reale, preț/kg, valoare estimată/finală, avans, sold, termen și status. Acțiuni consultă, descarcă documentele proprii, solicită modificare prin Customer Care, anulează sau cere anularea din pagina comenzii (vezi „Anularea comenzii”), comandă din nou prin M01; nicio modificare unilaterală a contractului.
### C03 Urmărire creștere și trasabilitate
Timeline de la confirmare/alocare până la creștere, procesare, livrare; card gospodar și lot cu date aprobate pentru client, zi/interval planificat, progres, fotografii și actualizări selectate, tip vară/iarnă. Countdown bazat pe termenul lotului, nu promisiune garantată; întârzieri comunicate transparent. Hartă doar cu localitate sau locație publică autorizată, fără adrese private; nu sugerează urmărirea unui pui individual dacă trasabilitatea este pe lot.
### C04 Plăți și documente
Valoare estimată înainte de cântărire, greutate netă măsurată după sacrificare, valoare finală contractuală, avans, sold, confirmări și documente proprii. Acțiuni consultă, descarcă, plătește prin canal aprobat dacă disponibil, semnalează diferențe. Plățile urmează mandatul și beneficiarul contractual; nu se afișează date bancare sensibile sau remunerații interne. Rambursări numai conform procesului autorizat.
### C05 Livrare
Data și intervalul estimat/confirmat, status pregătire/preluare/tranzit/livrat, destinație proprie, colete/kg, notificări, contact prin canal autorizat. Acțiuni confirmă recepția, solicită reprogramare sau corecție adresă prin flux aprobat, semnalează lipsuri; curierul înregistrează dovada livrării, clientul nu poate modifica cantitatea livrată direct. Locație curier doar când necesară și autorizată.
### C06 Ajutor și reclamații
FAQ, suport, formular solicitare legat de comandă, categorie, descriere, fotografii opționale, status și răspunsuri; acțiuni trimite, vezi conversație, confirmă soluționare, escaladează. M14 preia solicitările; AI poate răspunde informativ și escaladează cazurile sensibile. Politicile de anulare/retur și termenele rămân de validat juridic.
### C07 Notificări
Inbox cu evenimente de comandă, creștere, cântărire, sold, livrare și răspunsuri suport. Marcaj citit, filtre, acțiune deschide comanda; preferințe canal și consimțământ separat pentru marketing. Notificările nu includ secrete sau date sensibile pe ecran blocat.
### C08 Profil și setări
Date contact proprii, adrese, preferințe produse, setări notificări, acces și confidențialitate. Acțiuni verifică/modifică date autorizate, gestionează consimțământ, recuperează acces, solicită export/rectificare/ștergere conform procesului aplicabil, deconectare. Pentru acces fără cont, doar setările comenzii autentificate. Fără divulgare date ale altor persoane; audit pentru acțiuni relevante.


### Încheiere și suport
Verifică starea salvării, raportează diferențele cu ID și dată (fără secrete), deconectează la terminare pe dispozitive comune. Capturi as-built, rute și procedură de recuperare: restante.


### Pașaportul comenzii (as-built, 30.11.2026)
Pe pagina comenzii vezi tot drumul ei: precomanda, alocarea, avansul, lotul, cântărirea, predarea din gospodărie,
ridicarea, predarea, confirmarea ta și decontul, cu numărul de fotografii-dovadă la fiecare pas. Estimările sunt marcate.

### Telecomanda clientului (as-built, 01.12.2026, PR #62)
În contul de client (`/cont/client`), pe telefon, bara de jos are trei secțiuni: **Comanda mea · Creștere · Ajutor**.
- **Comanda mea** (ecranul de intrare): numărul comenzii, numărul de pui, starea, livrarea estimată sau confirmată și,
  dacă ai mai multe comenzi, selectorul de comenzi. La schimbarea comenzii se reîncarcă tot pentru comanda aleasă
  (aleasă se ține minte pe dispozitiv). Tot aici: **Factura mea** (factura de avans; până o emite gospodăria scrie
  „nu e emisă încă”) și **Contractul cu gospodarul**. Fișierele se deschid doar când apeși pe ele.
- **Creștere**: câte un cartonaș pe fiecare țarc în care stau puii comenzii (fotografia recentă, gospodăria, puii tăi din
  țarc, ziua din ciclu, ultima actualizare). Fără alocare: „Țarcul va apărea după alocare”. Din cartonaș: jurnalul zilnic,
  istoricul și fotografiile țarcului; de acolo, gospodăria (identitatea producătorului, informații legale, performanță,
  rapoartele periodice ale țarcurilor tale).
- **Livrarea** devine butonul principal când coletul pleacă (fluxul QR existent, cu fotografia produsului primit).
- Pe PC: comanda și documentele în stânga, țarcurile în dreapta.
- Vezi doar comenzile tale. Jurnalul unui țarc îl văd toți clienții care au pui în el; facturile și contractele sunt ale
  fiecăruia. O adresă de țarc / gospodărie care nu ține de comanda selectată răspunde „nu există” și se notează în audit.

## Actualizare CP-GC01 — 08.12.2026
Profil unic generat la prima precomandă. Cheia comenzii are scope unic; OTP verificat la profil complet. Adrese multiple, modificabile până la stabilirea traseului, cu reverificare 80 km; PJ doar după aviz juridic. Avansul include rezervă temporară, integral creditat, fără supliment mortalitate. Comenzi multiple, documente, istoric, notificări și sesizări.

[Manual operațional țintă](../D03_Operational_Manual/CP-GC01-MANUAL.md). Nu presupune că funcțiile sunt deja live.

### Distanța de livrare (08.12.2026)
Comanda cu livrare se alocă unei gospodării aflate la cel mult 80 km în linie dreaptă de locul marcat pe hartă. Dacă nu
există una, comanda rămâne în așteptare până apare un loc potrivit.



### Comenzile în contul tău (09.12.2026)
Dacă ai cont de client, comenzile nu apar singure în el. Deschide comanda cu numărul și PIN-ul primit, apoi apasă
„Leagă comanda de contul meu” (merge doar dacă e-mailul comenzii e al contului tău). De atunci o vezi în cont.

### Dacă se pierd pui în creștere (09.12.2026)
Prețul pe kg nu crește. La precomandă poți bifa acordul ca, dacă e nevoie, comanda să fie completată din alt lot
apropiat, la același preț (eventual în livrări separate). Fără acord nu se completează nimic automat; ce nu se livrează
nu se plătește; diferențele de avans se compensează în restul de plată.


## Actualizare CP-GC08 — 09.12.2026
C01–C08: profil unic, comenzi, jurnal toate loturile autorizate, avans proporțional, sold la fiecare livrare, QR/foto recepție, AI/om, notificări săptămânale și importante imediate, setări mobil/desktop, autentificare la fiecare sesiune (sesiune de cel mult 12 ore, închisă după 2 ore de inactivitate — aprobat de fondator, 13.12.2026).
[Baseline integral](../../architecture/CHECKPOINT-G01-G09-C01-C08-2026-12-09.md) · [Manual](../D03_Operational_Manual/CP-GC08-MANUAL.md) · [Mandat Claude](../../architecture/CLAUDE-MANDAT-G01-G09-C01-C08-2026-12-09.md). Aprobarea funcțională nu este dovadă de implementare/testare/lansare. Fără merge sau deploy.

### Contractul tău, pe versiuni (09.12.2026)
Contractul se fixează („îngheață”) când comanda e alocată unei gospodării. Pagina contractului arată versiunea și
amprenta ei. Dacă comanda e împărțită în mai multe gospodării, fiecare parte are contractul, avansul și livrarea ei.
Dacă se schimbă ceva important (de exemplu gospodăria), primești un mesaj, iar versiunea veche rămâne în istoric.

### Decontul livrării (09.12.2026)
După ce coletul e cântărit și predat, pagina comenzii arată decontul livrării. Vezi ce s-a livrat (pui și kg) și valoarea
livrării (kg × preț). Avansul se scade din valoarea livrării; la livrarea care încheie comanda se scade integral, o
singură dată. Dedesubt apare suma de plată. Nu există sume de restituit.

### Avansul recalculat la final (09.12.2026)
La început plătești puii de o zi și furajul estimat, cu un procent în plus pentru mortalitate. La final, avansul se
recalculează din costurile reale ale lotului pentru puii tăi: prețul puilor, furajul consumat la prețul de achiziție și
transportul. Diferența se scade automat din restul de plată. Decontul arată recalcularea și toate sumele. Nu există
sume de restituit și nu ți se cere nimic peste avans din cauza mortalității.

### Locația la fotografiile de recepție (09.12.2026)
Când trimiți confirmarea primirii, telefonul îți poate cere locația. O salvăm o singură dată, lângă cele 4 fotografii,
ca dovadă de rezervă a recepției, de exemplu dacă poziția curierului lipsește. Poți refuza; confirmarea merge și fără.
Nu te urmărim în afara acestui moment.
Dacă livratorul a declarat că nu avea semnal GPS la predare și nici telefonul tău nu trimite locația, formularul îți
cere să scrii pe scurt de ce. Așa confirmi situația cu cuvintele tale (nu vezi ce a scris livratorul).
Rezerva pentru mortalitate e de 11% din 12.12.2026 (5% pentru comenzile de dinainte): avansul conține puii de o zi, furajul și o rezervă (aproximativ 12,36% din ele) care
acoperă pierderea a până la 11% din pui. Apare pe rând separat în precomandă și pe pagina comenzii.

### Împărțirea comenzii: propunere, apoi confirmare (09.12.2026)
Dacă nu există o gospodărie cu loc pentru toți puii, apasă „Vezi propunerea”. Vezi în câte gospodării se împarte
comanda, iar locurile sunt ținute pentru tine 15 minute. „Confirmă împărțirea” creează părțile, fiecare cu contractul,
avansul și livrarea ei. „Renunță” eliberează locurile. Dacă trec cele 15 minute, propunerea expiră și o poți cere din
nou.

### Ce vezi din creștere (09.12.2026)
Pe pagina comenzii vezi jurnalul lotului (mutări cu poziția din 14, hrăniri, verificări, fotografii), fără coordonate
exacte și fără datele altor clienți. La „Cifrele comenzii” vezi:
- pierderile notate în lot (număr și procent);
- efectul estimat pe comanda ta (după puii tăi din fiecare țarc), acoperit de rezerva pentru mortalitate (11%; 5% pentru comenzile de dinainte de 12.12.2026);
- furajul (tipul și câte hrăniri s-au notat), fără costuri.
La jurnal vezi și schița traseului țarcurilor tale (14 poziții), cu poziția de azi; schița nu e o hartă și nu arată
locul exact.

### Ajutor și reclamații (09.12.2026)
Din pagina comenzii, „Ajutor și reclamații”: alegi despre ce e vorba, descrii problema și trimiți. Vezi răspunsurile
noastre și poți scrie în continuare. Când îți propunem o soluție, o accepți sau o contești. După ce sesizarea e
închisă, o poți evalua sau redeschide. Dacă la confirmarea primirii semnalezi o problemă, sesizarea se deschide
automat. Problemele de siguranță alimentară (de exemplu, produs care nu a fost ținut la rece) au prioritate maximă.

### Notificări (10.12.2026)
Din pagina comenzii, „Notificări”:
- alegi limba mesajelor (română / engleză);
- pornești sau oprești SMS-ul pentru mesajele importante;
- pornești sau oprești rezumatul săptămânal pe e-mail;
- poți opta pentru preanunțul și anunțul de deschidere a precomenzilor. Acordul îl poți retrage oricând. Nu se face
  nicio comandă sau rezervare automată.

Mesajele importante (plată, livrare, contract, siguranță) vin imediat. Noutățile despre creștere vin într-un rezumat
săptămânal, după ultima îngrijire a puilor din săptămână. Oricând, la „Vezi rezumatul de până acum”, vezi rezumatul
parțial al săptămânii în curs. Tot acolo vezi ce ți-am trimis și pe ce canal; „expediat” nu înseamnă că mesajul a fost citit.

### Intrarea în cont și „Setări și securitate” (10.12.2026)
La fiecare intrare în cont scrii parola și apoi codul de 6 cifre primit pe e-mail. Nu există „ține-mă minte”: după ce
închizi browserul, intri din nou. În „Setări și securitate”:
- vezi pe ce dispozitive ești conectat și închizi orice altă sesiune;
- corectezi numele și telefonul;
- descarci datele tale într-un fișier;
- ceri dezactivarea contului.

Pentru acțiunile acestea îți cerem parola. Dacă ai o comandă în curs sau o sesizare deschisă, cererea de dezactivare
așteaptă până se încheie. Contul nu se șterge: comenzile și actele se păstrează cât cere legea.

### Adresa de livrare și schimbarea e-mailului (actualizat 14.12.2026)
- **Adresa de livrare** (decizia fondatorului, 13.12.2026): fiecare comandă are o singură adresă, cea de la precomandă.
  - O schimbi din pagina comenzii › „Adresa de livrare”: scrii adresa nouă și pui pinul pe hartă.
  - Se poate schimba doar înainte de sacrificare și doar dacă adresa nouă rămâne la cel mult 80 km în linie dreaptă de
    gospodărie. Zona de livrare și tariful rămân aceleași.
  - Istoricul schimbărilor se păstrează, contractul se actualizează, iar gospodăria e anunțată.
  - Agenda de adrese din cont nu mai există (adresele salvate înainte rămân doar în exportul datelor).
- **Schimbarea e-mailului** (din Setări, 13.12.2026):
  1. scrii adresa nouă și parola; primești un cod pe adresa **de acum**;
  2. scrii codul; pe adresa **nouă** primești un link de activare (valabil 24 de ore, o singură folosire);
  3. deschizi linkul și apeși „Activează adresa nouă”.
  Până la activare, contul rămâne pe adresa veche (poți anula oricând). După activare, celelalte sesiuni se închid,
  iar pe adresa veche primești o alertă.

### Anularea comenzii (14.12.2026)
Regula e afișată la precomandă și scrisă în contract (Art. 6). În pagina comenzii, secțiunea „Anularea comenzii” îți arată ce poți face acum:
- **Înainte să intre țarcul comenzii în producție:** butonul „Anulează comanda”. Anularea e gratuită. Dacă ai plătit avansul, gospodăria ți-l returnează.
- **După ce a pornit țarcul** (puii de o zi și furajul sunt deja cumpărați): butonul „Cere anularea”, cu un motiv opțional.
  - Comanda se anulează doar dacă o altă precomandă îți preia locurile. Atunci avansul ți se rambursează, de către gospodărie.
  - Până atunci poți retrage cererea.
  - Dacă nimeni nu preia comanda până la sacrificare, ea se anulează și avansul se pierde.
- **După livrare sau în timpul livrării** comanda nu se mai poate anula.

### Avansul și fereastra de sacrificare (14.12.2026)
- Avansul acoperă puii de o zi și furajul pentru tot ciclul: ~8,65 kg / pui, inclusiv fereastra de sacrificare. La acestea se adaugă rezerva pentru mortalitate.
- În pagina comenzii vezi intervalul în care se sacrifică lotul: de la ziua 60 până la ultima zi a ferestrei.
