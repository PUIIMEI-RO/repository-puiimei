import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { emailLinkTarget } from "@/server/account";
import { activateEmailAction } from "./actions";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Activează adresa nouă", robots: { index: false, follow: false } };

/** Pasul 3 al schimbării e-mailului: clientul confirmă, cu un buton, adresa nouă (linkul primit pe ea). */
export default async function NewEmailPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const sp = await searchParams;
  const t = typeof sp.t === "string" ? sp.t : "";
  const target = t ? await emailLinkTarget(t) : null;

  return (
    <Container className="flex max-w-md flex-col py-16 sm:py-24">
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-grain-600">Contul meu</p>
      {sp.gata ? (
        <div data-email-activated>
          <h1 className="mt-3 text-3xl font-semibold">Adresa nouă e activă</h1>
          <p className="mt-2 text-muted">De acum intri în cont cu adresa nouă. Celelalte sesiuni au fost închise.</p>
          <Link href="/cont/autentificare" className="mt-6 inline-block font-semibold underline">Intră în cont</Link>
        </div>
      ) : target ? (
        <form action={activateEmailAction} data-email-activate>
          <h1 className="mt-3 text-3xl font-semibold">Activează adresa nouă</h1>
          <p className="mt-2 text-muted">
            Contul tău Puii mei va folosi adresa <strong className="text-forest-900">{target.email}</strong>. Adresa veche primește o
            alertă, iar celelalte sesiuni se închid.
          </p>
          <input type="hidden" name="t" value={t} />
          <button className="mt-6 rounded-full bg-forest-900 px-5 py-3 font-semibold text-white">Activează adresa nouă</button>
        </form>
      ) : (
        <div data-email-link-invalid>
          <h1 className="mt-3 text-3xl font-semibold">Linkul nu mai este valid</h1>
          <p className="mt-2 text-muted">
            {typeof sp.eroare === "string" ? sp.eroare : `Linkul e valabil 24 de ore și se folosește o singură dată.`} Cere din nou schimbarea din
            contul tău (Setări › Schimbă e-mailul).
          </p>
        </div>
      )}
    </Container>
  );
}
