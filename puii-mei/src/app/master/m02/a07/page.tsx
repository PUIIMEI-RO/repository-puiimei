import type { Metadata } from "next";
import { A07Console } from "@/components/master/A07Console";
import { demoA07 } from "@/lib/master/a07";
import { requireMasterUser } from "@/server/session";

export const metadata: Metadata = { title: "A07 Financiar" };

/** MASTER/A07 pe date demo; decontul trece prin motorul real economia v2 (lei/kg). */
export default async function A07Page() {
  await requireMasterUser("/master/m02/a07");
  return <A07Console data={demoA07()} />;
}
