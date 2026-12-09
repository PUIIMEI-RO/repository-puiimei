import { ProjectControl } from "@/components/master/ProjectControl";
import { requireMasterUser } from "@/server/session";

export const metadata = { title: "Project Control" };

/** MASTER / Project Control (T07): stadiul construcției din inventarul verificabil. */
export default async function ControlPage() {
  await requireMasterUser("/master/control");
  return <ProjectControl />;
}
