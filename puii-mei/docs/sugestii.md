# Sugestii uitate

Listă de sugestii și pași rămași, adunați din discuții. La expresia **„sugestii uitate”** se citește lista și se
actualizează (se bifează ce s-a făcut, se adaugă ce apare nou).

_Ultima actualizare: 12 decembrie 2026_

## De construit (etapele următoare)

- [ ] Analize și pregătire (13.12.2026), după pasul 7:
  - aprobarea în MASTER a criteriilor de pregătire (versiunea `R-2026-12-13` e propusă de Claude);
  - criteriile la nivel de companie (proceduri, contracte, juridic, fiscal, personal, sisteme) și raportul de
    disponibilitate pentru decizia de lansare (AD18.048–066);
  - perspective analitice salvate, analize pe zi / săptămână / sezon, comparația cu obiectivele aprobate (AD15.028);
  - filtre pe manager, furnizor, curier, investitor.

- [ ] Harta (13.12.2026), după pasul 6:
  - consola MASTER A01 pe date reale (acum demo) — de decis dacă MASTER o vrea reală sau rămâne macheta de structură;
  - furnizorii și depozitele temporare pe hartă (au nevoie de localitate în registru);
  - teritoriile managerilor locali și zonele de livrare ca straturi;
  - poziția turelor în curs (fără adresele clienților).

- [ ] Aprovizionare (13.12.2026), după pasul 5:
  - ✅ stoc separat pentru pui de o zi, așternut și materiale (13.12.2026, la nivel de gospodărie);
  - legarea automată a ieșirii de pui de pornirea țarcului (acum gospodarul o notează);
  - scăderea automată a furajului din jurnalul zilnic (ML08.09) și detectarea consumurilor neobișnuite;
  - depozitele temporare de furaje ca locații de stoc și transportul grupat;
  - harta furnizorilor și a gospodăriilor de aprovizionat (cu pasul 6);
  - trimiterea comenzii către furnizor (e-mail / PDF) și încărcarea facturii furnizorului;
  - ~~termenele de valabilitate ale loturilor de furaj (ML08.04)~~ — nu se aplică (decizia fondatorului, 13.12.2026: furajul e necesarul exact al unui ciclu, adus pe fiecare țarc la începutul ciclului; nu are cum să expire).

- [ ] Incidente și restricții (13.12.2026), după pasul 4:
  - ✅ raportarea incidentelor de către managerul local, din teren (13.12.2026);
  - registrul veterinar complet: tratamente, medicamente, perioade de așteptare legate automat de tratament;
  - lista de verificare a biosecurității (AD10) și contul medicului veterinar;
  - politica restricției automate la suspiciune de boală (ce oprește, cât durează) — de validat cu medicul veterinar;
  - identificarea comenzilor afectate de un incident și anunțarea clienților.

- [ ] Sarcini (13.12.2026), după pasul 3:
  - ✅ generarea automată din reguli: documentul care expiră → gospodar; jurnalul întârziat → managerul local (13.12.2026);
  - alte reguli posibile: comanda de aprovizionare restantă, restricția veterinară care expiră, incidentul fără măsuri;
  - notificări pe e-mail / SMS la atribuire și la escaladare (acum doar în aplicație);
  - calendarul și harta sarcinilor (AD11.006, AD11.021);
  - motivul obligatoriu la respingere în toate fluxurile vechi (AD01.70).

- [x] (13.12.2026) VAMA: `requireRole` nu mai lasă adminul implicit prin gărzile altor roluri; trecerile permise cer capabilitate (D12).
- [ ] (13.12.2026) Capabilități mai fine (per ID AD) odată cu fiecare modul.
- [x] (13.12.2026) În vederea gospodăriei, adminul nu mai vede formularele pe care nu le poate trimite (jurnal: doar citire; coletul: mesaj în loc de confirmare; îngrijirea era deja doar citire; furaje, echipamente, incidente: paginile cer contul gospodarului).

