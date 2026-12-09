import { InterfaceBuilder } from "@/components/master/InterfaceBuilder";
import { requireMasterUser } from "@/server/session";

export const metadata = { title: "Interface Builder" };

/** MASTER / Interface Builder: ciornă locală, validare pe prize VAMA, fără publicare neaprobată. */
export default async function BuilderPage() {
  await requireMasterUser("/master/builder");
  return <InterfaceBuilder />;
}
