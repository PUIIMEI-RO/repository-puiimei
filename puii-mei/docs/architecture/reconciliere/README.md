# Reconcilierea tuturor inventarelor validate cu codul — 14.12.2026

Claude Code, la cererea fondatorului („fă reconcilierea actualizată pe toate listele”). Este un **audit**, nu o implementare. Aprobarea funcțională nu dovedește implementarea. Înlocuiește pre-clasificarea AD02–AD18 din 13.12.2026; matricea manuală AD01 (`../admin-inventory/reconciliere/AD01-MATRICE.md`) rămâne valabilă.

## Ce s-a schimbat față de 13.12.2026
- **Toate listele, nu doar Admin.** Pe lângă AD02–AD18 sunt acum incluse:
  - ML01–ML12 și MZ01–MZ12 (managerii);
  - G01–G09 (gospodarul) și C01–C08 (clientul);
  - M01–M03 din Dashboard Master. M04 e doar propus, deci nu intră.
- **Catalogul e actualizat cu ce s-a construit după 13.12.2026.** Componente noi:
  - capabilitățile VAMA pe funcție și facturarea onorariului ECORATE;
  - sarcinile și aprobările, inclusiv cele generate din reguli;
  - registrul de incidente și restricțiile sanitar-veterinare;
  - aprovizionarea reală, stocul de materiale și harta operațională;
  - analizele și pregătirea operațională;
  - anularea, adresa unică și fereastra de sacrificare;
  - escaladarea criticelor, vremea în rotație și verificarea spațiului de furaje de către manager.
- **Pe suprafața rolului.** O funcție a managerului zonal nu mai e „atinsă” de o pagină care există doar în Admin. Coloana „Componente / motiv” spune „există în alt panou” când componenta există, dar nu e disponibilă rolului.
- **Reguli mai stricte.** Cuvintele generale nu mai sunt suficiente singure: „configurarea”, „monitorizarea”, „verificarea”, „termen”, „necesar”, „risc”. Contează doar subiectul funcției.

## Cum se citește
- `PARTIAL-AUTO` = cel puțin o componentă reală de pe suprafața rolului **atinge** funcția. Asta **nu** înseamnă că o acoperă integral.
- Pentru calibrare: în AD01, verificat manual, din 57 de funcții atinse doar 16 erau implementate complet (28%). Implementarea completă e deci **mult sub** procentul „atinse”.
- `MISSING-AUTO` = nicio componentă reală a rolului nu o atinge.
- `MISSING` = absență confirmată (asistent AI, traduceri, Admin Mobile).
- `RETRAS` = retras de fondator.
- `FARA-LISTA` = aprobat ca text, fără listă literală (G01). Nu se inventează puncte.
- Statusul `IMPLEMENTED` se dă doar la verificarea manuală, înaintea lucrului pe fiecare modul.
- Rulare: `node scripts/docs/reconciliere.mjs`. Catalogul de componente: [`CATALOG.md`](CATALOG.md). Cifrele brute: [`sumar.json`](sumar.json).

## Rezultatul pe grupuri

| Grup | Cartonașe | Funcționalități | Atinse în cod | Fără componentă | Absente confirmat | Retrase |
|---|---:|---:|---:|---:|---:|---:|
| Admin | 17 | 10328 | 6226 (61%) | 3985 | 50 | 67 |
| Manager local | 12 | 481 | 246 (51%) | 222 | 13 | – |
| Manager zonal | 12 | 915 | 409 (45%) | 485 | 21 | – |
| Gospodar | 9 | 176 | 97 (55%) | 79 | 0 | – |
| Client | 8 | 298 | 171 (57%) | 127 | 0 | – |
| MASTER | 3 | 621 | 236 (38%) | 371 | 14 | – |
| **Total** | **61** | **12819** | **7385 (58%)** | **5269** | **98** | **67** |

## Pe cartonașe

