import Link from "next/link";
import { Container } from "@/components/ui/Container";

/**
 * Prima pagină după macheta 19-website (aleasă de fondator, 12.12.2026): fotografie de gospodărie cu titlul pe stânga,
 * puii de vară / de iarnă, „Important de știut”, pașii comandă → creștere → cântărire → livrare.
 * Fotografiile sunt ilustrative (generate); în producție se înlocuiesc cu fotografii autentice din gospodării.
 * Afirmațiile urmează corecțiile machetei: prețul final după cântărire, fără certificare ecologică, fără date fixe.
 */
export function HomeHero({ openLabel }: { openLabel: string }) {
  return (
    <section className="relative isolate overflow-hidden" aria-labelledby="titlu-acasa">
      {/* eslint-disable-next-line @next/next/no-img-element -- fotografie de fundal, încărcată prioritar */}
      <img
        src="/images/acasa/hero.webp"
        srcSet="/images/acasa/hero-mic.webp 1024w, /images/acasa/hero.webp 2048w"
        sizes="100vw"
        alt="Casă tradițională din Bucovina, cu găini în curte, pe iarbă"
        fetchPriority="high"
        className="absolute inset-0 -z-10 h-full w-full object-cover object-[70%_center]"
      />
      {/* Umbra din stânga, pentru citirea textului */}
      <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(18,32,18,0.82)_0%,rgba(18,32,18,0.6)_38%,rgba(18,32,18,0.1)_70%,rgba(18,32,18,0)_100%)]" />
      <Container className="flex min-h-[34rem] flex-col justify-center py-16 sm:min-h-[38rem] lg:min-h-[42rem]">
        <div className="max-w-xl text-white">
          <p className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3.5 py-1.5 text-sm font-medium backdrop-blur-sm">
            <span aria-hidden className="h-2 w-2 animate-pulse rounded-full bg-grain-300" />
            {openLabel}
          </p>
          <h1 id="titlu-acasa" className="mt-5 font-serif text-5xl leading-[1.05] font-bold !text-white sm:text-6xl lg:text-7xl">
            Pui crescuți
            <br />
            la comanda ta
          </h1>
          <span aria-hidden className="mt-5 block h-1 w-28 rounded-full bg-grain-400" />
          <p className="mt-5 max-w-lg text-lg leading-relaxed text-white/90 sm:text-xl">
            Pui crescuți responsabil, în gospodării locale, cu grijă pentru bunăstarea lor și pentru mâncarea de pe masa ta.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/precomanda" className="inline-flex items-center gap-2 rounded-xl bg-grain-400 px-6 py-3.5 font-serif text-lg font-bold text-[#1d3321] shadow-lg shadow-black/20 transition hover:bg-grain-300 focus-visible:ring-4 focus-visible:ring-white/60 focus-visible:outline-none">
              <svg aria-hidden viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 4h2l2.4 11.2a1 1 0 001 .8h9.2a1 1 0 001-.8L20 8H6M9 20h.01M17 20h.01" /></svg>
              Comandă pui
            </Link>
            <Link href="/cum-functioneaza" className="inline-flex items-center gap-2 rounded-xl border-2 border-white/80 px-6 py-3 font-serif text-lg font-semibold text-white transition hover:bg-white/10 focus-visible:ring-4 focus-visible:ring-white/60 focus-visible:outline-none">
              <svg aria-hidden viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="12" cy="12" r="9" /><path d="M12 11v5M12 8h.01" /></svg>
              Cum funcționează
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}

function SeasonCard({ img, alt, title, icon, text }: { img: string; alt: string; title: string; icon: React.ReactNode; text: string }) {
  return (
    <article className="grid overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-grain-300/40 sm:grid-cols-[0.9fr_1.1fr]">
      {/* eslint-disable-next-line @next/next/no-img-element -- fotografie ilustrativă, dimensiune fixă */}
      <img src={img} alt={alt} loading="lazy" className="aspect-[4/3] h-full w-full object-cover sm:aspect-auto" />
      <div className="p-5">
        <h3 className="flex items-center gap-2 font-serif text-2xl font-bold whitespace-nowrap text-forest-900">
          {title} <span className="text-grain-500">{icon}</span>
        </h3>
        <span aria-hidden className="mt-2 block h-0.5 w-14 rounded-full bg-grain-400" />
        <p className="mt-3 font-serif text-base leading-snug text-forest-900/80 xl:text-lg">{text}</p>
      </div>
    </article>
  );
}

