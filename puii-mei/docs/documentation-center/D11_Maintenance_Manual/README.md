# PUII MEI — D11 Maintenance Manual

Versiune 0.1 | 30.11.2026 | Specificație de lucru. Funcțiile live, rutele și controalele trebuie confirmate prin dovezi as-built. Nu constituie autorizare de lansare.

## Runbook mentenanță
Zilnic: verifică disponibilitatea, alertele, erorile, sarcinile restante. Săptămânal: revizuiește utilizarea, incidentele și dependențele. Lunar: costuri, accesuri, actualizări și registrul schimbărilor.

## Backup și restaurare
Definește RPO/RTO după nevoile businessului, inventariază DB și documente, backup protejat, testează restaurarea numai izolat; raportează integritatea și durata. Nu șterge ori suprascrie producția.

## Incident
Înregistrează impact și responsabil, limitează fluxul afectat prin măsuri aprobate, escaladează, restaurează controlat după validare, comunică și documentează cauza. Procedurile și frecvențele reale trebuie confirmate; nu sunt dovadă de backup efectuat.

## Checkpoint R/C — 30.11.2026
- Specificație transversală: [D18](../D18_Risk_Management_Continuity/README.md). Integrare conceptuală; implementarea și validarea rămân distincte.

## Actualizare CP-GC01 — 08.12.2026
Inventar G06 cu ID, documente, garanții, preventive/corective, prioritate, aprobare, reparație, verificare și hold capacitate; costuri reale și istoric la transfer/retragere, fără anulare automată comenzi.

Sursă normativă: [Baseline G/C01](../../architecture/CHECKPOINT-G01-G09-C01-2026-12-08.md). [Mandat Claude](../../architecture/CLAUDE-MANDAT-G01-G09-C01-2026-12-08.md). Validat funcțional, nu implementat implicit.

## Actualizare CP-GC08 — 09.12.2026
G06 menținere incidente/capacitate, fără anulare automată; C06 legătură cu incidente logistice și operaționale.
[Baseline integral](../../architecture/CHECKPOINT-G01-G09-C01-C08-2026-12-09.md) · [Manual](../D03_Operational_Manual/CP-GC08-MANUAL.md) · [Mandat Claude](../../architecture/CLAUDE-MANDAT-G01-G09-C01-C08-2026-12-09.md). Aprobarea funcțională nu este dovadă de implementare/testare/lansare. Fără merge sau deploy.
