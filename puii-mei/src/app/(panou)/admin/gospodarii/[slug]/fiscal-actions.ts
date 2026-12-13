"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { requireAdminCap } from "@/server/auth";
import { auditedAction } from "@/server/audit";
import { farmRepository } from "@/server/repositories/catalog";
import { saveFarmFiscal } from "@/server/fee-invoices";

/** Datele fiscale ale entității gospodăriei (Producătorul Local): destinatarul facturilor de onorariu ECORATE (SC-041). */
async function saveFarmFiscalAction__impl(fd: FormData) {
  const admin = await requireAdminCap("admin.financiar.scriere");
  const slug = String(fd.get("farmSlug") ?? "");
  const back = `/admin/gospodarii/${encodeURIComponent(slug)}`;
  if (!(await farmRepository.bySlug(slug, { includeInactive: true }))) redirect(`${back}?eroareFiscal=${encodeURIComponent("Gospodăria nu există.")}#fiscal`);
  try {
    await saveFarmFiscal(slug, { legalName: String(fd.get("legalName") ?? ""), cui: String(fd.get("cui") ?? ""), address: String(fd.get("address") ?? "") }, admin);
  } catch (e) {
    redirect(`${back}?eroareFiscal=${encodeURIComponent(e instanceof Error ? e.message : "Nu s-a putut salva.")}#fiscal`);
  }
  revalidatePath(back);
  redirect(`${back}?fiscalSalvat=1#fiscal`);
}

export const saveFarmFiscalAction = auditedAction(
  { action: "admin.gospodarii.saveFarmFiscal", workspace: "admin", resourceType: "gospodarii", fields: ["farmSlug", "legalName", "cui"] },
  saveFarmFiscalAction__impl,
);
