import { expect, test } from "./fixtures";

// The test server runs with NEXT_PUBLIC_BASE_URL="https://www.iii.cl\n" (see playwright.config.ts),
// the same broken value production had, so these fail if SITE_URL stops trimming it.
test("SEO: sitemap URLs are clean absolute URLs on www.iii.cl", async ({ request }) => {
  const xml = await (await request.get("/sitemap.xml")).text();
  const locs = [...xml.matchAll(/<loc>([\s\S]*?)<\/loc>/g)].map((m) => m[1]);

  expect(locs).toEqual([
    "https://www.iii.cl",
    "https://www.iii.cl/privacidad",
    "https://www.iii.cl/terminos",
  ]);
});

test("SEO: each public page declares its own www canonical URL", async ({ page }) => {
  for (const [path, canonical] of [
    ["/", "https://www.iii.cl"],
    ["/privacidad", "https://www.iii.cl/privacidad"],
    ["/terminos", "https://www.iii.cl/terminos"],
  ]) {
    await page.goto(path);
    await expect(page.locator('link[rel="canonical"]'), path).toHaveAttribute("href", canonical);
  }
});

test("SEO: robots.txt points to the sitemap on one line", async ({ request }) => {
  const robots = await (await request.get("/robots.txt")).text();

  expect(robots).toContain("Sitemap: https://www.iii.cl/sitemap.xml\n");
  expect(robots).toContain("Host: https://www.iii.cl\n");
});
