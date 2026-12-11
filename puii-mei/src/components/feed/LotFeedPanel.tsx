import { fmtKg, type FeedSchema, type FeedStorage, type PenFeedState, type StartCheck } from "@/lib/feed-supply";

/** CP-PROD-APR: necesarul, recepția și stocul de furaje pe fiecare țarc al unui lot. Doar afișare. */
export function LotFeedPanel({ schema, pens, checks }: { schema: FeedSchema; pens: PenFeedState[]; checks: Map<number, StartCheck> }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="text-left text-slate-500">
            <th className="py-1 pr-2">Țarc</th>
            <th className="pr-2">Pui</th>
            {schema.phases.map((p) => <th key={p.key} className="pr-2">{p.label}</th>)}
            <th className="pr-2">Stoc</th>
            <th>Pornire</th>
          </tr>
        </thead>
        <tbody>
          {pens.map((p) => {
            const c = checks.get(p.pen);
            return (
              <tr key={p.pen} className="border-t border-slate-100" data-feed-pen={p.pen} data-feed-complete={p.complete ? "da" : "nu"}>
                <td className="py-1 pr-2 font-semibold">{p.pen}</td>
                <td className="pr-2">{p.birds}</td>
                {p.phases.map((ph) => (
                  <td key={ph.key} className="pr-2">{fmtKg(p.received[ph.key] ?? 0)} / {fmtKg(ph.grams)}</td>
                ))}
                <td className="pr-2">{fmtKg(p.stock)}</td>
                <td data-start-ok={c?.ok ? "da" : "nu"} title={c?.problems.join(" ")}>{c?.ok ? (c.enforced ? "permisă" : "permisă (schemă neaprobată)") : "blocată"}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export function StorageLine({ storage, requirementGrams }: { storage: FeedStorage | null; requirementGrams: number }) {
  if (!storage) return <p className="text-sm text-red-700" data-storage="lipsa">Spațiul de depozitare a furajelor nu e declarat.</p>;
  const ok = Boolean(storage.verifiedAt) && (storage.verifiedKg ?? 0) * 1000 >= requirementGrams;
  return (
    <p className="text-sm" data-storage={storage.verifiedAt ? "verificat" : "neverificat"}>
      Spațiu declarat {storage.declaredKg} kg{storage.shared ? " (comun, cu alocare pe lot)" : ""}
      {storage.verifiedAt ? ` · verificat ${storage.verifiedKg} kg de ${storage.verifiedBy}` : " · neverificat"}
      {" · "}necesar integral al lotului {fmtKg(requirementGrams)} {ok ? "✓" : "— insuficient sau neverificat"}
    </p>
  );
}
