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
