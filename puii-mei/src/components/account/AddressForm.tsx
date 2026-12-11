"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import type { GeoPoint } from "@/lib/domain";

const MapPicker = dynamic(() => import("@/components/maps/MapPicker").then((m) => m.MapPicker), { ssr: false });

const input = "w-full rounded-lg border border-slate-300 px-3 py-2";

/**
 * C08: formularul unei adrese din agendă (nouă sau versiune nouă). Pinul de pe hartă e necesar pentru verificarea
 * celor 80 km; fără el, adresa se salvează, dar eligibilitatea rămâne „nedeterminată”.
 */
export function AddressForm({
  action,
  initial,
}: {
  action: (fd: FormData) => void | Promise<void>;
  initial?: { id: string; label: string; text: string; note?: string; location: GeoPoint | null; isDefault?: boolean };
}) {
  const [text, setText] = useState(initial?.text ?? "");
  const [location, setLocation] = useState<GeoPoint | null>(initial?.location ?? null);
  const [map, setMap] = useState(false);
  return (
    <form action={action} className="space-y-2" data-address-form={initial?.id ?? "nou"}>
      {initial && <input type="hidden" name="id" value={initial.id} />}
      <label className="block text-sm">Nume<input name="label" defaultValue={initial?.label ?? ""} placeholder="Acasă, Birou…" required className={input} /></label>
      <label className="block text-sm">Adresa<input name="text" value={text} onChange={(e) => setText(e.target.value)} required className={input} /></label>
      <label className="block text-sm">Repere pentru curier (opțional)<input name="note" defaultValue={initial?.note ?? ""} className={input} /></label>
      <input type="hidden" name="lat" value={location?.lat ?? ""} />
      <input type="hidden" name="lng" value={location?.lng ?? ""} />
      {map ? (
        <MapPicker center={location ?? { lat: 47.5303, lng: 25.5512 }} value={location} onChange={setLocation} address={text} />
      ) : (
        <button type="button" onClick={() => setMap(true)} className="text-sm underline" data-open-map>
          {location ? "Mută pinul pe hartă" : "Pune pinul pe hartă (necesar pentru verificarea celor 80 km)"}
        </button>
      )}
      <p className="text-xs text-slate-500" data-pin-state={location ? "da" : "nu"}>{location ? "Pin pus pe hartă." : "Fără pin, nu putem verifica distanța."}</p>
      <label className="flex gap-2 text-sm"><input type="checkbox" name="default" defaultChecked={initial?.isDefault} /> Adresa implicită</label>
      <button className="rounded-lg bg-slate-900 px-3 py-2 text-sm font-semibold text-white">{initial ? "Salvează versiunea nouă" : "Adaugă adresa"}</button>
    </form>
  );
}
