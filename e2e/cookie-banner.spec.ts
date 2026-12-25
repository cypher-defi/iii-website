import { CONSENT_KEY, expect, test, waitForHydration } from "./fixtures";

test.use({ consent: false });

test("AC-003 first visit shows the banner, Aceptar keeps it hidden after reload, and the server HTML has no banner", async ({
  page,
  request,
}) => {
  const html = await (await request.get("/")).text();
  expect(html).toContain('id="contacto"');
  expect(html).not.toContain("Uso de cookies");

  await page.goto("/");
  const bannerText = page.getByText("Uso de cookies:");
  await expect(bannerText).toBeVisible();

  await page.getByRole("button", { name: "Aceptar" }).click();
  await expect(bannerText).toHaveCount(0);
  expect(await page.evaluate((key) => localStorage.getItem(key), CONSENT_KEY)).toBe("accepted");

  await page.reload();
  await waitForHydration(page);
  await expect(bannerText).toHaveCount(0);
});