- [x] (13.12.2026) Ordinea de implementare Admin după reconcilierea AD01–AD18 (`architecture/admin-inventory/reconciliere/README.md`): 1. ✅ capabilități VAMA per funcție (13.12.2026); 2. ✅ facturarea onorariului ECORATE către gospodărie (SC-041); 3. ✅ sarcini și aprobări unificate; 4. ✅ registrul de incidente + restricții veterinare; 5. ✅ aprovizionare reală; 6. ✅ hartă reală în Admin; 7. ✅ analize și continuitate — aprobat de fondator (13.12.2026); toți cei 7 pași implementați (#196–#202).

- [x] (09.12.2026) C06: termenele sesizărilor (P1 4 h, P2 24 h, P3 72 h, P4 7 zile) — aprobate de fondator (13.12.2026). Rămân deschise: asistent AI cu transfer către om; atașamente; coada managerului local; roluri medic veterinar / financiar (ADR-025).
- [x] (10.12.2026) C07: momentul rezumatului săptămânal — decis: automat după ultima îngrijire a săptămânii, parțial la cerere.
- [ ] (10.12.2026) C07: ~~pragul de escaladare a mesajelor critice necitite~~ — decis 4 ore (14.12.2026) și implementat. Rămân deschise: momentul preanunțului; validarea juridică a acordului comercial și a canalelor esențiale; notificările push (VAPID) (ADR-026).
- [ ] (10.12.2026) C07: dacă îngrijirea de duminică nu e confirmată complet, rezumatul să plece automat luni dimineață? (acum: Admin › Comunicări › „Rezumate restante”).
- [ ] (10.12.2026) C08: valorile sesiunii clientului (12 h / 2 h) — aprobate de fondator (13.12.2026). Rămân deschise: se aplică regula „autentificare la fiecare sesiune” și gospodarilor / managerilor / investitorilor / Adminului? (acum: 14 zile, revocabile); e-mailul platformei trebuie configurat înainte ca clienții să intre (OTP); favorite, temă (ADR-027). Adresele multiple și schimbarea e-mailului: făcute (10.12).
- [x] (10.12.2026) P8: GC08-07 „refund aprobat” — decis: nu există rambursare; diferențele se scad din restul de plată.
- [ ] (10.12.2026) P8: GC08-08 integrarea plăților (furnizor, fiscal); GC08-12 asistentul AI pentru sesizări (cost AI, de aprobat).
- [x] (11.12.2026) C08: schimbarea e-mailului — decis și implementat (13.12.2026): din cont, cod pe adresa veche, apoi link de activare pe adresa nouă.
- [x] (11.12.2026) C08: adresa de livrare — decis și implementat (14.12.2026): una singură, cea din precomandă; se schimbă din pagina comenzii înainte de sacrificare, în aceeași limită de km.
- [ ] (11.12.2026) CP-PROD-APR: schema de furaje FURAJ-60 propusă din seriile reale 2026 (1,2 + 2,8 + 3,5 = 7,5 kg / pui pe 60 de zile + 1,15 kg în fereastra de sacrificare 61–65 = 8,65 kg, ADR-029) — de confirmat de fondator / specialist și aprobat în MASTER (`/master/furaje`); până atunci, pornirea țarcurilor doar avertizează.
- [ ] (11.12.2026) CP-PROD-APR: ~~verificarea spațiului de furaje și de managerul local~~ — făcut 14.12.2026 (fișa gospodăriei din panoul managerului). Rămân: furnizori și prețuri de furaj (A09).
- [x] (12.12.2026) Mortalitatea reală e 10–11% (seriile 2026) — decis: rezerva din avans acoperă 11% (ECO-MORT 2026-12-12).
- [ ] (12.12.2026) Seria de primăvară mănâncă mai mult: versiune separată a schemei de furaje? Scheme pentru Monaco (semigrei, ~8 kg / pui la 80 de zile) și alte rase?
- [x] (12.12.2026) [implementat 14.12.2026: avansul și toate cantitățile de furaj se calculează din schema MASTER, `server/formulas.ts`] Avansul calculează furajul cu ~9,8 kg / pui (formula greutate / randament din `pricing`), iar schema FURAJ-60 din date reale dă 7,5 kg / pui pe 60 de zile — se aliniază avansul la schemă?
- [x] (12.12.2026) CP-ADMIN-DESKTOP: inventarele AD02–AD18, REC, ICA, VAMA, CON, AD-D copiate integral și verificate (hash) în `docs/architecture/admin-inventory/` + transcrierea chatului (PR #186).
- [x] (12.12.2026) AD01 recuperat (80/80) din chatul „Continuarea pregătirii businessului”; ML01–ML12 și MZ01–MZ12 copiate în `docs/architecture/role-inventory/`.
- [x] (12.12.2026) Client C01–C08 și Gospodar G01–G09 recuperate din chatul „Panou client Puii Mei” (`docs/architecture/role-inventory/`).
- [ ] (12.12.2026) Chatul ChatGPT cu linkurile `6b1da0d4…` și `6b1db035…` dă eroare 503 — necopiat (probabil chatul 04).
- [ ] (12.12.2026) Dashboard Master: M04 (574 funcționalități) prezentat de ChatGPT, așteaptă validarea fondatorului.
- [x] (12.12.2026) [implementat 14.12.2026: zilele 61–65, 1,15 kg / pui, configurabile în `/master/furaje`] Fereastră de sacrificare 60–65 zile configurabilă în MASTER, inclusă în necesarul de furaje (acum furaj doar până în ziua 60).
- [x] (12.12.2026) ~~Furaj livrat în 2 tranșe prin depozitul temporar~~ — decis de fondator (13.12.2026): aprovizionarea se face pe fiecare țarc, la începutul ciclului, cu tot necesarul.
- [x] (13.12.2026) Rotația celor 14 amplasamente — decis și implementat: doar pentru țarcul afară, după ziua 21; când vremea nu permite, gospodarul notează „rămâne la interior”.
- [ ] (14.12.2026) Escaladarea criticelor la ora exactă (4 h) cere un cron orar (Vercel Pro, cu plată); acum rulează zilnic și la deschiderea Admin › Comunicări.
- [ ] (12.12.2026) Curățarea branch-urilor (140, regula „sub 10”) — doar cu aprobarea fondatorului.

- [x] (09.12.2026) C02: coș cu hold temporar la checkout și expirare (GC08-03).
- [ ] (09.12.2026) C02: politică versionată pentru modificări automate pe etape; lock pe rând la versiuni concurente (ADR-022).

- [ ] (09.12.2026) C03: compoziția furajului declarată pe lot (azi doar tipul); corecțiile jurnalului versionate (original + corecție aprobată); timeline estimat vs confirmat (ADR-023).

- [x] (09.12.2026) Avans: fără restituiri; avansul (pui + furaj + % mortalitate) se recalculează la final din costurile reale, diferența se scade din restul de plată (fondator).

- [x] (09.12.2026) C04: rezerva pentru mortalitate în avans = cât să acopere 5% (fondator) → (pui + furaj) × 5/95.
- [ ] (09.12.2026) C04: mai multe colete pe aceeași comandă (ADR-020).

- [ ] (09.12.2026) C05: procedura veterinară aprobată pentru incidentele de temperatură (cine evaluează, în cât timp); la refuz / retragere nu există restituiri: decontul compensează în restul de plată (regula fondatorului, ADR-020); ETA și notificare de apropiere (ADR-021).

- [ ] (29.11.2026) MASTER: cont demo de **investitor** în simulare (azi simularea are manageri, gospodari, clienți; curierul intră cu PIN pe tură, fără cont).
- [ ] (29.11.2026) MASTER: A01/A07 pe date reale după aprobarea mufelor VAMA (V01–V06) și a surselor pentru curieri, furnizori, heatmap-uri.
- [ ] (29.11.2026) MASTER/A19: publicarea versionată a configurației VAMA (aprobare, rollback) — cere decizia fondatorului.

- [x] **Modelul „un lot pe rând + țarcuri de 40”** (PR #27) (vezi `plan-platforma.md` §1b): capacitate din numărul de țarcuri,
      subloturi pe țarcuri pornite la 40 de precomenzi, etapele 0–21–60 zile, greutate 4,8 kg (22 nov. 2026).
      Include **alocarea automată** (fără alegerea lotului de către client) și alegerea clientului „împărțire în
      gospodării” / „aștept o gospodărie pentru toată comanda” când nu încape într-una singură.
- [x] **Monitorizarea creșterii** (PR #28): jurnalul gospodarului (mutarea zilnică a țarcului cu GPS, intervenții,
      mortalitate, verificări veterinare), poza la 7 zile, alerte în admin („Monitorizare creștere”), traseul țarcurilor
      pe hartă și jurnalul vizibil clientului în „Comanda mea”.
- [x] **Pagina publică cu cifrele companiei** (PR #29, `/cifre`, link în footer): bani intrați în gospodării,
      venituri, cheltuieli, profit, taxe, investiții, gospodării, pui buc./kg, furaj; doar înregistrări confirmate.
- [ ] **Greutatea reală la livrare** (cântărită) pentru cifrele publice – acum kg sunt estimate (4,8 kg / pui).
- [ ] **Poziția live a țarcului** pentru client: acum se vede ultima mutare notată (cu GPS); live real ar cere un
      senzor GPS pe țarc – de discutat.
- [ ] **Harta suprafeței măsurate** (conturul pășunii desenat la verificarea în teren) – de adăugat peste traseul țarcurilor.
- [x] **Investiții cu rambursare** de către gospodar, la fiecare lot vândut (PR #35): rata pe pui livrat se setează pe
      fiecare investiție; ratele se înregistrează pe lot; progresul îl văd adminul, investitorul și gospodarul.
- [ ] **Suma reținută pe pui** la rambursare: **de stabilit** (22 nov. 2026).
- [x] **Anularea comenzii după plata avansului** – implementat 14.12.2026 (`lib/cancellation.ts`, `server/cancellation.ts`). Decis de fondator (13.12.2026): anulare liberă până la umplerea țarcului și cumpărarea puilor de o zi și a furajelor; după intrarea țarcului în producție clientul anunță dorința de anulare, care se face doar dacă altcineva preia precomanda (avansul se poate rambursa), altfel avansul se pierde; clientul e informat la precomandă și în contractul cu gospodăria. Istoric (22 nov. 2026): dacă alt client preia comanda anulată
      (integral sau parțial, aceiași pui din același țarc), avansul se poate rambursa integral sau proporțional cu puii
      preluați; dacă nu o preia nimeni, de stabilit ce se întâmplă cu avansul (puii și furajul sunt deja cumpărați).
      De gândit: lista de așteptare care preia automat locurile, termenul până la care se poate anula, cine returnează
      banii (gospodăria, direct clientului) și cum apare în registru și în contract.
- [x] **Căutare în Admin → Precomenzi** după număr, nume sau telefon — există (câmpul „Caută” din Admin › Precomenzi, `preorderRepository.search`); verificat 14.12.2026.
- [ ] **Comenzi pentru congelator** (cantități mari) pe lângă cele pentru consum imediat – anunțate pe „În curând” (PR #36).
- [ ] **Alte produse din gospodărie** la precomandă: borcane, afumături, păstrăvi – anunțate pe „În curând”, cu înscriere
      de interes (PR #36); precomanda lor e de construit.

- [x] **Etapa 3 – gospodar:** registrul de cheltuieli pe lot + documente (SHA-256, verificare admin). Fișierele stau
      deocamdată în baza de date (max. 3,5 MB); pentru volum mare → Vercel Blob.
- [x] **Etapa 4 – investitor:** investiții, cronologie, contracte descărcabile, transparența gospodăriei susținute.
- [x] **Loturi din panou**: gospodarul propune, adminul aprobă (sau respinge cu motiv); locuri calculate din precomenzi;
      anularea precomenzii de către client.
- [x] **Notificări pe email** (client, gospodar, admin) – pleacă doar după configurarea Resend.
- [ ] **WhatsApp Business API** pentru mesaje automate (acum: linkuri WhatsApp manuale).
- [x] **Mesaj pe pagina de precomandă** cât timp site-ul e în construcție: „Comenzile se confirmă după lansare” (PR #35;
      dispare cu `UNDER_CONSTRUCTION=0`).
- [x] **Dashboard închis (stil „aerial + sticlă”) pentru gospodar și investitor**; adminul rămâne simplu.
- [x] **„Comanda mea” în același stil de dashboard** (PR #30): gospodăria de sus cu țarcurile („Puii tăi · țarcul N”),
      cadranul creșterii, avans / rest la livrare, drumul comenzii în 7 pași, poza săptămânii.
- [ ] **Imaginea aeriană reală a fiecărei gospodării** în dashboard (acum una comună, generată) + pozițiile reale ale
      țarcurilor din măsurătoarea în teren.
- [ ] **Designul site-ului** – de reluat (utilizatorul nu e mulțumit de varianta actuală; lucrăm împreună).
- [x] **Zonele de livrare și prețurile** editabile din admin (PR #33 prețuri, PR #34 Admin → Zone de livrare: zone noi,
      taxe, zile, localități, activare/dezactivare, pragul de livrare gratuită).
- [x] **Editarea gospodăriilor demonstrative** din admin (PR #36): Admin → Gospodării → Editează (salvat peste datele din cod).
- [ ] **Modele de documente**: contract de consultanță pentru gospodari, contract de investiție, chitanță pentru avansul
      de hrană – de redactat cu juristul și încărcat în platformă.
- [ ] **Backup** periodic al bazei de date (Neon are istoric; de verificat planul).
- [ ] **Pozele de la livrări** mutate pe Vercel Blob când crește volumul (acum stau în baza de date).
- [ ] **Google Maps** (opțional): geocodare și distanțe reale pe drum pentru trasee (acum OpenStreetMap + calcul propriu).
- [ ] **Bază de date relațională completă** (schema Prisma) când crește volumul de date.

- [ ] **Clip animat real în hero** (Higgsfield, image-to-video): necesită plan plătit Higgsfield. Acum scena e animată
      în cod (nori, iarbă în vânt, semințe). Clipul se pune în `public/images/poveste/` și înlocuiește animația din cod.
- [ ] **Imagini Higgsfield pentru gospodării** (profilurile au încă imagini de rezervă) și pentru paginile interioare.

- [x] **Navigare clară** (PR #32): traseul „Acasă › …” pe site, „Panou admin › …” în panouri, iar pe telefon
      „← Înapoi la <pagina părinte>”.
- [ ] **Limitele pe IP pentru PIN** (SEC-007, 23 nov. 2026): 30 verificări/oră și 30 cereri/zi pe aceeași adresă IP.
      Clienții din aceeași rețea mobilă pot avea același IP (NAT) – de reevaluat după lansare, din jurnale.
- [x] **Admin › Astăzi + navigare de telefon ca într-o aplicație** (27 nov. 2026): bara de jos cu 4 taburi + „Meniu”,
      tabelele late devin carduri pe telefon.
- [x] **Același stil „Astăzi” pentru gospodar și investitor** (27 nov. 2026): gospodarul are „De făcut azi” (alerte
      de creștere, livrarea de azi, documente care expiră, jurnalul zilei, avansuri, colete, loturi de aprobat) și bara
      de jos cu cele 5 secțiuni; investitorul are aceeași navigare.
- [ ] **Notificare zilnică pentru gospodar din „De făcut azi”** (27 nov. 2026): aceeași listă, trimisă dimineața
      (SMS / e-mail prin outbox), cu legătura spre panou – pasul spre sarcinile zilnice din planul de scalare.
- [x] **Instalare ca aplicație (PWA)** (27 nov. 2026, unit în #97 pe 28 nov.): manifest + iconiță, ca panoul să se
      deschidă din ecranul telefonului fără bara browserului.
- [x] **Sarcinile zilnice de îngrijire în aplicație** (cerința fondatorului, 28 nov. 2026; mandat #62 7244222987):
      „Îngrijirea de azi” în panoul gospodarului: pașii programului lotului (hrană și apă de două ori, starea puilor,
      adăpostul în zilele 0–20, mutarea țarcului de la ziua 21, poza la 7 zile), fiecare cu „Făcut”; observația e
      opțională și o vede managerul local; mutarea și poza se bifează din jurnal (PR `claude/sarcini-ingrijire`).
- [ ] **Notificare push dimineața** pentru îngrijirea de azi (28 nov. 2026): service worker + Web Push peste PWA (#97);
      cere chei VAPID (secret nou, în lista de autorizări) și acordul gospodarului pe telefon. Pas separat.
- [ ] **Pașii veterinari în program** (vaccinări, tratamente): doar după ce îi stabilește medicul veterinar.
- [ ] **Neon: curățarea automată a branch-urilor** (amânat de fondator, 28 nov. 2026): secretul GitHub
      `NEON_API_KEY` (+ `NEON_PROJECT_ID`); pașii se dau fondatorului când reluăm.
- [x] **Izolarea simulării** (P0, 28 nov. 2026): precomenzile reale nu mai intră în loturile din „rădăcina temp” (#103,
      unit); managerii demo văd doar gospodăriile simulării, cei reali doar pe cele reale (`claude/simulare-scope-manager`).
      De făcut de fondator: închiderea precomenzilor la loturile demonstrative deschise din Admin → Loturi.
- [ ] **Direcție de design: bara laterală „glassy”** (27 nov. 2026, cerută de fondator – de ținut cont la toate
      modificările următoare de panou). Model: „Glassy Sidebar V5” (code.xr). Ce păstrăm din el:
      - panou flotant cu colțuri foarte rotunjite, fundal translucid (blur) peste imagine / culoare caldă;
      - stare **extinsă** (logo + nume spațiu, căutare „Caută pagini” cu ⌘K, grupuri „Principal / Lucru” cu titluri mici,
        element activ ca „pastilă” cu contur, contoare rotunde, puncte de stare, sub-elemente cu linie de arbore,
        comutator mod de noapte, utilizatorul jos) și **restrânsă** (doar iconițe, aceleași contoare ca bulină,
        numele în etichetă la trecere/atingere), cu butonul ‹ › pe margine;
      - aplicat la: bara din dreapta (desktop) din Admin / gospodar și foaia „Meniu” de pe telefon.
- [ ] **Dashboard admin mai atractiv pentru verificări și teste** (27 nov. 2026, cerut de fondator): de lucrat pe
      design împreună cu bara „glassy” (vezi mai sus). Pas 1 făcut (01.12.2026): MASTER pe telefon refăcut
      (antet compact, foaie de meniu, sarcini atingibile, hartă A01 pe România). Rămâne bara „glassy” pe PC.
- [ ] **Română / engleză** – amânat de utilizator (22 nov. 2026); întâi site-ul public, apoi panourile.
- [ ] **Comentariile din recenzii pe fișa publică** (29 nov. 2026): amânat de fondator („nu necesită discuție acum”);
      azi se publică doar nota medie.

- [ ] (30.11.2026) Comuna gospodăriei editabilă din fișa gospodăriei (acum se ia din localitatea cererii; contează pentru teritoriul managerului).
- [ ] (30.11.2026) Investitorul își rezervă singur contribuția din panou (acum adminul confirmă banii primiți în Regim › Finanțare).
- [ ] (30.11.2026) Canal propriu de cont pentru client la precomandă („vreau cont”), pe lângă invitația din Admin.

- [x] **Paletele temporare pe roluri** (handoff #62, 01.12.2026; făcut în PR-ul „palete pe roluri”): PR separat după telecomanda Client; registru central
      de teme, tokenuri semantice, numele rolului în antet. MASTER = Amethyst, Admin = Royal Sapphire (decizie fondator).
- [ ] **Telecomanda Client — rest**: desktop rafinat după primul feedback; legarea contractului semnat (încărcat de
      gospodar cu numărul comenzii) e gata, dar gospodarii trebuie anunțați să atașeze factura de avans la comandă.

- [x] **Admin › Prețuri (prețul pieței + adaosul)** — decis (13.12.2026): prețul pe kg se configurează direct, în Admin › Prețuri, ca celelalte prețuri; prețul pieței nu ține de proiect. Era: rămâne la Admin sau trece la MASTER?
      (propus 08.12.2026, ADR-012)
- [ ] **Ordinea de merge** propusă: #160 (docs CP-GC01) → #158 (palete) → #159 (jurnal pe sezon, după rebase) → P0 (08.12.2026)

## De configurat (Vercel / servicii)

- [ ] Deploy-urile de previzualizare Vercel eșuează la #196, #197 și #198 (13.12.2026), deși CI-ul și producția trec cu același
      cod. Cauza e în jurnalul Vercel (`vercel inspect … --logs`), pe care Claude nu îl poate citi din sesiune; de verificat
      variabilele de mediu Preview.
- [x] **GitHub Actions blocat de facturare** (13 dec. 2026, rezolvat de fondator în aceeași zi): după mutarea în PUIIMEI-RO, job-urile nu pornesc („payments
      have failed / spending limit”). Decizia fondatorului: plan / limită de cheltuieli sau repository public. Până
      atunci, testele se rulează local. Protecția ramurii `main` pe repository privat cere GitHub Pro.
- [x] **Vercel și Neon după mutare** (13 dec. 2026, rezolvat: Vercel reconectat, cheia Neon nouă verificată): reconectarea proiectului Vercel la `PUIIMEI-RO/repository-puiimei`,
      dacă primul commit nou nu primește status Vercel; secretul `NEON_API_KEY` cu cheia curentă.

- [ ] `MASTER_USERS` în Vercel, doar dacă alt administrator în afară de fondator trebuie să intre în MASTER (08.12.2026).

- [ ] **SMS pentru PIN-ul clientului** (Twilio): `TWILIO_ACCOUNT_SID`, `TWILIO_AUTH_TOKEN`, `TWILIO_FROM` în Vercel. Până atunci
      PIN-ul pleacă pe email (dacă e configurat Resend) sau apare în Admin → Precomenzi, cu buton „Trimite pe WhatsApp”.

- [ ] **SESSION_SECRET** în Vercel → Environment Variables (minimum 32 de caractere aleatorii), apoi Redeploy.
      **Obligatoriu înainte de merge la PR-ul de securitate (SEC-001)**: fără el, autentificarea și PIN-urile se opresc.
- [ ] **Resend** (`RESEND_API_KEY`, `EMAIL_FROM`, ex. „Puii mei <comenzi@puiimei.ro>”): emailul cu linkul
      „Comanda mea” și celelalte emailuri pleacă doar după configurare.
- [ ] **Vercel Blob** pentru fișiere mari (opțional; documentele merg și fără, până la 3,5 MB).
- [ ] **`ADMIN_NOTIFY_EMAIL`** în Vercel: adresa care primește alertele (precomenzi, solicitări, mesaje).
- [x] **Conectorul Higgsfield** conectat (plan gratuit: doar modelul de imagini `z_image`, fără video).

## De completat pe site

- [ ] **Aplicarea efectivă a completării după mortalitate** (alocare pe loturile propuse, livrări separate, restituire):
      azi doar propunere în Admin. (09.12.2026, ADR-017)

- [ ] **Echipamente (G06): praguri de aprobare, SLA, mentenanță preventivă, categoriile critice** — azi politică în cod
      (`G06-ECHIPAMENTE`), de mutat în MASTER după decizie. (09.12.2026, ADR-016)

- [ ] **Rata / formula rezervei pentru mortalitate (ECO-MORT)**, politica de restituire și livrările decalate: azi
      modelul întoarce „indisponibil” până la decizie. (09.12.2026, ADR-017)

- [ ] **Precizie cadastrală a planului DXF**: azi transformarea Stereo70 → WGS84 are ~3 m (EPSG:15995); TransDatRO (grila
      ANCPI) dacă e nevoie de precizie de cadastru. (09.12.2026, ADR-014)

- [ ] **Coordonatele exacte ale fiecărei gospodării** (GEO-80): fără ele, comenzile cu livrare nu se alocă. Azi vin din
      localitate; sursa exactă va fi măsurătoarea DXF (P1b). (08.12.2026)

- [x] **Rotația de 14: de la ziua 1 sau de la ieșirea pe pășune (ziua 22)?** Decis de fondator (13.12.2026): doar țarcul afară, după ziua 21 sau cum permite vremea; implementat în #211 (`rotationStartDay = 22`). CP-GC01 spune ziua 1, modelul publicat spune
      21 de zile în interior. Implicit ziua 1 (`CYCLE_POLICY.rotationStartDay`); de validat cu medicul veterinar. (09.12.2026)

- [ ] **Datele de plată ale fiecărei gospodării** (titular, IBAN, bancă, preț furaj): Contul meu → Vedere gospodar →
      „Contul pentru avansul de hrană”. Fără ele, clienții nu pot plăti avansul.
- [x] **Prețul pieței editabil din admin** (PR #33, înlocuit 13.12.2026 de prețul pe kg setat direct): Admin → Prețuri (piață + adaos, cu istoric). Implicit 30 lei/kg + 20%
      = 36 lei/kg; de actualizat periodic (surse: industrial ~35 lei/kg, pui de țară ~55–60 lei/kg în București, 2026).
- [x] **Fără livrare gratuită** (decizie 22 nov. 2026); pragul se poate pune oricând din Admin → Zone de livrare.
- [ ] **Prețurile implicite din avans:** furaj 3,50 lei/kg și pui de o zi 7 lei/pui sunt orientative
      (`src/lib/pricing.ts`); fiecare gospodărie își setează prețurile reale în panou.

- [ ] **Fotografii reale** ale gospodăriilor în `public/images/gospodarii/` (acum se afișează imagini de rezervă).
- [ ] **Datele gospodăriilor** sunt demonstrative: 5 gospodării în Moldova-Sulița, Fundu Moldovei, Vatra Moldoviței,
      Ciocănești, Breaza (22 nov. 2026); nu mai există loturi demo. De înlocuit cu cele reale.
- [ ] **După merge la #30**: Admin → Utilizatori → „Șterge datele de test” (scrii STERG) pe site-ul live, ca să plece
      precomenzile, loturile, pozele și documentele de test.
- [ ] **Conturile de test**: Admin → Utilizatori → „Creează conturile de test” (parolele apar o singură dată).
- [ ] **Conturile reale** ale gospodarilor și investitorilor, create din Admin → Utilizatori și trimise pe WhatsApp.

## La înființarea firmei (amânat de utilizator)

- [x] **Denumirea**: ECORATE S.R.L. (logo în `public/brand/`, frunza = „D” → ECORATED).
- [ ] **Datele companiei** în `src/lib/site.ts`: CUI, nr. Reg. Com., adresă, telefon (acum `+40 700 000 000`).
- [ ] **Modelele de contract** și chitanța pentru avansul de hrană, cu datele firmei.

## De verificat juridic

- [x] **Onorariul procentual** (ADR-001): înlocuit de economia în lei/kg (ADR-002, 29 nov. 2026).

- [ ] **Contractul de creștere** tripartit (client – gospodărie – ECORATE consultant), model în `/comanda/<cod>/contract`:
      clauza pentru pierderile de pui, semnarea electronică, datele firmei (22 nov. 2026).

- [ ] **Mai multe loturi simultane** în aceeași gospodărie (sau un singur lot pe rând, cu țarcuri pornite eșalonat) –
      ce permite legea pentru sacrificarea în gospodărie și vânzarea directă (22 nov. 2026).

- [ ] **Limita de păsări** pentru sacrificarea în gospodărie și vânzarea directă: am pus 10.000 / an (Ordinul ANSVSA
      6/2024, de verificat textul final) și 300 / lot (recomandare practică). De confirmat la DSVSA Suceava, plus
      zona în care e permisă vânzarea (județ / județe limitrofe).

- [x] Rolul ECORATE: **decis de fondator 13.12.2026** — nu e intermediar; plătit doar de gospodărie, facturează consultanță și
      administrare pe contract și mandat; nimic din producție nu trece prin contul ECORATE (SC-041).
- [ ] Vânzarea directă și sacrificarea în gospodărie.
- [ ] Contractul de consultanță și administrare + mandatul gospodar–ECORATE: modelul validat de jurist.
- [ ] Facturile de onorariu ECORATE (13.12.2026): contabilul confirmă cota TVA, mențiunile obligatorii și fluxul
      e-Factura (ANAF); platforma nu transmite în e-Factura. Datele fiscale reale ECORATE se completează în MASTER ›
      Facturare ECORATE după înființare; ale fiecărei gospodării, în Admin.
- [ ] Plata avansului pentru hrană direct gospodăriei (contract, chitanță/factură).
- [ ] Confirmarea primirii la livrare (să nu limiteze drepturile consumatorului).
- [ ] Formularea pentru investitori.
- [ ] GDPR: poziții GPS, fotografii, semnături, documente.

## La lansare
- [ ] **Fotografii autentice pentru prima pagină** (12 dec. 2026): cele 3 fotografii din `public/images/acasa/` (gospodăria,
      pui de vară, pui de iarnă) sunt generate (ilustrative); înainte de lansare se înlocuiesc cu fotografii reale,
      autorizate, din gospodăriile partenere (aceleași nume de fișiere).

- [ ] **Grafica finală aprobată** (handoff #62): se aplică din aceeași configurație de teme înainte de lansare; până
      atunci paletele temporare rămân în preview.
- [ ] **Paletele pentru Curier, Reprezentant operațional, Financiar, Suport**: sunt în registru, se aplică când aceste
      roluri primesc panou propriu.

- [ ] Scoaterea ramei „UNDER CONSTRUCTION” (bandă negru-galben + text transparent): în Vercel `UNDER_CONSTRUCTION=0`,
      apoi Redeploy. Site-ul e live între timp („under construction live”).
- [ ] `MAINTENANCE_MODE` să rămână șters / `0` (altfel vizitatorii văd doar pagina „Site în construcție”).

## Actualizare CP-GC01 — 08.12.2026
Decizii neînchise, vezi §11 [baseline](architecture/CHECKPOINT-G01-G09-C01-2026-12-08.md): legal 100 km/PJ/contract, veterinar rotație/repaus, rată rezervă și refund/decont fracționat, SLA, GIS și GPS/temperatură, retenție. Nu le marca validate.

- [ ] (14.12.2026) Reconcilierea pe toate listele (`docs/architecture/reconciliere/README.md`) propune ordinea următoarelor module:
  1. panoul managerilor: calendarul sacrificărilor și livrărilor (ML09 / MZ09), analize zonale (MZ10), echipa ML sub MZ (MZ02), activitate și remunerație proprie (ML11 / MZ11), controale programate (MZ04);
  2. configurările mutate din cod în MASTER (M02 / M03): rezerva de mortalitate, GEO-80, politica de sacrificare, regulile de alocare;
  3. Admin: registrul bunurilor și mentenanța (AD17), registrul riscurilor și continuitatea (AD18).

  Aprobat de fondator (14.12.2026, „Uneste si incepe in ordine”). În lucru:
  - [x] calendarul sacrificărilor și livrărilor (ML09 / MZ09), `/cont/manager/sacrificare`;
  - [ ] analize zonale (MZ10), echipa ML sub MZ (MZ02), activitate și remunerație (ML11 / MZ11), controale programate (MZ04);
  - [ ] zona 2 (MASTER), zona 3 (Admin AD17 / AD18 / AD10), zona 4 (sesizări C06).
  - [ ] Pragurile „zi aglomerată” (3 gospodării / 600 pui) și orizontul de 21 de zile sunt în cod; de mutat în MASTER odată cu zona 2.
