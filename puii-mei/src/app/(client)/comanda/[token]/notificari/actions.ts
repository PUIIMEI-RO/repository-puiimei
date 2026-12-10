"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { setPreannounce, type Lang } from "@/lib/notify";
import { getCurrentUser } from "@/server/session";
import { orderAccessUntil } from "@/server/order-access";
import { preorderRepository } from "@/server/repositories/preorders";
import { recipientKey, savePrefs } from "@/server/notify";
import { auditedAction } from "@/server/audit";

/** C07: preferințele de notificare se schimbă doar de titularul comenzii (PIN sau contul lui de client). */
async function ownerOrder(token: string) {
  const p = await preorderRepository.byTrackingToken(token);
  if (!p) redirect("/comanda");
  const user = await getCurrentUser();
  const owner = (await orderAccessUntil(p)) || (user?.role === "client" && p.customerUserId === user.id);
  if (!owner) redirect(`/comanda?nr=${encodeURIComponent(p.number)}`);
  return p;
}

async function savePrefsAction__impl(token: string, fd: FormData) {
  const p = await ownerOrder(token);
  const lang: Lang = fd.get("lang") === "en" ? "en" : "ro";
  const at = new Date().toISOString();
  await savePrefs(recipientKey(p), (cur) =>
    setPreannounce({ ...cur, lang, sms: fd.get("sms") === "on", digest: fd.get("digest") === "on", preorderId: p.id }, fd.get("preannounce") === "on", at),
  );
  revalidatePath(`/comanda/${token}/notificari`);
  redirect(`/comanda/${token}/notificari?salvat=1`);
}

export const savePrefsAction = auditedAction(
  { action: "customer.notificari.preferinte", workspace: "customer", resourceType: "preferinte-notificari", fields: ["lang", "sms", "digest", "preannounce"] },
  savePrefsAction__impl,
);