### Admin Desktop (AD01 manual: 16 implementate + 41 parțiale din 80)
| Cartonaș | Funcționalități | Atinse în cod |
|---|---:|---:|
| [AD02](AD02-MATRICE.md) | 80 | 54 (68%) |
| [AD03](AD03-MATRICE.md) | 106 | 57 (54%) |
| [AD04](AD04-MATRICE.md) | 154 | 93 (60%) |
| [AD05](AD05-MATRICE.md) | 210 | 134 (64%) |
| [AD06](AD06-MATRICE.md) | 356 | 233 (65%) |
| [AD07](AD07-MATRICE.md) | 314 | 232 (74%) |
| [AD08](AD08-MATRICE.md) | 456 | 244 (63%) |
| [AD09](AD09-MATRICE.md) | 536 | 358 (67%) |
| [AD10](AD10-MATRICE.md) | 711 | 367 (52%) |
| [AD11](AD11-MATRICE.md) | 712 | 419 (59%) |
| [AD12](AD12-MATRICE.md) | 755 | 476 (63%) |
| [AD13](AD13-MATRICE.md) | 896 | 702 (78%) |
| [AD14](AD14-MATRICE.md) | 993 | 698 (70%) |
| [AD15](AD15-MATRICE.md) | 1149 | 659 (57%) |
| [AD16](AD16-MATRICE.md) | 594 | 341 (57%) |
| [AD17](AD17-MATRICE.md) | 1078 | 546 (51%) |
| [AD18](AD18-MATRICE.md) | 1228 | 613 (50%) |

### Manager local
| Cartonaș | Funcționalități | Atinse în cod |
|---|---:|---:|
| [ML01](ML01-MATRICE.md) | 24 | 15 (62%) |
| [ML02](ML02-MATRICE.md) | 28 | 17 (61%) |
| [ML03](ML03-MATRICE.md) | 32 | 13 (41%) |
| [ML04](ML04-MATRICE.md) | 36 | 14 (39%) |
| [ML05](ML05-MATRICE.md) | 32 | 21 (66%) |
| [ML06](ML06-MATRICE.md) | 40 | 26 (65%) |
| [ML07](ML07-MATRICE.md) | 40 | 25 (62%) |
| [ML08](ML08-MATRICE.md) | 50 | 31 (62%) |
| [ML09](ML09-MATRICE.md) | 54 | 15 (28%) |
| [ML10](ML10-MATRICE.md) | 43 | 22 (51%) |
| [ML11](ML11-MATRICE.md) | 48 | 10 (21%) |
| [ML12](ML12-MATRICE.md) | 54 | 37 (69%) |

### Manager zonal
| Cartonaș | Funcționalități | Atinse în cod |
|---|---:|---:|
| [MZ01](MZ01-MATRICE.md) | 46 | 21 (46%) |
| [MZ02](MZ02-MATRICE.md) | 58 | 17 (29%) |
| [MZ03](MZ03-MATRICE.md) | 59 | 35 (59%) |
| [MZ04](MZ04-MATRICE.md) | 74 | 30 (41%) |
| [MZ05](MZ05-MATRICE.md) | 78 | 35 (45%) |
| [MZ06](MZ06-MATRICE.md) | 66 | 42 (64%) |
| [MZ07](MZ07-MATRICE.md) | 76 | 51 (67%) |
| [MZ08](MZ08-MATRICE.md) | 88 | 50 (57%) |
| [MZ09](MZ09-MATRICE.md) | 94 | 31 (33%) |
| [MZ10](MZ10-MATRICE.md) | 106 | 31 (29%) |
| [MZ11](MZ11-MATRICE.md) | 78 | 20 (26%) |
| [MZ12](MZ12-MATRICE.md) | 92 | 46 (50%) |

