# PUII MEI — Checkpoint consolidat ML + MZ
Data: 10 decembrie 2026 | Destinatar: Claude Code | Status: inventar funcțional validat; implementare neverificată.
Acest checkpoint consolidează cerințele, nu autorizează merge, deploy, plăți sau modificări în producție. Nu înlocuiește registrul literal al celor 1.396 de selecții; pentru trasabilitate la nivel de ID, recuperează listele aprobate din conversație/documentația proiectului înainte de a declara acoperire integrală.

## 1. Inventar închis
| ID | Cartonaș (denumire sintetică) | Funcții validate |
|---|---|---:|
| ML01 | Dashboard teritorial | 24 |
| ML02 | Gospodării și înrolare | 28 |
| ML03 | Inspecții și topografie | 32 |
| ML04 | Loturi, creștere și monitorizare | 36 |
| ML05 | Sarcini | 32 |
| ML06 | Incidente | 40 |
| ML07 | Monitorizare operațională | 40 |
| ML08 | Furaje, stocuri și aprovizionare | 50 |
| ML09 | Sacrificare și livrare | 54 |
| ML10 | Resurse și indicatori operaționali | 43 |
| ML11 | Profil, activitate și remunerație proprie | 48 |
| ML12 | Comunicare și AI | 54 |
| | Total ML | 481 |
| MZ01 | Dashboard zonal | 46 |
| MZ02 | Coordonare manageri locali | 58 |
| MZ03 | Gospodării și capacități | 59 |
| MZ04 | Controale independente | 74 |
| MZ05 | Monitorizare biologică | 78 |
| MZ06 | Sarcini și intervenții | 66 |
| MZ07 | Incidente și investigații | 76 |
| MZ08 | Aprovizionare, resurse și contractare | 88 |
| MZ09 | Sacrificare și logistică | 94 |
| MZ10 | Analize desktop ICA | 106 |
| MZ11 | Profil și contracte proprii | 78 |
| MZ12 | Comunicare, rapoarte, notificări și AI | 92 |
| | Total MZ | 915 |
| | TOTAL | 1396 |

ML10 păstrează ID-urile originale .01–.50; .19 și .32–.37 nu sunt selectate. Nu renumerota. ML07/MZ01/MZ05 și celelalte carduri cu liste istorice incomplete în acest checkpoint necesită reconciliere cu registrul sursă, nu reconstrucție imaginară. MZ12 este validat integral .01–.92, fără completări sau excluderi.

## 2. Autoritate și arhitectură
Master (Daniel) = proprietar al configurației, regulilor, permisiunilor și extinderilor structurale. Admin = personal intern companiei, operare activă a întregului business existent, aprobări conform VAMA; nu poate configura/extinde businessul. MZ = prestator coordonator, mâna dreaptă operațională, verifică independent în teren, conduce ML, escaladează Admin. ML = implementare în teren, actualizare platformă, monitorizare gospodării, intervenții punctuale și asistență integrală. Gospodăriile rămân entități distincte. Managerii și ceilalți prestatori sunt contractați și remunerați de gospodării; Admin și Master aparțin companiei.
ICA: baza canonică (cărămizi), cartonașe ca proiecții, VAMA ca singur punct de autorizare, telecomenzi cu seturi de proiecții. Nu copia date între dashboarduri. Desktop pentru analiză și mobil pentru intervenție; interogări analitice desktop la cerere, fără încărcarea implicită a volumului complet. RO/EN.

