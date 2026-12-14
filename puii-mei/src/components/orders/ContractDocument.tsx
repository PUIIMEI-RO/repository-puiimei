import { LEGACY_FEED_KG_PER_BIRD, type ContractInputs, type ContractVersion } from "@/lib/contract-snapshot";
import { CANCEL_DISCLOSURE } from "@/lib/cancellation";
import { mortalityPolicyAt } from "@/lib/mortality-reserve";
import { formatDate, formatLei, formatNumber } from "@/lib/format";
import { GROWTH } from "@/lib/growth";
import { feedAdvance, paymentSplit, pricing } from "@/lib/pricing";
import { site } from "@/lib/site";

const blank = "……………………";

function Party({ title, rows }: { title: string; rows: [string, string][] }) {
  return (
    <div className="rounded-2xl bg-cream-100 p-4 text-sm print:bg-white print:p-0">
      <p className="font-semibold text-forest-900">{title}</p>
      <dl className="mt-2 space-y-0.5">
        {rows.map(([k, v]) => (
          <div key={k} className="flex flex-wrap gap-x-2"><dt className="text-muted">{k}:</dt><dd className="font-medium">{v || blank}</dd></div>
        ))}
      </dl>
    </div>
  );
}

/**
 * Textul contractului de creștere (MODEL, de validat cu juristul): clientul (beneficiar), gospodăria (crescător) și
 * ECORATE S.R.L. (consultant). Același text în panoul clientului și în Admin (fiecare cu ruta și accesul lui).
 */
const reasonLabels: Record<ContractVersion["reason"], string> = { alocare: "alocare", realocare: "schimbarea gospodăriei", modificare: "modificare" };

/**
 * C02: contractul se afișează din versiunea înghețată (dacă există), nu din datele curente; dedesubt, istoricul
 * versiunilor (fără suprascriere). Comenzile nealocate încă arată textul cu datele actuale („se alocă”).
 */
