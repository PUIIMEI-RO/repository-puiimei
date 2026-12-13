"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { requireMaster } from "@/server/auth";
import { auditedAction } from "@/server/audit";
import { saveIssuerFiscal } from "@/server/fee-invoices";

const PAGE = "/master/facturare";
const num = (v: FormDataEntryValue | null) => {
  const s = String(v ?? "").trim().replace(",", ".");
  return s === "" ? null : Number(s);
};

/** MASTER: datele fiscale ECORATE pentru facturile de onorariu (SC-041). Necompletate ⇒ emiterea rămâne blocată. */
async function saveIssuerAction__impl(fd: FormData) {
  const master = await requireMaster();
  const s = (k: string) => String(fd.get(k) ?? "").trim();
  try {
    await saveIssuerFiscal(
      { legalName: s("legalName"), cui: s("cui").toUpperCase(), regCom: s("regCom"), address: s("address"), iban: s("iban").replace(/\s+/g, "").toUpperCase(), bank: s("bank"), vatRatePct: num(fd.get("vatRatePct")), series: s("series").toUpperCase(), paymentTermDays: num(fd.get("paymentTermDays")) },
      master,
    );
  } catch (e) {
    redirect(`${PAGE}?eroare=${encodeURIComponent(e instanceof Error ? e.message : "Nu s-a putut salva.")}`);
  }
  revalidatePath(PAGE);
  redirect(`${PAGE}?ok=${encodeURIComponent("Datele de facturare ECORATE au fost salvate.")}`);
}

export const saveIssuerAction = auditedAction({ action: "master.facturare.saveIssuer", workspace: "master", resourceType: "facturare", fields: ["legalName", "cui", "regCom", "series", "vatRatePct", "paymentTermDays"] }, saveIssuerAction__impl);
