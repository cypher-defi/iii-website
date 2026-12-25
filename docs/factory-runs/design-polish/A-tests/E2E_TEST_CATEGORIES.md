# E2E test categories: design-polish ticket A   (Phase 0 audit, 2026-12-25)

Scope: the behaviour that ticket A added or changed on the homepage (`/`), at commit `a3362ba` on
`feat/design-polish-a`. This is a codebase audit: every claim cites the code. Anything not listed
here is out of scope for the A-tests suite.

> **Revision 3 (operator scope change, 2026-12-25):** the suite was built as a smoke suite. It
> runs Chromium and mobile Chrome with 8 tests; see the amended AC-003 in `BRIEF.md` for exactly
> what is covered. Sections 1–7 remain as the full reference catalogue. Edge cases not in the smoke
> list are intentionally **not** tested. Sections 0b and 7 still describe how the fixture and
> locators were built.

Revision 2 applies the Phase 0 audit-review corrections: score 84% (REJECTED, needs a narrow fix),
2 CRITICAL and 9 IMPORTANT gaps. Section 7 records what changed.

## 0. App facts the suite depends on
- Single route under test: `/`, a static page (`○ /` in `next build`), composed in
  src/app/page.tsx:15. The cookie banner is rendered in page.tsx:28, not in the layout. Other
  routes (`/encuesta`, `/rsvp`, `/resultados`, `/api/*`) are not in scope.
- `/privacidad` exists: src/app/privacidad/page.tsx.
- Only one network call can leave the page: the contact form POSTs to
  `https://api.web3forms.com/submit` (src/components/ContactSection.tsx:34). **Tests must route
  and abort or fulfil that URL. They never send a real request.** The body is multipart
  `FormData`; decode it as UTF-8 before matching accented strings.
- No backend, auth, database or test data. Nothing to seed or clean up, apart from browser storage
  (a fresh context per test).
- `.env.local` exists, but the homepage reads no env vars at runtime. The working tree has the
  untracked `src/app/api/survey-reminder/`, which `next build` includes. That is harmless for this
  suite.
- Prior learning (MemoryKit): run against `next build` + `next start`, not `next dev`
  (dev-server flakiness), and verify the no-JS path explicitly.

## 0b. Shared fixture requirements (apply to every spec unless stated)
- **Web3Forms is stubbed**: abort by default. Specific tests fulfil it with `{ success: true }` or
  `{ success: false }`.
- **Cookie consent is pre-seeded**: `addInitScript` sets `localStorage['iii-cookie-consent'] =
  'accepted'`, because the banner (`fixed bottom-0 z-50`, CookieBanner.tsx:45) otherwise intercepts
  clicks, especially on mobile. The **only exception** is the cookie banner spec (section 1), which
  starts from empty storage.
- **Wait for hydration before any click that relies on `onClick`**. The static HTML arrives before
  JS, and pre-fill links do nothing before hydration (ServicesSection.tsx:43, :90;
  ContactSection.tsx:16-23). Use one shared helper, for example
  `waitForFunction(() => Object.keys(document.getElementById('contacto')!).some(k => k.startsWith('__react')))`.
- **Reduced motion by default**: `reducedMotion: 'reduce'` for every spec except the motion spec
  (section 3). Smooth scroll and reveal transitions otherwise make clicks and "in viewport" checks
  flaky.
- **Colour normalisation helper for contrast**: Tailwind 4 compiles `text-white/60` to
  `color-mix(in oklab, …)`, so computed colours are `oklab(…)` or `color(srgb …)`, not `rgba()`.
  Normalise by painting the computed colour on a 1×1 canvas and reading `getImageData`, then blend
  the alpha over #0E0E0E before computing the WCAG ratio.

## 1. Cookie banner (AC-003)
Code: src/components/CookieBanner.tsx
- Storage key `iii-cookie-consent`, value `"accepted"`: :6, :14, :30.
- The server snapshot returns `true`, so the banner is absent from the server HTML: :40.
- Shown when the key is missing or holds any other value: :14 (strict `=== "accepted"`).
- `getItem` throwing → `hasAccepted` returns false → banner shown: :15-16.
- `setItem` throwing → the in-memory flag still hides it for this page view: :9, :28, :31-33.
- "Aceptar" is a `<button>` that calls `accept`: :59-64. "Saber Más" is a `<Link href="/privacidad">`: :53-58.
- Banner text includes "Uso de cookies:": :48.

