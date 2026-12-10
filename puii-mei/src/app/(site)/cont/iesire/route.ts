import { NextResponse, type NextRequest } from "next/server";
import { SESSION_COOKIE, decodeSession } from "@/server/session-token";
import { revokeSession } from "@/server/auth-sessions";

/** Ieșire din cont (POST din formularul „Ieșire”): sesiunea se închide și pe server (C08), nu doar cookie-ul. */
export async function POST(request: NextRequest) {
  const payload = decodeSession(request.cookies.get(SESSION_COOKIE)?.value);
  if (payload?.sid) await revokeSession(payload.uid, payload.sid, "ieșire din cont").catch(() => undefined);
  const res = NextResponse.redirect(new URL("/cont/autentificare", request.url), 303);
  res.cookies.delete(SESSION_COOKIE);
  return res;
}
