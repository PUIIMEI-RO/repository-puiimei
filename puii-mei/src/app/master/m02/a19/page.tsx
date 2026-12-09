import type { Metadata } from "next";
import { VamaBoard } from "@/components/master/VamaBoard";
import { requireMasterUser } from "@/server/session";

export const metadata: Metadata = { title: "A19 VAMA" };

/** MASTER/A19 — VAMA: panoul de conectare din registru, matrice editabilă doar ca ciornă locală. */
export default async function A19Page() {
  await requireMasterUser("/master/m02/a19");
  return <VamaBoard />;
}