## 3. Amendamente globale obligatorii (15)
A01 — Ierarhia de mai sus se aplică retroactiv tuturor cardurilor, nu numai MZ. Escaladare ML→MZ→Admin→Master; urgențele urmează circuitul aprobat.
A02 — Datele strategice (costuri, marje, profit, prețuri, investiții, venituri ale altora) sunt Admin/Master, nu ML/MZ. ML02 investiție: necesar fizic și status; ML06.14 fără cuantificare monetară expusă; ML09.46 calcul central, ML09.47 fără acces financiar al managerului. Revizuiește orice formulare anterioară contradictorie.
A03 — Fiecare manager vede exclusiv propriile tarife, obligații contractuale, remunerații și documente justificative; MZ nu vede remunerația ML. Agregările, exporturile și AI nu pot ocoli restricția. Transparența publică este proiecție distinctă aprobată, nu acces la datele private.
A04 — Contractarea colectivă a prestatorilor de către gospodării: identitate juridică/fiscală distinctă asociată utilizatorului, beneficiari individuali, aderări/ieșiri, versiuni, obligații individuale, dovezi, facturare și reconciliere. Forma juridică și tratamentul fiscal rămân de validat cu juristul/contabilul; nu hardcoda o formă legală.
A05 — PUII MEI administrează/consultă în mandatul gospodăriilor; nu confiscă proprietatea și nu tratează încasările acestora drept venit propriu; venitul companiei este propriul tarif contractual. Accesul operațional nu constituie mandat de plată.
A06 — Gospodărie depozit temporar (GDT): serviciu contractat colectiv de gospodării, cu evidență separată proprietar/loc fizic/custode/lot/cantitate/destinație. Nu există stoc comun fără proprietar. Stocul în tranzit nu e disponibil; confirmări la predare și recepție; evită dubla contabilizare.
A07 — Nu există redistribuire curentă între gospodării: aprovizionare dimensionată pe efectiv și curbă aprobată. Numai excepție extremă, când aprovizionarea normală nu rezolvă deficitul, contract bilateral între entități, justificare, eligibilitate și aprobare Admin conform regulilor Master. Fără mutare automată. Cantitatea și statusul sunt vizibile operațional, valorile financiare sunt restricționate.
A08 — Recepție furaje: kg brut cântărit minus tara ambalajelor = kg net. Identificatori lot furnizor, proprietar, dată și dovezi.
A09 — Administrările zilnice sunt cântărite pe țarc/lot în jurnal și scad stocul live o singură dată. Lipsa unui jurnal nu înseamnă consum zero.
A10 — La fiecare curățare a hrănitorii se cântărește cantitatea totală aruncată per țarc și se înregistrează separat; nu se scade a doua oară din depozit. Consum efectiv determinabil prin bilanț hrănitoare: sold inițial + administrări − deșeuri − sold final ± alte mișcări documentate; dacă lipsesc componente, indică incomplet, nu pretinde măsurare.
A11 — Master configurează curba inițial estimată g/pui/zi, ajustează după loturi reale validate (medii săptămânale normalizate pe pui-zile, condiții comparabile); versiuni și efecte explicite. Cântărire săptămânală cu fotografii; monitorizare totaluri reale jurnal vs referința perioadei. Nu modifica retroactiv datele măsurate.
A12 — Zilele 1–21 interior sub lampă roșie; prag 21, apoi exterior dacă sezonul/condițiile permit, altfel interior cu spațiu mărit; 14 poziții rotație. Ziua 60 menționată recent vs durata de 70 zile din documentația anterioară: nu schimba automat durata sacrificării, cere reconciliere Master. Regula configurată de capacitate 22 kg/mp la maturitate rămâne supusă confirmării aplicabilității. Separă etapele de durata ciclului.
A13 — Grafice: greutate și consum reale vs referință ca diferențe semnate (100 × (real−referință)/referință), linie zero; procente de progres numai 0–100; diferențe dintre procente în puncte procentuale; denominator zero/lipsă = N/A. Nu confunda depășirea referinței cu progres >100%. Compară aceeași etapă, sezon, efectiv și metodă.
A14 — Sacrificare la gospodărie, fără centru de procesare implicit; cântărire netă individuală, proveniență lot, alocare comandă, colete și trei QR (gospodar, curier browser/PIN/scanare și foto ridicare, client QR/pagină comandă/foto la predare). Limita internă 80 km în linie dreaptă, aplicabilitatea juridică rămâne de verificat. Rezerva de mortalitate este componentă temporară a avansului, nu crește prețul final; întregul avans se reconciliază.
A15 — VAMA server-side pe rol, teritoriu, obiect, câmp, acțiune, scop; înainte de agregare, export, atașament sau AI. Audit permanent autor/timp/context, GNSS numai pentru activități care îl cer. Controalele independente nu suprascriu constatările precedente; rectificări motivate, versionate. AI contextual nu are acces direct independent la bază, nu execută acțiuni fără confirmare umană și nu ia decizii veterinare.

