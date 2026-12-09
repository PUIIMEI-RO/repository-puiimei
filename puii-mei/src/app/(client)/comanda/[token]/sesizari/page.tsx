import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { ClientShell } from "@/components/orders/ClientShell";
import { buttonClasses } from "@/components/ui/Button";
import { CASE_CATEGORIES, categoryLabels, statusLabels } from "@/lib/support";
import { formatDate } from "@/lib/format";
import { canViewOrder } from "@/server/order-access";
import { preorderRepository } from "@/server/repositories/preorders";
import { supportRepository } from "@/server/support";
import { openCaseAction } from "./actions";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Ajutor și reclamații", robots: { index: false, follow: false } };

/** C06: sesizările comenzii (doar ale ei) și formularul pentru una nouă. */
export default async function OrderCasesPage({ params, searchParams }: PageProps<"/comanda/[token]/sesizari">) {
  const { token } = await params;
  const sp = await searchParams;
  const order = await preorderRepository.byTrackingToken(token);
  if (!order) notFound();
  if (!(await canViewOrder(order))) redirect(`/comanda?nr=${encodeURIComponent(order.number)}`);
  const cases = await supportRepository.byOrder(order.id);
  const err = typeof sp.eroare === "string" ? sp.eroare : null;
  return (
    <ClientShell number={order.number} token={token}>
      <Container className="max-w-3xl py-10">
        <h1 className="text-3xl font-semibold">Ajutor și reclamații</h1>
        <p className="mt-2 text-muted">Pentru comanda {order.number}. Răspundem în ordinea urgenței; problemele de siguranță alimentară au prioritate maximă.</p>
        {err && <p role="alert" className="mt-4 rounded-2xl bg-red-50 p-4 text-sm font-medium text-red-800">{err}</p>}
        {cases.length > 0 && (
          <ul className="mt-6 divide-y divide-forest-900/8 rounded-3xl bg-white ring-1 ring-forest-900/10" data-client-cases>
            {cases.map((c) => (
              <li key={c.id} className="p-4">
                <Link href={`/comanda/${token}/sesizari/${c.id}`} className="font-semibold underline">{c.number} · {c.title}</Link>
                <p className="text-sm text-muted">{statusLabels[c.status]} · deschisă {formatDate(c.openedAt)}</p>
              </li>
            ))}
          </ul>
        )}
        <form action={openCaseAction.bind(null, token)} className="mt-8 space-y-4 rounded-3xl bg-white p-6 ring-1 ring-forest-900/10" data-new-case>
          <h2 className="text-xl font-semibold">Sesizare nouă</h2>
          <div>
            <label htmlFor="category" className="mb-1.5 block text-sm font-semibold">Despre ce e vorba</label>
            <select id="category" name="category" defaultValue="" className="w-full rounded-xl border border-forest-900/15 px-3 py-2">
              <option value="" disabled>Alege…</option>
              {CASE_CATEGORIES.map((c) => <option key={c} value={c}>{categoryLabels[c]}</option>)}
            </select>
          </div>
          <div>
            <label htmlFor="body" className="mb-1.5 block text-sm font-semibold">Descrie problema</label>
            <textarea id="body" name="body" rows={4} required minLength={10} className="w-full rounded-xl border border-forest-900/15 px-3 py-2" />
          </div>
          <button className={buttonClasses("primary", "md")}>Trimite sesizarea</button>
        </form>
        <p className="mt-6"><Link href={`/comanda/${token}`} className="text-sm underline">← Înapoi la comandă</Link></p>
      </Container>
    </ClientShell>
  );
}
