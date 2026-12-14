"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import type { GeoPoint } from "@/lib/domain";

const MapPicker = dynamic(() => import("@/components/maps/MapPicker").then((m) => m.MapPicker), { ssr: false });

const input = "w-full rounded-lg border border-slate-300 px-3 py-2";

/** Adresa de livrare a comenzii (una singură): text, repere și pinul de pe hartă, necesar pentru verificarea km. */
export function DeliveryAddressForm({ action, initial }: { action: (fd: FormData) => void | Promise<void>; initial: { text: string; note?: string; location: GeoPoint | null } }) {
  const [text, setText] = useState(initial.text);
  const [location, setLocation] = useState<GeoPoint | null>(initial.location);
  const [map, setMap] = useState(false);
  return (
    <form action={action} className="space-y-3" data-delivery-address-form>
      <label className="block text-sm font-semibold">Adresa nouă<input name="address" value={text} onChange={(e) => setText(e.target.value)} required minLength={5} className={input} /></label>
      <label className="block text-sm font-semibold">Repere pentru curier (opțional)<input name="note" defaultValue={initial.note ?? ""} className={input} /></label>
      <input type="hidden" name="lat" value={location?.lat ?? ""} />
      <input type="hidden" name="lng" value={location?.lng ?? ""} />
      {map ? (
        <MapPicker center={location ?? { lat: 47.5303, lng: 25.5512 }} value={location} onChange={setLocation} address={text} />
      ) : (
        <button type="button" onClick={() => setMap(true)} className="text-sm underline" data-open-map>
          {location ? "Mută pinul pe hartă" : "Pune pinul pe hartă"}
        </button>
      )}
      <p className="text-xs text-slate-500" data-pin-state={location ? "da" : "nu"}>{location ? "Pin pus pe hartă." : "Pinul e necesar: verificăm distanța față de gospodărie."}</p>
      <button className="rounded-lg bg-forest-700 px-4 py-2 text-sm font-semibold text-white">Salvează adresa nouă</button>
    </form>
  );
}
