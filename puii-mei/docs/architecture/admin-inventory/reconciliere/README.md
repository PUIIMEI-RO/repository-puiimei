> **Actualizat 14.12.2026:** pre-clasificarea AD02–AD18 a fost înlocuită de reconcilierea pe toate listele (Admin, manageri, gospodar, client, MASTER): [`../../reconciliere/README.md`](../../reconciliere/README.md), script `scripts/docs/reconciliere.mjs`. Aici rămân matricea manuală AD01 și istoricul de mai jos (13.12.2026); linkurile către matricile AD02–AD18 duc acum în `../../reconciliere/`.

# Reconcilierea Admin Desktop AD01–AD18 cu codul

13.12.2026, Claude Code. Mandatul CP-ADMIN-DESKTOP-20261212: fiecare ID validat e legat de cod, cu status. Este un audit, nu o implementare. Aprobarea funcțională nu dovedește implementarea.

## Metodă
- **AD01** (80 de ID-uri): verificare manuală pe fiecare ID (`AD01-MATRICE.md`): 16 IMPLEMENTED, 41 PARTIAL, 23 MISSING.
- **AD02–AD18** (10.248 de ID-uri): pre-clasificare reproductibilă cu `scripts/docs/reconciliere-ad.mjs`.
  - Fiecare titlu e legat de componentele din `CATALOG.md` (componente existente pe `main`, verificate manual).
  - `PARTIAL-AUTO`: cel puțin o componentă funcțională atinge ID-ul. Nu înseamnă că îl acoperă integral.
  - `MISSING-AUTO`: nicio componentă funcțională nu atinge ID-ul. Componentele de context nu sunt suficiente.
  - `MISSING`: absență confirmată (asistent AI, traduceri, Admin Mobile).
  - `RETRAS`: retras de fondator (AD08, 67 de ID-uri).
  - `IMPLEMENTED` se acordă numai la verificarea manuală, înainte de implementarea fiecărui modul.
- Un eșantion de ~40 de rânduri a fost verificat manual. Au fost corectate potriviri false (ex. „ica” în „verificarea”, „mandat” în „comandat”).
- **Permisiune:** la data auditului, paginile Admin erau protejate doar pe rol (`requireUser(["admin"])`). De la 13.12.2026 au capabilități VAMA pe funcție (R1 rezolvat, D12).

## Rezultat pe module

| Modul | ID-uri | Atinse în cod | Fără componentă | Absente confirmat | Retrase | Evaluare manuală |
|---|---:|---:|---:|---:|---:|---|
| AD01 Centrul de comandă | 80 | 57 (16 impl. + 41 parț.) | 23 | – | – | Parțială |
| [AD02](../../reconciliere/AD02-MATRICE.md) Gospodării | 80 | 47 (59%) | 33 | 0 | – | Bună |
| [AD03](../../reconciliere/AD03-MATRICE.md) Manageri zonali și locali | 106 | 48 (45%) | 58 | 0 | – | Slabă |
| [AD04](../../reconciliere/AD04-MATRICE.md) Țarcuri, loturi și cicluri | 154 | 91 (59%) | 63 | 0 | – | Bună |
| [AD05](../../reconciliere/AD05-MATRICE.md) Precomenzi, comenzi și clienți | 210 | 125 (60%) | 85 | 0 | – | Foarte bună |
| [AD06](../../reconciliere/AD06-MATRICE.md) Financiar, plăți și decontări | 356 | 202 (57%) | 154 | 0 | – | Parțială |
| [AD07](../../reconciliere/AD07-MATRICE.md) Investiții și investitori | 314 | 223 (71%) | 91 | 0 | – | Parțială |
| [AD08](../../reconciliere/AD08-MATRICE.md) Logistică și distribuție | 456 | 236 (61%) | 153 | 0 | 67 | Bună (curier) |
| [AD09](../../reconciliere/AD09-MATRICE.md) Aprovizionare și stocuri | 536 | 330 (62%) | 206 | 0 | – | Parțială |
| [AD10](../../reconciliere/AD10-MATRICE.md) Sanitar-veterinar și biosecuritate | 711 | 330 (46%) | 380 | 1 | – | Slabă |
| [AD11](../../reconciliere/AD11-MATRICE.md) Sarcini și automatizări | 712 | 289 (41%) | 422 | 1 | – | Slabă |
| [AD12](../../reconciliere/AD12-MATRICE.md) Incidente și sesizări | 755 | 415 (55%) | 338 | 2 | – | Parțială |
| [AD13](../../reconciliere/AD13-MATRICE.md) Documente și contracte | 896 | 674 (75%) | 217 | 5 | – | Parțială |
| [AD14](../../reconciliere/AD14-MATRICE.md) Comunicare și notificări | 993 | 644 (65%) | 321 | 28 | – | Parțială |
| [AD15](../../reconciliere/AD15-MATRICE.md) Analiză și rapoarte | 1149 | 541 (47%) | 601 | 7 | – | Slabă |
| [AD16](../../reconciliere/AD16-MATRICE.md) Utilizatori, acces, securitate | 594 | 278 (47%) | 314 | 2 | – | Bună |
| [AD17](../../reconciliere/AD17-MATRICE.md) Infrastructură și mentenanță | 1078 | 508 (47%) | 569 | 1 | – | Slabă |
| [AD18](../../reconciliere/AD18-MATRICE.md) Pregătire și continuitate | 1228 | 561 (46%) | 664 | 3 | – | Slabă |
| **Total AD02–AD18** | **10328** | **5542** | **4669** | **50** | **67** | |

