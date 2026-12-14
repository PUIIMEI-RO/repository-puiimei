"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { parseLocation } from "@/lib/validation/preorder";
import { auditNote, auditedAction } from "@/server/audit";
import { changeDeliveryAddress } from "@/server/delivery-address";
import { orderAccessUntil } from "@/server/order-access";
import { preorderRepository } from "@/server/repositories/preorders";
import { getCurrentUser } from "@/server/session";

/** Doar titularul comenzii (PIN valabil sau contul lui de client) schimbă adresa, nu personalul care vede comanda. */
async function changeAddressAction__impl(token: string, fd: FormData) {
  const p = await preorderRepository.byTrackingToken(token);
  if (!p) redirect("/comanda");
  const user = await getCurrentUser();
  const owner = (await orderAccessUntil(p)) || (user?.role === "client" && p.customerUserId === user.id);
  if (!owner) redirect(`/comanda?nr=${encodeURIComponent(p.number)}`);
  const back = (q: string) => `/comanda/${token}/adresa?${q}`;
  try {
    await changeDeliveryAddress(p.id, {
      address: String(fd.get("address") ?? ""),
      addressNote: String(fd.get("note") ?? ""),
      location: parseLocation(String(fd.get("lat") ?? ""), String(fd.get("lng") ?? "")),
    }, user?.role === "client" ? `client:${user.id}` : "client (PIN)");
    auditNote({ resourceId: p.id, changes: { adresa: "schimbată de client" } });
  } catch (e) {
    redirect(back(`eroare=${encodeURIComponent(e instanceof Error ? e.message : "adresa")}`));
  }
  revalidatePath(`/comanda/${token}`);
  redirect(back("salvat=1"));
}

export const changeAddressAction = auditedAction({ action: "customer.comanda.adresa", workspace: "customer", resourceType: "precomanda", fields: [] }, changeAddressAction__impl);
