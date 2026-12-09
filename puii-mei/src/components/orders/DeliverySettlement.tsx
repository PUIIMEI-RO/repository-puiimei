import type { OrderSettlementView, RealAdvance } from "@/lib/delivery-settlement";
import { formatLei, formatNumber } from "@/lib/format";

/**
 * C04 (ADR-020): decontul pe livrare al unei comenzi — valoarea livrată, partea din avans creditată, soldul;
 * la încheiere, regularizarea finală. Sumele vin în bani din modelul pur; aici doar se afișează.
 */
export function DeliverySettlement({ view, real, internal = false, rowClass, mutedClass = "text-muted" }: { view: Exclude<OrderSettlementView, { state: "estimat" }>; real?: RealAdvance; internal?: boolean; rowClass: string; mutedClass?: string }) {
  const lei = (bani: number) => formatLei(bani / 100);
  const { line, final } = view;
  const rows: [string, string][] = [
    ["Livrat", `${line.birds} pui · ${formatNumber(line.grams / 1000)} kg`],
    ["Valoarea livrării", lei(line.valueBani)],
    [view.advanceConfirmed ? "Avans creditat (proporțional cu puii livrați)" : "Avans creditat (avansul nu e încă confirmat)", `− ${lei(line.advanceCreditBani)}`],
    ["De plată la această livrare", lei(line.toPayBani)],
  ];
  if (final) {
    rows.push(["Rest de avans creditat la încheiere", `− ${lei(final.remainingCreditBani)}`]);
    rows.push(["Regularizare finală: de plată", lei(final.toPayBani)]);
  }
  // Regula fondatorului (09.12.2026): avansul nu depășește suma finală și NU există sume de restituit; diferențele se
  // compensează automat în restul de plată. Dacă totuși calculul dă un credit peste valoare, e o ANOMALIE de verificat
  // în Admin (date greșite), nu o restituire; clientului nu i se afișează nimic de restituit.
  const anomaly = line.refundBani + (final?.refundBani ?? 0);
  if (internal && anomaly > 0) rows.push(["Anomalie: avans peste valoarea livrată (de verificat)", lei(anomaly)]);
  const realRows: [string, string][] =
    real?.state === "calculat"
      ? [
          ["Puii de o zi (cost real)", lei(real.puiBani)],
          ["Furajul consumat (preț de achiziție)", lei(real.furajBani)],
          ["Transportul puilor și furajului", lei(real.transportBani)],
          ["Avansul real", lei(real.realBani)],
          ["Avansul plătit (cu procentul pentru mortalitate)", lei(real.paidBani)],
          real.uncoveredBani > 0
            ? internal
              ? ["Peste avansul plătit (acoperit de gospodărie, nu se cere clientului)", lei(real.uncoveredBani)]
              : ["Diferența de plată", `${lei(0)} (costul peste avans nu ți se cere)`]
            : ["Diferența, scăzută din restul de plată", lei(real.surplusBani)],
        ]
      : [];
  return (
    <div>
      <dl data-delivery-settlement={view.state}>
        {rows.map(([k, v]) => (
          <div key={k} className={rowClass}>
            <dt className={mutedClass}>{k}</dt>
            <dd className="font-semibold">{v}</dd>
          </div>
        ))}
      </dl>
      {real && (
        <div className="mt-3" data-real-advance={real.state}>
          <p className="font-semibold">Avansul recalculat la final</p>
          {real.state === "calculat" ? (
            <dl>
              {realRows.map(([k, v]) => (
                <div key={k} className={rowClass}>
                  <dt className={mutedClass}>{k}</dt>
                  <dd className="font-semibold">{v}</dd>
                </div>
              ))}
            </dl>
          ) : (
            <p className={mutedClass}>Se calculează după confirmarea costurilor reale ale lotului (pui, furaj, transport).</p>
          )}
        </div>
      )}
    </div>
  );
}
