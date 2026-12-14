import "server-only";
import { cache } from "react";
import { coveredDays, feedKgPerBird, type FeedSchema } from "@/lib/feed-supply";
import { currentSchema } from "./feed-supply";

/**
 * Formulele din MASTER (fondator, 13.12.2026: „o schimbare în MASTER trebuie să se vadă peste tot”). Un singur loc din
 * care paginile și acțiunile citesc valorile derivate din schema de furaje curentă: furajul pe pui (avansul, contractul,
 * cantitățile afișate) și fereastra de sacrificare. O citire pe cerere (React `cache`).
 */
export const masterFormulas = cache(async () => {
  const schema: FeedSchema = await currentSchema();
  return {
    schemaVersion: schema.version,
    feedKgPerBird: feedKgPerBird(schema),
    plannedDays: schema.plannedDays,
    windowDays: schema.windowDays ?? 0,
    coveredDays: coveredDays(schema),
  };
});
