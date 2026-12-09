import { SimulationCenter } from "@/components/master/SimulationCenter";
import { requireMasterUser } from "@/server/session";

export const metadata = { title: "Simulation Center" };

/** MASTER / Simulation Center (T01–T05): pilot virtual izolat, în browser, pe logica de domeniu. */
export default async function SimulationPage() {
  await requireMasterUser("/master/simulare");
  return <SimulationCenter />;
}
