"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { requireAdminCap } from "@/server/auth";
import { auditedAction } from "@/server/audit";
import { createPo, markPoPaid, movePoById, receivePo, saveSupplier } from "@/server/procurement";
import { LINE_KINDS, type LineKind, type PoLine, type PoMove } from "@/lib/procurement";

const PAGE = "/admin/aprovizionare";
const s = (fd: FormData, k: string) => String(fd.get(k) ?? "").trim();
const num = (v: string) => Number(v.replace(",", "."));
const back = (fd: FormData, fallback: string) => {
  const b = s(fd, "back");
  return b.startsWith(PAGE) ? b : fallback;
};
async function run(target: string, fn: () => Promise<unknown>, ok: string) {
  try {
    await fn();
  } catch (e) {
    redirect(`${target}${target.includes("?") ? "&" : "?"}eroare=${encodeURIComponent(e instanceof Error ? e.message : "Nu s-a putut salva.")}`);
  }
  revalidatePath(PAGE);
  redirect(`${target}${target.includes("?") ? "&" : "?"}ok=${encodeURIComponent(ok)}`);
}

async function supplierAction__impl(fd: FormData) {
  const admin = await requireAdminCap("admin.aprovizionare.scriere");
  const id = s(fd, "id") || undefined;
  await run(`${PAGE}/furnizori`, () => saveSupplier({ id, name: s(fd, "name"), cui: s(fd, "cui"), kinds: fd.getAll("kinds").map(String), county: s(fd, "county"), contact: s(fd, "contact"), phone: s(fd, "phone"), email: s(fd, "email"), note: s(fd, "note"), active: id ? fd.get("active") === "on" : undefined }, admin), id ? "Furnizorul a fost actualizat." : "Furnizorul a fost adăugat.");
}

/** Liniile vin ca rânduri numerotate (line-0-kind, line-0-qty …); rândurile goale se ignoră. */
function linesOf(fd: FormData): Omit<PoLine, "id">[] {
  const out: Omit<PoLine, "id">[] = [];
  for (let i = 0; i < 5; i++) {
    const qty = s(fd, `line-${i}-qty`);
    if (!qty) continue;
    const kind = s(fd, `line-${i}-kind`) as LineKind;
    const price = s(fd, `line-${i}-price`);
    out.push({
      kind: kind in LINE_KINDS ? kind : "materiale",
      phase: kind === "furaje" ? s(fd, `line-${i}-phase`) || undefined : undefined,
      description: s(fd, `line-${i}-desc`),
      quantity: num(qty),
      unitPriceBani: price ? Math.round(num(price) * 100) : undefined,
    });
  }
  return out;
}

async function createPoAction__impl(fd: FormData) {
  const admin = await requireAdminCap("admin.aprovizionare.scriere");
  let id = "";
  try {
    id = (await createPo({ farmSlug: s(fd, "farmSlug"), lotCode: s(fd, "lotCode") || undefined, supplierId: s(fd, "supplierId"), expectedOn: s(fd, "expectedOn"), note: s(fd, "note"), lines: linesOf(fd) }, admin)).id;
  } catch (e) {
    redirect(`${PAGE}?eroare=${encodeURIComponent(e instanceof Error ? e.message : "Nu s-a putut crea comanda.")}#noua`);
  }
  revalidatePath(PAGE);
  redirect(`${PAGE}/${id}?ok=${encodeURIComponent("Comanda a fost pregătită; gospodăria o aprobă.")}`);
}

const actor = (a: { name: string }) => ({ role: "admin" as const, name: a.name });

async function movePoAction__impl(fd: FormData) {
  const admin = await requireAdminCap("admin.aprovizionare.scriere");
  const id = s(fd, "id");
  await run(`${PAGE}/${encodeURIComponent(id)}`, () => movePoById(id, s(fd, "move") as PoMove, s(fd, "note"), actor(admin)), "Starea comenzii a fost actualizată.");
}

async function receivePoAction__impl(fd: FormData) {
  const admin = await requireAdminCap("admin.aprovizionare.scriere");
  const id = s(fd, "id");
  const pen = Number(s(fd, "pen"));
  await run(back(fd, `${PAGE}/${encodeURIComponent(id)}`), () => receivePo(id, { lineId: s(fd, "lineId"), quantity: num(s(fd, "quantity")), supplierLot: s(fd, "supplierLot") || undefined, pen: pen > 0 ? pen : undefined, nonconformity: s(fd, "nonconformity") || undefined }, actor(admin)), "Recepția a fost înregistrată.");
}

async function paidPoAction__impl(fd: FormData) {
  const admin = await requireAdminCap("admin.aprovizionare.scriere");
  const id = s(fd, "id");
  await run(`${PAGE}/${encodeURIComponent(id)}`, () => markPoPaid(id, { date: s(fd, "date"), reference: s(fd, "reference") }, actor(admin)), "Plata gospodăriei a fost notată.");
}

const meta = (action: string, fields: string[]) => ({ action, workspace: "admin" as const, resourceType: "aprovizionare", fields });
export const supplierAction = auditedAction(meta("admin.aprovizionare.supplier", ["name", "cui", "kinds", "county", "active"]), supplierAction__impl);
export const createPoAction = auditedAction(meta("admin.aprovizionare.createPo", ["farmSlug", "lotCode", "supplierId", "expectedOn"]), createPoAction__impl);
export const movePoAction = auditedAction(meta("admin.aprovizionare.movePo", ["id", "move", "note"]), movePoAction__impl);
export const receivePoAction = auditedAction(meta("admin.aprovizionare.receivePo", ["id", "lineId", "quantity", "supplierLot", "pen", "nonconformity"]), receivePoAction__impl);
export const paidPoAction = auditedAction(meta("admin.aprovizionare.paidPo", ["id", "date", "reference"]), paidPoAction__impl);
