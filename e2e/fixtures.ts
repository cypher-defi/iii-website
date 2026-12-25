import { test as base, expect, type BrowserContext, type Page, type Request } from "@playwright/test";

export { expect };

export const WEB3FORMS_URL = "https://api.web3forms.com/**";
export const CONSENT_KEY = "iii-cookie-consent";
export const DEFAULT_SUBJECT = "Nuevo mensaje desde iii.cl";
export const CATALOG_MESSAGE = "Me gustaría recibir el catálogo cuando esté disponible.";
export const CATALOG_SUBJECT = "Solicitud de catálogo desde iii.cl";
export const SERVICE_TITLES = ["Cucharas de Cobre", "Horno de Clinker", "Asesoría Técnica"];
export const SUCCESS_TEXT = "¡Mensaje enviado correctamente!";
export const ERROR_TEXT = "Hubo un error al enviar el mensaje. Por favor intente nuevamente.";

export interface Web3FormsStub {
  /** Fulfils submits on this page with `{ success }` instead of the default abort. */
  fulfil(options: { success: boolean }): Promise<void>;
}

interface Options {
  /** Pre-seed `localStorage["iii-cookie-consent"] = "accepted"`. Only the cookie spec turns this off. */
  consent: boolean;
}

interface Fixtures {
  web3forms: Web3FormsStub;
}

/** No test ever reaches Web3Forms: every request is aborted unless a test fulfils it on the page. */
export async function blockWeb3Forms(context: BrowserContext) {
  await context.route(WEB3FORMS_URL, (route) => route.abort());
}

export const test = base.extend<Options & Fixtures>({
  consent: [true, { option: true }],
  reducedMotion: "reduce",

  context: async ({ context, consent }, provide) => {
    await blockWeb3Forms(context);
    if (consent) {
      await context.addInitScript((key) => window.localStorage.setItem(key, "accepted"), CONSENT_KEY);
    }
    // Hydration marker: ContactSection subscribes to the pre-fill event in a passive effect,
    // which runs in the same flush as every other effect on the page.
    await context.addInitScript(() => {
      const add = window.addEventListener;
      window.addEventListener = function (this: Window, ...args: Parameters<typeof add>) {
        if (args[0] === "iii:contact-prefill") {
          (window as unknown as { __iiiPrefillReady: boolean }).__iiiPrefillReady = true;
        }
        return add.apply(this, args);
      } as typeof add;
    });
    await provide(context);
  },

  web3forms: async ({ page }, provide) => {
    await provide({
      fulfil: async ({ success }) => {
        // Page routes take precedence over the context-level abort.
        await page.route(WEB3FORMS_URL, (route) =>
          route.fulfill({
            status: 200,
            headers: { "Access-Control-Allow-Origin": "*" },
            contentType: "application/json",
            body: JSON.stringify({ success }),
          })
        );
      },
    });
  },
});

/** Waits until React has hydrated the page and run its effects (onClick handlers and listeners are live). */
export async function waitForHydration(page: Page) {
  await page.waitForFunction(() => {
    const hydrated = (el: Element | null) => !!el && Object.keys(el).some((k) => k.startsWith("__react"));
    return (
      hydrated(document.getElementById("contacto")) &&
      hydrated(document.querySelector("footer")) &&
      (window as unknown as { __iiiPrefillReady?: boolean }).__iiiPrefillReady === true
    );
  });
}

/** Decodes a multipart/form-data request body as UTF-8 into its text fields. */
export function decodeMultipart(request: Request): Record<string, string> {
  const contentType = request.headers()["content-type"] ?? "";
  const match = /boundary=(?:"([^"]+)"|([^;]+))/.exec(contentType);
  if (!match) throw new Error(`Not a multipart request: ${contentType}`);
  const boundary = match[1] ?? match[2];
  const body = request.postDataBuffer()?.toString("utf8") ?? "";
  const fields: Record<string, string> = {};
  for (const part of body.split(`--${boundary}`)) {
    const field = /name="([^"]*)"[^\r\n]*\r\n(?:[^\r\n]+\r\n)*\r\n([\s\S]*)\r\n$/.exec(part);
    if (field) fields[field[1]] = field[2];
  }
  return fields;
}
