import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { SUPPLIER_KINDS } from "@/lib/procurement";
import { allPos, allSuppliers } from "@/server/procurement";
import { adminCapsFor, requireAdminPage } from "@/server/session";
import { supplierAction } from "../actions";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Furnizori", robots: { index: false, follow: false } };

const input = "mt-1 w-full rounded-lg border border-slate-300 bg-white px-2 py-1.5 text-sm font-normal";

/** AD09.023–AD09.026: registrul central al furnizorilor, cu identificator unic și profil. */
export default async function SuppliersPage({ searchParams }: PageProps<"/admin/aprovizionare/furnizori">) {
  const user = await requireAdminPage("admin.aprovizionare.citire", "/admin/aprovizionare/furnizori");
  const write = adminCapsFor(user).has("admin.aprovizionare.scriere");
  const sp = await searchParams;
  const [suppliers, pos] = await Promise.all([allSuppliers(), allPos()]);
  return (
    <Container className="space-y-6 py-8">
      <h1 className="text-2xl font-semibold">Furnizori</h1>
      <nav className="flex flex-wrap gap-4 text-sm" aria-label="Secțiuni">
        <Link href="/admin/aprovizionare" className="underline">Comenzi și stoc</Link>
        <span className="font-semibold underline">Furnizori ({suppliers.length})</span>
      </nav>
      <p className="text-sm text-slate-600">Furnizorii facturează gospodăriei, care îi plătește direct. Datele de identificare se trec doar cum sunt pe documentele reale.</p>
      {typeof sp.eroare === "string" && <p role="status" className="rounded-lg bg-red-50 p-3 text-sm font-medium text-red-800" data-error>{sp.eroare}</p>}
      {typeof sp.ok === "string" && <p role="status" className="rounded-lg bg-green-50 p-3 text-sm font-medium text-green-900">{sp.ok}</p>}
      <ul className="space-y-2">
        {suppliers.map((s) => {
          const orders = pos.filter((p) => p.supplierId === s.id);
          return (
            <li key={s.id} className={`rounded-xl p-3 text-sm ring-1 ring-slate-200 ${s.active ? "bg-white" : "bg-slate-50 text-slate-500"}`} data-supplier={s.code} data-active={s.active ? "da" : "nu"}>
              <p className="font-semibold">{s.code} · {s.name}{!s.active && " (inactiv)"}</p>
              <p>{s.kinds.map((k) => SUPPLIER_KINDS[k]).join(", ")}{s.county ? ` · ${s.county}` : ""}{s.cui ? ` · CUI ${s.cui}` : ""}</p>
              <p className="text-xs">{[s.contact, s.phone, s.email].filter(Boolean).join(" · ")}{orders.length ? ` · ${orders.length} comenzi` : ""}</p>
              {write && (
                <details className="mt-1">
                  <summary className="cursor-pointer underline">Editează</summary>
                  <SupplierForm s={s} />
                </details>
              )}
            </li>
          );
        })}
        {!suppliers.length && <li className="text-sm text-slate-500">Niciun furnizor încă.</li>}
      </ul>
      {write && (
        <section className="rounded-xl bg-white p-4 ring-1 ring-slate-200">
          <h2 className="font-semibold">Adaugă un furnizor</h2>
          <SupplierForm />
        </section>
      )}
    </Container>
  );
}

function SupplierForm({ s }: { s?: Awaited<ReturnType<typeof allSuppliers>>[number] }) {
  return (
    <form action={supplierAction} className="mt-3 grid gap-3 sm:grid-cols-2" data-supplier-form={s?.code ?? "nou"}>
      {s && <input type="hidden" name="id" value={s.id} />}
      <label className="text-sm font-medium">Denumirea<input name="name" required defaultValue={s?.name} className={input} /></label>
      <label className="text-sm font-medium">CUI (opțional, doar real)<input name="cui" defaultValue={s?.cui} className={input} /></label>
      <fieldset className="text-sm font-medium sm:col-span-2">
        <legend>Ce livrează</legend>
        <div className="mt-1 flex flex-wrap gap-3 font-normal">
          {Object.entries(SUPPLIER_KINDS).map(([k, l]) => <label key={k} className="flex items-center gap-1"><input type="checkbox" name="kinds" value={k} defaultChecked={s?.kinds.includes(k as keyof typeof SUPPLIER_KINDS)} /> {l}</label>)}
        </div>
      </fieldset>
      <label className="text-sm font-medium">Județul<input name="county" defaultValue={s?.county} className={input} /></label>
      <label className="text-sm font-medium">Persoana de contact<input name="contact" defaultValue={s?.contact} className={input} /></label>
      <label className="text-sm font-medium">Telefon<input name="phone" defaultValue={s?.phone} className={input} /></label>
      <label className="text-sm font-medium">E-mail<input name="email" type="email" defaultValue={s?.email} className={input} /></label>
      <label className="text-sm font-medium sm:col-span-2">Observații<textarea name="note" rows={2} defaultValue={s?.note} className={input} /></label>
      {s && <label className="flex items-center gap-2 text-sm"><input type="checkbox" name="active" defaultChecked={s.active} /> Activ</label>}
      <div className="sm:col-span-2"><button className="rounded-lg bg-slate-900 px-4 py-2 text-white">{s ? "Salvează" : "Adaugă furnizorul"}</button></div>
    </form>
  );
}