## Observații pe module

- **AD02 Gospodării** (Bună): Registru, profil, editare, regim, documente, jurnal și plan măsurat există; lipsesc scorurile, istoricul complet al înrolării și starea „în activare”.
- **AD03 Manageri zonali și locali** (Slabă): Doar rolurile și teritoriul pe comune; lipsesc sarcinile, performanța, ierarhia ML→MZ și aprobările managerilor.
- **AD04 Țarcuri, loturi și cicluri** (Bună): Loturi cu aprobare, ciclu de 60 de zile, rotația pe 14 poziții, țarcuri pe comandă; lipsesc închiderea formală a ciclului și restricțiile pe țarc.
- **AD05 Precomenzi, comenzi și clienți** (Foarte bună): Cea mai completă zonă: precomandă, coș, contract versionat, avans, pașaport, adrese, sesizări; lipsesc segmentarea clienților și analiza cererii.
- **AD06 Financiar, plăți și decontări** (Parțială): Avans, sold pe livrare, decont pe lot, IBAN cu MFA; lipsesc facturarea onorariului ECORATE către gospodărie (SC-041), reconcilierea bancară și contabilitatea.
- **AD07 Investiții și investitori** (Parțială): Investiții în Admin și panoul investitorului; lipsesc graficul de rambursare din kg livrate și devizul pe unitate.
- **AD08 Logistică și distribuție** (Bună (curier)): Ture, cele 3 QR, PIN, GPS și temperatură la fiecare oprire, etichete, prelungiri; lipsesc optimizarea traseelor și planificarea flotei. 67 ID-uri retrase.
- **AD09 Aprovizionare și stocuri** (Parțială): Necesarul de furaj pe lot și spațiile de depozitare; lipsesc furnizorii, comenzile de achiziție, recepția și stocul live.
- **AD10 Sanitar-veterinar și biosecuritate** (Slabă): Doar vizitele veterinare din jurnal; lipsesc controalele, restricțiile, biosecuritatea și registrul tratamentelor.
- **AD11 Sarcini și automatizări** (Slabă): Sarcinile zilnice ale gospodarului și alertele de monitorizare; lipsește un motor de sarcini și automatizări pentru toate rolurile.
- **AD12 Incidente și sesizări** (Parțială): Sesizări clienți, incidente la predare și de echipament; lipsesc registrul central, clasificarea, cauza și măsurile corective.
- **AD13 Documente și contracte** (Parțială): Documente gospodărie cu expirare, contractul versionat; lipsesc modelele aprobate, generarea, semnarea și dosarul personalului.
- **AD14 Comunicare și notificări** (Parțială): Notificări prin outbox, digest, mesaje netrimise, comunicări; lipsesc mesageria internă, canalele de grup și asistentul AI.
- **AD15 Analiză și rapoarte** (Slabă): Astăzi, /cifre și simularea MASTER; lipsesc analizele pe domenii, rapoartele și comparațiile din date reale.
- **AD16 Utilizatori, acces, securitate** (Bună): Autentificare, sesiuni, MFA, limită de încercări, VAMA + Librarian, audit cu lanț; lipsesc capabilitățile VAMA per funcție Admin și detecția anomaliilor.
- **AD17 Infrastructură și mentenanță** (Slabă): Echipamente și incidente de echipament, plan de teren; lipsesc registrul bunurilor, catalogul tehnic și mentenanța planificată.
- **AD18 Pregătire și continuitate** (Slabă): Plan de restaurare testat local, Project Control în MASTER; lipsesc criteriile de pregătire, registrul riscurilor și continuitatea.

