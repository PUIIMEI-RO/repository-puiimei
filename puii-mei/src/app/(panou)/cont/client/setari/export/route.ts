import { NextResponse, type NextRequest } from "next/server";
import { audited } from "@/server/audit";
import { currentSession } from "@/server/session";
import { exportFor, reverify } from "@/server/account";

/** C08: exportul datelor proprii (JSON), doar după reverificarea parolei. POST, ca parola să nu stea în URL. */
export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  const cur = await currentSession();
  if (!cur || cur.user.role !== "client") return NextResponse.json({ error: "Neautorizat" }, { status: 401 });
  const fd = await req.formData();
  return audited({ action: "customer.date.export", workspace: "customer", resourceType: "cont", fields: [] }, [], async () => {
    if (!(await reverify(cur.user, String(fd.get("password") ?? "")))) {
      return NextResponse.redirect(new URL("/cont/client/setari?eroare=parola", req.url), 303) as NextResponse;
    }
    const data = await exportFor(cur.user);
    return new NextResponse(JSON.stringify(data, null, 2), {
      headers: {
        "content-type": "application/json; charset=utf-8",
        "content-disposition": `attachment; filename="puii-mei-datele-mele-${data.generat.slice(0, 10)}.json"`,
        "cache-control": "no-store",
      },
    });
  });
}
