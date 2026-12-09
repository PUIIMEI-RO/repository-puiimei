# PUII MEI — D13 AI Agents

Versiune 0.1 | 30.11.2026 | Specificație de lucru. Funcțiile live, rutele și controalele trebuie confirmate prin dovezi as-built. Nu constituie autorizare de lansare.

## M12 Agenți AI — aprobat anticipat
Interfață tehnică pentru administrator/responsabili și identități distincte pentru agenți; fără cont uman partajat. Autonomie 0–4 conform A18, numai acțiuni de business preautorizate, fără autonomie ofensivă, fără secrete expuse.
- AI01 Home: agenți activi, sarcini, consum, alerte, aprobări; monitorizează și suspendă autorizat.
- AI02 Catalog agenți: identitate, domeniu, obiective, versiune, responsabil; adaugă/configurează, activează/revocă.
- AI03 Mufe și politici: proiecții VAMA, domeniu, operațiuni, limită resurse, valabilitate; previzualizează și aprobă acces minim, fără extindere autonomă.
- AI04 Sarcini: cerere, scop, surse autorizate, rezultat, stare, prioritate; atribuie, oprește, reia în limite.
- AI05 Recomandări: propunere, explicație, dovezi, incertitudine, impact; aprobă, respinge, solicită revizuire; aprobarea umană rămâne obligatorie pentru decizii sensibile.
- AI06 Coordonare: rutare sarcini între agenți specializați, dependențe, responsabil și stare; configurează fluxuri de business limitate și escaladări; nu acordă acces implicit.
- AI07 Evaluare și costuri: rezultate măsurate, erori, tokeni, cost, buget, evaluări sintetice; compară versiuni și limite.
- AI08 Audit și control: jurnal acțiuni, surse, aprobări, incidente, oprire manuală, rollback configurare; fără acțiuni distructive automate.


## Operare
Fiecare agent are scop, responsabil uman, versiune, buget și acces minim. Recomandările sunt distincte de decizii și efecte. Acțiuni sensibile necesită aprobare; oprire și jurnal. Nicio integrare externă reală în DEMO.

## Checkpoint R/C — 30.11.2026
- Specificație transversală: [D18](../D18_Risk_Management_Continuity/README.md). Integrare conceptuală; implementarea și validarea rămân distincte.

## Actualizare CP-GC01 — 08.12.2026
Claude primește mandat P0–P7, verifică codul și PR-urile, actualizează PR62 cu dovezi, menține matrice cerință→implementare→test→deploy; fără auto-aprobare.

Sursă normativă: [Baseline G/C01](../../architecture/CHECKPOINT-G01-G09-C01-2026-12-08.md). [Mandat Claude](../../architecture/CLAUDE-MANDAT-G01-G09-C01-2026-12-08.md). Validat funcțional, nu implementat implicit.

## Actualizare CP-GC08 — 09.12.2026
C06 asistent AI pe date autorizate, escaladare om; fără aprobări financiare/decizii veterinare; C07 comunicări opt-in.
[Baseline integral](../../architecture/CHECKPOINT-G01-G09-C01-C08-2026-12-09.md) · [Manual](../D03_Operational_Manual/CP-GC08-MANUAL.md) · [Mandat Claude](../../architecture/CLAUDE-MANDAT-G01-G09-C01-C08-2026-12-09.md). Aprobarea funcțională nu este dovadă de implementare/testare/lansare. Fără merge sau deploy.
