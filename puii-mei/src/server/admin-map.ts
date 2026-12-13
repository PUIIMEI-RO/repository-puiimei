import "server-only";
import { store } from "@/server/db/store";
import { farmPoint } from "@/server/geo";
import { farmRepository, lotRepository } from "@/server/repositories/catalog";
import { tourRepository } from "@/server/repositories/delivery";
import { lotStatus } from "@/lib/lots";
import { todayRo } from "@/lib/today-ro";
import { isActive, type Incident, type VetRestriction } from "@/lib/incidents";
import { isOpenPo, isOverduePo, type PurchaseOrder } from "@/lib/procurement";
import { isOverdue, type Task } from "@/lib/tasks";
import { NO_SIGNALS, positionQuality, type FarmSignals, type PositionQuality } from "@/lib/admin-map";

export interface MapFarm {
  slug: string;
  name: string;
  county?: string;
  place: string;
  signals: FarmSignals;
  point: { lat: number; lng: number } | null;
  position: PositionQuality;
}

/**
 * Pasul 6: semnalele fiecărei gospodării pentru harta Adminului, cu un număr fix de citiri (fiecare colecție o dată,
 * apoi grupare în memorie). Poziția vine din coordonatele gospodăriei, altfel din localitate (cache), altfel județul.
 */
export async function adminMapFarms(now = new Date()): Promise<MapFarm[]> {
  const today = todayRo(now);
  const [farms, lots, incidents, restrictions, pos, tasks, tours] = await Promise.all([
    farmRepository.listAll(),
    lotRepository.list({ all: true }),
    store.list<Incident>("farm-incidents"),
    store.list<VetRestriction>("vet-restrictions"),
    store.list<PurchaseOrder>("purchase-orders"),
    store.list<Task>("tasks"),
    tourRepository.list(),
  ]);
  const sig = new Map<string, FarmSignals>(farms.map((f) => [f.slug, { ...NO_SIGNALS, active: f.active !== false }]));
  const bump = (slug: string | undefined, f: (s: FarmSignals) => void) => {
    const s = slug ? sig.get(slug) : undefined;
    if (s) f(s);
  };
  for (const l of lots) {
    const st = lotStatus(l, now);
    if (st === "in-crestere") bump(l.farmSlug, (s) => { s.lotsGrowing++; s.birdsGrowing += l.reservedBirds || l.totalBirds; });
    else if (st === "precomenzi-deschise") bump(l.farmSlug, (s) => { s.lotsPlanned++; });
  }
  for (const i of incidents.filter((x) => x.status !== "inchis")) bump(i.farmSlug, (s) => { s.incidentsOpen++; if (i.severity === "critica") s.incidentsCritical++; });
  for (const r of restrictions.filter((x) => isActive(x, today))) bump(r.farmSlug, (s) => { s.restrictions++; });
  for (const p of pos.filter(isOpenPo)) bump(p.farmSlug, (s) => { s.posOpen++; if (isOverduePo(p, today)) s.posOverdue++; });
  for (const t of tasks.filter((x) => x.farmSlug && isOverdue(x, now))) bump(t.farmSlug, (s) => { s.tasksOverdue++; });
  for (const t of tours.filter((x) => x.status === "planificata" || x.status === "in-curs")) bump(t.farmSlug, (s) => { s.toursActive++; s.parcelsActive += t.parcelIds.length; });
  return Promise.all(
    farms.map(async (f) => {
      const p = await farmPoint(f);
      return {
        slug: f.slug,
        name: f.name,
        county: f.county,
        place: [f.commune || f.village, f.county].filter(Boolean).join(", "),
        signals: sig.get(f.slug)!,
        point: p ? { lat: p.lat, lng: p.lng } : null,
        position: positionQuality(Boolean(f.coordinates), p),
      };
    }),
  );
}
