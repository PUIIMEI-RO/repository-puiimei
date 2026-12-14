"use server";

import { redirect } from "next/navigation";
import { activateNewEmail } from "@/server/account";
import { systemEvent } from "@/server/audit";
import { currentSession } from "@/server/session";

/**
 * Pasul 3 al schimbării e-mailului: linkul de pe adresa nouă. Acțiune (POST), nu GET, ca previzualizarea automată a
 * linkului din căsuța de e-mail să nu activeze adresa. Sesiunea din care s-a deschis linkul rămâne, dacă e a contului.
 */
export async function activateEmailAction(fd: FormData) {
  const token = String(fd.get("t") ?? "");
  const cur = await currentSession().catch(() => null);
  let done: { userId: string } | null = null;
  try {
    const keep = cur && token.startsWith(`${cur.user.id}.`) ? cur.session.id : undefined;
    done = await activateNewEmail(token, keep);
  } catch (e) {
    redirect(`/cont/email-nou?eroare=${encodeURIComponent(e instanceof Error ? e.message : "link")}`);
  }
  await systemEvent("customer.email.activate", "cont", { resourceId: done.userId, changes: { email: "activat prin linkul de pe adresa nouă" } }).catch(() => undefined);
  redirect(cur && cur.user.id === done.userId ? "/cont/client/setari?email=schimbat" : "/cont/email-nou?gata=1");
}
