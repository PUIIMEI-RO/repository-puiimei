# PUII MEI — Decizie fondator 29.11.2026: economie v2

Înlocuiește prospectiv ADR-001 și formulele procentuale. Istoricul rămâne intact. Unitatea universală lei/kg: estimare înainte de producție; la cântărire post-sacrificare cost real per categorie = cost total / kg carcasă comercializabilă; zero kg => cost nedistribuit. La livrare acceptată: tarif × kg livrate; reconciliere după costuri finale. Companie 3 lei/kg, manager local 1 leu/kg; procesare, logistică și alte roluri: tarife de stabilit. Gospodarul alege la start rambursare 3–10 lei/kg; durată mai mare => remunerație totală investitor mai mare, durată scurtă => mai mică, minim contractual. Principal și remunerație distincte, plafon sold, oprire la stingere; fără randament garantat. Profit distinct de cash flow.

## Produse
- Vară: țarc exterior mutat zilnic pe iarbă nouă cât permite clima.
- Iarnă: interior, așternut schimbat zilnic.
Tipul lotului reflectă condițiile reale; jurnal și costuri separate; loturi mixte de definit.

## Integrare ICA–VAMA
Motor de decontare independent; tarife versionate, costuri, cântăriri, livrări, planuri finanțare și solduri, decontări auditabile. Permisiuni pe rol/gospodărie. Migrare prospectivă fără rescriere istoric. Inventariați formulele procentuale în simulator, contracte, UI, API, rapoarte, DB și documentație. Testați zero kg, livrări parțiale, rotunjiri exacte, sold mic, reîncercări, corecții și reconciliere. Nu modificați producția înainte de test și aprobare.

## Exemplu
399,6 kg livrate la 30 lei/kg = 11.988 lei brut; companie 1.198,80; manager 399,60; rambursare la 3 lei/kg 1.198,80 înainte de plafon. Furaj estimat 2.940 lei până la ziua 65; disponibil 6.250,80 lei înainte de alte costuri, nu profit net. Greutatea de referință 3,7 kg carcasă; 10–11% pierderi observate, 65–80 zile. Prețuri și consumuri sezoniere neconfirmate.

Statut: decizie de business confirmată; implementare, teste și validare juridică/fiscală/veterinară rămân deschise.

## Actualizare CP-GC01 — 08.12.2026
Baseline aprobat funcțional: [CHECKPOINT-G01-G09-C01-2026-12-08.md](CHECKPOINT-G01-G09-C01-2026-12-08.md). CP-GC01-20261208: G 9/9, C01 31/31; clarificări G05 14 circuit/fără GPS zilnic, G09 80 geodezic și GPS la cerere, avans temporar, Admin vs Master, OTP/PJ/adresă. Noile decizii prevalează prospectiv. Rezerva mortalitate = componentă temporară avans; integral creditată la final, fără spor de preț, fără reportare. Numai costul efectiv intră o dată în costuri. Politica procentului, decont fracționat și refund necesită validare. VAMA server-side, Master control plane, Admin data plane, obiect/câmp/acțiune/tenant; OTP profil vs cheie comandă; coordonate private și GPS curier doar în transport activ; audit și refuz implicit. [Mandat tehnic](CLAUDE-MANDAT-G01-G09-C01-2026-12-08.md).

## Actualizare CP-GC08 — 09.12.2026
C04: sold la fiecare livrare, avans proporțional după număr pui, regularizare finală, transfer/online fără numerar. Rezervă temporară zero la închidere, fără dublarea costului.
[Baseline integral](CHECKPOINT-G01-G09-C01-C08-2026-12-09.md) · [Manual](../documentation-center/D03_Operational_Manual/CP-GC08-MANUAL.md) · [Mandat Claude](CLAUDE-MANDAT-G01-G09-C01-C08-2026-12-09.md). Aprobarea funcțională nu este dovadă de implementare/testare/lansare. Fără merge sau deploy.
