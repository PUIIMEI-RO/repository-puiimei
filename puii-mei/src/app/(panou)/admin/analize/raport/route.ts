import { requireAdminCap } from "@/server/auth";
import { adminCapsFor } from "@/server/session";
import { analyticsData } from "@/server/analytics";
import { breakdown, breakdownCsv, filterFromParams } from "@/lib/analytics";
import { todayRo } from "@/lib/today-ro";

export const dynamic = "force-dynamic";

/** AD15: raportul comparativ (CSV), cu aceleași filtre ca pagina; valorile în lei doar cu profilul financiar. */
export async function GET(req: Request) {
  let user;
  try {
    user = await requireAdminCap("admin.analize.citire");
  } catch {
    return new Response("Neautorizat", { status: 403 });
  }
  const url = new URL(req.url);
  const f = filterFromParams((k) => url.searchParams.get(k) ?? "");
  const by = url.searchParams.get("pe") === "gospodarie" ? "farm" : "county";
  const today = todayRo();
  const csv = breakdownCsv(breakdown(await analyticsData(), f, by, today), adminCapsFor(user).has("admin.financiar.citire"));
  return new Response(`﻿${csv}\r\n`, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="analize-${by === "farm" ? "gospodarii" : "judete"}-${today}.csv"`,
      "Cache-Control": "no-store",
    },
  });
}
