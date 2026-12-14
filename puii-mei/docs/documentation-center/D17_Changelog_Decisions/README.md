# PUII MEI — D17 Changelog Decisions

> Revizie 11.12.2026: document istoric; decizia CP-PROD-APR-20261211 prevalează prospectiv (60 zile, furaje integral per țarc, depozite temporare exclusiv furaje).

Versiune 0.1 | 30.11.2026 | Specificație de lucru. Funcțiile live, rutele și controalele trebuie confirmate prin dovezi as-built. Nu constituie autorizare de lansare.

## Decizii și versiuni
- 29–30.11.2026: ICA/VAMA, 16 module, 150 pagini, MASTER.
- E01–E10: tarife lei/kg configurabile, separare principal/beneficiu/cash/profit.
- E06 Rev.02: finanțare individuală parțială/integrală; mutare la 100% confirmat în implementare, activare după verificare.
- 30.11: cerere conturi DEMO pentru toate perspectivele.
- 30.11: Documentation Center D01–D17.

PR-uri de referință: #130, #131–#138, #135 (checkpoint draft), #62 (coordonare). Starea fiecărui PR/deploy se verifică separat.

## Regula de schimbare
Orice PR funcțional actualizează documentele afectate, ID cerință, descriere, versiune, responsabil, teste și dovadă. Păstrează istoricul; diferențe între specificație/cod se înregistrează, nu se ascund.

## Registru deschis
Validări juridice/fiscale/veterinare; rute și conturi DEMO; schema completă as-built; proceduri de backup/restaurare testate; facturi și costuri reale; capturi interfețe live.

## As-built — 30.11.2026 (Claude)
- #139 Economie E01–E10: scenarii lei/kg configurabile, Balance Engine, piața de finanțare fără suprafinanțare, regula de 80 km; Simulation Center funcțional (circuit T001–T014, excepții). D02 / D14.
- Mediul DEMO (mandat 7265032314): gardă, conturi pe roluri reale, comutare de perspectivă auditată, link de activare unic, reset, mesaje oprite. D10 `MEDIU_DEMO.md`.
- Documentation Center în MASTER (`/master/docs`) și **Ajutor** pe fiecare cont (manualul profilului din D05). Documente AS-BUILT generate din cod (D05 roluri, D08 rute, D09 dicționar DB) + test de actualitate: **nicio modificare funcțională fără documentația aferentă**.

## Checkpoint R/C — 30.11.2026
- Specificație transversală: [D18](../D18_Risk_Management_Continuity/README.md). Integrare conceptuală; implementarea și validarea rămân distincte.
- Specificație transversală: [D19](../D19_Commercial_Architecture/README.md). Integrare conceptuală; implementarea și validarea rămân distincte.

## Decizie fondator — 30.11.2026, 11:25
DEMO rulează pe baza actuală (toate datele de azi sunt fictive), fără bază separată; pornit / oprit din MASTER → Conturi DEMO, auditat. La lansare: se șterg datele și DEMO se oprește (D10 `MEDIU_DEMO.md`).

## Decizie fondator — 30.11.2026, 12:05–12:09 · circuitul-pilot
Golirea bazei din MASTER (`GOLESC BAZA`), apoi circuitul refăcut prin canalele reale, fiecare pas din contul responsabil
(managerul local evaluează cererile, măsoară terenul, pornește și predă implementarea). As-built: manager local cu acțiuni
proprii, finanțarea modernizării persistată pe gospodărie (deviz, contribuții, activare), loturi doar după activare,
conturi de manager / client din Admin › Utilizatori, legarea comenzilor de contul de client, MASTER → Proveniență,
scenariul `e2e/scenarii/circuit-pilot.spec.ts` + workflow manual „Circuit-pilot (live)”. D03 `CIRCUIT_PILOT.md`, D05 M03, D10.

## Checkpoint fondator — 30.11.2026, 14:46 · protecție temporară și matrice de gap
Protecția server-side pe ambele domenii (parolă din secret Vercel, cookie cu amprentă, acțiunile publice verificate pe
server), banda „Under construction” scoasă. Matricea de gap M00–M16 / UI01–UI18 și propunerea de izolare DEMO (ramură Neon,
fără ștergeri): D07 `GAP_M00-M16_UI01-UI18.md`. UI01–UI18 și noile module (Page Assistant, MASTER AI etc.) așteaptă
specificația exactă. Nu s-a pornit circuitul live, nu s-au șters date, nu s-au schimbat permisiuni reale.

## MASTER — bara paginilor fixă (30.11.2026, #144)
Cererea fondatorului: bara cu paginile modulului (A01 … A20) rămâne fixă sus, fără derulare orizontală (se așază pe mai
multe rânduri), iar paginile modulului activ apar și în panoul din stânga, sub ramura lui. Cod: `MasterShell.tsx`;
test: `e2e/master-a01.spec.ts`. Manual: D05 `MASTER.md`.

