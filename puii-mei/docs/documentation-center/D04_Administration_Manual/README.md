# PUII MEI — D04 Administration Manual

Versiune 0.1 | 30.11.2026 | Specificație de lucru. Funcțiile live, rutele și controalele trebuie confirmate prin dovezi as-built. Nu constituie autorizare de lansare.

## Administrare
MASTER controlează rețeaua și setările autorizate, admin gestionează operațiunile. Revizuire zilnică alerte și sarcini, săptămânal capacitate și cerere, lunar reconciliere și decizii. Schimbările de tarife sunt prospective și versionate. În incident, suspendă numai fluxul afectat conform mandatului, documentează și escaladează.

## M02 — Index pagini admin (propunere de lucru)
A01 Home; A02 Producție; A03 Gospodării; A04 Loturi; A05 Comenzi; A06 Clienți; A07 Financiar; A08 Investiții; A09 Aprovizionare; A10 Procesare (în gospodărie); A11 Logistică; A12 Manageri; A13 Resurse umane; A14 Calitate; A15 Documente; A16 Analiză; A17 Simulator; A18 Agenți AI; A19 VAMA; A20 Setări și diagnostic.

## M13 Manager regional — aprobat anticipat
Desktop hartă regională și analiză, mobil execuție; VAMA numai regiunea atribuită și managerii din subordine.
- R01 Home: hartă, gospodării, loturi, kg, manageri, alerte și sarcini; filtre și detalii.
- R02 Manageri locali: teritorii, gospodării, activitate, kg livrate, calitate și remunerații autorizate; coordonează, atribuie sarcini, propune reasignări.
- R03 Gospodării și extindere: onboarding, capacitate, investiții, cerere locală; compară, propune extindere, urmărește aprobări, fără activare unilaterală.
- R04 Producție și comercial: calendar regional, loturi, tip vară/iarnă, kg estimați/rezervați/livrați, deficit; coordonează și escaladează.
- R05 Aprovizionare și logistică: necesar, termene, distribuție și livrări regionale; coordonează resurse, propune replanificări.
- R06 Calitate și incidente: verificări, restricții, măsuri, escaladări; consultă și coordonează remedierea, fără decizii veterinare.
- R07 Sarcini și echipă: inbox, responsabil, termen, status, dovezi; atribuie, verifică, escaladează.
- R08 Financiar și remunerație: kg eligibile, tarif regional neconfirmat, sume proprii, indicatori regionali autorizați; consultă, solicită reconciliere.
- R09 Rapoarte și setări: comparații manageri/localități, export, preseturi, notificări, interogare VAMA mobilă la cerere.


## MASTER — consola fondatorului, deasupra M01–M16 (decizie confirmată)
Master este suprafața de control transversală, nu un duplicat al modulului Administrator M02. Bara laterală principală enumeră toate cele 16 module M01–M16, în ordine, cu M02 Administrator ca Central Command operațional. Selectarea unui modul schimbă suprafața de lucru și afișează navigarea secundară cu paginile aprobate ale modulului; Master poate consulta fiecare dintre cele 150 de pagini din aceeași sesiune, fără ieșire spre website sau schimbarea identității. M01 deschide administrarea/previzualizarea website-ului, nu o sesiune client anonimă. Home implicit propus: A01 Operational Map. Master are acces transversal la toate domeniile prin autorizare explicită VAMA, inclusiv configurarea conexiunilor, însă nu vede secrete brute și nu ocolește validările, mandatele, aprobările obligatorii, auditul sau separarea mediilor. Previzualizarea rolurilor este marcată distinct, fără impersonare implicită sau executare în numele altui utilizator. Navigare: meniu Master → modul → pagină; revenire la Master și breadcrumbs permanente. Fiecare modul păstrează designul propriu. Master este un shell de navigare și control, nu o pagină în plus pentru fiecare modul; totalul rămâne 150 pagini funcționale.


## Checkpoint R/C — 30.11.2026
- Specificație transversală: [D18](../D18_Risk_Management_Continuity/README.md). Integrare conceptuală; implementarea și validarea rămân distincte.

## Actualizare CP-GC01 — 08.12.2026
Admin gestionează tot businessul existent, inclusiv comenzile proprii; fără control plane, categorii/roluri noi, formule sau VAMA. Master exclusiv structură. G09 strat separat, alerte și interogare GPS autorizată.

Sursă normativă: [Baseline G/C01](../../architecture/CHECKPOINT-G01-G09-C01-2026-12-08.md). [Mandat Claude](../../architecture/CLAUDE-MANDAT-G01-G09-C01-2026-12-08.md). Validat funcțional, nu implementat implicit.

