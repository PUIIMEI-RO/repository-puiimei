# CP-ADMIN-DESKTOP-20261212 — PUII MEI
Data: 12.12.2026. Baseline funcțional aprobat; implementarea și testele nu sunt confirmate.

## Aprobări
AD01–AD18 integral, fără excluderi; REC 36/36; inventar ICA; proiectare dashboard Admin Desktop aprobată. Se păstrează toate validările anterioare Gospodar, Client, Manager Local și Manager Zonal, cu identificatorii originali și fără reducere funcțională. Următoarea etapă: Admin Mobile.

## Mandat Claude Code
Auditează codul, schema, migrațiile, API-urile, rutele, componentele și autorizarea înaintea modificărilor. Reconciliază fiecare ID AD01–AD18 cu ICA, permisiune, API, entitate DB, UI, test și status (VALIDATED_SPEC, IMPLEMENTED, PARTIAL, MISSING, NON_COMPLIANT, TESTED, BLOCKED). Nu inventa inventare lipsă; recuperează baseline-urile din documentația aprobată. Un buton sau mockup nu dovedește implementarea.

## Arhitectură
Turnul de informații extensibil → ICA reutilizabile → VAMA (autorizare server-side) → Centrala (conexiuni profil–cartonaș–capabilitate) → interfețe. Audit cine/ce/când/unde/entitate. Master configurează și extinde businessul, rolurile, permisiunile și parametrii. Admin gestionează businessul existent fără modificări structurale; diferențiază crearea entităților operaționale de schimbarea structurii.

## Admin Desktop
Integrează toate AD01–AD18: hartă națională până la gospodărie/lot/țarc, legături comenzi–livrări, indicatori bazați pe date reale, countdown, incidente/restricții/neconformități, ICA contextual, asistent AI pe pagini, navigare clară, RO/EN, trasabilitate. Nu folosi configurația de test ca referință; separă datele demonstrative și configurează parametrii prin Master. Nu șterge date fără autorizare.

