# ICA: contractele Information Core / Corridor / Librarian

Mandat #62 (7244222987). Contractele urmează ADR-ICA-001, aprobat conceptual de fondator pe 28.11.2026. ChatGPT îl
consolidează. Documentul nu schimbă comportamentul aplicației.

| Strat | Ce este | Unde | Invariante |
|---|---|---|---|
| **Information Core** | registrele canonice (comenzi, loturi, jurnal, documente, confirmări de îngrijire) | `documents` (JSONB) prin `src/server/repositories/*` | **ICA-R1:** o singură copie, fără copii per utilizator; simularea și datele reale nu se amestecă (`World`) |
| **Corridor** | contextul actorului + catalogul tipizat de interogări și comenzi | `src/lib/ica/contracts.ts` (`Corridor`, `QueryId`, `CommandId`), `src/server/corridor.ts` (`corridorFor(user)`) | **ICA-R2:** construit din IAM la fiecare cerere, nestocat, necitit din setări editabile |
| **Librarian** | punctul unic de politică: `decide(corridor, action, resource)` | `src/lib/ica/librarian.ts` | pur, fără citiri; refuzul are motiv (`rol`, `scope`, `lume`, `resursa`) |

## Echivalența cu as-built (teste)

`src/lib/ica/librarian.test.ts`, 7 teste:
- **gospodarul:** aceeași decizie ca `canManageFarm` (`delivery.ts:34–36`);
- **managerul:** doar citire, în comunele lui, fără date personale complete (ca `farmsInScope` și telefonul mascat);
- **clientul:** doar comenzile proprii (`customerUserId`);
- **lumea:** simulare ↔ real refuzat (#103, #105);
- **investitorul:** refuzat aici, pentru că deciziile lui rămân în `canViewDocument` până la pasul 3 (apartenențe).

## Următorul pas (2, din CLAUDE-ICA-PAS0-5.md)

Gărzile existente se mută pe rând în `decide`, fiecare cu testul de echivalență:
1. `canManageFarm`;
2. `farmsInScope`;
3. paginile clientului;
4. `canViewDocument`.

Fiecare mutare trebuie să păstreze comportamentul, verificat de testele E2E existente (`idor`, `roluri-noi`,
`simulare-izolare`, `ingrijire`). Paginile Admin primesc gardă proprie (P2 din #104).

## Stadiu pasul 2 (29.11.2026)

| Regulă | Stare | Unde | Echivalență |
|---|---|---|---|
| `canManageFarm` (gospodar → gospodăria lui; admin) | ✅ prin `decide()` | `src/server/delivery.ts` → `canManageFarmVia` | `src/lib/ica/corridor.test.ts`, toate combinațiile rol × gospodărie × comune × lume |
| `farmsInScope` (comunele managerului + lumea) | ✅ prin `decide()` | `src/server/territory.ts` → `farmsVisibleTo` | același test, comparat cu varianta as-built de după #105 |
| Gardă proprie în paginile Admin | ✅ | toate paginile; test static `garzi-admin.test.ts` | – |
| Paginile clientului (`customerUserId`) | de mutat | `cont/client` | – |
| `canViewDocument` (investitor, manager) | de mutat la pasul 3 (apartenențe) | `documents-access.ts` | – |

`corridorFor` e acum pur (`src/lib/ica/corridor.ts`); `src/server/corridor.ts` doar îl reexportă.

## Actualizare CP-GC01 — 08.12.2026
Baseline aprobat funcțional: [CHECKPOINT-G01-G09-C01-2026-12-08.md](CHECKPOINT-G01-G09-C01-2026-12-08.md). CP-GC01-20261208: G 9/9, C01 31/31; clarificări G05 14 circuit/fără GPS zilnic, G09 80 geodezic și GPS la cerere, avans temporar, Admin vs Master, OTP/PJ/adresă. Noile decizii prevalează prospectiv. Rezerva mortalitate = componentă temporară avans; integral creditată la final, fără spor de preț, fără reportare. Numai costul efectiv intră o dată în costuri. Politica procentului, decont fracționat și refund necesită validare. VAMA server-side, Master control plane, Admin data plane, obiect/câmp/acțiune/tenant; OTP profil vs cheie comandă; coordonate private și GPS curier doar în transport activ; audit și refuz implicit. [Mandat tehnic](CLAUDE-MANDAT-G01-G09-C01-2026-12-08.md).

## Actualizare CP-GC08 — 09.12.2026
G01–G09 și C01–C08 validate; baseline-ul nou prevalează prospectiv. G05 rotație numerică 14→1, C04 avans proporțional și sold per livrare; C05 GPS/temperatură fiecare stop, C06–C08 conform baseline.
[Baseline integral](CHECKPOINT-G01-G09-C01-C08-2026-12-09.md) · [Manual](../documentation-center/D03_Operational_Manual/CP-GC08-MANUAL.md) · [Mandat Claude](CLAUDE-MANDAT-G01-G09-C01-C08-2026-12-09.md). Aprobarea funcțională nu este dovadă de implementare/testare/lansare. Fără merge sau deploy.
