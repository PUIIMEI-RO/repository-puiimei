# PUII MEI — D05 User Manuals

Versiune 0.1 | 30.11.2026 | Specificație de lucru. Funcțiile live, rutele și controalele trebuie confirmate prin dovezi as-built. Nu constituie autorizare de lansare.

## Profil: Financiar
### Înainte de utilizare
Confirmă mediul și identitatea, rolul atribuit și domeniul. În DEMO folosește doar date fictive. În caz de acces lipsă contactează administratorul, nu folosi contul altcuiva.

## M10 Contabilitate — aprobat anticipat
Desktop registru financiar, mobil consultare și notificări; mandate distincte companie/gospodărie; acces doar entităților atribuite.
- CT01 Home: operațiuni nereconciliate, documente lipsă, termene și solduri; selectează entitate, deschide excepții.
- CT02 Entități și mandate: date fiscale, contracte, perioade și drepturi; consultă, solicită completare, fără acces universal.
- CT03 Documente contabile: facturi, încasări, plăți, categorii, dată, emitent, entitate, lot; import/înregistrare autorizată, verifică și corectează auditat.
- CT04 Tranzacții și reconciliere: referință, sumă, dată, beneficiar, document, status; potrivește, semnalează diferențe, aprobă conform rolului. Date bancare mascate.
- CT05 Costuri lot: CAPEX/OPEX, amortizare, cost total și lei/kg la cântărire; verifică alocarea, fără dublare, zero kg nedistribuit.
- CT06 Decontări: kg livrate, tarife versionate, companie 3, manager 1, alți actori; calculează, verifică, aprobă conform mandatului, corecții auditate și fără plată automată.
- CT07 Investiții: principal, remunerație, plan 3–10 lei/kg, sold, plafon și plăți; reconciliază finanțarea distinct de profit.
- CT08 Fiscalitate și raportare: perioade, obligații și declarații de verificat, exporturi și dovezi; tratament contabil/fiscal confirmat de profesionist, nu presupus automat.
- CT09 Închidere perioadă: verificări, excepții, documente lipsă, rezultate și cash flow; propune închidere, aprobă conform drepturi, corecții prin versiuni.
- CT10 Setări și audit: preferințe, rapoarte, notificări, jurnal propriu, export autorizat; fără acces la secrete sau setări globale.



### Încheiere și suport
Verifică starea salvării, raportează diferențele cu ID și dată (fără secrete), deconectează la terminare pe dispozitive comune. Capturi as-built, rute și procedură de recuperare: restante.

## Actualizare CP-GC01 — 08.12.2026
Rezervă mortalitate temporară în avans, credit integral, zero sold la decont final; cost real o singură dată. Decont fracționat/refund după politică validată.

[Manual operațional țintă](../D03_Operational_Manual/CP-GC01-MANUAL.md). Nu presupune că funcțiile sunt deja live.

## Actualizare CP-GC08 — 09.12.2026
C04: sold la fiecare livrare, avans proporțional după număr pui, regularizare finală, transfer/online fără numerar. Rezervă temporară zero la închidere, fără dublarea costului. Încasări confirmate doar prin reconciliere; diferență refund autorizat.
[Baseline integral](../../architecture/CHECKPOINT-G01-G09-C01-C08-2026-12-09.md) · [Manual](../D03_Operational_Manual/CP-GC08-MANUAL.md) · [Mandat Claude](../../architecture/CLAUDE-MANDAT-G01-G09-C01-C08-2026-12-09.md). Aprobarea funcțională nu este dovadă de implementare/testare/lansare. Fără merge sau deploy.

## Facturile de onorariu (13.12.2026)
Profilul financiar pregătește, emite și marchează plătite facturile de onorariu ECORATE către gospodării
(`/admin/onorarii`). Pașii sunt în M02.
