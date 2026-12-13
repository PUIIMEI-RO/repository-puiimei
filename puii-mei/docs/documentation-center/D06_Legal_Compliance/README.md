# PUII MEI — D06 Legal Compliance

Versiune 0.1 | 30.11.2026 | Specificație de lucru. Funcțiile live, rutele și controalele trebuie confirmate prin dovezi as-built. Nu constituie autorizare de lansare.

## Registru de validare
Document de lucru, nu consultanță juridică. Avocat: mandat, contracte, marketplace investițional și responsabilități, protecție consumatori și date. Contabil: TVA, facturare, clasificare venit/principal, obligații și transfer net. Veterinar/autoritate competentă: autorizări, condiții de producție, procesare și transport. Pentru fiecare: întrebare, responsabil, document, versiune, decizie, termen, status. Blocare lansare până la validarea aplicabilă.

## M16 Juridic și contracte — aprobat anticipat
Desktop registru juridic; mobil consultare/alerte; VAMA pe mandat și entitate.
- J01 Home: contracte în lucru, semnături, termene, riscuri; filtre și deschide caz.
- J02 Registru contracte: părți, tip, entitate, versiune, valabilitate, status; caută, consultă, atribuie responsabil.
- J03 Mandate: gospodărie, reprezentant, scop, limite, perioadă și dovadă; pregătește, verifică, revocă potrivit autorității.
- J04 Șabloane și documente: versiuni, clauze, surse, aprobări; redactează draft, compară, aprobă prin profesionist; AI doar asistă.
- J05 Flux contractare: document, părți, verificări, semnături, status; solicită completare, urmărește, consemnează semnarea validă.
- J06 Obligații și termene: responsabil, termen, dovadă, status, expirare; notifică, atribuie, monitorizează.
- J07 Incidente și litigii: dosar, părți, risc, dovezi, termene, acces restrâns; escaladează, consultă, export autorizat.
- J08 Conformitate și rapoarte: registru întrebări juridice/fiscale/veterinare, surse și validări, istoric; verifică și recomandă, fără a pretinde conformitate nevalidată.
- J09 Setări și audit: profil, permisiuni, notificări, jurnal; document unic, versiuni și confidențialitate.



## Checkpoint R/C — 30.11.2026
- Specificație transversală: [D18](../D18_Risk_Management_Continuity/README.md). Integrare conceptuală; implementarea și validarea rămân distincte.
- Specificație transversală: [D19](../D19_Commercial_Architecture/README.md). Integrare conceptuală; implementarea și validarea rămân distincte.

## Actualizare CP-GC01 — 08.12.2026
De validat profesional: 100 km și regimul direct, PF/PJ, mandat și anexa teren, mortalitate/decalare/refund, repaus/rotație, frig și GPS/GDPR. 80 km geodezic este limită internă, nu certificat de conformitate.

Sursă normativă: [Baseline G/C01](../../architecture/CHECKPOINT-G01-G09-C01-2026-12-08.md). [Mandat Claude](../../architecture/CLAUDE-MANDAT-G01-G09-C01-2026-12-08.md). Validat funcțional, nu implementat implicit.

## Actualizare CP-GC08 — 09.12.2026
Porți profesionale: 100 km legal, mandat și beneficiari, procesare plăți/fiscalitate, drepturi client/compensare, GPS și retenție, consimțăminte, praguri veterinare. Nicio concluzie de conformitate din validare funcțională.
[Baseline integral](../../architecture/CHECKPOINT-G01-G09-C01-C08-2026-12-09.md) · [Manual](../D03_Operational_Manual/CP-GC08-MANUAL.md) · [Mandat Claude](../../architecture/CLAUDE-MANDAT-G01-G09-C01-C08-2026-12-09.md). Aprobarea funcțională nu este dovadă de implementare/testare/lansare. Fără merge sau deploy.

## Facturile de onorariu ECORATE (13.12.2026)
- Platforma nu completează date fiscale din oficiu. Factura nu se emite până nu există, ca date reale:
  - pentru ECORATE: denumirea, CUI-ul valid, nr. Reg. Com., sediul, IBAN-ul, regimul TVA, seria și termenul de plată;
  - pentru gospodărie: entitatea, CUI-ul valid și adresa.
- O firmă „în curs de înființare” blochează emiterea.
- Transmiterea în e-Factura (RO e-Factura, ANAF) e o obligație a contabilității. Platforma nu o face.
- De validat de contabil:
  - cota TVA aplicabilă;
  - mențiunile obligatorii pe factură;
  - termenul de transmitere în e-Factura.

## Comenzile de aprovizionare (13.12.2026, pasul 5)
- Regula strictă SC-041 se aplică și aprovizionării: Cumpărătorul fiecărei comenzi este gospodăria (entitatea ei juridică), care plătește furnizorul direct, din contul propriu. ECORATE pregătește și urmărește comanda pe bază de contract și mandat; nu cumpără, nu încasează și nu plătește nimic din producție.
- Gospodăria aprobă fiecare comandă. Comanda pleacă la furnizor doar pe numele entității gospodăriei (denumire, CUI,
  adresă), fixate în comandă la trimitere.
- Datele furnizorilor (CUI etc.) se trec doar cum sunt pe documentele reale; platforma nu le completează singură.
