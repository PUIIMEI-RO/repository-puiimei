import { expect, type Page } from "@playwright/test";
import { createHmac } from "node:crypto";
import pg from "pg";

/**
 * C08: clientul intră în profil cu parolă + cod unic pe e-mail. Testele nu citesc codul (aplicația păstrează doar
 * amprenta lui și nu-l scrie nicăieri în clar); îl găsesc din amprentă, cu SESSION_SECRET-ul serverului de test.
 * Fără nicio ocolire în aplicație.
 */
/** Codul ultimei provocări OTP nefolosite a unui cont (din amprentă, cu SESSION_SECRET-ul serverului de test). */
export async function latestCode(userId: string): Promise<string> {
  const secret = process.env.SESSION_SECRET;
  if (!secret) throw new Error("SESSION_SECRET lipsește în mediul testelor E2E (vezi ci.yml).");
  const db = new pg.Client({ connectionString: process.env.DATABASE_URL });
  await db.connect();
  try {
    const { rows } = await db.query(`select data from documents where collection = 'auth-challenges' and data->>'userId' = $1 and data->>'usedAt' is null order by data->>'createdAt' desc limit 1`, [userId]);
    const ch = rows[0]?.data as { id: string; codeHash: string } | undefined;
    if (!ch) throw new Error(`Nicio provocare OTP pentru ${userId}`);
    for (let i = 0; i < 1_000_000; i++) {
      const c = String(i).padStart(6, "0");
      if (createHmac("sha256", secret).update(`otp:${ch.id}:${c}`).digest("hex") === ch.codeHash) return c;
    }
    throw new Error("Codul OTP nu a putut fi găsit (SESSION_SECRET diferit de al serverului?)");
  } finally {
    await db.end();
  }
}

export async function completeOtp(page: Page, email: string) {
  await expect(page.locator("[data-otp-form]")).toBeVisible({ timeout: 30_000 });
  const secret = process.env.SESSION_SECRET;
  if (!secret) throw new Error("SESSION_SECRET lipsește în mediul testelor E2E (vezi ci.yml).");
  const db = new pg.Client({ connectionString: process.env.DATABASE_URL });
  await db.connect();
  try {
    const { rows } = await db.query(
      `select c.data from documents c join documents u on u.collection = 'users' and u.id = c.data->>'userId'
       where c.collection = 'auth-challenges' and lower(u.data->>'email') = lower($1) and c.data->>'usedAt' is null
       order by c.data->>'createdAt' desc limit 1`,
      [email],
    );
    const ch = rows[0]?.data as { id: string; codeHash: string } | undefined;
    if (!ch) throw new Error(`Nicio provocare OTP pentru ${email}`);
    let code = "";
    for (let i = 0; i < 1_000_000 && !code; i++) {
      const c = String(i).padStart(6, "0");
      if (createHmac("sha256", secret).update(`otp:${ch.id}:${c}`).digest("hex") === ch.codeHash) code = c;
    }
    if (!code) throw new Error("Codul OTP nu a putut fi găsit (SESSION_SECRET diferit de al serverului?)");
    await page.fill("input[name=code]", code);
    await page.getByRole("button", { name: "Confirmă codul" }).click();
    await page.waitForURL((u) => !u.pathname.startsWith("/cont/autentificare"), { timeout: 30_000 });
  } finally {
    await db.end();
  }
}
