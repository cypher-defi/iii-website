import { blockWeb3Forms, expect, test, waitForHydration } from "./fixtures";

const REVEAL_COUNT = 37;

test.use({ reducedMotion: "no-preference" });

test("AC-004 content is visible without JavaScript and when IntersectionObserver never reports", async ({
  browser,
  baseURL,
  page,
}) => {
  const noJs = await browser.newContext({ baseURL, javaScriptEnabled: false, reducedMotion: "no-preference" });
  await blockWeb3Forms(noJs);
  const noJsPage = await noJs.newPage();
  await noJsPage.goto("/");
  await expect(noJsPage.locator("[data-animation]")).toHaveCount(REVEAL_COUNT);
  const transparent = await noJsPage
    .locator("section, section *, footer, footer *")
    .evaluateAll((els) =>
      els.filter((el) => getComputedStyle(el).opacity === "0").map((el) => el.outerHTML.slice(0, 120))
    );
  expect(transparent).toEqual([]);
  await noJs.close();

  await page.addInitScript(() => {
    class SilentObserver {
      readonly root = null;
      readonly rootMargin = "0px";
      readonly thresholds = [0];
      observe() {}
      unobserve() {}
      disconnect() {}
      takeRecords() {
        return [];
      }
    }
    window.IntersectionObserver = SilentObserver as unknown as typeof IntersectionObserver;
  });
  await page.goto("/");
  await waitForHydration(page);
  await expect(page.locator("[data-animation]")).toHaveCount(REVEAL_COUNT);
  await expect(page.locator('[data-reveal="hidden"]')).toHaveCount(0);
});
