# ADR-029 – CP-PROD-APR-20261211, pasul 2: aprovizionarea integrală cu furaje pe țarc (GL-APR-001)

Data: 11.12.2026 · Stare: propus (PR #185) · Cod: `src/lib/feed-supply.ts`, `src/server/feed-supply.ts`
Turnul ICA v8: `control.feed_schemas`, `productie.feed_receptions`, `productie.feed_movements`,
`productie.feed_storage`, `productie.feed_exceptions` (aditive).

## Schema de furaje (FURAJ-60)
- **Versionată, configurată de MASTER** (`/master/furaje`), pe faze. Starea e „propusă” până la aprobare. O versiune
  nouă revine la „propusă”; aprobarea cere numele celui care a validat-o.
- **Propunerea inițială** (Claude, 11.12.2026, la cererea fondatorului), din repere publice pentru rase cu creștere
  lentă crescute la pășune (~2,5 kg furaj / kg greutate vie la 8–9 săptămâni, ~2,3–2,7 kg greutate vie):

| Faza | Zilele | Furaj | kg / pui |
|---|---|---|---|
| Starter (interior) | 1–21 | starter 21–22% proteină | 0,9 |
| Creștere (exterior / interior mărit iarna) | 22–42 | creștere 19–20% proteină | 2,6 |
| Finisare | 43–60 | finisare 17–18% proteină | 3,1 |
| **Total** | 1–60 | | **6,6** |

  **De validat de un specialist în nutriție aviară** înainte de aprobare. Valorile reale depind de rasă, furaj,
  anotimp și pășune.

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
