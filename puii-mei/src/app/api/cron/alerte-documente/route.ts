import { NextResponse, type NextRequest } from "next/server";
import { timingSafeEqual } from "node:crypto";
import { sendDocumentReminders } from "@/server/document-alerts";
import { runTaskRules } from "@/server/task-rules";
import { drain } from "@/server/outbox";

/**
 * Jobul zilnic al alertelor de expirare (Vercel Cron, vezi vercel.json). Vercel trimite `Authorization: Bearer
 * <CRON_SECRET>`; fără CRON_SECRET configurat (minimum 16 caractere) ruta refuză orice apel.
 */
export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  const secret = process.env.CRON_SECRET ?? "";
  const got = Buffer.from(req.headers.get("authorization") ?? "");
  const want = Buffer.from(`Bearer ${secret}`);
  if (secret.length < 16 || got.length !== want.length || !timingSafeEqual(got, want)) {
    return NextResponse.json({ error: "Neautorizat" }, { status: 401 });
  }
  const reminders = await sendDocumentReminders();
  // Mesajele rămase netrimise (eșec temporar al furnizorului) se reiau zilnic, pe lângă reluarea la fiecare trimitere.
  // Sarcinile generate din reguli (documente care expiră, jurnal întârziat), în același job zilnic.
  const tasks = await runTaskRules();
  return NextResponse.json({ ...reminders, tasks, outbox: await drain([], { all: true }) });
}
