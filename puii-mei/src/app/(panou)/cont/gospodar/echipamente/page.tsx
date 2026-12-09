import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { EquipmentPanel } from "@/components/equipment/EquipmentPanel";
import { equipmentRepository, incidentRepository } from "@/server/repositories/equipment";
import { requireUser } from "@/server/session";
import { reportIncidentFarmerAction } from "../echipamente-actions";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Echipamente", robots: { index: false, follow: false } };

/** G06: echipamentele gospodăriei și raportarea unei probleme (dovezile foto se adaugă în jurnal). */
export default async function FarmerEquipmentPage({ searchParams }: PageProps<"/cont/gospodar/echipamente">) {
  const user = await requireUser(["gospodar"], "/cont/gospodar/echipamente");
  const sp = await searchParams;
  if (!user.farmSlug) return <Container className="py-8"><p>Contul nu e legat de o gospodărie.</p></Container>;
  const [equipment, incidents] = await Promise.all([equipmentRepository.byFarm(user.farmSlug), incidentRepository.byFarm(user.farmSlug)]);
  return (
    <Container className="max-w-2xl py-8">
      <h1 className="text-2xl font-semibold">Echipamente</h1>
      <p className="mt-1 text-sm text-slate-600">
        Dacă un echipament nu mai merge, raportează aici. O problemă critică oprește temporar vânzarea locurilor libere
        (comenzile confirmate rămân); managerul local o evaluează, iar adminul o închide după verificare.
      </p>
      {typeof sp.eroare === "string" && <p role="alert" className="mt-3 rounded-lg bg-red-50 p-3 text-sm text-red-800">{sp.eroare}</p>}
      {sp.salvat && <p className="mt-3 rounded-lg bg-green-50 p-3 text-sm text-green-900">Problema a fost raportată. Managerul local și adminul au primit notificarea.</p>}
      <div className="mt-4"><EquipmentPanel farmSlug={user.farmSlug} equipment={equipment} incidents={incidents} actor="gospodar" reportAction={reportIncidentFarmerAction} /></div>
    </Container>
  );
}
