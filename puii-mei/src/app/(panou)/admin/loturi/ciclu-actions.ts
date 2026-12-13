"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { requireAdminCap } from "@/server/auth";
import { auditNote, auditedAction } from "@/server/audit";
import { migrateLotCycle } from "@/server/cycle-migration";

/** CP-PROD-APR: migrarea explicită a unui lot neînceput, fără rezervări, la durata politicii curente (audit). */
async function migrateCycleAction__impl(fd: FormData) {
  await requireAdminCap("admin.loturi.scriere");
  const code = String(fd.get("code") ?? "");
  if (String(fd.get("confirm") ?? "").trim() !== code) redirect(`/admin/loturi?eroareLot=${encodeURIComponent("Scrie codul lotului pentru confirmare.")}#ciclu`);
  let msg = "";
  try {
    const r = await migrateLotCycle(code);
    auditNote({ resourceId: code, changes: { growthDays: `${r.from} → ${r.to}`, politica: r.policy } });
    msg = `Lotul ${code} trece de la ${r.from} la ${r.to} de zile.`;
  } catch (e) {
    redirect(`/admin/loturi?eroareLot=${encodeURIComponent(e instanceof Error ? e.message : "Migrarea a eșuat.")}#ciclu`);
  }
  revalidatePath("/admin/loturi");
  redirect(`/admin/loturi?lotSalvat=${encodeURIComponent(code)}&ciclu=${encodeURIComponent(msg)}#ciclu`);
}

export const migrateCycleAction = auditedAction({ action: "admin.loturi.migrateCycle", workspace: "admin", resourceType: "lot", fields: ["code"] }, migrateCycleAction__impl);
