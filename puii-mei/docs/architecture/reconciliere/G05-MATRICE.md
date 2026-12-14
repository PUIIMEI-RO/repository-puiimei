# G05 — matricea de reconciliere (Gospodar, pre-clasificare 14.12.2026)

Generat de `scripts/docs/reconciliere.mjs` din `../role-inventory/G05.md` (33 funcționalități, text original). Suprafața evaluată: **Gospodar** — contează doar componentele disponibile acestui rol. Codurile din coloana „Componente” sunt în `CATALOG.md`. `PARTIAL-AUTO` = o componentă atinge funcționalitatea, nu că o acoperă integral.

| Status | Număr |
|---|---:|
| PARTIAL-AUTO (atinsă în cod) | 20 (61%) |
| MISSING-AUTO | 13 |
| MISSING (confirmat) | 0 |
| **Total** | **33** |

## Funcționalități

| ID | Funcționalitate | Status | Componente / motiv |
|---|---|---|---|
| G05·1 | Identificator permanent pentru fiecare țarc | PARTIAL-AUTO | TARC |
| G05·2 | Separarea țarcului fizic de loturile succesive | PARTIAL-AUTO | LOT, TARC |
| G05·3 | Gestionarea țarcurilor de către managerul local | PARTIAL-AUTO | TARC |
| G05·4 | Capacitate configurabilă per țarc în limitele aprobate | PARTIAL-AUTO | TARC, CAP |
| G05·5 | Capacitate teoretică și aprobată distincte | PARTIAL-AUTO | CAP |
| G05·6 | Separarea capacității fizice de cea comercială | PARTIAL-AUTO | CAP |
| G05·7 | Reprezentarea grafică a efectivului și precomenzilor | MISSING-AUTO | doar context: LOT; există în alt panou: ANALYT |
| G05·8 | Integrarea geometriei din ridicarea DXF | PARTIAL-AUTO | LAND |
| G05·9 | Evidența zonei de deplasare a țarcurilor mobile | PARTIAL-AUTO | TARC |
| G05·10 | Ciclul complet de utilizare al țarcului | PARTIAL-AUTO | LOT, TARC |
| G05·11 | Timeline comercial | MISSING-AUTO | – |
| G05·12 | Timeline producție de 70 zile | MISSING-AUTO | – |
| G05·13 | Timeline livrare | PARTIAL-AUTO | DELIV |
| G05·14 | Efectiv real distinct de precomenzi | MISSING-AUTO | doar context: LOT |
| G05·15 | Jurnal zilnic și fotografii | PARTIAL-AUTO | LOG |
| G05·16 | Monitorizarea greutății și densității | PARTIAL-AUTO | TARC, WEIGH |
| G05·17 | Controale veterinare conectate | PARTIAL-AUTO | VET |
| G05·18 | Echipamente și mentenanță conectate | PARTIAL-AUTO | EQUIP |
| G05·19 | Costuri și rezultate financiare conectate | MISSING-AUTO | – |
| G05·20 | Monitorizarea mortalității și compensărilor | PARTIAL-AUTO | MORT, PAY |
| G05·21 | Rezervă financiară temporară inclusă în avans | PARTIAL-AUTO | PAY |
| G05·22 | Fără majorarea prețului final din cauza mortalității | PARTIAL-AUTO | MORT |
| G05·23 | Istoric complet al loturilor | MISSING-AUTO | doar context: LOT |
| G05·24 | Blocarea depășirii capacității | PARTIAL-AUTO | CAP |
| G05·25 | Blocarea suprapunerii loturilor active fizic | MISSING-AUTO | doar context: LOT |
| G05·26 | Alerte pentru diferențe de efectiv | PARTIAL-AUTO | LOT, NOTIF |
| G05·27 | Igienizare și verificare înainte de reutilizare | MISSING-AUTO | – |
| G05·28 | Separarea închiderii fizice de decontarea financiară | PARTIAL-AUTO | PAY |
| G05·29 | Proiecție publică identică în toate interfețele | MISSING-AUTO | există în alt panou: SIM |
| G05·30 | Gestionare integrală pentru Admin | MISSING-AUTO | – |
| G05·31 | Configurare structurală exclusiv Master | MISSING-AUTO | – |
| G05·32 | Permisiuni individuale prin VAMA | MISSING-AUTO | există în alt panou: VAMA |
| G05·33 | Audit complet | MISSING-AUTO | există în alt panou: AUDIT |
