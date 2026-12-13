import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { LotFeedPanel, StorageLine } from "@/components/feed/LotFeedPanel";
import { fmtKg, startCheck } from "@/lib/feed-supply";
import { lotStatus } from "@/lib/lots";
import { farmRepository, lotRepository } from "@/server/repositories/catalog";
import { lotFeedView, storageOf } from "@/server/feed-supply";
import { requireAdminPage } from "@/server/session";
import { exceptionAction, verifyStorageAction } from "./actions";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Furaje", robots: { index: false, follow: false } };

const input = "rounded-lg border border-slate-300 px-2 py-1";

/** CP-PROD-APR: Adminul verifică spațiul de depozitare și documentează excepțiile; vede necesarul și recepția pe țarc. */
export default async function AdminFeedPage({ searchParams }: PageProps<"/admin/furaje">) {
  await requireAdminPage("admin.aprovizionare.citire", "/admin/furaje");
  const sp = await searchParams;
  const farms = await farmRepository.listAll();
  const storages = await Promise.all(farms.map(async (f) => ({ farm: f, storage: await storageOf(f.slug) })));
  const lots = (await lotRepository.list({ all: true })).filter((l) => ["precomenzi-deschise", "in-crestere"].includes(lotStatus(l)));
  const views = await Promise.all(lots.map(async (l) => ({ lot: l, view: await lotFeedView(l) })));
  const farmName = new Map(farms.map((f) => [f.slug, f.name]));
  return (
    <Container className="space-y-6 py-8">
      <h1 className="text-2xl font-semibold">Furaje</h1>
      <p className="text-sm text-slate-600">
        Aprovizionare integrală pe țarc pentru tot ciclul. Un țarc pornește doar cu furajele recepționate integral și cu spațiul de depozitare verificat
        (după aprobarea schemei de către MASTER). Excepțiile se documentează aici, cu motiv.
      </p>
      {typeof sp.eroare === "string" && <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm font-medium text-red-800">{sp.eroare}</p>}
      {typeof sp.ok === "string" && <p role="status" className="rounded-lg bg-green-50 p-3 text-sm font-medium text-green-900">{sp.ok}</p>}

      <section className="rounded-xl bg-white p-4 ring-1 ring-slate-200">
        <h2 className="font-semibold">Spațiile de depozitare</h2>
        <ul className="mt-2 divide-y divide-slate-100">
          {storages.filter((s) => s.storage).map(({ farm, storage }) => (
            <li key={farm.slug} className="flex flex-wrap items-center justify-between gap-2 py-2 text-sm" data-storage-farm={farm.slug}>
              <span>{farm.name}: declarat {storage!.declaredKg} kg{storage!.verifiedAt ? ` · verificat ${storage!.verifiedKg} kg` : " · neverificat"}</span>
              <form action={verifyStorageAction} className="flex gap-2">
                <input type="hidden" name="farmSlug" value={farm.slug} />
                <input name="kg" inputMode="decimal" placeholder="kg verificate" required className={`${input} w-28`} />
                <button className="rounded-lg bg-slate-900 px-3 py-1 text-white">Verifică</button>
              </form>
            </li>
          ))}
          {storages.every((s) => !s.storage) && <li className="py-2 text-sm text-slate-500">Nicio gospodărie n-a declarat încă spațiul.</li>}
        </ul>
      </section>

      {views.map(({ lot, view }) => {
        const checks = new Map(view.pens.map((p) => [p.pen, startCheck({ schema: view.schema, pen: p, lotRequirementGrams: view.lotRequirementGrams, storage: view.storage ?? null, exception: view.exceptions.filter((e) => e.pen === p.pen).at(-1) })]));
        return (
          <section key={lot.code} className="space-y-2 rounded-xl bg-white p-4 ring-1 ring-slate-200" data-feed-lot={lot.code}>
            <h2 className="font-semibold">{lot.code} · {farmName.get(lot.farmSlug) ?? lot.farmSlug} · necesar {fmtKg(view.lotRequirementGrams)}</h2>
            <StorageLine storage={view.storage ?? null} requirementGrams={view.lotRequirementGrams} />
            <LotFeedPanel schema={view.schema} pens={view.pens} checks={checks} />
            {view.exceptions.length > 0 && (
              <ul className="text-xs text-slate-600">{view.exceptions.map((e) => <li key={e.id}>Excepție țarc {e.pen}: {e.reason} ({e.by})</li>)}</ul>
            )}
            <form action={exceptionAction} className="flex flex-wrap gap-2 text-sm" data-exception-form>
              <input type="hidden" name="lotCode" value={lot.code} />
              <select name="pen" className={input}>{view.pens.map((p) => <option key={p.pen} value={p.pen}>Țarcul {p.pen}</option>)}</select>
              <input name="reason" placeholder="Motivul excepției (documentat)" required className={`${input} grow`} />
              <button className="rounded-lg px-3 py-1 ring-1 ring-slate-300">Documentează excepția</button>
            </form>
          </section>
        );
      })}
    </Container>
  );
}
