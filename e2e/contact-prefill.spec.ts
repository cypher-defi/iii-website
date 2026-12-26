import type { Page } from "@playwright/test";
import {
  CATALOG_MESSAGE,
  CATALOG_SUBJECT,
  DEFAULT_SUBJECT,
  ERROR_TEXT,
  SERVICE_TITLES,
  SUCCESS_TEXT,
  WEB3FORMS_URL,
  decodeMultipart,
  expect,
  test,
  waitForHydration,
} from "./fixtures";

const messageField = (page: Page) => page.getByLabel("Mensaje");
// The hidden subject input has no accessible name.
const subjectInput = (page: Page) => page.locator('input[name="subject"]');
const form = (page: Page) => page.locator("form");
const submitButton = (page: Page) => form(page).getByRole("button");
const servicesSection = (page: Page) =>
  page.locator("section").filter({ has: page.getByRole("heading", { name: "Soluciones Especializadas" }) });
const serviceLink = (page: Page, title: string) =>
  page
    .locator("div")
    .filter({ has: page.getByRole("heading", { level: 3, name: title, exact: true }) })
    .filter({ has: page.getByRole("link", { name: "Obtener más información" }) })
    .last()
    .getByRole("link", { name: "Obtener más información" });

async function fillRequiredFields(page: Page) {
  await page.getByLabel("Nombre").fill("Test User");
  await page.getByLabel("Email").fill("test@example.com");
  await page.getByLabel("Teléfono").fill("+56 9 0000 0000");
}

test.beforeEach(async ({ page }) => {
  await page.goto("/");
  await waitForHydration(page);
});

test("C AC-001 the hero CTA \"Hablar con un especialista\" links to #contacto and brings the contact form into view", async ({
  page,
}) => {
  const cta = page.getByRole("link", { name: "Hablar con un especialista", exact: true });
  await expect(cta).toHaveAttribute("href", "#contacto");
  await expect(form(page)).not.toBeInViewport();
  await cta.click();
  await expect(page).toHaveURL(/#contacto$/);
  await expect(form(page)).toBeInViewport();
});

test("AC-005 \"Solicitar catálogo\" pre-fills the form and sends the catalog subject, then the form resets", async ({
  page,
  web3forms,
}) => {
  await web3forms.fulfil({ success: true });
  await page.getByRole("link", { name: "Solicitar catálogo" }).click();
  await expect(page).toHaveURL(/#contacto$/);
  await expect(form(page)).toBeInViewport();
  await expect(messageField(page)).toHaveValue(CATALOG_MESSAGE);
  await expect(subjectInput(page)).toHaveValue(CATALOG_SUBJECT);
  await fillRequiredFields(page);

  const requestPromise = page.waitForRequest(WEB3FORMS_URL);
  await submitButton(page).click();
  const fields = decodeMultipart(await requestPromise);

  expect(fields.subject).toBe(CATALOG_SUBJECT);
  expect(fields.message).toBe(CATALOG_MESSAGE);
  expect(fields.email).toBe("test@example.com");
  await expect(form(page).getByText(SUCCESS_TEXT)).toBeVisible();
  await expect(messageField(page)).toHaveValue("");
  await expect(subjectInput(page)).toHaveValue(DEFAULT_SUBJECT);
  await expect(page.getByLabel("Nombre")).toHaveValue("");
});

test("AC-008 each service card pre-fills its own message and subject, and links to #contacto (no mailto)", async ({
  page,
}) => {
  const section = servicesSection(page);
  const cardLinks = section.getByRole("link", { name: "Obtener más información" });
  await expect(cardLinks).toHaveCount(SERVICE_TITLES.length);
  await expect(section.locator('a[href^="mailto:"]')).toHaveCount(0);

  for (const title of SERVICE_TITLES) {
    const link = serviceLink(page, title);
    await expect(link).toHaveAttribute("href", "#contacto");
    await link.click();
    await expect(messageField(page), title).toHaveValue(`Me gustaría recibir más información sobre ${title}.`);
    await expect(subjectInput(page), title).toHaveValue(`Consulta: ${title} desde iii.cl`);
  }
});

test("AC-005 with no pre-fill click the payload subject is the default; { success: false } shows the error", async ({
  page,
  web3forms,
}) => {
  await web3forms.fulfil({ success: false });
  await expect(messageField(page)).toHaveValue("");
  await messageField(page).fill("Hola");
  await fillRequiredFields(page);

  const requestPromise = page.waitForRequest(WEB3FORMS_URL);
  await submitButton(page).click();
  const fields = decodeMultipart(await requestPromise);

  expect(fields.subject).toBe(DEFAULT_SUBJECT);
  expect(fields.message).toBe("Hola");
  await expect(form(page).getByText(ERROR_TEXT)).toBeVisible();
});