export function HomeSeasons() {
  return (
    <section aria-label="Tipuri de pui și ce e important de știut" className="bg-cream-50 py-12 sm:py-16">
      <Container className="grid gap-6 lg:grid-cols-2 xl:grid-cols-[1.15fr_1.15fr_0.9fr] lg:items-stretch">
        <SeasonCard
          img="/images/acasa/vara.webp"
          alt="Pui albi pe pășune, într-un țarc mobil"
          title="Pui de vară"
          icon={<svg aria-hidden viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></svg>}
          text="Crescuți cu acces la țarc exterior, mutat zilnic pe iarbă proaspătă, când permite clima."
        />
        <SeasonCard
          img="/images/acasa/iarna.webp"
          alt="Pui albi la interior, pe așternut de paie, lângă hrănitoare"
          title="Pui de iarnă"
          icon={<svg aria-hidden viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><path d="M12 2v20M3.3 7l17.4 10M3.3 17L20.7 7M9 4l3 2 3-2M9 20l3-2 3 2" /></svg>}
          text="Crescuți la interior, cu așternut schimbat zilnic."
        />
        <aside className="border-grain-300/60 lg:col-span-2 xl:col-span-1 xl:border-l xl:pl-8" aria-labelledby="de-stiut">
          <h2 id="de-stiut" className="flex items-center gap-2 font-serif text-2xl font-bold text-forest-900">
            <svg aria-hidden viewBox="0 0 24 24" className="h-6 w-6 text-grain-500" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M8 3v4M16 3v4M3 10h18M8 14h.01M12 14h.01M16 14h.01M8 17h.01M12 17h.01" /></svg>
            Important de știut
          </h2>
          <ul className="mt-4 space-y-3 text-[15px] leading-snug text-forest-900/85">
            <li className="flex gap-2.5"><span aria-hidden className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-grain-500" /><span>Puii se livrează doar pe bază de <strong>precomandă</strong>.</span></li>
            <li className="flex gap-2.5"><span aria-hidden className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-grain-500" /><span>Prețul final se stabilește <strong>după cântărire</strong>, în ziua pregătirii livrării; prețul pe kg e cel din contract.</span></li>
            <li className="flex gap-2.5"><span aria-hidden className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-grain-500" /><span>Nu promitem certificare ecologică și nu garantăm date fixe de livrare.</span></li>
          </ul>
        </aside>
      </Container>
    </section>
  );
}

const STEPS = [
  { n: 1, title: "Comandă", text: "Plasezi precomanda pentru puii doriți (de vară sau de iarnă).", d: "M3 4h2l2.4 11.2a1 1 0 001 .8h9.2a1 1 0 001-.8L20 8H6M9 20h.01M17 20h.01" },
  { n: 2, title: "Creștere", text: "Puii sunt crescuți în gospodării, în condițiile potrivite sezonului.", d: "M12 21v-8m0 0c0-4-3-6-7-6 0 4 3 6 7 6zm0 0c0-4 3-7 7-7 0 4-3 7-7 7z" },
  { n: 3, title: "Cântărire", text: "La final, puii sunt cântăriți, iar prețul final se stabilește în funcție de greutatea reală.", d: "M5 8h14l-1.5 12h-11zM9 8a3 3 0 016 0M12 13v3" },
  { n: 4, title: "Livrare", text: "Îți aducem comanda, conform planificării din momentul precomenzii.", d: "M3 7h11v9H3zM14 10h4l3 3v3h-7M7 19a2 2 0 100-4 2 2 0 000 4zm10 0a2 2 0 100-4 2 2 0 000 4z" },
];

export function HomeSteps() {
  return (
    <section aria-labelledby="cum-functioneaza-acasa" className="bg-cream-50 pb-16 sm:pb-20">
      <Container>
        <h2 id="cum-functioneaza-acasa" className="flex items-center justify-center gap-4 text-center font-serif text-3xl font-bold text-forest-900 sm:text-4xl">
          <span aria-hidden className="hidden h-0.5 w-16 bg-grain-400 sm:block" />
          Cum funcționează
          <span aria-hidden className="hidden h-0.5 w-16 bg-grain-400 sm:block" />
        </h2>
        <ol className="relative mt-10 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {/* Linia care unește pașii (desktop) */}
          <span aria-hidden className="absolute top-10 right-[12%] left-[12%] hidden h-0.5 bg-grain-400 lg:block" />
          {STEPS.map((s) => (
            <li key={s.n} className="relative flex flex-col items-center text-center">
              <span className="relative z-10 flex h-20 w-20 items-center justify-center rounded-full bg-cream-200 text-forest-900 ring-8 ring-cream-50">
                <svg aria-hidden viewBox="0 0 24 24" className="h-9 w-9" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d={s.d} /></svg>
                <span className="absolute -top-3 left-1/2 flex h-7 w-7 -translate-x-1/2 items-center justify-center rounded-full bg-grain-500 text-sm font-bold text-white ring-2 ring-cream-50">{s.n}</span>
              </span>
              <h3 className="mt-4 font-serif text-2xl font-bold text-forest-900">{s.title}</h3>
              <p className="mt-1.5 max-w-[16rem] leading-snug text-forest-900/80">{s.text}</p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}

/** Banda verde de final a machetei (deasupra subsolului). */
export function HomeBand() {
  return (
    <section aria-label="Despre Puii mei" className="relative overflow-hidden bg-forest-900 text-cream-50">
      <svg aria-hidden viewBox="0 0 1440 60" preserveAspectRatio="none" className="absolute top-0 left-0 h-8 w-full text-cream-50"><path d="M0 0h1440v20c-240 30-480 40-720 20S240 10 0 40z" fill="currentColor" /></svg>
      <Container className="flex flex-col items-center gap-4 pt-14 pb-10 text-center sm:flex-row sm:text-left">
        <p className="font-serif sm:border-r sm:border-grain-400/60 sm:pr-8">
          <span className="block text-3xl font-bold tracking-wide">PUII MEI</span>
          <span className="block text-base italic text-cream-100/85">Administrator de gospodării</span>
        </p>
        <p className="max-w-2xl text-base leading-relaxed text-cream-100/90 sm:pl-2">
          Punem în legătură gospodării responsabile cu oamenii care își doresc pui de calitate, crescuți cu grijă, aproape de casă.
        </p>
      </Container>
    </section>
  );
}
