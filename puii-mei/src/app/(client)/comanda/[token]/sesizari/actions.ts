"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { CASE_CATEGORIES, type CaseCategory, type CaseStatus } from "@/lib/support";
import { getCurrentUser } from "@/server/session";
import { orderAccessUntil } from "@/server/order-access";
import { preorderRepository } from "@/server/repositories/preorders";
import { openCase, rateCase, replyCase, supportRepository, transitionCase } from "@/server/support";
import { auditedAction } from "@/server/audit";

/**
 * C06: acțiunile CLIENTULUI pe sesizări — doar titularul comenzii (acces prin PIN sau contul lui de client), nu
 * personalul care deschide pagina comenzii. Cazul trebuie să fie al comenzii.
 */
async function clientOrder(token: string) {
  const p = await preorderRepository.byTrackingToken(token);
  if (!p) redirect("/comanda");
  const user = await getCurrentUser();
  const owner = (await orderAccessUntil(p)) || (user?.role === "client" && p.customerUserId === user.id);
  if (!owner) redirect(`/comanda?nr=${encodeURIComponent(p.number)}`);
  return p;
}

async function ownCase(token: string, caseId: string) {
  const p = await clientOrder(token);
  const c = await supportRepository.byId(caseId);
  if (!c || c.preorderId !== p.id) throw new Error("Neautorizat");
  return { p, c };
}

const back = (token: string, caseId?: string, q = "") => `/comanda/${token}/sesizari${caseId ? `/${caseId}` : ""}${q}`;
const msg = (e: unknown) => encodeURIComponent((e as Error).message);

async function openCaseAction__impl(token: string, fd: FormData) {
  const p = await clientOrder(token);
  const category = String(fd.get("category") ?? "") as CaseCategory;
  if (!(CASE_CATEGORIES as readonly string[]).includes(category)) redirect(back(token, undefined, `?eroare=${encodeURIComponent("Alege categoria.")}`));
  let id: string;
  try {
    id = (await openCase({ order: p, category, body: String(fd.get("body") ?? ""), source: "client", actor: p.customer.name, actorType: "client" })).id;
  } catch (e) {
    redirect(back(token, undefined, `?eroare=${msg(e)}`));
  }
  revalidatePath(`/comanda/${token}`);
  redirect(back(token, id));
}

async function replyCaseAction__impl(token: string, caseId: string, fd: FormData) {
  const { p } = await ownCase(token, caseId);
  try {
    await replyCase(caseId, { body: String(fd.get("body") ?? ""), visibility: "public", actor: p.customer.name, actorType: "client" });
  } catch (e) {
    redirect(back(token, caseId, `?eroare=${msg(e)}`));
  }
  redirect(back(token, caseId));
}

/** Clientul acceptă soluția (→ execuție), o contestă sau redeschide un caz închis. */
async function clientStepAction__impl(token: string, caseId: string, fd: FormData) {
  const { p } = await ownCase(token, caseId);
  const choice = String(fd.get("choice") ?? "");
  const to: CaseStatus | null = choice === "accept" ? "in-executie" : choice === "contest" ? "contestata" : choice === "reopen" ? "in-analiza" : null;
  if (!to) redirect(back(token, caseId));
  try {
    await transitionCase(caseId, to, { note: String(fd.get("note") ?? (choice === "accept" ? "Accept soluția." : "")), actor: p.customer.name, actorType: "client" });
  } catch (e) {
    redirect(back(token, caseId, `?eroare=${msg(e)}`));
  }
  redirect(back(token, caseId));
}

async function rateCaseAction__impl(token: string, caseId: string, fd: FormData) {
  const { p } = await ownCase(token, caseId);
  try {
    await rateCase(caseId, Number(fd.get("score")), String(fd.get("comment") ?? ""), p.customer.name);
  } catch (e) {
    redirect(back(token, caseId, `?eroare=${msg(e)}`));
  }
  redirect(back(token, caseId, "?multumim=1"));
}

export const openCaseAction = auditedAction({ action: "customer.sesizari.open", workspace: "customer", resourceType: "sesizare", fields: ["category"] }, openCaseAction__impl);
export const replyCaseAction = auditedAction({ action: "customer.sesizari.reply", workspace: "customer", resourceType: "sesizare", fields: [] }, replyCaseAction__impl);
export const clientStepAction = auditedAction({ action: "customer.sesizari.step", workspace: "customer", resourceType: "sesizare", fields: ["choice"] }, clientStepAction__impl);
export const rateCaseAction = auditedAction({ action: "customer.sesizari.rate", workspace: "customer", resourceType: "sesizare", fields: ["score"] }, rateCaseAction__impl);
