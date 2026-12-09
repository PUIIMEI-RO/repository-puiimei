# ADR-012 — MASTER ≠ Admin: drept MASTER explicit, verificat pe server

Data: 08.12.2026 · Stare: acceptat (P0 SEC din CP-GC01-20261208) · Teste: GC-01

## Context
CP-GC01 §2: MASTER deține planul de control (reguli, formule, praguri, roluri, permisiuni, cartonașe, module,
DEMO); Admin gestionează business-ul existent și **nu poate escalada propriile drepturi**. As-built la a71b3b2:
consola `/master` și acțiunile ei cereau doar rolul `admin` (orice admin era MASTER); orice admin putea crea alți
administratori și putea genera link de resetare / dezactiva / reseta MFA / șterge contul altui administrator
(preluarea contului fondatorului era posibilă prin linkul de resetare).

## Decizie
- Dreptul MASTER nu e un rol nou de autentificare și nu se deduce din `admin`. Se acordă **explicit**:
  adminul din mediu (`ADMIN_USER`, contul fondatorului) sau conturile admin enumerate în `MASTER_USERS`
  (Vercel, setat de fondator). Nu există cale din interfață pentru auto-promovare. Refuz implicit în rest
  (inclusiv conturi DEMO, inactive, alte roluri).
- Server: `isMaster()` / `requireMasterUser()` (pagini) în `src/server/session.ts`, `requireMaster()` (acțiuni) în
  `src/server/auth.ts`; logica pură în `src/lib/master-access.ts`.
- Aplicat pe: layout-ul și **fiecare pagină** `/master/**`; acțiunile `master/demo`; conturile DEMO și
  „Șterge datele de test” din Admin › Utilizatori; crearea de conturi `admin`; link nou / dezactivare / reset MFA /
  ștergere pe conturi `admin`. Proxy-ul filtrează grosier `/master` (sesiune admin); decizia rămâne pe server.
- UI: legătura „Consola MASTER”, rolul „Administrator” în formular și blocurile DEMO apar doar pentru MASTER.

## Consecințe și rămase deschise
- Un admin creat din baza de date nu mai vede MASTER până nu e trecut în `MASTER_USERS`. Fondatorul (env) nu e afectat.
- Admin › Prețuri (prețul pieței + adaosul) rămâne la Admin: e tarif de sezon (data plane). Dacă fondatorul îl
  consideră „formulă”, se mută la MASTER într-un PR separat. Formulele economice nu sunt editabile din UI azi.
- Registru de acțiuni pe scop (action registry) complet + teste negative pe toate fișierele/rutele: continuă în P0b.
