import type { Locator } from "@playwright/test";
import { expect, test, waitForHydration } from "./fixtures";

const STAT_LABELS = ["Empresas Internacionales", "Días de Presentaciones Técnicas", "Años de Liderazgo Sectorial"];

test.describe("390px viewport", () => {
  test.use({ viewport: { width: 390, height: 844 } });

  test("AC-006 seminar stat labels fit their cells and the page has no horizontal overflow", async ({ page }) => {
    await page.goto("/");
    const seminar = page.getByRole("region", { name: "Seminario Internacional" });
    const labels = STAT_LABELS.map((label) => seminar.getByText(label, { exact: true }));
    await labels[0].scrollIntoViewIfNeeded();

    // Grid cells never overlap each other, so measure the text: a label wider than its own box
    // is the spill into the next column that AC-006 fixed.
    for (const [i, label] of labels.entries()) {
      await expect(label).toBeVisible();
      const fit = await label.evaluate((el) => {
        const cell = el.parentElement!.getBoundingClientRect();
        const box = el.getBoundingClientRect();
        return {
          textFits: el.scrollWidth <= el.clientWidth,
          insideCell: box.left >= cell.left && box.right <= cell.right,
        };
      });
      expect(fit, `stat ${i + 1} label "${STAT_LABELS[i]}"`).toEqual({ textFits: true, insideCell: true });
    }

    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth
    );
    expect(overflow).toBeLessThanOrEqual(0);
  });
});

// Next.js renders sizes="100vw" for any fill image without the prop, so only exact values prove
// ticket A set them.
// Ticket B removed the service card padding and widened the gap, so the image fills its column.
const SERVICE_SIZES = "(min-width: 1496px) 446px, (min-width: 768px) calc((100vw - 160px) / 3), calc(100vw - 48px)";
const INDUSTRY_SIZES = "(min-width: 1024px) 50vw, 100vw";

test("AC-007 hero, service and industry images carry their exact sizes, and the page loads with no console or page errors", async ({
  page,
}) => {
  const errors: string[] = [];
  page.on("console", (msg) => {
    if (msg.type() === "error") errors.push(msg.text());
  });
  page.on("pageerror", (error) => errors.push(error.message));

  await page.goto("/");
  await waitForHydration(page);

  const sizesIn = (scope: Locator) =>
    scope.locator('img[data-nimg="fill"]').evaluateAll((imgs) => imgs.map((img) => img.getAttribute("sizes")));
  const services = page
    .locator("section")
    .filter({ has: page.getByRole("heading", { name: "Soluciones Especializadas" }) });

  expect(await sizesIn(page.locator("#inicio"))).toEqual(["100vw"]);
  expect(await sizesIn(services)).toEqual(Array(3).fill(SERVICE_SIZES));
  expect(await sizesIn(page.locator('[id^="industria-"]'))).toEqual(Array(4).fill(INDUSTRY_SIZES));
  expect(errors).toEqual([]);
});
