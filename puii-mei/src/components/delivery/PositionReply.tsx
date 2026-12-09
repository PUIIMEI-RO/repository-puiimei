"use client";

import { useRef, useState } from "react";

/**
 * GPS-LOG: răspunsul curierului la cererea autorizată de poziție. Ia poziția reală a telefonului, o singură dată, în
 * prim-plan (fără urmărire în fundal). Dacă GPS-ul e refuzat / indisponibil nu trimite nimic inventat: arată motivul și
 * butonul „Nu pot trimite”.
 */
export function PositionReply({ action }: { action: (fd: FormData) => Promise<void> }) {
  const form = useRef<HTMLFormElement>(null);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  function send() {
    setError(null);
    if (!("geolocation" in navigator)) return setError("Telefonul nu oferă localizare.");
    setBusy(true);
    navigator.geolocation.getCurrentPosition(
      (p) => {
        const f = form.current!;
        (f.elements.namedItem("lat") as HTMLInputElement).value = String(p.coords.latitude);
        (f.elements.namedItem("lng") as HTMLInputElement).value = String(p.coords.longitude);
        (f.elements.namedItem("accuracy") as HTMLInputElement).value = String(p.coords.accuracy);
        f.requestSubmit();
      },
      (e) => {
        setBusy(false);
        setError(e.code === e.PERMISSION_DENIED ? "Localizarea e refuzată în browser." : "Poziția nu a putut fi aflată acum.");
      },
      { enableHighAccuracy: true, timeout: 20_000, maximumAge: 0 },
    );
  }

  return (
    <div className="space-y-3">
      <form ref={form} action={action} data-position-form>
        <input type="hidden" name="lat" />
        <input type="hidden" name="lng" />
        <input type="hidden" name="accuracy" />
        <button type="button" onClick={send} disabled={busy} className="w-full rounded-xl bg-forest-700 px-4 py-3 font-semibold text-white disabled:opacity-60">
          {busy ? "Se trimite poziția…" : "Trimite poziția acum"}
        </button>
      </form>
      {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
      <form action={action}>
        <input type="hidden" name="decline" value="1" />
        <button className="w-full rounded-xl px-4 py-2 text-sm font-semibold ring-1 ring-slate-300">Nu pot trimite poziția</button>
      </form>
    </div>
  );
}
