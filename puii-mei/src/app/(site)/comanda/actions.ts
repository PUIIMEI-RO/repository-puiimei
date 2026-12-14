"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { declareFeedPayment } from "@/server/orders";
import { claimOrder, orderAccessUntil, requestOrderPin, requireOrderAccess, verifyOrderPin } from "@/server/order-access";
import { cancelFree, requestCancel, withdrawCancel } from "@/server/cancellation";
import { getCurrentUser } from "@/server/session";
import { preorderRepository } from "@/server/repositories/preorders";
import { cancelCart, chooseWait, proposeSplit, splitPreorder } from "@/server/allocation";
import { auditedAction } from "@/server/audit";

export type FindOrderState =
  | { status: "idle"; number?: string }
  | { status: "pin"; number: string; masked: string; channel: "sms" | "email" | "manual"; error?: string }
  | { status: "error"; error: string; number: string };

/** Pasul 1: numărul precomenzii → PIN trimis pe telefonul clientului (valabil 24 de ore). */
async function requestPinAction__impl(_p: FindOrderState, formData: FormData): Promise<FindOrderState> {
  const number = String(formData.get("number") ?? "").trim();
  const r = await requestOrderPin(number);
  if (!r.ok) return { status: "error", error: r.error, number };
  return { status: "pin", number: r.number, masked: r.masked, channel: r.channel };
}

/** Pasul 2: PIN-ul → acces 24 de ore la „Comanda mea”. */
async function verifyPinAction__impl(prev: FindOrderState, formData: FormData): Promise<FindOrderState> {
  const number = String(formData.get("number") ?? "").trim();
  const r = await verifyOrderPin(number, String(formData.get("pin") ?? ""));
  if (!r.ok) {
    return prev.status === "pin" ? { ...prev, error: r.error } : { status: "error", error: r.error, number };
  }
  redirect(`/comanda/${r.token}`);
}

/** Clientul anunță că a plătit avansul pentru hrană. */
async function declarePaymentAction__impl(formData: FormData) {
  const token = String(formData.get("token") ?? "");
  await requireOrderAccess(token);
  let error = "";
  try {
    await declareFeedPayment(token);
  } catch (err) {
    error = err instanceof Error ? err.message : "Nu s-a putut salva.";
  }
  revalidatePath("/admin", "layout");
  revalidatePath("/cont/gospodar", "layout");
  redirect(`/comanda/${token}${error ? `?eroare=${encodeURIComponent(error)}` : "?platit=1"}#plata`);
}

/**
 * Anularea (fondator, 13.12.2026; lib/cancellation.ts): gratuită până intră țarcul comenzii în producție; după aceea
 * clientul cere anularea, care se face doar prin preluare. Doar titularul (PIN sau contul lui), nu personalul.
 */
async function ownerOrder(token: string) {
  const p = await preorderRepository.byTrackingToken(token);
  if (!p) redirect("/comanda");
  const user = await getCurrentUser();
  const owner = (await orderAccessUntil(p)) || (user?.role === "client" && p.customerUserId === user.id);
  if (!owner) redirect(`/comanda?nr=${encodeURIComponent(p.number)}`);
  return { p, by: user?.role === "client" ? `client:${user.id}` : "client (PIN)" };
}

async function cancelOrderAction__impl(formData: FormData) {
  const token = String(formData.get("token") ?? "");
  const { p, by } = await ownerOrder(token);
  let q = "anulare=ok";
  try {
    if (formData.get("withdraw")) {
      await withdrawCancel(p);
      q = "anulare=retrasa";
    } else if (formData.get("request")) {
      await requestCancel(p, by, String(formData.get("reason") ?? ""));
      q = "anulare=ceruta";
    } else {
      await cancelFree(p, by);
    }
  } catch (e) {
    q = `anulare-eroare=${encodeURIComponent(e instanceof Error ? e.message : "anulare")}`;
  }
  revalidatePath("/", "layout");
  redirect(`/comanda/${token}?${q}#anulare`);
}

/** Comanda nu încape într-o singură gospodărie: clientul alege împărțirea sau așteptarea. */
async function allocationChoiceAction__impl(formData: FormData) {
  const token = String(formData.get("token") ?? "");
  const p = await requireOrderAccess(token);
  if (!p) redirect("/comanda");
  if (!p.lotCode && p.status !== "anulata") {
    // C02 (GC08-03): „imparte” = propunerea (coș cu locuri ținute), „confirma” = împărțirea, „renunta” = eliberează.
    const choice = formData.get("choice");
    if (choice === "imparte") await proposeSplit(p);
    else if (choice === "confirma") await splitPreorder(p);
    else if (choice === "renunta") await cancelCart(p);
    else {
      await cancelCart(p);
      await chooseWait(p);
    }
  }
  revalidatePath("/", "layout");
  redirect(`/comanda/${token}#alocare`);
}

/* AUD-001: fiecare acțiune lasă un eveniment de audit, în aceeași tranzacție cu modificarea. */
export const requestPinAction = auditedAction({ action: "customer.comanda.requestPin", workspace: "customer", resourceType: "comanda", fields: ["status", "lotCode", "reason", "decision", "category", "title", "amount", "date", "mode", "received", "choice", "declaredM2", "totalBirds", "startDate", "role", "standing", "kind", "pen", "type", "hours", "how"] }, requestPinAction__impl);
export const verifyPinAction = auditedAction({ action: "customer.comanda.verifyPin", workspace: "customer", resourceType: "comanda", fields: ["status", "lotCode", "reason", "decision", "category", "title", "amount", "date", "mode", "received", "choice", "declaredM2", "totalBirds", "startDate", "role", "standing", "kind", "pen", "type", "hours", "how"] }, verifyPinAction__impl);
export const declarePaymentAction = auditedAction({ action: "customer.comanda.declarePayment", workspace: "customer", resourceType: "comanda", fields: ["status", "lotCode", "reason", "decision", "category", "title", "amount", "date", "mode", "received", "choice", "declaredM2", "totalBirds", "startDate", "role", "standing", "kind", "pen", "type", "hours", "how"] }, declarePaymentAction__impl);
export const cancelOrderAction = auditedAction({ action: "customer.comanda.cancelOrder", workspace: "customer", resourceType: "comanda", fields: ["status", "lotCode", "reason", "decision", "category", "title", "amount", "date", "mode", "received", "choice", "declaredM2", "totalBirds", "startDate", "role", "standing", "kind", "pen", "type", "hours", "how"] }, cancelOrderAction__impl);
export const allocationChoiceAction = auditedAction({ action: "customer.comanda.allocationChoice", workspace: "customer", resourceType: "comanda", fields: ["status", "lotCode", "reason", "decision", "category", "title", "amount", "date", "mode", "received", "choice", "declaredM2", "totalBirds", "startDate", "role", "standing", "kind", "pen", "type", "hours", "how"] }, allocationChoiceAction__impl);

/** C01: clientul autentificat leagă de contul lui comanda deschisă cu PIN (verificare), nu după e-mail neconfirmat. */
async function claimOrderAction__impl(token: string) {
  const p = await requireOrderAccess(token);
  const r = await claimOrder(p);
  revalidatePath(`/comanda/${token}`);
  revalidatePath("/cont/client");
  redirect(`/comanda/${token}?${r.ok ? "legata=1" : `eroare=${encodeURIComponent(r.error)}`}`);
}

export const claimOrderAction = auditedAction({ action: "customer.comanda.leaga-cont", workspace: "customer", resourceType: "comanda", fields: [] }, claimOrderAction__impl);
