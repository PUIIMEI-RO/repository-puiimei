# PUII MEI — D05 User Manuals

Versiune 0.1 | 30.11.2026 | Specificație de lucru. Funcțiile live, rutele și controalele trebuie confirmate prin dovezi as-built. Nu constituie autorizare de lansare.

## Profil: Medic_veterinar
### Înainte de utilizare
Confirmă mediul și identitatea, rolul atribuit și domeniul. În DEMO folosește doar date fictive. În caz de acces lipsă contactează administratorul, nu folosi contul altcuiva.

## M11 Calitate și conformitate — aprobat anticipat
Inspector intern și medic veterinar autorizat cu drepturi distincte; desktop analiză, Mobile Remote verificări în teren. VAMA pe mandat/teritoriu.
- Q01 Home: inspecții, incidente, restricții, expirări, sarcini; filtre și deschide caz.
- Q02 Calendar inspecții: gospodărie, lot, verificator, termen, tip și status; programează și replanifică autorizat.
- Q03 Verificare în teren: checklist versionat, condiții vară/iarnă, documente, observații, dovezi, rezultat; salvează, trimite, confirmă numai în limita competenței.
- Q04 Registru conformitate: gospodărie/lot, standard, status, valabilitate, documente; consultă și verifică, fără declarații automate de conformitate.
- Q05 Incidente și remediere: severitate, responsabil, termen, dovezi, status; atribuie, solicită remediere/reverificare, escaladează.
- Q06 Restricții și trasabilitate: loturi și comenzi afectate, motiv, autoritate, istoric; aplică/ridică doar prin actor autorizat și dovezi, nu prin simpla încărcare a documentului.
- Q07 Documente: autorizări, inspecții, expirări, versiuni; încarcă, verifică, solicită completare, export autorizat.
- Q08 Rapoarte și setări: indicatori, comparații, notificări, jurnal, profil; AI semnalează abateri, deciziile profesionale rămân umane.


Medicul veterinar autorizat decide exclusiv în limitele competenței profesionale.

### Încheiere și suport
Verifică starea salvării, raportează diferențele cu ID și dată (fără secrete), deconectează la terminare pe dispozitive comune. Capturi as-built, rute și procedură de recuperare: restante.

## Actualizare CP-GC01 — 08.12.2026
Cont și flux de documente încă de definit; repaus, rotație, densitate și condiții de sacrificare verificate profesional.

[Manual operațional țintă](../D03_Operational_Manual/CP-GC01-MANUAL.md). Nu presupune că funcțiile sunt deja live.

## Actualizare CP-GC08 — 09.12.2026
Temperatură la ridicare și fiecare livrare, praguri de validat; incidente P1 și identificare comenzi afectate.
[Baseline integral](../../architecture/CHECKPOINT-G01-G09-C01-C08-2026-12-09.md) · [Manual](../D03_Operational_Manual/CP-GC08-MANUAL.md) · [Mandat Claude](../../architecture/CLAUDE-MANDAT-G01-G09-C01-C08-2026-12-09.md). Aprobarea funcțională nu este dovadă de implementare/testare/lansare. Fără merge sau deploy.

## Restricții sanitar-veterinare în platformă (13.12.2026)
- Medicul veterinar nu are încă un cont propriu. Decizia lui intră în platformă prin Admin:
  - restricția (carantină, suspiciune, perioadă de așteptare, interdicție de livrare sau de populare) se impune din
    Admin › Incidente și restricții;
  - ridicarea cere obligatoriu actul veterinar (număr, dată, emitent), care rămâne în istoric.
- Restricția automată la suspiciune de boală e o regulă de precauție a platformei; politica exactă (ce oprește, cât
  durează) e de validat cu medicul veterinar.
