import "server-only";
import { randomUUID } from "node:crypto";
import type { Lot, User } from "@/lib/domain";
import {
  PROPOSED_FEED_SCHEMA,
  penFeedState,
  penRequirement,
  startCheck,
  validateSchema,
  type FeedException,
  type FeedMovement,
  type FeedReception,
  type FeedSchema,
  type FeedStorage,
} from "@/lib/feed-supply";
import { lotPens, penView } from "@/lib/growth";
import { store } from "./db/store";

/**
 * CP-PROD-APR · GL-APR-001: aprovizionarea integrală cu furaje pe țarc. Schema o configurează MASTER (versionată);
 * gospodarul recepționează și notează consumul / pierderile; managerul / Adminul verifică spațiul; Adminul documentează
 * excepțiile. Gărzile pornirii țarcului se aplică doar cu schema aprobată.
 */
const SCHEMAS = "feed-schemas";
/** Id-ul documentului schemei curente (istoricul: `istoric:<versiune>`). */
const CURRENT_ID: string = "curenta";

export async function currentSchema(): Promise<FeedSchema> {
  return (await store.get<FeedSchema & { id: string }>(SCHEMAS, CURRENT_ID)) ?? PROPOSED_FEED_SCHEMA;
}

/** MASTER: salvează o versiune nouă a schemei (întotdeauna „propusă”; aprobarea e un pas separat). */
export async function saveSchema(next: Omit<FeedSchema, "status" | "approvedAt" | "approvedBy">, by: User) {
  const draft: FeedSchema = { ...next, status: "propusă" };
  const errors = validateSchema(draft);
  if (errors.length) throw new Error(errors.join(" "));
  const prev = await currentSchema();
  if (prev.version !== draft.version) await store.append(SCHEMAS, { ...prev, id: `istoric:${prev.version}` }).catch(() => undefined);
  await store.transact<FeedSchema & { id: string }, void>(SCHEMAS, CURRENT_ID, () => ({ patch: { ...draft, id: CURRENT_ID, source: `${draft.source} · salvată de ${by.name}` }, result: undefined }), { ...draft, id: CURRENT_ID });
}

/** MASTER: aprobă schema curentă după validarea de specialitate; din acest moment gărzile pornirii se aplică. */
export async function approveSchema(by: User, note: string) {
  const s = await currentSchema();
  const errors = validateSchema(s);
  if (errors.length) throw new Error(errors.join(" "));
  const at = new Date().toISOString();
  await store.transact<FeedSchema & { id: string }, void>(SCHEMAS, CURRENT_ID, () => ({ patch: { ...s, id: CURRENT_ID, status: "aprobată", approvedAt: at, approvedBy: `${by.name} · ${note}` }, result: undefined }), { ...s, id: CURRENT_ID });
}

export const feedReceptions = (lotCode: string) => store.findBy<FeedReception>("feed-receptions", "lotCode", lotCode);
export const feedMovements = (lotCode: string) => store.findBy<FeedMovement>("feed-movements", "lotCode", lotCode);
export const feedExceptions = (lotCode: string) => store.findBy<FeedException>("feed-exceptions", "lotCode", lotCode);
export const storageOf = (farmSlug: string) => store.get<FeedStorage & { id: string }>("feed-storage", farmSlug);

export async function addReception(lot: Lot, input: Omit<FeedReception, "id" | "lotCode" | "farmSlug" | "at">) {
  const schema = await currentSchema();
  if (!schema.phases.some((p) => p.key === input.phase)) throw new Error("Faza nu există în schemă.");
  if (!(input.pen >= 1 && input.pen <= lotPens(lot))) throw new Error("Țarc inexistent.");
  if (!Number.isInteger(input.grams) || input.grams <= 0) throw new Error("Cantitatea trebuie să fie pozitivă.");
  if (!input.feedLot.trim() || !input.supplier.trim()) throw new Error("Scrie lotul de furaj și furnizorul (trasabilitate).");
  return store.append<FeedReception>("feed-receptions", { ...input, id: randomUUID(), lotCode: lot.code, farmSlug: lot.farmSlug, at: new Date().toISOString() });
}

