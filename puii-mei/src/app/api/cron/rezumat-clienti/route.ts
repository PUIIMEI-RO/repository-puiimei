import { NextResponse, type NextRequest } from "next/server";
import { timingSafeEqual } from "node:crypto";
import { isoWeek } from "@/lib/notify";
import { runWeeklyDigest } from "@/server/notify";

/**
 * C07: rezumatele restante (informativele care n-au intrat într-un rezumat automat de lot, ex. îngrijirea de la sfârșitul
 * săptămânii n-a fost confirmată complet). Rezumatul normal pleacă automat după ultima îngrijire a săptămânii
 * (src/server/weekly-digest.ts). NU e programat. Apel protejat cu `Authorization: Bearer <CRON_SECRET>`. `?proba=1`: doar numără, nu trimite și nu marchează.
 */
export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  const secret = process.env.CRON_SECRET ?? "";
  const got = Buffer.from(req.headers.get("authorization") ?? "");
  const want = Buffer.from(`Bearer ${secret}`);
  if (secret.length < 16 || got.length !== want.length || !timingSafeEqual(got, want)) {
    return NextResponse.json({ error: "Neautorizat" }, { status: 401 });
  }
  const week = req.nextUrl.searchParams.get("saptamana") ?? isoWeek(new Date(Date.now() - 7 * 86_400_000));
  if (!/^\d{4}-W\d{2}$/.test(week)) return NextResponse.json({ error: "Săptămână invalidă (AAAA-Wss)" }, { status: 400 });
  const r = await runWeeklyDigest(week, { dryRun: req.nextUrl.searchParams.get("proba") === "1" });
  return NextResponse.json({ saptamana: r.week, trimise: r.sent.length, sarite: r.skipped });
}