## 4. Proiecții și comportamente pe carduri
- ML01: hartă și countdown, gospodării/loturi, comenzi, capacități, jurnale lipsă, alerte, sarcini, vizite, veterinar, stocuri, aprovizionare, aprobări; drill-down către sursă.
- ML02: înrolare teren, dosar, coordonate, documente, infrastructură, capacitate și necesar fizic, istoric, recomandare activare; nu aprobă structural.
- ML03: GNSS, DXF și CRS identificat, contur/suprafețe/construcții, 14 poziții, infrastructură, checklist, fotografii georeferențiate, raport semnat, versiuni și aprobare.
- ML04: lot/țarc/efectiv, zi biologică, condiții și jurnal, capacitate și stocuri live, cântăriri și deviații.
- ML05: sarcini recurente, dependente de ciclu/stoc/incident, dovezi, termene, acceptare motivată, escaladare, preluare jurnal fără duplicare.
- ML06: incident, impact fizic cert/potențial, responsabil, remediere, verificare și escaladare, istoric; contractări excepționale numai A07.
- ML07: monitorizare operațională, interacțiuni cu ciclul și jurnalul; confirmă subfuncțiile din registrul aprobat.
- ML08: gestiune furaje și aprovizionare, recepție netă, administrări reale, deșeuri, forecast separat, calibrare și comparații.
- ML09: calendar, checklist, efectiv sacrificat, greutăți, randament, identificatori, colete, QR, livrare, igienizare; calcul financiar doar central.
- ML10: resurse cantitative, utilități, echipamente, mentenanță, stocuri, preconizări, propriile remunerații și solicitări; lista revizuită.
- ML11: identitate, contract propriu, activitate, evaluare, tarife și remunerații provizorii/confirmate/plătite, documente și diferențe.
- ML12: mesagerie contextuală, solicitări, decizii, alerte, AI, audit, transformare conversație în sarcină/incident fără duplicare.
- MZ01: sinteză zonală în timp real, distribuție responsabilități și situații prioritare, acces la proiecții autorizate în profunzime.
- MZ02: registru ML, candidați, instruire, repartizare propusă, calendar, evaluare normalizată, măsuri corective și verificare independentă.
- MZ03: registru gospodării și înrolări, capacități propuse/aprobate/reale/ocupate/angajate/disponibile/blocate pe etape și sezon; nu editează aprobarea.
- MZ04: controale inclusiv inopinate după reguli, GNSS, măsurători independente, verificări loturi/greutăți/stocuri, constatări ML, raport, răspuns/refuz, remedieri și audit.
- MZ05: comparații biologice echivalente, cântăriri reale, curbe Master, consumuri, mortalitate, alerte și grafice semnate.
- MZ06: coordonare sarcini multilocale, capacitate de lucru, conflicte calendar, dovezi, intervenții, indicatori și escaladări.
- MZ07: incident zonal, cauze suspectate vs confirmate, legături între furnizori/loturi/serii, investigații, impact cert/potențial, remedieri independente.
- MZ08: aprovizionare dimensionată, stocuri fizice, GDT, contractare bilaterală excepțională și servicii colective, fără costuri strategice.
- MZ09: coordonarea sacrificărilor și curselor, disponibilitatea prestatorilor, condiții documentate, greutăți, trasabilitate, QR, reconciliere și calibrare; fără valori contractuale.
- MZ10: dashboard ICA desktop cu 106 funcții: indicatori biologici, capacitate, conformitate, echipe, resurse și logistică, surse și calitatea datelor, filtre și export; grafice A13.
- MZ11: profil și entitate prestatoare, contract colectiv, gospodării beneficiare proprii, activitate/evaluare, remunerație proprie pe beneficiar, fiscalizare și reconciliere.
- MZ12: .01–.12 comunicare; .13–.26 solicitări/decizii; .27–.42 rapoarte; .43–.56 notificări; .57–.74 AI; .75–.82 propuneri; .83–.92 istoricul, confidențialitate și audit. Toate 92 aprobate.