Edge cases to cover (this spec starts from empty storage, with no consent fixture):
- First visit → visible. Accept → hidden, and stays hidden after reload.
- A stored value other than "accepted" (for example `"yes"`) → visible.
- Storage blocked (stub `localStorage.getItem` and `setItem` to throw via `addInitScript`) → visible;
  accept → hidden in that view; reload → visible again.
- Server HTML (`request.get('/')` without a browser) contains no "Uso de cookies".
- **Never flashes:** with consent seeded, an `addInitScript` MutationObserver records whether any
  node containing "Uso de cookies" was ever added. After load and hydration, assert it never was.
- "Saber Más" navigates to `/privacidad`. Scope it to the banner, because the footer's "Política de
  Privacidad" also links to `/privacidad`.

## 2. Contact pre-fill (AC-005 catalog, AC-008 services)
Code: src/components/contactPrefill.ts, src/components/ServicesSection.tsx, src/components/ContactSection.tsx
- Default subject "Nuevo mensaje desde iii.cl": contactPrefill.ts:4. Initial state is the default
  subject and an empty message: ContactSection.tsx:12-13.
- Catalog: message "Me gustaría recibir el catálogo cuando esté disponible." and subject
  "Solicitud de catálogo desde iii.cl": contactPrefill.ts:13-16. It is triggered from the
  "Solicitar catálogo" link (`href="#contacto"`): ServicesSection.tsx:89-90.
- Service: message `Me gustaría recibir más información sobre ${title}.` and subject
  `Consulta: ${title} desde iii.cl`: contactPrefill.ts:18-23. Triggered from each card's
  "Obtener más información" link (`href="#contacto"`): ServicesSection.tsx:42-43.
  Titles: "Cucharas de Cobre", "Horno de Clinker", "Asesoría Técnica" (ServicesSection.tsx:57, :64, :71).
- The channel is a window CustomEvent `iii:contact-prefill`: contactPrefill.ts:11, :25-33.
  ContactSection subscribes once on mount: ContactSection.tsx:16-23.
- The hidden subject input `name="subject"` is bound to state: ContactSection.tsx:118. The message
  textarea `#message` is controlled: :194-199. It is editable (onChange).
- Submit flow: POST at :34; success → status "success", form reset, subject and message back to
  default (:41-46); `{ success: false }` → error (:47); a thrown or aborted request → error
  (:49-50). Success text "¡Mensaje enviado correctamente!" (:123). Error text "Hubo un error al
  enviar el mensaje. Por favor intente nuevamente." (:130). While pending, the button reads
  "Enviando..." and is disabled (:207, :212).
- Required fields `#name`, `#email`, `#phone` and `#message`: :146, :162, :180, :197.

Edge cases to cover (with the hydration wait from 0b before clicking):
- Each of the 3 service titles produces its own message and subject (parametrised).
- Last click wins: service, then catalog → catalog values.
- **Typed text with no click:** type into `#message`, then scroll around → the value is unchanged
  and the subject stays default.
- **A click replaces typed text:** type, then click catalog → the catalog message replaces it.
- **No pre-fill on load:** after a reload, `#message` is `""` and the subject is the default.
  (Do NOT assert that typed text survives a reload: the field is React state, and Firefox form
  restoration makes it nondeterministic.)
- Clicking sets the URL hash to `#contacto`, and the form comes into the viewport (poll).
- **Payload:** fulfil the route with `{ success: true }`. After a catalog click, fill in the
  required fields (`test@example.com`) and submit. The intercepted multipart body (UTF-8) contains
  `Solicitud de catálogo desde iii.cl` and the catalog message. Afterwards, "¡Mensaje enviado
  correctamente!" is visible, `#message` is `""`, and the subject is the default.
- With no click, the payload subject is `Nuevo mensaje desde iii.cl`.
- `{ success: false }` → the error text is visible. Aborted request (default fixture) → the error
  text is visible.
- Pending state: delay the stubbed response → the button reads "Enviando..." and is disabled,
  then returns to normal.
- **No mailto:** each of the 3 card links has `href="#contacto"`, and no `a[href^="mailto:"]`
  exists inside the services section. The catalog button keeps its secondary style: white resting
  background (ServicesSection.tsx:91).

## 3. Reveal motion (AC-004)
Code: src/components/AnimateOnScroll.tsx, src/app/globals.css:62-82, :17-22
(This spec runs with `reducedMotion: 'no-preference'`, except the reduced-motion case.)
- The wrapper renders `data-animation` and no hidden class in the server HTML: AnimateOnScroll.tsx:47-55.
  The `animation` prop only allows `fade-in-up | fade-in` (:7).