### Gospodar
| Cartonaș | Funcționalități | Atinse în cod |
|---|---:|---:|
| [G01](G01-MATRICE.md) | text consolidat, fără listă pe puncte | FARA-LISTA |
| [G02](G02-MATRICE.md) | 12 | 9 (75%) |
| [G03](G03-MATRICE.md) | 14 | 7 (50%) |
| [G04](G04-MATRICE.md) | 16 | 9 (56%) |
| [G05](G05-MATRICE.md) | 33 | 20 (61%) |
| [G06](G06-MATRICE.md) | 33 | 22 (67%) |
| [G07](G07-MATRICE.md) | 20 | 10 (50%) |
| [G08](G08-MATRICE.md) | 24 | 11 (46%) |
| [G09](G09-MATRICE.md) | 24 | 9 (38%) |

### Client
| Cartonaș | Funcționalități | Atinse în cod |
|---|---:|---:|
| [C01](C01-MATRICE.md) | 31 | 15 (48%) |
| [C02](C02-MATRICE.md) | 38 | 24 (63%) |
| [C03](C03-MATRICE.md) | 33 | 18 (55%) |
| [C04](C04-MATRICE.md) | 34 | 20 (59%) |
| [C05](C05-MATRICE.md) | 44 | 29 (66%) |
| [C06](C06-MATRICE.md) | 42 | 19 (45%) |
| [C07](C07-MATRICE.md) | 38 | 26 (68%) |
| [C08](C08-MATRICE.md) | 38 | 20 (53%) |

### MASTER
| Cartonaș | Funcționalități | Atinse în cod |
|---|---:|---:|
| [M01](M01-MATRICE.md) | 100 | 32 (32%) |
| [M02](M02-MATRICE.md) | 186 | 60 (32%) |
| [M03](M03-MATRICE.md) | 335 | 144 (43%) |

## Ce lipsește cel mai mult (ordinea propusă pentru implementare)
1. **Managerii.** Sub 30% atinse pentru:
   - sacrificare și livrare: ML09 și MZ09;
   - profilul profesional, activitatea și remunerația: ML11 și MZ11;
   - echipa de manageri locali: MZ02;
   - analizele zonale: MZ10.

   Panoul managerului are fișa gospodăriei (teren, incidente, traseu, furaje), cererile, comenzile și sarcinile. Îi lipsesc:
   - analizele pe teritoriu;
   - calendarul sacrificărilor;
   - evidența propriei activități și a remunerației;
   - controalele programate (MZ04).
2. **MASTER M01–M03, 32–43%.** MASTER configurează azi puține lucruri: schema de furaje cu fereastra, profilurile VAMA, facturarea și simularea. Cele mai multe „configurări” din M02 și M03 sunt încă în cod, ca politici versionate:
   - rezerva de mortalitate;
   - GEO-80;
   - politica de sacrificare;
   - regulile de alocare.

   Ele trebuie mutate în setări editabile din MASTER. M01 are harta, dar nu indicatorii globali.
3. **Admin: infrastructură, pregătire și sanitar-veterinar.**
   - AD17 infrastructură și mentenanță: 51%. Lipsesc registrul bunurilor și mentenanța planificată.
   - AD18 pregătire și continuitate: 50%. Lipsesc registrul riscurilor, continuitatea și copia externă.
   - AD10 sanitar-veterinar: 52%. Lipsesc controalele, biosecuritatea și registrul tratamentelor. Acestea depind de deciziile veterinare.
4. **Gospodar G09 (38%) și client C06 sesizări (45%).** La C06 lipsesc categoriile configurabile, distribuirea automată și transferul la operator. Asistentul AI e neaprobat, pentru că implică un cost.

## Limite
- Pre-clasificarea e pe titluri. O funcție poate fi atinsă de o componentă cu nume diferit, ceea ce dă un fals negativ. Poate fi și atinsă doar superficial, ceea ce dă un fals pozitiv. Un eșantion de ~60 de rânduri a fost verificat manual, iar regulile au fost corectate (de exemplu „rol” în „control”, „măsurat” la greutăți).
- Fără verificare manuală pe ID (în afară de AD01), cifrele arată **unde există cod**, nu cât e gata de lansare.
