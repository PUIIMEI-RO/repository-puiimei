import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { requireAdminPage } from "@/server/session";
import { farmRepository } from "@/server/repositories/catalog";
import { landRepository } from "@/server/repositories/land";
import { MeasurementPlan, MeasurementTable, circuitIssues, measurementStatus } from "@/components/gis/MeasurementPlan";

export const metadata: Metadata = { title: "Anexă – plan măsurat", robots: { index: false } };

/**
 * GIS-01: anexa la contract pentru O versiune a planului măsurat (de tipărit / salvat ca PDF din browser).
 * Contractul citează versiunea și amprenta SHA-256 a sursei; geometria versiunii nu se mai schimbă.
 */
export default async function MeasurementAnnexPage({ params }: PageProps<"/admin/gospodarii/[slug]/plan/[versiune]">) {
  const { slug, versiune } = await params;
  await requireAdminPage("admin.gospodarii.citire", `/admin/gospodarii/${slug}/plan/${versiune}`);
  const [farm, land] = await Promise.all([farmRepository.bySlug(slug, { includeInactive: true }), landRepository.bySlug(slug)]);
  const m = land?.measurements?.find((x) => x.version === Number(versiune));
  if (!farm || !m) notFound();
  return (
    <div className="mx-auto max-w-2xl bg-white p-8 text-slate-900 print:p-0" data-annex-version={m.version}>
      <h1 className="text-xl font-semibold">Anexă – planul măsurat al gospodăriei</h1>
      <p className="mt-1 text-sm">{farm.name} · {farm.village}, {farm.county}</p>
      <p className="mt-1 text-sm">Versiunea {m.version} ({measurementStatus[m.status]}), încărcată de {m.submittedBy} la {new Date(m.submittedAt).toLocaleDateString("ro-RO")}{m.decidedBy ? `, decisă de ${m.decidedBy}` : ""}.</p>
      <div className="mt-4"><MeasurementPlan m={m} width={520} circuit /></div>
      {circuitIssues(m).length > 0 && <p className="mt-2 text-xs text-amber-800">{circuitIssues(m).join(" ")}</p>}
      <MeasurementTable m={m} />
      <p className="mt-4 text-xs text-slate-500">
        Sistem de coordonate {m.crs}; transformare în WGS84: {m.transform}. Centrul parcelei: {m.centroid.lat}, {m.centroid.lng}.
        Amprenta fișierului sursă (SHA-256): <span className="break-all font-mono">{m.sourceSha256}</span>.
      </p>
      {m.status !== "aprobata" && <p className="mt-3 rounded bg-amber-50 p-2 text-sm text-amber-900">Versiune neaprobată: nu se atașează la contract.</p>}
    </div>
  );
}
