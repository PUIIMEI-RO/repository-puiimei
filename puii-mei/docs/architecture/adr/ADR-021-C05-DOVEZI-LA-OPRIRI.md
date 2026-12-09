# ADR-021 – C05: dovezi obligatorii la fiecare oprire și incidentul de temperatură

Data: 09.12.2026 · Stare: propus (PR) · Cod: `src/lib/stop-evidence.ts`, `src/server/delivery.ts`
(ADR-020 = decont pe livrare, PR #172.)

## Context
CP-GC08 C05 / GC08-09 / GC08-11 cer la fiecare oprire (ridicare și predare): fotografie, temperatură, poziție GPS, ora și
actorul. Excepția GPS se documentează și se escaladează, nu se falsifică. Temperatura neconformă duce la incident și
blochează predarea normală. Pragurile nu se inventează.

## Decizie
- `evaluateStop` (pur, politica `C05-STOP@2026-12-09`):
  - fotografiile și temperatura sunt obligatorii;
  - fără un fix GPS real oprirea e refuzată, în afară de cazul în care curierul scrie un motiv (minim 10 caractere). Atunci
    oprirea devine **excepție GPS**: fără coordonate, cu eveniment `exceptie-gps` pe tură și e-mail la admini.
- Temperatura: limita legală a lanțului de frig pentru carnea proaspătă de pasăre, 0–4 °C (`DELIVERY`), nu un prag nou.
  - La ridicare, o temperatură în afara limitei se înregistrează (ridicarea e un fapt fizic) și deschide un incident.
  - La predare, coletul NU se predă: se deschide un incident, comanda nu trece în „livrată”, iar adminii sunt anunțați.
- Un incident deschis blochează predarea (`handoverBlocked`). Îl închide doar adminul, cu notă de evaluare, cu una din
  două decizii (acțiune auditată, eveniment pe tură):
  - „conform după evaluare”: predarea poate continua, iar temperatura reală rămâne în dovezi (`temperature: neconforma`);
  - „retras”: coletul nu se mai predă.
- Ora și actorul le pune serverul. Dovezile (`evidence`) se salvează pe `loaded` și `delivered`.

## Locația recepției la client (cerința fondatorului, 09.12.2026)
- La trimiterea confirmării cu cele 4 fotografii, browserul cere o dată locația (opțional, cu permisiunea clientului).
  Locația se salvează în `answers.location` (coordonate, precizie, oră); dacă lipsește, valoarea e `"indisponibila"`.
- E o dovadă de rezervă pentru recepție, utilă când GPS-ul curierului lipsește (excepție GPS). Adminul vede distanța
  geodezică față de locul predării.
- Fără urmărire în afara acestui moment. Locația nu se arată altor clienți.

## Coroborarea excepției GPS (cerința fondatorului, 09.12.2026)
- Dacă la predare curierul a declarat excepție GPS și nici telefonul clientului nu dă locația la recepție, clientul își
  scrie propriul motiv (minim 10 caractere). Nu vede motivul curierului, ca justificarea să fie independentă.
  Rezultatul (`corroborateGps`) e „confirmata-de-client”.
- Dacă telefonul clientului dă locația, excepția curierului e „neconfirmata-client-cu-semnal”: eveniment de alertă pe
  tură și e-mail la admini.
- Fără excepție GPS la curier, clientului nu i se cere niciun motiv.

## Incidente raportate la predare (09.12.2026)
- Tipuri: `client-absent`, `refuz`, `lipsa`, `deteriorat` (pe lângă `temperatura`, deschis automat).
- `evaluateProblem` (pur) cere tipul, o descriere de minim 10 caractere, o fotografie și GPS sau excepție cu motiv.
- `reportDeliveryProblem` deschide incidentul: predarea normală se blochează, comanda nu devine „livrată”, se scrie un
  eveniment de alertă pe tură și se anunță adminii.
- Adminul decide cu notă:
  - „Reîncearcă predarea” sau „Coletul a fost găsit” (`conform-dupa-evaluare`) deblochează predarea;
  - „Retrage coletul” (`retras`) o oprește.
- `temperatureEvaluatedConform` acceptă doar decizia luată pe un incident de temperatură. Deblocarea unui alt tip de
  incident nu permite predarea la temperatură neconformă.

## Maparea C05 existentă (fără schimbări aici)
- Trei QR-uri distincte pe colet (gospodar / curier / client). Regenerarea etichetei invalidează codurile vechi.
- Acțiunile sunt idempotente: „deja încărcat”, „deja predat”.
- Accesul curierului se face prin PIN și sesiune, cu limită de încercări.
- Poziția la cerere vine din P5a (ADR-018).
- Recepția și plata sunt stări independente: confirmarea clientului e separată de decontul C04.

## Rămâne
- Procedura veterinară aprobată: cine evaluează și în cât timp.
- Efectul refuzului sau retragerii asupra decontului (C04): restituirea avansului printr-un flux autorizat.
- ETA și notificarea de apropiere.
- Anti-replay pe QR-ul clientului după confirmare: de verificat în P5b.