## Reguli operaționale actualizate
Prevalează CP-PROD-APR-20261211 (PR #185): ciclu standard 60 zile, nu 70; furajele livrate integral per țarc pentru efectivul confirmat și întregul ciclu, consum real urmărit separat; depozitare furaje obligatorie în investiția inițială; depozitele temporare contractate exclusiv pentru furaje; carne direct gospodărie → curier frigorific → client, fără depozit intermediar.
PUII MEI consultanță și administrare, nu intermediar comercial. Rotație 14 poziții, densitate de referință 22 kg/mp, rază internă 80 km în linie dreaptă (validare juridică deschisă), vară/iarnă distinct, jurnal zilnic, consum, cântăriri, mortalitate și incidente pe lot/țarc. Rezerva mortalitate doar componentă temporară avans, nu majorează prețul; deducerea integrală a avansului la regularizare. Costuri/remunerații lei/kg conform Master. Confirmări QR Gospodar, Curier, Client.

## Admin Mobile — următoarea proiectare
Telecomandă operațională, nu desktop micșorat: alerte, sarcini urgente, aprobări, hartă/localizare, verificări teren, fotografii/documente, QR, comunicare, interogare contextuală la cerere a datelor desktop. Reutilizează ICA, VAMA și contracte de date.

## Verificare și livrare
Typecheck, lint, build, teste unitare/E2E, autorizare pozitivă/negativă, integritate, compatibilitate. Raportează existent/implementat/corectat/testat/lipsă/blocaje/următorul pas. Menține sub 10 branch-uri fără ștergere neautorizată. Nu face merge, deploy, migrare sau costuri din acest checkpoint documentar. Reconciliere globală, dashboard Master, simulare end-to-end ulterior. Nu declara implementare completă fără dovezi.

## Registrul validărilor explicite din chat (12.12.2026)
| Modul | Aprobarea utilizatorului |
|---|---|
| AD01 | 80/80 |
| AD02 | 80/80 |
| AD03 | 106/106 |
| AD04 | 154/154 |
| AD05 | 210/210 |
| AD06 | 356/356 |
| AD07 | 314/314 |
| AD08 | 456/456 inițial; ulterior corectat și aprobat integral din nou; numărul reviziei finale neconfirmat |
| AD09 | 536/536 |
| AD10 | 711/711 |
| AD11 | 712/712 |
| AD12 | aprobat integral |
| AD13 | 896/896 |
| AD14 | 993/993 |
| AD15 | 1149/1149 |
| AD16–AD17 | aprobare integrală a AD-urilor neconfirmate |
| AD18 | toate funcționalitățile, fără excluderi sau observații |
| REC | 36/36, fără excluderi sau observații |
| ICA, VAMA | integral, conform aprobărilor consemnate |
| CON | configurare conform metodologiei; testul utilizatorului se ignoră; Master poate modifica |
| AD-D | aprobat („Aprob. Mai departe”) |

## Clarificări ale fondatorului, cu formulare originală
- „Nu exista depozit temporar la livrarea puilui. Depozit temporar e doar la aprovizionare cu furaje”
- „O clarificare. Aprovizionare cu furaje se face cu cantitatea exacta pentru numarul de pui din gospodarie. Aprovizionare se face per tarc pentru toata perioada. Investitia initiala include si un spatiu de depozitare furaje in gospodarie”
- „Si ciclul e de 60 zile, nu stiu de ce ai ramas cu 70”
- „Revizuieste peste tot”
- „Am configurat una de test nu lua datele in considerare. Configureaza dupa metodologia proiectului. Daca e nevoie de modificari pot face asta din panou master”

Propunerile Claude de ciclu 60–65 zile și livrare standard în două tranșe nu sunt aprobate și nu înlocuiesc regulile fondatorului. AD08 inițial conține prevederi incompatibile privind depozitarea intermediară a cărnii; nu implementa aceste prevederi, păstrează istoric și recuperează revizia validată. AD09.182, AD10.504–505, AD11.385 și AD11.406 confirmă separarea fluxurilor. AD09.103–118, AD11.227–229 și AD11.321–322 confirmă necesarul integral. AD09.254, AD11.206 confirmă spațiul propriu din investiție.

## Admin Desktop — structură de navigare aprobată
AD01 centrală; Business: AD05 clienți/comenzi, AD06 financiar, AD07 investiții, AD15 analiză; Teren: AD02 gospodării, AD03 manageri, AD04 producție, AD09 aprovizionare, AD17 infrastructură; Coordonare: AD08 logistică, AD11 sarcini, AD12 incidente, AD18 continuitate; Admin/conformitate: AD10 veterinar, AD13 documente, AD14 comunicare/AI, AD16 acces/audit.
Bară globală căutare/alerte/cont; navigare pe module; cartonașe contextualizate; panou contextual; hartă cu arce gospodărie–client; countdown verde–roșu distinct de starea operațională; surse, drilldown și audit; RO/EN; temă deschisă/închisă; fără întoarcere la site public.

## Integritate și limită a sincronizării
Acest document sincronizează checkpointul original din Library (https://chatgpt.com/library?file_id=libfile_2d7f4e28b0588191869f2aac42622592&account_id=personal), aprobările și regulile, NU transcrierea exhaustivă a inventarelor. Listele originale AD02–AD11 sunt vizibile în chat, dar nu sunt exportate aici; AD01, AD12–AD18, REC, ICA, VAMA și CON necesită recuperarea surselor integrale. Nu marca inventarele drept publicate ID-cu-ID pe baza acestui fișier. Matricea finală și implementarea rămân blocate până la recuperarea textelor originale. PR #185 a fost integrat în main, conform verificării GitHub; PR #186 este deschis. Nu executa merge/deploy sau migrare în cadrul sincronizării documentare.
