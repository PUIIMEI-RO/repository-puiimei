import type { Metadata } from "next";
import { A01Console } from "@/components/master/A01Console";
import { demoA01 } from "@/lib/master/a01";
import { requireMasterUser } from "@/server/session";

export const metadata: Metadata = { title: "A01 Harta operațională" };

/** MASTER/A01 pe date demo deterministe (mandat #131). Nicio citire din producție până la aprobarea mufelor VAMA. */
export default async function MasterHome() {
  await requireMasterUser("/master");
  return <A01Console data={demoA01()} />;
}
