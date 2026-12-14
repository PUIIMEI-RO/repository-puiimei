import "server-only";
import { checkAddressChange, type AddressChangeInput } from "@/lib/delivery-address";
import type { Preorder } from "@/lib/domain";
import { site } from "@/lib/site";
import { freezeContract } from "./contract";
import { store } from "./db/store";
import { geoRecord } from "./geo-eligibility";
import { notifyFarm } from "./notifications";
import { orderFarm } from "./orders";
import { preorderRepository } from "./repositories/preorders";

/**
 * Schimbarea adresei de livrare a comenzii (fondator, 13.12.2026): o singură adresă, cea din precomandă; se schimbă doar
 * înainte de sacrificare și în aceeași limită de km față de gospodărie. Zona și tariful rămân. Istoricul se păstrează,
 * contractul primește o versiune nouă (dacă există), gospodăria e anunțată.
 */
export async function changeDeliveryAddress(orderId: string, input: AddressChangeInput, by: string) {
  const updated = await store.atomic(async () => {
    const order = await preorderRepository.byId(orderId);
    if (!order) throw new Error("Comanda nu există.");
    const { lot, farm } = await orderFarm(order);
    const check = checkAddressChange(order, lot, farm?.coordinates ?? null, input);
    if (!check.ok) throw new Error(check.error);
    const to = input.address.trim().slice(0, 300);
    const patch: Partial<Preorder> = {
      address: to,
      addressNote: input.addressNote?.trim().slice(0, 300) || undefined,
      location: input.location!,
      addressHistory: [...(order.addressHistory ?? []), { at: new Date().toISOString(), by, from: order.address, to, ...(check.geo ? { geo: `${check.geo.distanceKm} km` } : {}) }],
      ...(check.geo && lot ? { geo: geoRecord(check.geo, lot.farmSlug) } : {}),
    };
    const next = await preorderRepository.update(order.id, patch);
    return next ? { order: next, farmSlug: lot?.farmSlug ?? null } : null;
  });
  if (!updated) throw new Error("Comanda nu există.");
  await freezeContract(orderId, { by, reason: "modificare", note: "adresa de livrare" }).catch((err) => console.error("[puii-mei] contractul nu s-a reînghețat după schimbarea adresei", err));
  if (updated.farmSlug) {
    await notifyFarm(updated.farmSlug, `Adresă de livrare schimbată: ${updated.order.number}`, `Clientul comenzii ${updated.order.number} a schimbat adresa de livrare: ${updated.order.address}.\n${site.url}/cont/gospodar`).catch(() => undefined);
  }
  return updated.order;
}