## 5. Model conceptual propus (reutilizează schema existentă înainte de a adăuga tabele)
Principal/RoleAssignment/TerritoryMembership/PermissionProjection; Household/LegalEntity/ServiceContract/ContractBeneficiary/ContractVersion/ServiceObligation; Lot/Pen/GrowthCycle/GrowthReferenceVersion/Journal/WeighingEvidence; FeedBatch/StockMovement/StorageLocation/CustodyAllocation/FeederBalance; SupplyOrder/ExceptionalBilateralContract; Task/Incident/Inspection/Finding/CorrectionVersion; Slaughter/ProductUnit/Parcel/Order/DeliveryEvent; OwnRemuneration/PaymentEvidence; Report/Notification/Conversation/AuditEvent.
ID-uri stabile, referințe la sursă, unități kg/g, UTC în DB și local Europe/Bucharest în UI, tranzacții și idempotency keys, date estimate/calcul/măsurate separate. Statusurile proiectate, nu duplicate. Istoric append-only pentru evenimente auditate; corecții prin evenimente/versionare. Acces la fișiere doar după autorizarea obiectului/câmpului.

## 6. Teste de acceptanță minime
| Test | Rezultat obligatoriu |
|---|---|
| ML acces alt teritoriu; MZ acces altă zonă | refuz server, inclusiv ID direct |
| ML/MZ solicită marjă prin API, AI, export, agregare | refuz, fără inferență sau date brute |
| MZ solicită tariful ML | refuz; propriul tarif disponibil |
| Admin încearcă modificare structurală sau configurație Master | refuz |
| Recepție 1012 kg brut, tara 12 kg | 1000 kg net |
| Administrări 327,5 kg | 672,5 kg stoc; repetarea evenimentului nu modifică stocul |
| Deșeuri 5 kg după alimentare | pierdere separată, stoc depozit neschimbat |
| Feeder sold inițial 3 + administrat 10 − aruncat 2 − final 1 | consum bilanț 10 kg; dacă sold lipsește, incomplet |
| Jurnal rectificat | diferență aplicată o dată; originale și autor păstrate |
| Loturi noi calibrate | versiune Master nouă fără alterare istoric real |
| Depozit cu doi proprietari | separare integrală drepturi și cantități |
| Transfer intrazonal fără contract | refuz |
| Contract bilateral extrem aprobat | două confirmări fizice, reconciliere fără dublare |
| Greutate reală 1040g / ref. 1000g | abatere +4%, nu progres 104% |
| Progres 85/100 | 85%; valoare fără denominator = N/A |
| Control MZ contradictoriu cu ML | două constatări distincte și rectificare auditabilă |
| Produs/colet/comandă/3 QR | proveniență și reconciliere integrală; evenimente idempotente |
| Avans cu rezervă de mortalitate | întreaga plată se scade din preț final, fără suprataxă |
| AI propune acțiune | nu scrie până la confirmare și reautorizare |
| Mobil interoghează analiză desktop | răspuns limitat, filtrat la cerere |
| Contract serviciu colectiv | obligații individuale, beneficiar identificat, acces financiar propriu |
| Export și link atașament | verificare server-side inclusiv la acces ulterior |

