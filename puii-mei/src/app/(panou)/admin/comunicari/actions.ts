"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { isoWeek } from "@/lib/notify";
import { requireAdminCap } from "@/server/auth";
import { auditedAction } from "@/server/audit";
import { announceSeason, runWeeklyDigest } from "@/server/notify";

const back = (q: string) => `/admin/comunicari?${q}`;

/** GC08-16: preanunțul / anunțul de deschidere, doar către cei care au optat; confirmare cu numele sezonului. */
async function announceAction__impl(fd: FormData) {
  await requireAdminCap("admin.comunicare.scriere");
  const event = fd.get("event") === "deschidere-precomenzi" ? "deschidere-precomenzi" : "preanunt-precomenzi";
  const season = String(fd.get("season") ?? "").trim();
  if (season.length < 3 || season !== String(fd.get("confirm") ?? "").trim()) redirect(back(`eroare=${encodeURIComponent("Scrie sezonul și confirmă-l identic.")}`));
  const r = await announceSeason(event, season);
  revalidatePath("/admin/comunicari");
  redirect(back(`anunt=${encodeURIComponent(`${r.sent} trimise, ${r.duplicates} deja trimise, ${r.blocked} fără acord valid, ${r.missing} fără comandă`)}`));
}

/** GC08-15: rezumatul săptămânii trecute (rularea manuală; programarea rămâne de decis). Nu trimite de două ori. */
async function digestAction__impl() {
  await requireAdminCap("admin.comunicare.scriere");
  const week = isoWeek(new Date(Date.now() - 7 * 86_400_000));
  const r = await runWeeklyDigest(week);
  revalidatePath("/admin/comunicari");
  redirect(back(`rezumat=${encodeURIComponent(`${week}: ${r.sent.length} trimise, ${r.skipped.length} sărite`)}`));
}

export const announceAction = auditedAction({ action: "admin.comunicari.anunt", workspace: "admin", resourceType: "notificare", fields: ["event", "season"] }, announceAction__impl);
export const digestAction = auditedAction({ action: "admin.comunicari.rezumat", workspace: "admin", resourceType: "notificare", fields: [] }, digestAction__impl);
