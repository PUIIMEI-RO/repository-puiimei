# PUII MEI — Documentation Center

Dosar de lucru v0.2, 30.11.2026. 19 dosare, manuale individuale, 24 machete. Specificația nu dovedește implementare.

- [D01 Business Architecture](D01_Business_Architecture/README.md)
- [D02 Economic Architecture](D02_Economic_Architecture/README.md)
- [D03 Operational Manual](D03_Operational_Manual/README.md)
- [D04 Administration Manual](D04_Administration_Manual/README.md)
- [D05 User Manuals](D05_User_Manuals/README.md)
- [D06 Legal Compliance](D06_Legal_Compliance/README.md)
- [D07 Quality Audit](D07_Quality_Audit/README.md)
- [D08 Software Architecture](D08_Software_Architecture/README.md)
- [D09 Database Documentation](D09_Database_Documentation/README.md)
- [D10 Technical Administration](D10_Technical_Administration/README.md)
- [D11 Maintenance Manual](D11_Maintenance_Manual/README.md)
- [D12 Security Permissions](D12_Security_Permissions/README.md)
- [D13 AI Agents](D13_AI_Agents/README.md)
- [D14 Testing Validation](D14_Testing_Validation/README.md)
- [D15 Design System](D15_Design_System/README.md)
- [D16 Growth Deployment](D16_Growth_Deployment/README.md)
- [D17 Changelog Decisions](D17_Changelog_Decisions/README.md)

Sursă: documentele master actualizate la checkpoint E01–E10, E06 Rev.02. În contradicții decizia ulterioară prevalează; nu se rescrie istoricul. Claude completează documentația as-built pe baza codului, nu inventează rute sau rezultate de test.

## As-built (generat din cod, verificat de teste)
- [D05 Roluri, adrese și Ajutor](D05_User_Manuals/AS_BUILT_Roluri_si_rute.md)
- [D08 Rute și pagini pe module](D08_Software_Architecture/AS_BUILT_Rute_si_pagini.md)
- [D09 Dicționarul bazei de date](D09_Database_Documentation/AS_BUILT_Dictionar_DB.md)
- [D10 Mediul DEMO: instalare, acces, reset](D10_Technical_Administration/MEDIU_DEMO.md)

Regula fondatorului (30.11.2026): **nicio modificare funcțională fără actualizarea documentației aferente.** Documentele AS-BUILT se regenerează cu `npm run docs:as-built`; testul `src/lib/docs/as-built.test.ts` pică dacă sunt învechite.

- [D18 Risk Management & Business Continuity](D18_Risk_Management_Continuity/README.md)
- [D19 Commercial Architecture & Marketing Strategy](D19_Commercial_Architecture/README.md)

## Actualizare CP-GC01 — 08.12.2026
Checkpoint G01–G09/C01: [Baseline](../architecture/CHECKPOINT-G01-G09-C01-2026-12-08.md), [Manual](D03_Operational_Manual/CP-GC01-MANUAL.md), [Mandat Claude](../architecture/CLAUDE-MANDAT-G01-G09-C01-2026-12-08.md). D01–D19 și manualele afectate actualizate, fără a altera AS-BUILT.

## Actualizare CP-GC08 — 09.12.2026
G01–G09 și C01–C08 validate; baseline-ul nou prevalează prospectiv. G05 rotație numerică 14→1, C04 avans proporțional și sold per livrare; C05 GPS/temperatură fiecare stop, C06–C08 conform baseline.
[Baseline integral](../architecture/CHECKPOINT-G01-G09-C01-C08-2026-12-09.md) · [Manual](D03_Operational_Manual/CP-GC08-MANUAL.md) · [Mandat Claude](../architecture/CLAUDE-MANDAT-G01-G09-C01-C08-2026-12-09.md). Aprobarea funcțională nu este dovadă de implementare/testare/lansare. Fără merge sau deploy.

## CP-ADMIN-DESKTOP-20261212 — surse, mandat și verificare
AD01–AD18, REC 36/36, ICA și Admin Desktop aprobate funcțional. ML01–ML12: 481; MZ01–MZ12: 915. Aprobările nu echivalează cu implementare. Inventarele literale pe sub-ID nu sunt integral recuperate; nu le reconstrui/renumerota, păstrează ML10 excluderile originale. Aplică prospectiv deciziile CP-PROD-APR și ECO-MORT: ciclu 60 zile, aprovizionare integrală per țarc, depozite temporare numai furaje, rezervă mortalitate 11% versionată doar în avans. Admin operațional integral; Master exclusiv configurație structurală; VAMA server-side. [Checkpoint verificat](../architecture/CP-VERIFICARE-20261212.md) · [ML/MZ original](../architecture/CHECKPOINT-ML-MZ-2026-12-10.md) · [Mandat Admin Desktop original](../architecture/CP-ADMIN-DESKTOP-20261212.md). Următoarea etapă: Admin Mobile. Fără merge/deploy din mandatul documentar.