## 7. Instrucțiuni Claude / criterii de închidere
1. Păstrează checkpointul de lucru CP-GC08 și schimbările G/C neintegrate; inspectează întâi branch, commit, PR și migrații. Nu modifica munca în curs din acest document.
2. Construiește matrice requirement_id → sursa aprobării → proiecție → endpoint/policy → test → stare (existent/parțial/lipsă/contradicție/blocat). Nu declara 1396/1396 fără listele exacte și teste.
3. Identifică contradicțiile cu carduri G/C și versiunile anterioare; aplică A01–A15 global ca cerințe mai recente. Nu stabili unilateral durata ciclului, forma juridică, formule/tarife contractuale sau concluzii legale.
4. Propune delta implementării, plan migrații reversibile, testare cu date sintetice și plan de rollback. După autorizarea separată a implementării, folosește branch izolat; fără merge/deploy automat.
5. Separă schemele existente de propuneri; nu recrea tabele/servicii cu aceeași funcție. Verifică VAMA înaintea UI.
6. Raportează la checkpoint următor: commit/branch, fișiere, rezultate test, acoperire pe card, diferențe, necunoscute, decizii Master și riscuri. Fără plăți reale, mesaje externe, activări gospodării sau modificări producție.
7. După validarea inventarului, etapa recomandată este inventarul Admin, apoi Master; MZ nu primește autoritatea lor.

## Anexă — Amendamentul ML08 original
Documentul următor este reprodus ca sursă istorică; mențiunile sale privind validări în așteptare sunt înlocuite de validările ulterioare. 
# PUII MEI — Amendament transversal ML08 / 09.12.2026
Status: cerințe confirmate de fondator; pregătit pentru următorul checkpoint; implementare/testare/deploy neconfirmate. Nu modifică mandatul Claude CP-GC08 aflat în execuție.

## Reguli normative
- F01. Recepție: cântărire brută și tară efectivă a ambalajelor; net = brut − tară. Numai netul recepționat intră în stoc; asociere gospodărie, furnizor, tip, lot, document, dată, operator.
- F02. Fiecare hrănire: cantitatea efectiv cântărită se înregistrează în jurnal pe lot și țarc, cu data/ora și tipul de furaj. Mișcare unică de ieșire din depozit, actualizare live după confirmarea înregistrării.
- F03. La fiecare curățare a hrănitorilor se cântărește totalul aruncat per țarc și se introduce ca eveniment distinct în jurnal. Mai multe intervenții zilnic sunt permise; totalurile se agregă automat. Nu se scade a doua oară din depozit.
- F04. Separă administrat, aruncat, rest în hrănitori, pierderi de depozit și consum net calculat. Dacă soldurile hrănitorilor sunt măsurate, consum net = sold inițial + administrat − aruncat − sold final (ajustat pentru alte mișcări documentate). În lipsa soldurilor nu pretinde consum net exact; arată disponibilitatea datelor. Exemplu: 2+25−1,5−2,5=23 kg; depozit −25 kg.
- F05. Profil inițial de referință configurabil exclusiv în Master, g/pui/zi, tip furaj și etapă; agregare săptămânală și pe ciclu. După loturi reale, sistemul propune calibrare; Master aprobă versiunile. Păstrează istoricul, versiunea aplicată lotului și comparația reproductibilă.
- F06. Cântărire săptămânală a puilor împreună cu fotografii; înregistrează greutăți, numărul cântărit, efectiv viu, data și vârsta. Metoda de eșantionare rămâne de definit. Consumul săptămânal derivă exclusiv din jurnal; normalizare prin suma efectivelor vii zilnice (pui-zile). Nu înlocui date lipsă cu zero.
- F07. Compară săptămânal și cumulat cantitățile reale cu referința aceleiași perioade, sincronizat cu ziua lotului, cântăriri, stoc și recepții. Indicatorii de conversie folosesc sporul de greutate și consumul net numai dacă măsurătorile permit; altfel etichetare explicită. Abaterile declanșează verificare, nu diagnostic sau restricționare automată a hranei.
- F08. Zilele 1–21: interior sub lampă roșie; după pragul 21, exterior dacă sezonul/condițiile permit sau interior cu suprafață mărită. Condițiile tehnice se validează profesional. Ziua 60 menționată ca prag, rolul ei și data finală rămân de clarificat; standardul anterior de 70 zile nu se schimbă implicit. Configurare etapă în Master, păstrarea identității lotului la transfer; calendar rotație aplicat doar etapei exterioare, reconciliere cu regula anterioară de cinci rotații înainte de implementare.
- F09. Managerul vede stocuri și aprovizionări pe toate gospodăriile atribuite și consolidat, pe tip/lot, cu acces la jurnal, pierderi, cântăriri și alerte. Admin coordonează rețeaua; Master configurează. Previziunea aprovizionării folosește profilul calibrat, efectivul viu, intrările confirmate și termenele, nu confundă prognoza cu consumul măsurat.
- F10. Stocul este proiecție din registrul mișcărilor; rectificarea jurnalului postează delta, idempotent, cu audit. Nu duplica date sau costuri; costul aruncat este componentă a costului deja înregistrat, nu cheltuială suplimentară.