export async function addMovement(lot: Lot, input: Omit<FeedMovement, "id" | "lotCode" | "at">) {
  if (!(input.pen >= 1 && input.pen <= lotPens(lot))) throw new Error("Țarc inexistent.");
  if (!Number.isInteger(input.grams) || input.grams <= 0) throw new Error("Cantitatea trebuie să fie pozitivă.");
  const state = (await lotFeedView(lot)).pens.find((p) => p.pen === input.pen);
  if (state && input.grams > state.stock) throw new Error("Cantitatea depășește stocul țarcului.");
  if (input.kind === "pierdere" && !input.lossKind) throw new Error("Alege motivul pierderii.");
  const doc = { ...input, id: randomUUID(), lotCode: lot.code, at: new Date().toISOString() };
  if (input.kind !== "pierdere") delete doc.lossKind;
  return store.append<FeedMovement>("feed-movements", doc);
}

/** Gospodarul declară spațiul (devine neverificat până la o nouă verificare). */
export async function declareStorage(farmSlug: string, declaredKg: number, shared: boolean, note?: string) {
  if (!(declaredKg > 0 && declaredKg < 1_000_000)) throw new Error("Capacitatea trebuie să fie în kg, pozitivă.");
  await store.transact<FeedStorage & { id: string }, void>("feed-storage", farmSlug, () => ({ patch: { id: farmSlug, farmSlug, declaredKg, shared, note, verifiedKg: undefined, verifiedAt: undefined, verifiedBy: undefined }, result: undefined }), { id: farmSlug, farmSlug, declaredKg, shared });
}

/** Managerul / Adminul verifică spațiul în teren; capacitatea verificată poate fi mai mică decât cea declarată. */
export async function verifyStorage(farmSlug: string, verifiedKg: number, by: User) {
  const cur = await storageOf(farmSlug);
  if (!cur) throw new Error("Gospodăria n-a declarat spațiul de depozitare.");
  if (!(verifiedKg > 0)) throw new Error("Capacitatea verificată trebuie să fie pozitivă.");
  await store.update<FeedStorage & { id: string }>("feed-storage", farmSlug, { verifiedKg, verifiedAt: new Date().toISOString(), verifiedBy: `${by.name} (${by.role})` });
}

export async function addException(lot: Lot, pen: number, reason: string, by: User) {
  if (reason.trim().length < 10) throw new Error("Descrie excepția (cel puțin 10 caractere).");
  return store.append<FeedException>("feed-exceptions", { id: randomUUID(), lotCode: lot.code, pen, reason: reason.trim().slice(0, 500), at: new Date().toISOString(), by: `${by.name} (${by.role})` });
}

/** Necesarul, recepțiile și stocul pe fiecare țarc al lotului (efectivul confirmat = puii rezervați pe țarc). */
export async function lotFeedView(lot: Lot) {
  const [schema, receptions, movements, storage, exceptions] = await Promise.all([currentSchema(), feedReceptions(lot.code), feedMovements(lot.code), storageOf(lot.farmSlug), feedExceptions(lot.code)]);
  const pens = penView(lot).map((p) => penFeedState(penRequirement(p.n, p.birds, schema), receptions, movements));
  const lotRequirementGrams = pens.reduce((t, p) => t + p.grams, 0);
  return { schema, pens, receptions, movements, storage, exceptions, lotRequirementGrams };
}

/** Garda pornirii unui țarc (CP-PROD-APR): recepție integrală + spațiu verificat, cu schema aprobată. */
export async function penStartCheck(lot: Lot, pen: number) {
  const v = await lotFeedView(lot);
  const state = v.pens.find((p) => p.pen === pen);
  if (!state) return { ok: false, enforced: true, problems: ["Țarc inexistent."] };
  const exception = v.exceptions.filter((e) => e.pen === pen).at(-1);
  return startCheck({ schema: v.schema, pen: state, lotRequirementGrams: v.lotRequirementGrams, storage: v.storage ?? null, exception });
}
