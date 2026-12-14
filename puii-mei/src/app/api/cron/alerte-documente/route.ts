import { NextResponse, type NextRequest } from "next/server";
import { timingSafeEqual } from "node:crypto";
import { sendDocumentReminders } from "@/server/document-alerts";
import { runTaskRules } from "@/server/task-rules";
import { drain } from "@/server/outbox";
import { escalateCriticalUnread } from "@/server/notify";
import { expireCancelRequests } from "@/server/cancellation";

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
  // Mesajele critice necitite de 4 ore ajung la Admin (fondator, 14.12.2026).
  const critical = await escalateCriticalUnread();
  // Cererile de anulare fără preluare se închid la sacrificare: comanda se anulează, avansul se pierde (fondator, 13.12.2026).
  const cancellations = await expireCancelRequests();
  return NextResponse.json({ ...reminders, tasks, critical, cancellations, outbox: await drain([], { all: true }) });
}