## Integrare ICA
G05: etape/transfer/ocupare; G07: capacitate pe etapă; G08: grafice și randament; jurnal gospodar: cântăriri furaje, curățări, evaluare săptămânală; ML01/ML02: stoc și alerte; ML03: spații pe etapă; ML04: axă temporală comună; ML05: sarcini săptămânale/curățare conform protocolului; ML08: registru, recepții, consum și prognoză; ML10: comparații și pierderi; Master: profiluri și calibrare; C03: proiecție autorizată fără costuri sau date ale terților. VAMA implicit deny, scope teritorial, audit, RO/EN.

## Contract tehnic propus (mapare la schema existentă înainte de DDL)
Evenimente canonice: feed_receipt(gross, tare, net, supplier_batch); feed_dispense(journal_id, pen_id, lot_id, quantity, occurred_at); feeder_cleaning(pen_id, lot_id, discarded_quantity, occurred_at); feeder_balance(measured_quantity, timestamp); inventory_movement(source_event_id, correction_of, quantity_signed); weekly_weighing(lot_id, sample_count, measured_weights, live_count, photo_refs); feed_reference_version(effective_date, day, grams_per_bird, phase, feed_type, approval). Unități canonice și decimal exact; autorizare server-side, tranzacții și deduplicare sursă. Nu introduce tabele paralele dacă există echivalente.

## Acceptanță (neexecutată)
1. 1012 kg brut − 12 kg tară = 1000 kg stoc; administrare 327,5 kg = 672,5 kg depozit.
2. Curățare 1,5 kg după administrare: pierdere în jurnal, fără a doua ieșire din depozit; retry nu duplică.
3. Două curățări în aceeași zi pe țarcuri diferite, agregare exactă și autorizată.
4. Rectificare cantitate administrată 25→23 kg: ajustare +2 kg în depozit, istoric păstrat.
5. Lipsă sold hrănitoare: consum net necunoscut, nu substituit automat cu administrat.
6. Cântărire/foto săptămânală; sumă jurnal și referință pentru aceeași perioadă, efectiv variabil și date lipsă tratate corect.
7. Calibrare numai Master, versiuni istorice nemodificate; acces manager limitat la teritoriu.
8. Transfer la pragul 21 fără lot duplicat; nu declanșa sacrificare sau rotație pe baza unui prag neclarificat.
9. Stoc/prognoză live după eveniment confirmat; recepție parțială și diferențe de inventar distincte.
10. Reconciliere cu G/C checkpoint anterior, actualizare manuale și matrice cerință→cod→test după autorizarea următorului mandat. Fără merge/deploy/plăți reale.

ML08: amendamente obligatorii la inventarul de 50 puncte prezentat; validarea integrală a cartonașului rămâne deschisă. ML09 nu este încă validat.