export function ContractDocument({ order, lot, farm, payment, zone, feedKgPerBird, versions }: ContractInputs & { versions?: ContractVersion[] }) {
  const current = versions?.at(-1) ?? null;
  const adv = order.feedPayment?.amount ?? feedAdvance(order.birds, payment?.feedPricePerKg, payment?.chickPricePerBird, feedKgPerBird ?? LEGACY_FEED_KG_PER_BIRD).amount;
  const split = paymentSplit(order.estimate.total, adv);
  const c = site.company;
  return (
      <article className="space-y-6 text-[15px] leading-relaxed">
        <header className="text-center">
          <h1 className="text-3xl font-semibold">Contract de creștere la comandă</h1>
          <p className="mt-1 text-muted">nr. {order.number} din {formatDate(order.createdAt)}</p>
          <p className="mt-1 text-xs text-muted" data-contract-version={current?.version ?? "neinghetat"}>
            {current
              ? `Versiunea ${current.version} din ${formatDate(current.at)} (${reasonLabels[current.reason]}) · amprentă ${current.hash.slice(0, 12)}`
              : "Versiune provizorie: contractul se îngheață la alocarea pe gospodărie."}
          </p>
        </header>

        <section className="grid gap-3 sm:grid-cols-3">
          <Party title="1. Beneficiarul (clientul)" rows={[["Nume", order.customer.name], ["Telefon", order.customer.phone], ["Email", order.customer.email]]} />
          <Party
            title="2. Crescătorul (gospodăria)"
            rows={[["Gospodăria", farm?.name ?? "se alocă"], ["Titular", payment?.holder || farm?.owner || ""], ["Localitatea", farm ? `${farm.village}, jud. ${farm.county}` : ""], ["Înregistrare sanitar-veterinară", farm?.veterinaryRegistration ?? ""]]}
          />
          <Party title="3. Consultantul" rows={[["Companie", c.legalName], ["CUI", c.cui === "—" ? "" : c.cui], ["Reg. Com.", c.regCom === "—" ? "" : c.regCom], ["Platforma", "Puii mei (puiimei.ro)"]]} />
        </section>

        <section>
          <h2 className="text-xl font-semibold">Art. 1. Obiectul contractului</h2>
          <p className="mt-2">
            Crescătorul crește, la comanda Beneficiarului, <strong>{order.birds} pui</strong>
            {lot ? <> în lotul <strong className="font-mono">{lot.code}</strong></> : " într-un lot care se alocă"}, timp de aproximativ{" "}
            {lot?.growthDays ?? GROWTH.growthDays} de zile: primele {GROWTH.indoorDays} de zile la căldură, în interior, apoi pe pășune, în țarcuri mobile
            de câte {GROWTH.birdsPerPen} de pui, mutate zilnic. La final, puii se sacrifică tradițional în gospodărie și se predau Beneficiarului ca{" "}
            <strong>pui curățați, gata de gătit</strong> (greutate estimată ~{formatNumber(pricing.avgWeightKg)} kg / pui).
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold">Art. 2. Prețul și plata</h2>
          <ul className="mt-2 list-disc space-y-1 pl-5">
            <li>Prețul: <strong>{formatLei(order.estimate.pricePerKg)} / kg</strong> de pui curățat. Total estimat: <strong>{formatLei(order.estimate.total)}</strong> (~{formatNumber(order.estimate.estimatedKg)} kg{order.estimate.deliveryFee ? `, inclusiv livrarea de ${formatLei(order.estimate.deliveryFee)}` : ""}).</li>
            <li>Avansul (puii de o zi și furajul lor): <strong>{formatLei(adv)}</strong>, plătit de Beneficiar <strong>direct în contul Crescătorului</strong>{payment?.iban ? ` (IBAN ${payment.iban})` : ""}. Avansul se scade din preț.</li>
            <li>Restul, estimat la <strong>{formatLei(split.atDelivery)}</strong>, se plătește la livrare, după greutatea reală cântărită.</li>
            <li>Avansul acoperă puii de o zi și furajul estimat, cu o rezervă cât să acopere o mortalitate de {mortalityPolicyAt(current?.at ?? new Date().toISOString()).coveredMortalityPct}%. La final, avansul se recalculează din costurile reale (prețul puilor, cantitatea exactă de furaj la prețul de achiziție, cu transport inclus), iar diferența se scade automat din restul de plată; recalcularea și sumele apar în decont. Prețul pe kg nu crește din cauza mortalității.</li>
            <li>Completarea din alte loturi, la același preț / kg (eventual în livrări separate): {order.compensationDisclosure ? `acceptată de Beneficiar (informarea v${order.compensationDisclosure.version})` : "doar cu acordul Beneficiarului"}.</li>
            <li>Consultantul nu încasează prețul și nu vinde produsul; el nu este parte la vânzare și nu este intermediar. Nicio sumă din acest contract nu trece prin contul Consultantului.</li>
            <li>Consultantul este plătit exclusiv de Crescător, pentru servicii de consultanță și administrare, pe bază de contract și mandat, cu factură emisă către Crescător.</li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-semibold">Art. 3. Obligațiile Crescătorului</h2>
          <ul className="mt-2 list-disc space-y-1 pl-5">
            <li>Să crească puii după modelul de creștere de mai sus, cu furaje din cereale, fără promotori de creștere.</li>
            <li>Să noteze în jurnalul platformei fiecare mutare a țarcului și fiecare intervenție, să încarce o poză la cel mult 7 zile și să noteze verificările veterinare.</li>
            <li>Să sacrifice în condiții de igienă, să răcească imediat produsul și să păstreze lanțul de frig până la predare.</li>
            <li>Să emită documentele fiscale pentru sumele încasate.</li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-semibold">Art. 4. Obligațiile Beneficiarului</h2>
          <ul className="mt-2 list-disc space-y-1 pl-5">
            <li>Să plătească avansul după alocarea pe lot și restul prețului la livrare.</li>
            <li>Să primească produsul la adresa sau punctul ales ({zone?.name ?? order.zoneId}{order.address ? `: ${order.address}` : ""}) și să confirme primirea.</li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-semibold">Art. 5. Rolul Consultantului</h2>
          <ul className="mt-2 list-disc space-y-1 pl-5">
            <li>Pune la dispoziție platforma Puii mei: precomanda, alocarea pe lot, jurnalul de creștere, trasabilitatea și organizarea livrării.</li>
            <li>Oferă Crescătorului consultanță pentru creștere și monitorizează respectarea modelului de creștere; abaterile se semnalează.</li>
            <li>Publică pentru Beneficiar jurnalul, pozele și cifrele lotului, pe pagina comenzii.</li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-semibold">Art. 6. Anulare, pierderi și litigii</h2>
          <ul className="mt-2 list-disc space-y-1 pl-5">
            {/* Versiunile înghețate pe șablonul vechi păstrează textul lor; cele noi (sau neînghețate) au regula din 14.12.2026. */}
            {current && current.template < "CONTRACT-CRESTERE@2026-12-14" ? (
              <li data-contract-cancel="vechi">Beneficiarul poate anula gratuit precomanda până la confirmare.</li>
            ) : (
              <li data-contract-cancel="anulare-01">{CANCEL_DISCLOSURE} Avansul e plătit în contul Crescătorului și tot el îl rambursează; Consultantul nu încasează și nu returnează sume.</li>
            )}
            <li>Pierderile de pui în timpul creșterii: {blank} (de stabilit cu juristul).</li>
            <li>Neînțelegerile se rezolvă amiabil; în caz contrar, de instanțele competente. Drepturile consumatorului rămân neafectate (ANPC).</li>
          </ul>
        </section>

        <section className="grid gap-3 text-sm sm:grid-cols-3">
          {["Beneficiarul", "Crescătorul", "Consultantul"].map((s) => (
            <div key={s} className="rounded-2xl border border-dashed border-forest-900/20 p-4">
              <p className="font-semibold">{s}</p>
              <p className="mt-8 text-muted">Semnătura / acceptare electronică</p>
            </div>
          ))}
        </section>
        <p className="text-xs text-muted">Termenii au fost acceptați de Beneficiar la plasarea precomenzii ({formatDate(order.createdAt)}).</p>
        {versions && versions.length > 1 && (
          <section className="text-sm print:hidden" data-contract-history>
            <h2 className="text-base font-semibold">Istoricul versiunilor</h2>
            <ol className="mt-2 space-y-1">
              {versions.map((v) => (
                <li key={v.version} className="text-muted">
                  v{v.version} · {formatDate(v.at)} · {reasonLabels[v.reason]} · {v.inputs.farm?.name ?? "—"}, lot {v.inputs.lot?.code ?? "—"}
                  {v.note ? ` · motiv: „${v.note}”` : ""}
                </li>
              ))}
            </ol>
          </section>
        )}
      </article>
  );
}
