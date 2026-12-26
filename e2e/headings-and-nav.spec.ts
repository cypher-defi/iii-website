import { expect, test, waitForHydration } from "./fixtures";

test("B AC-005 the heading outline has one h1, skips no level, and the industries region has an h2 \"Industrias\"", async ({
  page,
}) => {
  await page.goto("/");
  const levels = await page
    .getByRole("heading")
    .evaluateAll((els) => els.map((el) => ({ level: Number(el.tagName.slice(1)), text: el.textContent?.trim() })));

  expect(levels.filter((h) => h.level === 1)).toHaveLength(1);
  expect(levels[0].level).toBe(1);
  // A footer h4 under the Contacto h2, or an industry h3 with no h2 above it, is a skip.
  const skips = levels.filter((h, i) => i > 0 && h.level > levels[i - 1].level + 1);
  expect(skips).toEqual([]);

  // An h4 after the other footer h3s is no skip, so pin the footer titles to one level below the h2s.
  const footer = page.getByRole("contentinfo");
  await expect(footer.getByRole("heading")).toHaveCount(3);
  for (const name of ["Navegación", "Industrias", "Legal"]) {
    await expect(footer.getByRole("heading", { level: 3, name, exact: true }), name).toHaveCount(1);
  }

  const industries = page.getByRole("region", { name: "Industrias", exact: true });
  await expect(industries.getByRole("heading", { level: 2, name: "Industrias", exact: true })).toHaveCount(1);
});

test("B AC-005 the header nav has a \"Seminario\" link after \"Partners\" that brings #seminario into view", async ({
  page,
  isMobile,
}) => {
  await page.goto("/");
  await waitForHydration(page);
  if (isMobile) await page.getByRole("button", { name: "Toggle menu" }).click();

  const header = page.getByRole("banner");
  const names = await header.getByRole("link").allInnerTexts();
  const partners = names.findIndex((name) => name.trim() === "Partners");
  expect(partners).toBeGreaterThanOrEqual(0);
  expect(names[partners + 1]?.trim()).toBe("Seminario");

  const link = header.getByRole("link", { name: "Seminario", exact: true });
  await expect(link).toHaveAttribute("href", "#seminario");
  await link.click();
  await expect(page).toHaveURL(/#seminario$/);
  await expect(page.getByRole("region", { name: "Seminario Internacional" })).toBeInViewport();
});

test("Follow-up: the header \"Contacto\" button is white over the hero and red once the header turns dark", async ({
  page,
  isMobile,
}) => {
  test.skip(isMobile, "The Contacto button is part of the desktop nav");
  await page.goto("/");
  await waitForHydration(page);
  const contacto = page.getByRole("banner").getByRole("link", { name: "Contacto", exact: true });
  const background = () => contacto.evaluate((el) => getComputedStyle(el).backgroundColor);

  await expect.poll(background).toBe("rgb(255, 255, 255)");
  await page.mouse.wheel(0, 600);
  await expect.poll(background).toBe("rgb(218, 36, 40)");
});