## Reconciliere UI01–UI18 / R01–R12 / C01–C10 — 30.11.2026, 16:30
Lista UI01–UI18 confirmată (checkpoint GPT pe #62). D07 v2: matrice ID → cod → ICA → VAMA → test → status, dependențe,
PR-uri etapizate P1–P10 și planul DEMO reversibil (ramură Neon, fără cutover). Fără implementare, migrare sau merge.
## UI11 Triple QR + Dual Photo — 30.11.2026 (#149)
Al treilea cod pe etichetă (gospodar) pentru predarea din gospodărie, cu fotografie; corelare cu ridicarea curierului
și primirea clientului; ridicarea fără predare = excepție auditată (nu blochează); stare comună în Admin › Livrări.
Mandat fondator 16:35: Claude completează, revizuiește și gestionează singur implementarea, cu teste pe faze.

## Digital Order Passport — 30.11.2026 (#150)
Proiecție pură din precomandă, lot, colet și decont (fără copii, fără date personale în intrări), afișată clientului și în
Admin › Comenzi; estimările viitoare marcate. Teste: `passport.test` (unit), `e2e/passport`.

## UI15 „Impactul nostru” — 30.11.2026 (#151)
Pagina publică `/impact`, distinctă de `/cifre`: indicatori agregați reali (decontări, investiții semnate, modernizări),
prag de publicare 3 gospodării, simularea exclusă, banner DEMO. Teste: `impact.test`, `e2e/impact`.

## UI06 Notification Center — 30.11.2026 (#152)
Cutia din aplicație per utilizator: tabelul nou `control.inbox` (turnul ICA v3, upgrade idempotent; un rând per
utilizator, plafonat la 200, actualizat atomic), alimentată de aceleași notificări ca e-mailul; clopoțel cu contor în
antet, lista pe `/notificari` (adminul: `/admin/notificari`, în spațiul lui). Excepțiile Triple QR notifică adminii.
Siguranță: catalogul demo se mai inserează doar la prima trecere pe turn, deci o versiune nouă după golirea bazei nu
readuce gospodăriile demo. Teste: `inbox.test`, `e2e/notificari`, upgrade v2 → v3 verificat local.
## Optimizare — 30.11.2026
Admin › Documente: cheltuielile citite o singură dată (nu o interogare pe gospodărie), totul în paralel.

## Grafica după machete pentru fazele noi — 30.11.2026, 20:40
Cererea fondatorului: „pentru fiecare modifică grafica după cum e macheta”. `/impact` după macheta 21 (hero, 4 + 3
indicatori cu pictograme și marcaj DEMO, clarificarea, 3 panouri: evoluția gospodăriilor, încasări / transferuri /
contribuții pe luni, schema pe regiuni de dezvoltare, banda de metodologie); contribuțiile achitate statului (taxe cu
document fiscal) și profitul „în validare” adăugate. Pașaportul comenzii cu etapele clientului (macheta 07); Triple QR ca
etape cu pictograme; predarea coletului, cererile și secțiunile managerului, notificările în stilul panourilor (06/05).

## Hartă reală peste tot — 30.11.2026, 21:31 (#155)
Cererea fondatorului: „integrează o hartă reală peste tot și preview pe zona localităților”. Leaflet + OpenStreetMap /
satelit Esri (fără chei; atribuirea obligatorie afișată). MASTER A01 pe hartă reală (întunecată / satelit / schemă),
widgetul MapRO din toate modulele MASTER, `/gospodarii` (toate gospodăriile), `/gospodarii/[slug]`, `/impact`, manager
(teritoriu, gospodărie, cereri), admin (gospodărie, cereri), gospodar și investitor (în locul imaginii ilustrative),
pagina comenzii clientului. Coordonatele localităților: fișa gospodăriei → căutare OpenStreetMap Nominatim (o dată per
localitate, cache în `settings`) → reședința județului (marcată „aproximativ”). Gospodăriile noi primesc coordonatele la
creare. Fără date personale pe hartă.

## MASTER pe telefon refăcut — 01.12.2026
Observația fondatorului (capturi de pe telefon): „neatractiv și neintuitiv”. Fără ramă „telefon în telefon” pe ecran
îngust, antet compact cu meniu în foaie de jos, taburi pe un rând, sarcini cu pași atingibili și progres, hartă A01
centrată pe România. Detalii în D15.

## Telecomanda Client (mobile-first) — 01.12.2026
Handoff GPT în #62 (19:10), confirmat de fondator (21:10). `/cont/client`: Comanda mea · Creștere · Ajutor; selector de
comenzi; cartonașe pe țarc; țarc → jurnal, fotografii, gospodărie; livrarea ca acțiune principală la plecarea coletului.
Decizia fondatorului (21:15): clientul vede **factura de avans** și **contractul client – gospodărie** ale comenzii lui;
celelalte facturi rămân la alte permisiuni. Acte legate de comandă prin câmpurile opționale `preorderId` /
`invoiceKind` (fără migrare). VAMA client: `clientMayOpen` (pur, testat) + `requireClientResource` (server, audit la refuz).
Paletele temporare pe roluri: PR separat (MASTER = Amethyst, Admin = Royal Sapphire, decizie fondator).

## Palete temporare pe roluri — 01.12.2026
Handoff #62: registru central de teme, tokenuri semantice, tema din layout-ul rolului activ, numele rolului în antet.
MASTER = Amethyst, Admin = Royal Sapphire (decizia fondatorului, 21:15). Detalii în D15. Grafica finală: la lansare.

## Jurnalul Gospodarului pe sezon și pe țarc (04.12.2026)
Mutarea în sezonul de vară și așternutul în sezonul de iarnă folosesc sezonul lotului și ziua fiecărui țarc pornit.
Azi și detaliul Managerului citesc aceleași notări pe țarc; iarna nu apar alerte de mutare. Confirmarea schimbării
așternutului nu colectează poziția. Nu se modifică notările existente, durata implicită sau rutele. Probe mobile:
`e2e/ingrijire.spec.ts`. Schema de stocare rămâne aceeași (un tip nou în jurnalul existent).

## Actualizare CP-GC01 — 08.12.2026
CP-GC01-20261208: G 9/9, C01 31/31; clarificări G05 14 circuit/fără GPS zilnic, G09 80 geodezic și GPS la cerere, avans temporar, Admin vs Master, OTP/PJ/adresă. Noile decizii prevalează prospectiv.

Sursă normativă: [Baseline G/C01](../../architecture/CHECKPOINT-G01-G09-C01-2026-12-08.md). [Mandat Claude](../../architecture/CLAUDE-MANDAT-G01-G09-C01-2026-12-08.md). Validat funcțional, nu implementat implicit.

## CP-GC01 — P0 (08.12.2026, Claude)
- Reconciliere cod ↔ CP-GC01: `architecture/P0-RECONCILIERE-CP-GC01-2026-12-08.md` (as-built / parțial / lipsă; contradicții:
  GEO-80 rutier și neaplicat în fluxul real, ciclu 60 vs 70, legarea clientului după e-mail).
- SEC: MASTER ≠ Admin, drept MASTER explicit (`MASTER_USERS`), gărzi pe fiecare pagină și acțiune; ADR-012; teste GC-01.
- P1a GEO-80 (08.12.2026): eligibilitate geodezică WGS84 ≤ 80 km (limita inclusă), pe server, fail closed, la alocarea
  automată, împărțire, așteptare și alocarea manuală; decizia versionată rămâne pe comandă; ADR-013; teste GC-09.
- P1b GIS-01 (09.12.2026): plan măsurat DXF (Stereo70 → WGS84 identic cu PROJ), versiuni imutabile, încărcare de managerul
  local, aprobare admin → poziția exactă a gospodăriei pentru GEO-80; anexă de tipărit pe versiune; ADR-014; teste GC-03.

## CP-GC01 — P2a (09.12.2026, Claude)
- Ciclul planificat de 70 de zile din politica versionată `G05-CICLU` (nu mai e 60 scris direct); rotația de vară în 14
  amplasamente (poziția zilei, 5 rotații / 70 zile, 14 → 1); ADR-015; teste GC-04 (planul).
- P2b: mutarea zilnică pe țarc arată amplasamentul zilei, se confirmă cu fotografie, fără GPS; poziția e calculată pe
  server și păstrată în jurnal (`position`); E2E `ingrijire` actualizat.

## CP-GC01 — P3a (09.12.2026, Claude)
- Echipamente și incidente corective (G06): inventar, raport (gospodar / manager), evaluare → verificare (manager),
  închidere doar de admin; incidentul critic blochează locurile libere (G07), fără anularea comenzilor; închiderea le
  reactivează. Capacitate teoretică / operațională / comercială (pur). Turn v4: `equipment`, `equipment_incidents`. ADR-016.

## CP-GC01 — P4a (09.12.2026, Claude)
- ECO-MORT ca model pur: avans = necesar + rezervă temporară; rezerva nu e taxă și se închide la 0; rest de plată
  independent de folosirea rezervei (1200 / 550 / 650); restituire dacă avansul depășește totalul; compensare din alte
  loturi la același preț, doar cu informarea acceptată; rata rezervei nedecisă → „indisponibil”. ADR-017.
- P4b (09.12.2026): acordul opțional pentru completare la precomandă (versionat), clauza de mortalitate în contract,
  propunerea de completare pe comanda din Admin (sezon, 80 km, locuri, același preț; fără acord → indisponibil).
- C04 (09.12.2026): decont pe livrare – credit proporțional al avansului pe pui livrați, sold per livrare,
  regularizare finală fără dublare, idempotent. Model pur + teste (GC08-06). Afișat pe pagina comenzii (client) și
  în Admin la „Plăți”, după cântărire și predare; E2E `decont-livrare`. ADR-020.

## CP-GC01 — P6a (09.12.2026, Claude)
- C01: comenzile nu se mai leagă de contul clientului după e-mail la crearea contului; clientul le leagă din pagina
  comenzii după PIN (verificare), cu e-mailul comenzii = al contului, atomic. ADR-019.

## CP-GC01 — P5a (09.12.2026, Claude)
- GPS-LOG: poziția curierului la ridicare, la fiecare predare și la cerere autorizată (admin, tura activă); precizie,
  oră, sursă; proaspăt / ultim cunoscut / indisponibil, fără poziții inventate. ADR-018; teste GC-12.

- P4b (09.12.2026): acordul opțional pentru completare la precomandă (versionat), clauza de mortalitate în contract,
  propunerea de completare pe comanda din Admin (sezon, 80 km, locuri, același preț; fără acord → indisponibil).

## Actualizare CP-GC08 — 09.12.2026
CP-GC08-20261209: C02 38, C03 33, C04 34, C05 44, C06 42, C07 38, C08 38; G05 geometrie clarificată; C01 31, G01–G09 menținute.
[Baseline integral](../../architecture/CHECKPOINT-G01-G09-C01-C08-2026-12-09.md) · [Manual](../D03_Operational_Manual/CP-GC08-MANUAL.md) · [Mandat Claude](../../architecture/CLAUDE-MANDAT-G01-G09-C01-C08-2026-12-09.md). Aprobarea funcțională nu este dovadă de implementare/testare/lansare. Fără merge sau deploy.

## CP-GC08 — C02 (09.12.2026, Claude)
- Contractul e o fotografie versionată, cu amprentă SHA-256, înghețată la alocare. Fiecare parte a unei comenzi
  împărțite are contractul ei (GC08-02). Substituirea gospodăriei cere motiv și anunțarea clientului, iar istoricul nu
  se suprascrie (GC08-04). ADR-022; E2E `contract-versiuni`.

## CP-GC08 — C05 (09.12.2026, Claude)
- Dovezi obligatorii la fiecare oprire: fotografii, temperatură, GPS real sau excepție GPS cu motiv (auditată, escaladată,
  fără coordonate inventate). Temperatura în afara 0–4 °C deschide un incident: la predare coletul nu se predă până la
  decizia autorizată a adminului („conform după evaluare” sau „retras”), luată cu notă. Fotografiile de recepție ale
  clientului au și locația telefonului, opțional, ca dovadă de rezervă; adminul vede distanța față de locul predării.
  Excepția GPS a curierului e coroborată de client (fără semnal la amândoi, fiecare cu motivul lui) sau marcată
  nesusținută și escaladată, dacă telefonul clientului a dat locația. ADR-021; E2E `livrare-dovezi`.
- C05 (09.12.2026): incidentele de predare raportate de curier (client absent, refuz, lipsă, deteriorare) au descriere,
  fotografie și GPS (sau excepție). Blochează predarea până la decizia cu notă a adminului: „reîncearcă” sau „retras”.
- ECO-MORT (09.12.2026, fondator): rezerva din avans acoperă 5% mortalitate: (pui + furaj) × 5/95. Apare separat în
  precomandă și pe pagina comenzii; contractul, Art. 2, o menționează. ADR-017.
- C02 / GC08-03 (09.12.2026): coșul în checkout. Propunerea de împărțire ține locurile pe toate loturile, tot sau nimic,
  timp de 15 minute. Checkout-urile simultane nu depășesc capacitatea. Expirarea eliberează doar locurile ținute, iar
  confirmarea transformă hold-ul în rezervare. ADR-022; E2E `cos-checkout`.

## CP-GC08 — C03 (09.12.2026, Claude)
- Jurnalul ajunge la client fără coordonate și fără autori interni; harta traseului țarcurilor a fost scoasă din pagina
  clientului. Clientul vede mortalitatea reală a lotului și efectul estimat pe comanda proprie, plus furajul fără costuri.
  ADR-023; E2E `productie-client`.

## G05 — traseu simulat (09.12.2026, fondator + Claude)
- Cele 14 amplasamente se simulează în conturul măsurat (bloc 2 × 7 în inel, 14 lipit de 1). Mutarea confirmată duce
  țarcul pe poziția următoare (nu după calendar). Managerul compară traseul cu cel proiectat și confirmă verificarea în
  teren după închiderea circuitului. Clientul vede o schiță fără coordonate. ADR-024; E2E `traseu-tarc`.

## CP-GC08 — C06 (09.12.2026, Claude)
- Sesizări structurate: categorie, prioritate automată, responsabil automat, termen cu escaladare (politică propusă),
  conversație publică și note interne invizibile clientului, flux cu acceptarea sau contestarea soluției, evaluare.
  O problemă semnalată la primire devine automat sesizare; P1 (siguranță) blochează coletele nepredate din lot. Turnul
  ICA v5. ADR-025; E2E `sesizari`.

## CP-GC08 — C07 (10.12.2026, Claude)
- Notificări pe eveniment canonic: importantele imediat (aplicație, e-mail, SMS după preferințe), informativele în
  rezumatul săptămânal, comercialele doar cu acord valid verificat la expediere. Deduplicare pe eveniment / destinatar /
  canal / șablon. Evidența comunicărilor (expediat ≠ citit), fără adrese în ea. Șabloane RO / EN. Preferințele
  clientului pe pagina comenzii; „Comunicări” în Admin. Turnul ICA v6. ADR-026; E2E `c07-notificari`.
- Decizia fondatorului (10.12.2026): rezumatul săptămânal pleacă automat după ultima îngrijire a puilor din săptămână
  (toți pașii confirmați duminică sau în ultima zi a lotului); la cerere, rezumat parțial pentru săptămâna incompletă.

## CP-GC08 — C08 (10.12.2026, Claude)
- Sesiuni pe server, revocabile individual, pentru toate rolurile. Clientul: parolă + cod pe e-mail la fiecare sesiune
  de browser, fără „ține-mă minte”, 12 h / 2 h (propus). Celelalte roluri: 14 zile, ca înainte, până la decizie.
- „Setări și securitate” pentru client: sesiuni active, rectificare cu istoric, export JSON, cerere de dezactivare cu
  obligații active. „Cereri de cont” în Admin: dezactivare fără ștergere. Turnul ICA v7. ADR-027; E2E `c08-securitate`.

## CP-GC08 — P8 (10.12.2026, Claude)
- Matricea de acceptanță GC08-01…20 (`P8-ACCEPTANTA-CP-GC08-2026-12-10.md`):
  - 15 criterii implementate și testate;
  - 3 parțiale: 07, 13, 18;
  - 1 blocat: 08, plățile;
  - 1 neimplementat: 12, asistentul AI.
- Teste noi: circuitul sintetic G → C (GC08-20) și testele negative pe C07 / C08 (GC08-19).
- Decizia fondatorului (10.12.2026): **nu există rambursare** (confirmă modelul de avans din 09.12). Criteriul
  GC08-07 „refund aprobat” nu se aplică. Textele din cod și din Admin care mai vorbeau de „restituire” au fost corectate.

## C08 pasul 2 + corectură (10.12.2026, Claude)
- Agenda de adrese versionată, cu reevaluare GEO-80, și schimbarea e-mailului prin cod pe adresa nouă. Notificările
  merg la contactele verificate ale contului (ADR-027).
- **Corectură:** ziua lotului se calculează pe calendarul României (`calendarDaysSince`), nu din ore. Înainte, un lot
  pornit în timpul orei de vară trecea iarna la ziua următoare la 23:00. Pe serverul în UTC trecea abia la 02:00.

## CP-PROD-APR — pasul 1 (11.12.2026, Claude, peste #185)
- Ciclul implicit e de 60 de zile (`CYCLE_POLICY` versiunea 2026-12-11), fără modificări retroactive. Inventarul
  loturilor neîncepute cu durata veche și migrarea explicită, cu confirmare și audit, sunt în Admin › Loturi. ADR-028;
  E2E `ciclu-60`.
- Testele adaptate la 60 de zile. Un lot vechi de 70 de zile e testat separat (versionat).

## CP-PROD-APR — pasul 2 (11.12.2026, Claude, peste #185)
- GL-APR-001: schema de furaje FURAJ-60, propusă la cererea fondatorului. Se aprobă în MASTER.
  - 12.12: recalculată pe seriile reale 2026 ale fondatorului (`DATE-REALE-SERII-2026.md`: 1,2 kg în zilele 0–20,
    8,75 kg până în ziua 65, carcasă ~3,7 kg): 1,2 + 2,8 + 3,5 = 7,5 kg / pui pe 60 de zile;
  - înlocuiește prima variantă de 6,6 kg, făcută din repere pentru rase mai ușoare.
- Necesarul exact pe țarc, recepția pe țarc și fază (trasabilitate), consumul și pierderile separat, spațiul
  declarat și verificat, gărzile pornirii țarcului (doar cu schema aprobată) și excepțiile documentate.
- Turnul ICA v8. ADR-029; E2E `furaje`.

## ECO-MORT 2026-12-12 (fondator: „ajustează”)
- Rezerva pentru mortalitate trece de la 5% la **11%**, mortalitatea reală din seriile 2026 (ADR-017).
  `mortalityPolicyAt` păstrează procentul în vigoare la data contractului sau a comenzii.

## Website: prima pagină după macheta 19 (12.12.2026, Claude)
- Fondatorul: „îmi place asta pentru home website, modifică”. Prima pagină refăcută după
  `design-references/19-website.jpg` (detalii în D15).
- Fotografiile sunt generate (Higgsfield, ilustrative) și urmează să fie înlocuite cu imagini autentice.
- Fostul hero animat (ilustrație) și povestea în 7 pași au fost scoase de pe prima pagină.

## Migrarea repository-ului (13.12.2026, Claude)
- Repository-ul a fost mutat în organizația **PUIIMEI-RO**, cu numele `repository-puiimei` (fondator). Referințele au fost
  actualizate, iar auditul e în D10.
- Deschis: GitHub Actions e blocat de facturare (fără plăți activate); Vercel și Neon de confirmat la primul commit nou.
- 13.12, mai târziu: Actions, Vercel și Neon confirmate funcționale după mutare; linkurile din Notion actualizate (18 pagini); ChatGPT autorizat pe organizație. Migrarea e încheiată.

## E2E în 3 job-uri paralele (13.12.2026, Claude)
- La cererea fondatorului: durata CI scade de la ~25 la ~10 minute, cu rezervă față de limita de timp (detalii în D14).

## CP-ADMIN-DESKTOP-20261212 — surse, mandat și verificare
AD01–AD18, REC 36/36, ICA și Admin Desktop aprobate funcțional. ML01–ML12: 481; MZ01–MZ12: 915. Aprobările nu echivalează cu implementare. Inventarele literale pe sub-ID nu sunt integral recuperate; nu le reconstrui/renumerota, păstrează ML10 excluderile originale. Aplică prospectiv deciziile CP-PROD-APR și ECO-MORT: ciclu 60 zile, aprovizionare integrală per țarc, depozite temporare numai furaje, rezervă mortalitate 11% versionată doar în avans. Admin operațional integral; Master exclusiv configurație structurală; VAMA server-side. [Checkpoint verificat](../../architecture/CP-VERIFICARE-20261212.md) · [ML/MZ original](../../architecture/CHECKPOINT-ML-MZ-2026-12-10.md) · [Mandat Admin Desktop original](../../architecture/CP-ADMIN-DESKTOP-20261212.md). Următoarea etapă: Admin Mobile. Fără merge/deploy din mandatul documentar.

## 13.12.2026 — inventare originale recuperate
Inventarele validate în ChatGPT sunt publicate cu text și ID-uri originale: Admin AD01–AD18, REC, ICA, VAMA, CON, AD-D (`docs/architecture/admin-inventory/`), ML/MZ/G/C (`role-inventory/`), Master M01–M03 (`master-inventory/`), cu transcrierile chaturilor ca sursă. Decizie fondator 13.12.2026: carnea e livrată direct, nu trece prin depozit; AD08 are 67 de cartonașe retrase (389/456 active). [Index Admin](../../architecture/admin-inventory/README.md)

## Regulă strictă: rolul ECORATE (13.12.2026, fondator)
- „ECORATE nu este intermediar, este plătit doar de gospodar și nimic din ce ține de producție nu trece prin contul
  ECORATE, ci prin contul fiecărei gospodării. Compania facturează către producătorul local (entitatea juridică a
  gospodăriei) servicii de consultanță și administrare pe bază de contract și mandat. Regulă strictă.”
- Consemnată în SC-041 (constituția sistemului), D01, `CLAUDE.md`, planul platformei și istoric; DEC-002 decis,
  DEC-006 și SC-018 parțial decise. Contractul cu clientul (Art. 2) spune explicit cum e plătit consultantul.
- Verificat: niciun flux din cod nu direcționează plăți către ECORATE (avansul și restul merg în IBAN-ul gospodăriei).

## Inventare validate în main + reconcilierea AD01 (13.12.2026, Claude)
- #187 unit prin #193, iar #186 închis ca înlocuit. Inventarele validate sunt acum în `main`: AD01–AD18, ML, MZ, G, C, M01–M03.
- Mandatul CP-ADMIN-DESKTOP, pasul 1: matricea AD01 (`architecture/admin-inventory/reconciliere/AD01-MATRICE.md`):
  16 IMPLEMENTED, 41 PARTIAL, 23 MISSING din 80. Urmează AD02–AD18 în același format.

## Reconcilierea AD02–AD18 (13.12.2026, Claude)
- La cererea fondatorului („continuă cu AD02–AD18”): 10.328 de ID-uri pre-clasificate reproductibil
  (`scripts/docs/reconciliere-ad.mjs`, catalog de componente verificat manual). Rezultat: 5.542 atinse în cod,
  4.669 fără componentă, 50 absente confirmat, 67 retrase (AD08).
- Sumarul, evaluarea manuală pe module și ordinea propusă de implementare sunt în
  `architecture/admin-inventory/reconciliere/README.md`. `IMPLEMENTED` se acordă numai la verificarea manuală.

## VAMA Admin: capabilități pe funcție (13.12.2026, Claude)
- Fondatorul: „începe cu capabilitățile VAMA”, primul pas din ordinea propusă după reconcilierea AD01–AD18.
- Paginile și acțiunile Admin cer acum o capabilitate, nu doar rolul. Profilurile se atribuie doar din MASTER. Fără
  profil, contul păstrează accesul complet (compatibilitate). Detalii în D12.

## Facturarea onorariului ECORATE către gospodărie (13.12.2026, Claude)
- Pasul 2 din ordinea aprobată, aplicarea regulii stricte SC-041: ECORATE îi facturează producătorului local
  (entitatea gospodăriei) consultanța și administrarea. Onorariul este partea „companie” din decontul lei/kg al
  lotului.
- Fluxul: ciornă pe lot, apoi emitere cu număr din serie (contor atomic, fără goluri), apoi plată din contul
  gospodăriei. Emiterea e blocată până există datele fiscale reale ECORATE (MASTER › Facturare ECORATE) și ale
  entității gospodăriei (Admin › gospodărie). O factură emisă nu se șterge; corecturile se fac prin storno, în
  contabilitate.
- Fără e-Factura (ANAF): transmiterea o face contabilitatea.
- Turnul ICA v9 adaugă `financiar.fee_invoices` și `financiar.farm_fiscal`. Tabelele se creează aditiv, la pornire.

## Sarcini și aprobări unificate (13.12.2026, Claude)
- Pasul 3 din ordinea aprobată (AD11 + AD01.D/G + AD03).
- Motorul de sarcini (`lib/tasks.ts`):
  - responsabilul poate fi un rol, o persoană sau o gospodărie;
  - fiecare sarcină are termen (ora României) și prioritate;
  - verificarea de către admin e opțională;
  - stări: programată → activă → în lucru / blocată → în verificare → finalizată / anulată;
  - istoricul fiecărei tranziții se păstrează, iar motivul e obligatoriu la blocare, respingere și anulare.
- Escaladarea se calculează, nu se scrie:
  - nivelul 1 = restantă;
  - nivelul 2 („critică”) = restantă de peste 48 de ore, sau urgentă și restantă;
  - o sarcină blocată de peste 24 de ore urcă și ea la nivelul 1.
- Paginile Admin:
  - `/admin/sarcini`: cifrele, orizonturile, filtrele, crearea;
  - `/admin/sarcini/[id]`: istoricul și verificarea;
  - `/admin/aprobari`: coada unificată din opt fluxuri, cele mai vechi primele.
- Paginile responsabililor: `/cont/manager/sarcini` și `/cont/gospodar/sarcini`. Primesc și notificare în aplicație.
- MASTER nu primește sarcini operaționale: Adminul operează integral, iar MASTER rămâne la structură.
- Turnul ICA v10 adaugă tabelul `control.tasks`, aditiv.

## Registrul de incidente și restricții sanitar-veterinare (13.12.2026, Claude)
- Pasul 4 din ordinea aprobată (AD12 + AD10).
- Incidentele gospodăriei (`lib/incidents.ts`): 10 categorii, gravitate (critică / majoră / minoră), număr anual
  `INC-AAAA-NNNNN`, stări raportat → în analiză → măsuri → închis, cu istoric. Cauza e obligatorie înainte de măsuri;
  închiderea cere măsură și rezultat. Măsurile devin sarcini (`regula:incident:…`).
- Registrul central normalizează patru surse: incidentele gospodăriilor, sesizările, incidentele echipamentelor și
  cele din livrări. Nu le copiază: citește fiecare colecție.
- Restricțiile: 5 tipuri, fiecare cu efectele lui (livrare, populare, rezervări). Pe gospodărie, lot sau țarcuri.
  Ridicarea cere motiv și actul veterinar; perioada de așteptare expiră singură.
- Decizie de precauție (de validat cu medicul veterinar): suspiciunea de boală pune automat restricția preventivă.
- Gărzi pe server în livrare, pornirea țarcurilor și rezervări; restricțiile active apar urgent în „De făcut azi”.
- Turnul ICA v11 adaugă `productie.farm_incidents` și `productie.vet_restrictions`, aditiv.

## Aprovizionarea reală (13.12.2026, Claude)
- Pasul 5 din ordinea aprobată (AD09 + ML08).
- Decizie (regula strictă a fondatorului): cumpărătorul e gospodăria. Comanda pleacă la furnizor doar după aprobarea
  gospodăriei și doar pe numele entității ei; plata se notează ca referință a plății gospodăriei; niciun cont ECORATE.
- `lib/procurement.ts`: furnizori, comenzi, recepție pe linie, plată, cifrele situației, motivele pierderilor.
- Recepția furajelor pe comandă scrie, în aceeași tranzacție, recepția pe țarc existentă (cu numărul comenzii).
- Comenzile apar în „De făcut azi” (de aprobat, în drum) și în coada „Aprobări” (de trimis furnizorului).
- Turnul ICA v12 adaugă `productie.suppliers` și `productie.purchase_orders`, aditiv.

## Harta operațională reală în Admin (13.12.2026, Claude)
- Pasul 6 din ordinea aprobată (AD01.A, AD15 geografic).
- `lib/admin-map.ts` (pur): semnalele gospodăriei → culoare, motive, cifră pe strat; calitatea poziției
  (exactă / localitate / județ / lipsă).
- `server/admin-map.ts`: un număr fix de citiri (loturi, incidente, restricții, comenzi, sarcini, ture), grupate în
  memorie; poziția din coordonate, apoi localitate (cache), apoi reședința județului.
- Decizie: harta Adminului folosește datele reale. Consola MASTER A01 rămâne pe datele demo până la o decizie
  separată (MASTER e pentru structură; Adminul operează).
- Fără tabele noi.

## Analize din date reale și pregătire operațională (13.12.2026, Claude)
- Pasul 7, ultimul din ordinea aprobată (AD15 + AD18).
- `lib/analytics.ts` (pur): indicatorii rețelei cu filtre (județ, gospodărie, perioadă), defalcarea și raportul CSV.
  Simulările (`_temp`) sunt excluse; kg și lei vin din decont, nu din estimări.
- `lib/readiness.ts` (pur): 11 criterii versionate (7 critice), patru stări, procent limitat, blocaj critic necompensabil.
- Pagini `/admin/analize` (+ `/raport` CSV) și `/admin/pregatire`; capabilități `admin.analize.citire` și
  `admin.pregatire.citire`.
- Decizie: metodologia de pregătire e propusă de Claude și marcată ca atare; MASTER o aprobă (nu există încă ecranul de
  aprobare — în sugestii).
- Fără tabele noi.

## VAMA: adminul nu mai trece implicit prin gărzile altor roluri (13.12.2026, Claude)
- `requireRole` cere acum capabilitatea de admin declarată pe fiecare acțiune; fără ea, adminul e refuzat.
- Decizie: declarațiile gospodarului (îngrijire, jurnal, spațiu de furaje, decizia de cumpărare, predarea coletului) și
  constatările managerului nu mai pot fi făcute de admin în locul lor. Separarea sarcinilor se aplică și regula „ECORATE nu e intermediar”.
- Fără tabele noi; lista trecerilor permise e fixată în `admin-caps.test.ts`.

## Sarcini generate din reguli (13.12.2026, Claude)
- `lib/task-rules.ts` (pur) și `server/task-rules.ts`: regulile `doc-expira` și `jurnal-intarziat`.
- Rulează în jobul zilnic `/api/cron/alerte-documente` și din butonul din Admin › Sarcini.
- Decizie:
  - o situație are cel mult o sarcină deschisă (`source = regula:<cod>:<cheie>`);
  - sarcina se închide automat când situația dispare;
  - sarcinile manuale nu sunt atinse;
  - gospodăriile din simulare sunt ignorate.
- Turn ICA v13: tabelul `control.task_rule_claims` (rezervare atomică: o sarcină nouă pe situație și zi).

## Incidente raportate de managerul local (13.12.2026, Claude)
- Fișa gospodăriei din contul managerului are secțiunea „Incidente în gospodărie”. Raportul intră în același registru (`farm-incidents`), cu `reporterRole = manager-local`.
- Teritoriul e verificat pe server (`farmsInScope`), iar lotul trebuie să fie al gospodăriei. Gospodarul primește o notificare.
- Formularul e comun (`components/incidents/IncidentReportForm.tsx`), folosit de gospodar și de manager.
- Fără tabele noi.

## Stocul de pui, așternut și materiale (13.12.2026, Claude)
- `lib/supplies.ts` (pur): articolele (pui de o zi în bucăți, așternut în kg, materiale în bucăți), stocul calculat și validarea ieșirilor (fără stoc negativ, motiv obligatoriu la pierdere).
- Intrările se scriu în tranzacția recepției comenzii (`receivePo`), cu comanda și lotul furnizorului. Ieșirile le declară gospodarul, sub un zăvor pe gospodărie.
- Comenzile au un tip nou de linie: „Așternut” (kg).
- Turn ICA v14: tabelul `productie.supply_movements`.
- Decizie: furajele rămân în stocul lor pe țarc. Stocul nou e la nivel de gospodărie, nu de țarc.

## Furajele: o aprovizionare pe țarc, fără expirare; puii ies din stoc la pornire (13.12.2026)
- **Decizia fondatorului:** „Furajele sunt cantitatea necesară pentru un ciclu de creștere și nu au cum să expire. Aprovizionarea se face pe fiecare țarc în parte la începutul ciclului.”
  - ML08.04 (termene de valabilitate) nu se implementează.
  - Varianta livrării în două tranșe prin depozitul temporar e abandonată.
- Pornirea țarcului scade automat din stocul gospodăriei puii așezați (`penStartUsage`), doar dacă stocul îi acoperă integral. Altfel nu scade nimic, iar țarcul pornește oricum.

## Deciziile fondatorului din 13.12.2026 (răspuns la lista de decizii)
1. **Cifre și formule.** Cantitățile și celelalte valori sunt estimări inițiale, configurate în MASTER. Pe măsură ce
   pornește producția, se actualizează cu date reale. Important sunt formulele: o schimbare în MASTER trebuie să se
   vadă peste tot. Fereastra de sacrificare „e bine să existe”. → **Implementat** (14.12.2026, vezi mai jos): fereastra
   configurabilă, inclusă în necesarul de furaje; avansul aliniat la schema de furaje din MASTER.
3. **Rotația celor 14 amplasamente** se aplică doar țarcului afară, după ziua 21 sau cum permite vremea. → De implementat.
4. **Contul clientului.**
   - Schimbarea e-mailului se face din cont: cod pe adresa veche, apoi link de activare pe adresa nouă. → De implementat.
   - O singură adresă de livrare, cea din precomandă. Se poate schimba înainte de sacrificare, în aceleași condiții de km. → De implementat.
   - Durata sesiunii: 12 h, cu închidere după 2 h de inactivitate — **aprobată** (`SESSION_POLICY.status = "aprobată"`).
5. **Termenele sesizărilor** P1 4 h / P2 24 h / P3 72 h / P4 7 zile — **aprobate** (`SUPPORT_POLICY` versiunea
   2026-12-13). Pragul de escaladare a mesajelor critice necitite nu avea un număr propus; rămâne deschis.
6. **Anularea comenzii.** Se poate anula simplu până la umplerea țarcului și cumpărarea puilor de o zi și a furajelor.
   După intrarea țarcului în producție, clientul anunță dorința de anulare. Comanda se anulează doar dacă altcineva preia
   precomanda; atunci avansul se poate rambursa. Altfel avansul se pierde. Clientul e informat la precomandă și în
   contractul cu gospodăria. → **Implementat** (14.12.2026, vezi mai jos).
7. **Prețul pe kg** se configurează direct, în același cont ca celelalte prețuri (Admin › Prețuri). Prețul pieței nu
   ține de proiect. → **Implementat:** `PriceSettings.pricePerKg` (implicit `DEFAULT_PRICE_PER_KG = 36`). Câmpurile
   vechi `marketPricePerKg` / `markupPct` se citesc doar pentru istoric (`priceOf`).
8–9 (veterinar): încă nedecise. Restul: aproape de lansare.

## Schimbarea e-mailului: cod pe adresa veche, link pe adresa nouă (13.12.2026, Claude)
- Implementează decizia 4 a fondatorului. Pașii: parola + adresa nouă → cod pe adresa veche → link de activare pe
  adresa nouă → buton „Activează adresa nouă” (`/cont/email-nou`).
- `pendingEmail.stage` („cod” / „link”), `linkHash`, `linkExpiresAt`. Fără tabele noi. Detalii de securitate în D12.

## Rotația doar afară, după ziua 21 sau cum permite vremea (13.12.2026, Claude)
- Implementează decizia 3 a fondatorului. `CYCLE_POLICY.rotationStartDay = 22` (versiunea 2026-12-13): calendarul
  planificat începe în prima zi afară; pe 60 de zile sunt 39 de zile afară (2 rotații complete + 11 poziții).
- Tip nou de notare în jurnal: `interior-vreme` („Rămâne la interior (vremea nu permite)”), pe țarc și zi. Ține locul
  mutării în sarcina zilei, în alerte și în calculul restanțelor (`expectedMoves`); nu avansează circuitul.
- O singură notare pe țarc și zi: mutare sau interior. Fără tabele noi.

## Adresa de livrare unică; escaladarea criticelor la 4 ore (14.12.2026, Claude)
- **Adresa unică** (decizia 4 a fondatorului): adresa e a comenzii. Pagina nouă `/comanda/<token>/adresa`, doar pentru
  titular (PIN sau contul lui). Schimbarea e permisă înainte de sacrificare (pornire + durata creșterii), dacă comanda
  nu e livrată, anulată sau în livrare, și doar în limita GEO-80 față de gospodăria lotului
  (`lib/delivery-address.ts`). Se păstrează `addressHistory`, se actualizează `geo`, contractul primește o versiune nouă
  („modificare”), gospodăria e anunțată. Agenda de adrese din Setări a fost scoasă; datele vechi rămân în export.
- **Escaladarea criticelor:** fondatorul (14.12.2026): „4 ore e bine”. `NOTIFY_POLICY.criticalUnreadHours = 4`.
  `escalateCriticalUnread` rulează în cronul zilnic și la deschiderea Admin › Comunicări; rezervare atomică
  (`escalatedAt`), o singură escaladare pe mesaj. Turn ICA v15: index pe `notify-log.event`.

## Anularea comenzii (14.12.2026, Claude)
- Implementează decizia 6 a fondatorului (`ANULARE-01`, versiunea 2026-12-14, `lib/cancellation.ts`).
- **Faza comenzii** (`cancelPhase`):
  - `libera` — niciun țarc al comenzii nu a pornit (puii de o zi și furajul se cumpără la pornirea țarcului). Clientul
    anulează direct; locurile se eliberează. Dacă avansul fusese plătit, gospodăria îl returnează integral (nu s-a
    cumpărat nimic pentru comandă).
  - `doar-preluare` — un țarc al comenzii a pornit. Clientul **cere** anularea (motiv opțional) și o poate retrage.
    Adminul vede cererea în fișa comenzii, cu precomenzile care o pot prelua (fără lot, cel mult atâția pui, în limita
    GEO-80 față de gospodărie). La „Preia comanda”, într-o singură tranzacție: comanda inițială devine `anulata`
    (`cancellation.outcome = "preluata"`), precomanda care preia primește lotul, locurile și locul în țarcuri
    (`seatAt`), plus un contract nou. Avansul plătit devine „de rambursat”, din contul gospodăriei.
  - `inchisa` — livrată, anulată sau în livrare.
- **Fără preluare:** jobul zilnic (`expireCancelRequests`) anulează la data sacrificării comenzile cu cerere în
  așteptare; avansul se pierde (`avans-pierdut`).
- **Informarea clientului:** formularul de precomandă și contractul (`CONTRACT-CRESTERE@2026-12-14`, Art. 6). Contractele
  înghețate pe șabloanele vechi își păstrează textul.
- ECORATE nu mișcă bani: rambursarea o face gospodăria, din contul ei. Platforma doar înregistrează decizia.
- Fără tabele noi. Câmpuri noi pe precomandă: `cancelRequest`, `cancellation`, `takenOverBy`, `takeoverOf`, `seatAt`.

## Formulele din MASTER: fereastra de sacrificare și avansul din schema de furaje (14.12.2026, Claude)
- Implementează decizia 1 a fondatorului (13.12.2026).
- **Fereastra de sacrificare.** Câmp nou pe schema de furaje, `windowDays`. Faza `fereastra` acoperă zilele de după ciclul
  planificat.
  - Propunerea: 5 zile (61–65), 1,15 kg / pui. Asta e partea din seriile reale 2026 care ieșea din ciclul de 60.
  - Schema propusă devine 7,5 + 1,15 = **8,65 kg / pui**, pe 65 de zile (versiunea `2026-12-14-serii-2026-60z-fereastra-5z`).
  - MASTER schimbă numărul de zile (0–30) și cantitatea în `/master/furaje`. Fiecare schimbare e o versiune nouă, „propusă”.
  - Necesarul fiecărui țarc, recepția pe faze și gărzile pornirii includ fereastra.
  - Pagina comenzii arată intervalul de sacrificare.
  - Termenele „înainte de sacrificare” (schimbarea adresei, expirarea cererii de anulare) rămân la ziua planificată:
    sacrificarea poate începe din prima zi a ferestrei.
- **O singură formulă pentru furaj.** `server/formulas.ts` (`masterFormulas`) citește schema curentă din MASTER.
  - Valoarea ajunge la avans (`feedAdvance`), la precomandă, la comanda clientului, la contract, în Admin, la gospodar și
    pe `/cifre`.
  - Vechea constantă de ~9,8 kg / pui (greutate în viu / asimilare) nu mai e folosită. Valoarea implicită din cod e schema
    propusă.
  - Contractele înghețate înainte de 14.12.2026 păstrează 9,8 kg (`LEGACY_FEED_KG_PER_BIRD`). Versiunile noi înregistrează
    furajul pe pui folosit (`feedKgPerBird`).
- Efect pentru client, la prețurile orientative (3,5 lei / kg furaj, 7 lei / pui, rezerva de 11%): avansul scade de la
  46,40 la 41,89 lei / pui. Sumele exacte depind de prețurile gospodăriei.

## Managerul local verifică spațiul pentru furaje (14.12.2026, Claude)
- Modelul CP-PROD-APR prevedea verificarea spațiului „de manager / Admin”. Până acum o putea face doar Adminul.
- Acțiunea nouă `manager.furaje.verifyStorage` e în fișa gospodăriei din panoul managerului, doar pentru teritoriul lui
  (`farmsInScope`, verificat pe server). Folosește aceeași funcție ca Adminul (`verifyStorage`). Gospodăria e anunțată.
- Fără date noi; `verifiedBy` arată numele și rolul celui care a verificat.

## Reconcilierea actualizată pe toate listele (14.12.2026, Claude)
- La cererea fondatorului. Audit, nu implementare. Raportul: [`architecture/reconciliere/README.md`](../../architecture/reconciliere/README.md). Scriptul: `scripts/docs/reconciliere.mjs`, care înlocuiește `reconciliere-ad.mjs`.
- Funcționalități atinse în cod, evaluate pe suprafața rolului:
  - Admin AD02–AD18: 6226/10261;
  - Manager local: 246/481;
  - Manager zonal: 409/915;
  - Gospodar: 97/176 (G01 e text, fără listă);
  - Client: 171/298;
  - MASTER M01–M03: 236/621.
- „Atins” nu înseamnă „implementat”. În AD01, verificat manual, doar 28% din funcțiile atinse erau complete.
- Cele mai mari goluri:
  - managerii: sacrificare și livrare (ML09, MZ09), profil și remunerație (ML11, MZ11), echipa (MZ02), analize zonale (MZ10);
  - configurările din MASTER (M02, M03);
  - Admin: AD17, AD18 și AD10.

- 14.12.2026 (zona 1, pasul 1 din ordinea aprobată): pagina managerului „Sacrificare și livrare” (ML09 / MZ09), `/cont/manager/sacrificare`. Calculul e în `lib/slaughter-plan.ts`, cu teste unitare și E2E `manager-sacrificare.spec.ts`.
  - Fereastra de sacrificare vine din MASTER.
  - Efectivul estimat = țarcuri pornite minus pierderi din jurnal.
  - Verificări: restricție „livrare” pe gospodărie sau lot, documente expirate, incidente critice, acoperirea comenzilor, avans, etichete.
  - Stadiul coletelor și calendarul pe zile, cu zilele aglomerate marcate.
  - Doar vizualizare, în teritoriul managerului.
  - Reconcilierea rerulată: ML09 de la 28% la 56%, MZ09 de la 33% la 56%. Total Manager local 266/481, Manager zonal 444/915.
