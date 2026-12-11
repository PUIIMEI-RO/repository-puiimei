# ADR-029 – CP-PROD-APR-20261211, pasul 2: aprovizionarea integrală cu furaje pe țarc (GL-APR-001)

Data: 11.12.2026 · Stare: propus (PR #185) · Cod: `src/lib/feed-supply.ts`, `src/server/feed-supply.ts`
Turnul ICA v8: `control.feed_schemas`, `productie.feed_receptions`, `productie.feed_movements`,
`productie.feed_storage`, `productie.feed_exceptions` (aditive).

## Schema de furaje (FURAJ-60)
- **Versionată, configurată de MASTER** (`/master/furaje`), pe faze. Starea e „propusă” până la aprobare. O versiune
  nouă revine la „propusă”; aprobarea cere numele celui care a validat-o.
- **Propunerea** (Claude, 12.12.2026), calculată din seriile reale ale fondatorului (`DATE-REALE-SERII-2026.md`):
  - zilele 0–20: 145 kg pentru 120 de broileri, adică 1,2 kg / pui;
  - până în ziua 65: 8,5–9 kg / broiler (media 8,75);
  - carcasa: ~3,7 kg (3,3–4,4 kg).

  Zilele 21–65 (7,55 kg în 45 de zile) se repartizează cu un consum zilnic în creștere liniară (~100 g → ~235 g / zi).
  Zilele 61–65 (≈ 1,15 kg) ies din ciclul de 60.

| Faza | Zilele | Furaj | kg / pui |
|---|---|---|---|
| Starter (interior) | 1–21 | starter | 1,2 (măsurat) |
| Creștere (exterior / interior mărit iarna) | 22–42 | creștere (broiler faza 2) | 2,8 |
| Finisare | 43–60 | finisare | 3,5 |
| **Total** | 1–60 | | **7,5** |

  O primă variantă (11.12, 6,6 kg / pui) a fost făcută din repere pentru rase mai ușoare și a fost înlocuită pe datele
  reale. **De confirmat** de fondator / specialist înainte de aprobare. Seria de primăvară mănâncă puțin mai mult:
  dacă e nevoie, o versiune „primăvară” se salvează separat.

## Reguli
- **Necesarul unui țarc** = efectivul confirmat (puii rezervați pe țarc) × necesarul pe pui, pe fiecare fază. Se
  calculează exact, în grame, fără rezervă procentuală și fără reaprovizionare periodică standard.
- **Recepția** se înregistrează pe țarc și fază, cu lotul de furaj și furnizorul, pentru trasabilitatea lot furaj →
  țarc → lot pui. Depozitul temporar e opțional și doar pentru furaje.
- **Consumul (cântărit) și pierderile** se notează separat. Stocul = primit − consumat − pierdut; o mișcare peste
  stoc e refuzată.
- **Spațiul de depozitare:** gospodarul îl declară, Adminul (managerul, la pasul următor) îl verifică în teren.
  Contează doar capacitatea verificată, care trebuie să acopere necesarul integral simultan al lotului. Spațiul poate
  fi comun, cu alocare distinctă.
- **Gărzile pornirii unui țarc** (`startPenAction`), aplicate doar cu schema aprobată:
  - recepția integrală a țarcului;
  - spațiul verificat ≥ necesarul lotului.

  Cu schema propusă, pornirea doar avertizează. O excepție documentată de Admin (cu motiv) permite pornirea și rămâne
  în evidență.
- **GL-LOG-001:** `assertFeedOnlyDepot` — depozitele temporare sunt doar pentru furaje. În cod nu există trasee de pui
  prin depozit.

## De făcut
- Verificarea spațiului de către managerul local (acum doar Adminul).
- Furnizori și prețuri de furaj (A09).
- Cântărirea consumului în jurnalul zilnic.
- Pragurile de escaladare ale excepțiilor.