## Ordinea propusă de implementare

Criteriul: ce blochează lansarea pilotului și ce reutilizează multe ID-uri.

1. ✅ **Capabilități VAMA per funcție Admin** (AD16, R1). **Implementat 13.12.2026**: 30 de capabilități și 4 profiluri, atribuite din MASTER (D12). Fundația pentru toate celelalte; azi accesul e doar pe rol.
2. ✅ **Facturarea onorariului ECORATE către gospodărie** (AD06, regula strictă SC-041). **Implementat 13.12.2026**: ciornă din decont → emitere numerotată (blocată fără date fiscale reale) → plătită; Admin, MASTER, gospodar (D02, D06, M02). Fără e-Factura (contabilitatea).
3. ✅ **Motor de sarcini și aprobări unificate** (AD11 + AD01.G + AD03). **Implementat 13.12.2026**: sarcini cu responsabil (rol / persoană / gospodărie), termen, prioritate, verificare, istoric și escaladare calculată; coada unificată de aprobări din opt fluxuri; paginile managerului și gospodarului (M02, M03, D12). Escaladarea rămâne în Admin (MASTER doar structură). Deschise: generarea automată din reguli, notificări pe e-mail / SMS, calendar și hartă.
4. ✅ **Registrul central de incidente** (AD12), cu restricții sanitar-veterinare (AD10) legate de loturi și țarcuri. **Implementat 13.12.2026**: registru din patru surse, ciclul incidentului cu cauză și măsuri-sarcini, cinci tipuri de restricții cu gărzi pe server, ridicare doar cu actul veterinar (M02, M04, D12). Deschise: raportarea de către manager, registrul de tratamente, lista de biosecuritate.
5. ✅ **Aprovizionare reală**: furnizori, achiziții, recepție, stoc live și furaje aruncate (AD09 + ML08). **Implementat 13.12.2026**: registrul furnizorilor, comenzi pe mandat aprobate de gospodărie (cumpărătorul), recepție pe comandă în stocul țarcului, plata gospodăriei, situația centralizată, stoc și pierderi pe motiv (M02, M04, M09, D02, D06). Deschise: hartă, pui de o zi și materiale în stoc separat, depozite temporare, scăderea automată din jurnal.
6. ✅ **Hartă reală în Admin** (AD01.A, AD15 geografic), din datele gospodăriilor în locul datelor demo din A01. **Implementat 13.12.2026**: `/admin/harta` cu straturi (stare, producție, incidente, aprovizionare, livrări), filtru pe județ, motivele culorii și calitatea poziției (M02, D12). Deschise: consola MASTER A01 pe date reale, furnizorii și depozitele pe hartă, managerii și teritoriile.
7. ✅ **Analize din date reale** (AD15) și pregătire/continuitate (AD18): după ce primele module produc date. **Implementat 13.12.2026**: `/admin/analize` (indicatori, filtre, comparații, CSV) și `/admin/pregatire` (11 criterii versionate, blocaje critice, intervenții prioritare) (M02, D12, D18). Deschise: perspective salvate, analize pe zi / sezon, obiective aprobate, criteriile la nivel de companie și aprobarea lor în MASTER.

AD14 (asistent AI, traduceri) și Admin Mobile rămân după pilot, conform deciziilor anterioare.

Regenerare: `node scripts/docs/reconciliere-ad.mjs` (rescrie `AD02–AD18-MATRICE.md`, `CATALOG.md`, `sumar.json`).
