import { AuditGeneral } from "@/components/master/AuditGeneral";
import { requireMasterUser } from "@/server/session";

export const metadata = { title: "Audit General" };

/** MASTER / Audit General: registru transversal, doar citire (date demo). */
export default async function AuditPage() {
  await requireMasterUser("/master/audit");
  return <AuditGeneral />;
}
