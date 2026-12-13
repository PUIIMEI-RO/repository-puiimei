import { expect, test } from "@playwright/test";

/**
 * VAMA: în vederea gospodăriei, adminul doar citește declarațiile gospodarului (jurnal, îngrijire).
 * Serverul îl refuză oricum (requireRole fără { admin }); pagina nu-i mai arată formularele.
 */
test("adminul vede jurnalul gospodăriei doar pentru citire, fără formulare de înregistrare", async ({ page }) => {
  await page.goto("/cont/autentificare?inapoi=/admin");
  await page.fill("input[name=email]", process.env.ADMIN_USER ?? "admin@test.ro");
  await page.fill("input[name=password]", process.env.ADMIN_PASSWORD ?? "Parola12345");
  await page.click("button[type=submit]");
  await page.waitForURL((u) => u.pathname === "/admin");

  await page.goto("/cont/gospodar/jurnal?gospodarie=gospodaria-bodnar");
  await expect(page.getByText("Vedere de administrator (doar citire)")).toBeVisible();
  await expect(page.locator("form select[name=type], form input[name=lotCode]")).toHaveCount(0);
});