- Without IntersectionObserver, the effect returns early (:24). On the first observer report, only
  blocks fully below the fold get `data-reveal="hidden"` (:32-33). They become `"shown"` on
  intersect (:34-37).
- Hidden styles under `prefers-reduced-motion: no-preference` only: opacity 0 plus
  `translateY(12px)` (globals.css:66-70); `fade-in` blocks have no transform (:72-74).
- The shown transition is opacity and transform at 400ms with
  `--ease-out-strong` = `cubic-bezier(0.23, 1, 0.32, 1)`, plus an optional `--reveal-delay`
  (globals.css:76-80, :14). Delays go up to 400ms (Footer :107, About :73).
- Smooth scroll is only on under no-preference: globals.css:18-22.
- There are 37 `[data-animation]` wrappers on `/` (verified by the reviewer: About 5, Services 5,
  Industries 8, Representation 3, Seminary 5, IndustrialVisits 2, Contact 4, Footer 5).

Edge cases to cover:
- JavaScript disabled (`javaScriptEnabled: false` context) → no element in `section` or `footer`
  has computed opacity 0.
- **IntersectionObserver never reports:** an `addInitScript` stub makes `observe()` a no-op → no
  element gets `data-reveal="hidden"`, and all 37 have opacity 1.
- **No IntersectionObserver:** `addInitScript` deletes `window.IntersectionObserver` → same result.
- Reduced motion → every `[data-animation]` has opacity 1 and transform none, and `html`
  scroll-behavior is `auto`.
- **Motion parameters:** after load, at least one block has `data-reveal="hidden"`. A hidden
  `fade-in-up` block has computed transform `matrix(1, 0, 0, 1, 0, 12)`, and a hidden `fade-in`
  block has `none`. Once a block is `shown`, its computed transition-duration is `0.4s, 0.4s` and
  its timing function is `cubic-bezier(0.23, 1, 0.32, 1)` for both properties.
- **Everything reveals on scroll:** scroll each `[data-animation]` into view in turn (or step by
  viewport height; never one jump to the end, which skips blocks that then stay hidden), then poll
  each block's opacity to 1 with a timeout that covers the delay plus the duration (≥ 1s).
- No `data-animation` value starts with `slide`.

