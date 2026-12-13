import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { APPROVAL_KIND_LABEL, pendingApprovals } from "@/server/approvals";
import { adminCapsFor, requireAdminPage } from "@/server/session";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Aprobări", robots: { index: false, follow: false } };

const age = (iso: string, now: number) => {
  const h = Math.max(0, Math.floor((now - Date.parse(iso)) / 3600_000));
  return h < 24 ? `${h} h` : `${Math.floor(h / 24)} zile`;
};

/**
 * AD01.G: coada unificată a deciziilor care așteaptă Adminul, din toate fluxurile, cele mai vechi primele. Decizia se
 * ia în fluxul propriu (legătura), cu garda, MFA-ul și auditul lui. Profilul vede doar ce are dreptul să decidă.
 */
export default async function ApprovalsPage() {
  const user = await requireAdminPage("admin.sarcini.citire", "/admin/aprobari");
  const caps = adminCapsFor(user);
  const items = (await pendingApprovals()).filter((i) => caps.has(i.cap));
  const now = new Date().getTime();
  const kinds = [...new Set(items.map((i) => i.kind))];
  return (
    <Container className="space-y-6 py-8">
      <h1 className="text-2xl font-semibold">Aprobări</h1>
      <p className="text-sm text-slate-600">
        Tot ce așteaptă o decizie: loturi, conturi bancare, prelungiri, cereri, gospodării noi, documente, facturi de onorariu și sarcini de verificat.
        Cele mai vechi sunt primele. Decizia se ia pe pagina fiecărui flux.
      </p>
      <p className="text-sm" data-approvals-count={items.length}>
        {items.length ? `${items.length} în așteptare` : "Nimic nu așteaptă o decizie."}
        {kinds.length > 0 && ` · ${kinds.map((k) => `${APPROVAL_KIND_LABEL[k]}: ${items.filter((i) => i.kind === k).length}`).join(" · ")}`}
      </p>
      <ul className="space-y-2">
        {items.map((i) => (
          <li key={i.id} className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-white p-3 ring-1 ring-slate-200" data-approval={i.id} data-kind={i.kind}>
            <div className="min-w-0">
              <p className="text-xs text-slate-500">{APPROVAL_KIND_LABEL[i.kind]} · așteaptă de {age(i.since, now)}</p>
              <p className="font-medium">{i.title}</p>
              <p className="text-sm text-slate-600">{i.detail}</p>
            </div>
            <a href={i.href} className="rounded-lg bg-slate-900 px-3 py-1.5 text-sm text-white">Decide</a>
          </li>
        ))}
      </ul>
    </Container>
  );
}
