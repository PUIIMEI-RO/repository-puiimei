# ADR-025 – C06: sesizări și reclamații (pasul 1)

Data: 09.12.2026 · Stare: propus (PR) · Cod: `src/lib/support.ts`, `src/server/support.ts`
Turnul ICA v5: tabelele `comert.support_cases` și `comert.case_events` (aditive).

## Decizie
- **Cazul** (`support-cases`) e legat de comandă, lot și gospodărie. Are categorie, prioritate, stare, sursă (client,
  confirmarea primirii sau Admin), responsabil automat și versiunea politicii.
- **Evenimentele** (`case-events`) se doar adaugă: mesaj public, notă internă, schimbare de stare sau de prioritate,
  evaluare. Clientul vede doar evenimentele publice; filtrul se face pe server (`publicThread`).
- **Prioritatea** se pune automat după categorie:
  - siguranță alimentară → P1;
  - calitate / livrare → P2;
  - comandă / plăți / creștere → P3;
  - altele → P4.
  Adminul o poate schimba, cu motiv (notă internă).
- **Termenele** (P1 4 h, P2 24 h, P3 72 h, P4 7 zile) sunt o PROPUNERE de politică (`C06-SESIZARI`, „propusă”), de
  validat. Un termen depășit e marcat pentru escaladare.
- **Rutarea** se face pe rolurile existente:
  - creștere / calitate → managerul local al gospodăriei;
  - celelalte → Admin, care e și fallback-ul;
  - siguranța alimentară și plățile ajung la Admin, cu specialistul cerut marcat (medic veterinar / financiar). Aceste
    roluri nu au încă cont.
- **Fluxul**: deschisă → în analiză → soluție propusă → clientul acceptă (→ în execuție) sau contestă (→ înapoi în
  analiză) → închisă (de personal) → clientul evaluează sau redeschide. Cazul nu se închide fără acceptarea soluției.
  Rambursările nu se aprobă din sesizări.
- **Creare din sursă**: o problemă semnalată la confirmarea primirii devine automat sesizare. Dacă lanțul de frig nu a
  fost bifat → P1 (siguranță alimentară); altfel calitatea produsului (P2).
- **P1**: toate coletele nepredate din același lot primesc imediat un incident „siguranță alimentară”, deci predarea se
  blochează, fără să aștepte confirmarea clientului. Coletele deja predate se listează pentru contactare. Deblocarea
  se face prin decizia pe incident, pe pagina livrării (ADR-021).

## Rămâne
- Asistentul AI contextual cu transfer către om (răspunde doar din surse autorizate și nu decide nimic).
- Atașamentele (fotografii) în sesizare.
- Coada managerului local, în contul lui.
- Validarea termenelor.
- Rolurile de medic veterinar și financiar.
- Contestație ca redeschidere cu istoric de versiuni a soluției.
