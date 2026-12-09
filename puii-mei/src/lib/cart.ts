import type { Preorder } from "./domain";

/** C02 (GC08-03): coșul activ al comenzii (propunerea cu locuri ținute), sau null dacă lipsește ori a expirat. */
export function activeCart(p: Pick<Preorder, "cart">, now: Date = new Date()) {
  return p.cart && Date.parse(p.cart.expiresAt) > now.getTime() ? p.cart : null;
}