## Actualizare CP-GC08 — 09.12.2026
Admin gestionează toate operațiunile, inclusiv proprii; Master exclusiv structură, reguli, categorii și VAMA. C06 routing automat și escaladare.
[Baseline integral](../../architecture/CHECKPOINT-G01-G09-C01-C08-2026-12-09.md) · [Manual](../D03_Operational_Manual/CP-GC08-MANUAL.md) · [Mandat Claude](../../architecture/CLAUDE-MANDAT-G01-G09-C01-C08-2026-12-09.md). Aprobarea funcțională nu este dovadă de implementare/testare/lansare. Fără merge sau deploy.

## CP-ADMIN-DESKTOP-20261212 — surse, mandat și verificare
AD01–AD18, REC 36/36, ICA și Admin Desktop aprobate funcțional. ML01–ML12: 481; MZ01–MZ12: 915. Aprobările nu echivalează cu implementare. Inventarele literale pe sub-ID nu sunt integral recuperate; nu le reconstrui/renumerota, păstrează ML10 excluderile originale. Aplică prospectiv deciziile CP-PROD-APR și ECO-MORT: ciclu 60 zile, aprovizionare integrală per țarc, depozite temporare numai furaje, rezervă mortalitate 11% versionată doar în avans. Admin operațional integral; Master exclusiv configurație structurală; VAMA server-side. [Checkpoint verificat](../../architecture/CP-VERIFICARE-20261212.md) · [ML/MZ original](../../architecture/CHECKPOINT-ML-MZ-2026-12-10.md) · [Mandat Admin Desktop original](../../architecture/CP-ADMIN-DESKTOP-20261212.md). Următoarea etapă: Admin Mobile. Fără merge/deploy din mandatul documentar.

## Profiluri de acces Admin (13.12.2026)
Fiecare cont de admin are un profil de acces: complet, operațional, financiar sau doar citire. Profilul stabilește ce pagini și ce acțiuni vede și poate folosi. Îl schimbă doar fondatorul, din MASTER › VAMA › Profiluri Admin. Dacă deschizi o pagină care nu e în profilul tău, apare „Acces refuzat”. Detalii tehnice: D12.

## Onorariile ECORATE (13.12.2026)
Admin › Onorarii ECORATE: facturile de consultanță și administrare către gospodării (SC-041).
- Datele fiscale ECORATE se setează doar din MASTER.
- Datele entității gospodăriei se setează din Admin, cu profil financiar.
- Pașii sunt în M02.

## Sarcini și aprobări (13.12.2026)
- Admin › Sarcini: sarcinile echipei, cu termen, prioritate, escaladare și verificare.
- Admin › Aprobări: coada unificată a deciziilor.
- Capabilitățile sunt `admin.sarcini.citire` și `admin.sarcini.scriere` (D12). Pașii sunt în M02.
- Sarcinile generate automat (documente care expiră, jurnal întârziat) rulează zilnic în jobul `/api/cron/alerte-documente`; rularea manuală cere `admin.sarcini.scriere`.

## Incidente și restricții sanitar-veterinare (13.12.2026)
- Admin › Incidente și restricții: registrul central (AD12) și restricțiile pe gospodării, loturi și țarcuri (AD10).
- Capabilitățile: registrul cere `admin.incidente.citire/scriere`; restricțiile cer `admin.sanitar.citire/scriere` (D12).
- Pașii sunt în M02.

## Aprovizionare (13.12.2026)
- Admin › Aprovizionare: comenzile gospodăriilor (pe mandat), stocul de furaje pe lot și pierderile; Admin › Aprovizionare › Furnizori: registrul central.
- Capabilitățile `admin.aprovizionare.citire/scriere` (D12). Pașii sunt în M02 și M09.

## Harta operațională (13.12.2026)
- Admin › Harta operațională (`/admin/harta`): harta rețelei din datele reale ale gospodăriilor, pe straturi și județe.
- Capabilitatea `admin.comanda.citire` (centrul de comandă, D12). Pașii sunt în M02.

## Analize și pregătire (13.12.2026)
- Admin › Analize (`/admin/analize`): indicatorii rețelei din date reale, filtre, comparația pe județe / gospodării, raportul CSV.
- Admin › Pregătire (`/admin/pregatire`): criteriile de pregătire pe gospodărie, blocajele critice, intervențiile prioritare.
- Capabilitățile noi `admin.analize.citire` (AD15) și `admin.pregatire.citire` (AD18) (D12). Pașii sunt în M02.
