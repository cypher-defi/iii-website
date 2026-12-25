import { expect, test, waitForHydration } from "./fixtures";

const STAT_LABELS = ["Empresas Internacionales", "Días de Presentaciones Técnicas", "Años de Liderazgo Sectorial"];

test.describe("390px viewport", () => {
  test.use({ viewport: { width: 390, height: 844 } });

  test("AC-006 seminar stats don't overlap and the page has no horizontal overflow", async ({ page }) => {
    await page.goto("/");
    const seminar = page.locator("#seminario");
    const labels = STAT_LABELS.map((label) => seminar.getByText(label, { exact: true }));
    await labels[0].scrollIntoViewIfNeeded();

    const items = [];
    for (const label of labels) {
      await expect(label).toBeVisible();
      items.push((await label.locator("xpath=..").boundingBox())!);
    }
    for (let i = 0; i < items.length; i++) {
      for (let j = i + 1; j < items.length; j++) {
        const [a, b] = [items[i], items[j]];
        const separated =
          a.x + a.width <= b.x || b.x + b.width <= a.x || a.y + a.height <= b.y || b.y + b.height <= a.y;
        expect(separated, `stat ${i + 1} and stat ${j + 1} overlap`).toBe(true);
      }
    }

    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth
    );
    expect(overflow).toBeLessThanOrEqual(0);
  });
});

test("AC-007 every fill image has a sizes attribute, and the page loads with no console or page errors", async ({
  page,
}) => {
  const errors: string[] = [];
  page.on("console", (msg) => {
    if (msg.type() === "error") errors.push(msg.text());
  });
  page.on("pageerror", (error) => errors.push(error.message));

  await page.goto("/");
  await waitForHydration(page);

  const sizes = await page
    .locator('img[data-nimg="fill"]')
    .evaluateAll((imgs) => imgs.map((img) => img.getAttribute("sizes") ?? ""));
  expect(sizes.length).toBeGreaterThan(0);
  expect(sizes.filter((s) => s.trim() === "")).toEqual([]);
  expect(errors).toEqual([]);
});
