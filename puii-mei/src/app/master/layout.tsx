import type { Metadata } from "next";
import type { ReactNode } from "react";
import { requireMasterUser } from "@/server/session";
import { MasterShell } from "@/components/master/MasterShell";
import "./master.css";

export const metadata: Metadata = { title: { default: "MASTER", template: "%s · MASTER" }, robots: { index: false, follow: false } };

/** Consola MASTER (ADR-003): doar pentru MASTER (drept explicit, GC-01); autorizarea rămâne pe server, pe fiecare pagină și acțiune. */
export default async function MasterLayout({ children }: { children: ReactNode }) {
  await requireMasterUser("/master");
  return <MasterShell>{children}</MasterShell>;
}