## 4. Readability and partners (AC-001), footer (AC-002)
- Elements in the contrast check (each ≥ 4.5:1 on its real background, using the colour helper
  from 0b):
  - Industries (#0E0E0E): tag `text-brand-red-on-dark` (IndustriesSection.tsx:37), description
    `text-white/60` (:44), feature list items `#EDEDED` (:50).
  - Industries copper stat cards (**background #1A1A1A**): subtitle `text-white/60` (:70).
  - Partners (#0E0E0E): eyebrow (RepresentationBanner.tsx:144), intro paragraph (:153), partner
    names under logos (:120), text-only partner names for Novakem and HEG Graphite (:125), the
    "Más de 25 años" line (:171) and its red span (:173).
  - Footer (#0E0E0E): body text (Footer.tsx:13), a link from each list (:23, :66, :92), and the
    copyright line (:108).
- Partner logos at rest: computed opacity ≥ 0.7 (`opacity-80`, RepresentationBanner.tsx:113).
- Exactly 17 partner tiles (`#partners a`), with these names present. Match with a substring or
  regex: each link's accessible name ends with " (abre en una pestaña nueva)" (:129), and the
  logos use `alt=""` + `aria-hidden`. Names: Densit do Brasil, Densyx, Fundiciones Estanda, Kümaş
  Refractories, HGH Infrared, Hasle Refractories, BRX Sistemas, Novakem, Dynamis, Unikon, HEG
  Graphite, Döküm Potası, Claudius Peters, Plattco, Iteca Socadei, Cicsa, Cadersa.
- Footer: the copyright contains the year the server was built (Footer.tsx:109-112). The
  Playwright `webServer` must build fresh (`reuseExistingServer: false`), so the build year equals
  the test-run year. The page text contains no "Brand System".
- Don't assert the copy of the eyebrows or the industry tags: ticket B may restyle or remove them.

## 5. Primary button (AC-005)
- `primaryButtonClass` (src/components/buttonStyles.ts:3) is used by the header desktop "Contacto"
  (Header.tsx:85-86) and the submit button (ContactSection.tsx:205-209). The mobile menu's
  "Contacto" (Header.tsx:159-160) is intentionally NOT this style.

Edge cases to cover (desktop projects only):
- At rest, before any hover: both elements have computed background `rgb(218, 36, 40)` and colour
  `rgb(255, 255, 255)`. Hover changes the background to #B91D21, so move the mouse away first.
- Press: `mouse.down()` on the submit button, then `expect.poll` until the computed `scale` is
  `0.97`. The transition runs 160ms, so an immediate read gives an in-between value. Release with
  `mouse.up()`.

## 6. Mobile layout (AC-006) and image sizes (AC-007)
- Seminar stats grid: SeminarySection.tsx:79-90 (`grid-cols-1 sm:grid-cols-3`).
- `sizes` on the hero (Hero.tsx:14), service cards (ServicesSection.tsx:31) and industries
  (IndustriesSection.tsx:88).

Edge cases to cover:
- At **390×844** (`test.use({ viewport: { width: 390, height: 844 } })`; Pixel 7 itself is
  412×915): no two stat items overlap, no label overflows (scrollWidth ≤ clientWidth), and the
  document has no horizontal overflow.
- **Image sizes, asserted in the DOM** (the next/image "missing sizes" console warning is
  dev-only and never fires under `next start`, so don't test for it):
  - every `img[data-nimg="fill"]` on `/` has a non-empty `sizes` attribute;
  - the hero image `sizes` is `100vw`;
  - each of the 3 service images has exactly
    `(min-width: 1496px) 388px, (min-width: 768px) calc((100vw - 144px) / 3 - 64px), calc(100vw - 112px)`;
  - each of the 4 industry images has `(min-width: 1024px) 50vw, 100vw`.
- No console errors and no uncaught page errors on `/` (hydration included) during a full load and
  step-scroll.

## 7. Selector guidance (from the audit review)
1. **"Contacto"** matches 3 links (header desktop at Header.tsx:84-89, the mobile overlay at
   :159-171 which is always in the DOM, and the footer at Footer.tsx:54-59). Scope to
   `getByRole('banner')` with `exact: true`. Never use `a[href="#contacto"]`, which matches 7
   links.
2. **"Obtener más información" ×3**, and the cards have no role. Locate the `h3` by service title,
   go to its card, then the link, or use `.nth(i)` in `services` order. CSS uppercases the text,
   but `getByRole` and `getByText` read the DOM's mixed case.
3. **Partner links:** use substring or regex names (see section 4).
4. **Form fields:** use `getByLabel('Nombre')`, `getByLabel('Email')`, `getByLabel('Teléfono')`
   and `getByLabel('Mensaje')` (the labels end in " *"). `getByText('Email')` or
   `getByText('Teléfono')` collides with the contact-info spans (ContactSection.tsx:79, :97). The
   hidden `input[name="subject"]` has no accessible name, so CSS is justified there.
5. **Submit button:** its name changes from "Enviar Mensaje" to "Enviando...", so locate it by role
   inside the `form` or with a regex.
6. **Mobile menu toggle:** the accessible name is "Toggle menu" (Header.tsx:96).
7. **`/privacidad`:** "Saber Más" and the footer's "Política de Privacidad" both point there, so
   scope to the banner.
8. **"Industrias", "Partners", "Cobre"** appear in the nav, footer links, footer h4 and industry
   headings. Avoid bare `getByText` for them.

## Not covered (stated so the test auditor can flag ghosts)
- Visual pixel snapshots: no baseline exists, and taste is not a test.
- Ticket B and C behaviour: no tests may assert copy or layout those tickets will change, such as
  the hero text, eyebrow copy or radii.
- The real Web3Forms delivery.
- The next/image console `sizes` warning (dev-only; replaced by DOM assertions in section 6).

## Revision log
- **r2 (2026-12-25):** applied the audit-review corrections.
  - **CRITICAL:**
    - removed "typed text survives reload" and replaced it with three scroll, click and reload cases;
    - replaced the ghost `sizes` console check with DOM `sizes` assertions.
  - **IMPORTANT:**
    - added the IntersectionObserver no-op and missing cases;
    - added the motion-parameter assertions;
    - made scroll stepping explicit;
    - extended the contrast element list (stat cards on #1A1A1A, features, partners intro, the
      text-only names, the 25-años line);
    - added the colour-normalisation helper;
    - added the hydration wait, the consent pre-seed fixture and the press-scale polling.
  - **NICE-TO-HAVE:** added
    - the success, error and pending states;
    - the never-flashes observer;
    - the no-mailto and secondary-style checks;
    - the no-eyebrow-copy rule;
    - the year and `reuseExistingServer` note;
    - the untracked-route note.
  - Fixed the error-text reference: ContactSection.tsx:130.
  - Added section 7 (selector guidance).
