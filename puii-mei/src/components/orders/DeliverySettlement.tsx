import type { OrderSettlementView } from "@/lib/delivery-settlement";
import { formatLei, formatNumber } from "@/lib/format";

/**
 * C04 (ADR-020): decontul pe livrare al unei comenzi — valoarea livrată, partea din avans creditată, soldul;
 * la încheiere, regularizarea finală. Sumele vin în bani din modelul pur; aici doar se afișează.
 */
export function DeliverySettlement({ view, rowClass, mutedClass = "text-muted" }: { view: Exclude<OrderSettlementView, { state: "estimat" }>; rowClass: string; mutedClass?: string }) {
  const lei = (bani: number) => formatLei(bani / 100);
  const { line, final } = view;
  const rows: [string, string][] = [
    ["Livrat", `${line.birds} pui · ${formatNumber(line.grams / 1000)} kg`],
    ["Valoarea livrării", lei(line.valueBani)],
    [view.advanceConfirmed ? "Avans creditat (proporțional cu puii livrați)" : "Avans creditat (avansul nu e încă confirmat)", `− ${lei(line.advanceCreditBani)}`],
    [line.refundBani > 0 ? "De restituit la această livrare" : "De plată la această livrare", lei(line.refundBani > 0 ? line.refundBani : line.toPayBani)],
  ];
  if (final) {
    rows.push(["Rest de avans creditat la încheiere", `− ${lei(final.remainingCreditBani)}`]);
    rows.push(final.refundBani > 0 ? ["Regularizare finală: de restituit", lei(final.refundBani)] : ["Regularizare finală: de plată", lei(final.toPayBani)]);
  }
  return (
    <dl data-delivery-settlement={view.state}>
      {rows.map(([k, v]) => (
        <div key={k} className={rowClass}>
          <dt className={mutedClass}>{k}</dt>
          <dd className="font-semibold">{v}</dd>
        </div>
      ))}
    </dl>
  );
}
