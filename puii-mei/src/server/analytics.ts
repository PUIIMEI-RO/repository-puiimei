import "server-only";
import { store } from "@/server/db/store";
import { farmRepository, lotRepository } from "@/server/repositories/catalog";
import { preorderRepository } from "@/server/repositories/preorders";
import { userRepository } from "@/server/repositories/users";
import { documentRepository } from "@/server/repositories/documents";
import { todayRo } from "@/lib/today-ro";
import { expiringDocuments } from "@/lib/document-expiry";
import { isActive, type Incident, type VetRestriction } from "@/lib/incidents";
import { isOverdue, type Task } from "@/lib/tasks";
import { evaluateFarm, type FarmFacts } from "@/lib/readiness";
import type { AFeeInvoice, ASettlement } from "@/lib/analytics";
import type { FarmLand } from "@/lib/governance";
import type { FeedStorage } from "@/lib/feed-supply";

/**
 * Pasul 7: datele pentru analize (AD15) și pentru pregătire (AD18). Fiecare colecție se citește o singură dată;
 * calculul e în src/lib/analytics.ts și src/lib/readiness.ts.
 */
export async function analyticsData() {
  const [farms, lots, preorders, settlements, invoices, incidents] = await Promise.all([
    farmRepository.listAll(),
    lotRepository.list({ all: true }),
    preorderRepository.list(),
    store.list<ASettlement>("settlements"),
    store.list<AFeeInvoice>("fee-invoices"),
    store.list<Incident>("farm-incidents"),
  ]);
  return { farms, lots, preorders, settlements, invoices, incidents, at: new Date().toISOString() };
}

export async function readinessByFarm(now = new Date()) {
  const today = todayRo(now);
  const [farms, users, fiscal, payments, land, storage, docs, restrictions, tasks, incidents] = await Promise.all([
    farmRepository.listAll(),
    userRepository.list(),
    store.list<{ id: string }>("farm-fiscal"),
    store.list<{ id: string }>("farm-payments"),
    store.list<FarmLand>("farm-land"),
    store.list<FeedStorage & { id: string }>("feed-storage"),
    documentRepository.list(),
    store.list<VetRestriction>("vet-restrictions"),
    store.list<Task>("tasks"),
    store.list<Incident>("farm-incidents"),
  ]);
  const has = (rows: { id: string }[]) => new Set(rows.map((r) => r.id));
  const fiscalSet = has(fiscal);
  const paySet = has(payments);
  const landBy = new Map(land.map((l) => [l.id, l]));
  const storageBy = new Map(storage.map((s) => [s.farmSlug ?? s.id, s]));
  return farms.map((f) => {
    const l = landBy.get(f.slug);
    const st = storageBy.get(f.slug);
    const facts: FarmFacts = {
      active: f.active !== false,
      farmerActive: users.some((u) => u.role === "gospodar" && u.farmSlug === f.slug && u.status === "activ"),
      fiscalEntity: fiscalSet.has(f.slug),
      paymentAccount: paySet.has(f.slug),
      landDeclared: Boolean(l?.declaredM2),
      landVerified: Boolean(l?.verifiedAt),
      storageDeclared: Boolean(st?.declaredKg),
      storageVerified: Boolean(st?.verifiedAt),
      exactPosition: f.coordinatesSource?.kind === "dxf",
      vetRegistration: Boolean(f.veterinaryRegistration?.trim()),
      activeRestrictions: restrictions.filter((r) => r.farmSlug === f.slug && isActive(r, today)).length,
      expiredDocuments: expiringDocuments(docs.filter((d) => d.farmSlug === f.slug), now).filter((x) => x.days < 0).length,
      overdueTasks: tasks.filter((t) => t.farmSlug === f.slug && isOverdue(t, now)).length,
      openCriticalIncidents: incidents.filter((i) => i.farmSlug === f.slug && i.status !== "inchis" && i.severity === "critica").length,
    };
    return { farm: f, facts, readiness: evaluateFarm(facts) };
  });
}
