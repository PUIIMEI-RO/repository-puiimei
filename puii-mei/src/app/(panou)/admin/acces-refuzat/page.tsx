import type { Metadata } from "next";
import Link from "next/link";
import { requireAdminPage } from "@/server/session";
import { ADMIN_CAPS, type AdminCap } from "@/lib/ica/admin-caps";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Acces refuzat", robots: { index: false, follow: false } };

/** VAMA: pagina Admin cerută nu e inclusă în profilul contului. Cere doar „admin.panou” (fără buclă). */
export default async function AccessDeniedPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  await requireAdminPage("admin.panou", "/admin/acces-refuzat");
  const raw = (await searchParams).cap;
  const cap = typeof raw === "string" && Object.hasOwn(ADMIN_CAPS, raw) ? (raw as AdminCap) : null;
  return (
    <div className="mx-auto max-w-2xl px-4 py-10 sm:px-6" data-acces-refuzat={cap ?? ""}>
      <h1 className="text-2xl font-semibold">Acces refuzat</h1>
      <p className="mt-3 text-slate-700">
        Profilul tău de administrator nu include {cap ? <>funcția <strong>„{ADMIN_CAPS[cap].label}”</strong> ({ADMIN_CAPS[cap].module})</> : "această funcție"}.
      </p>
      <p className="mt-2 text-sm text-slate-500">Profilurile de acces se schimbă doar din consola MASTER. Dacă ai nevoie de acces, cere-l fondatorului.</p>
      <Link href="/admin/notificari" className="mt-6 inline-block font-semibold underline">Înapoi la notificări</Link>
    </div>
  );
}
