import "server-only";
import { randomUUID } from "node:crypto";
import type { Equipment, Incident } from "@/lib/equipment";
import { store } from "@/server/db/store";

const EQ = "equipment";
const INC = "equipment-incidents";

/** G06: inventarul de echipamente al gospodăriilor și incidentele corective (istoric păstrat, fără ștergeri). */
export const equipmentRepository = {
  create: (e: Omit<Equipment, "id">) => store.append<Equipment>(EQ, { ...e, id: randomUUID() }),
  get: (id: string) => store.get<Equipment>(EQ, id),
  byFarm: (slug: string) => store.findBy<Equipment>(EQ, "farmSlug", slug),
  setStatus: (id: string, status: Equipment["status"]) => store.update<Equipment>(EQ, id, { status }),
};

export const incidentRepository = {
  create: (i: Omit<Incident, "id">) => store.append<Incident>(INC, { ...i, id: randomUUID() }),
  get: (id: string) => store.get<Incident>(INC, id),
  byFarm: async (slug: string | string[]) => (await store.findBy<Incident>(INC, "farmSlug", slug)).sort((a, b) => b.at.localeCompare(a.at)),
  save: (i: Incident) => store.update<Incident>(INC, i.id, i),
};
