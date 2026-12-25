# Brief: A, Quality fixes   (design-polish, 2026-12-25)

Light path. Frontend only. No new dependencies. All copy stays in Spanish and keeps its current
wording, except where an AC says otherwise. Copy rewrites belong to ticket C, and layout and
shape consistency to ticket B.

## Acceptance criteria

**AC-001: Readable text on dark sections** (MUST)
Given the Industries section, the partners section and the footer (all on `#0E0E0E`),
when they render,
then every text element under 24px has a contrast ratio of at least 4.5:1 against its background.
Partner logos render at 70% opacity or more at rest, and every partner company and logo is still
present (all 17).

**AC-002: Footer has no leftovers and a live year** (MUST)
Given the footer,
when it renders,
then the "Brand System v1.1" text is gone, and the copyright year comes from the current date
instead of the hard-coded "2026".

**AC-003: The cookie banner remembers the choice** (MUST)
Given a visitor who clicked "Aceptar",
when they reload the page or come back later in the same browser,
then the banner does not appear again.
Given a visitor who has not accepted,
when the page loads,
then the banner appears, and "Saber Más" is a link to `/privacidad`.
The banner never flashes on screen for a visitor who already accepted.

**AC-004: Motion is lighter, respects reduced motion and never hides content** (MUST)
Given a visitor with `prefers-reduced-motion: reduce`,
when they scroll the page,
then no content slides or moves, and all content is visible immediately (smooth scrolling off).
Given a browser with JavaScript disabled, or one where IntersectionObserver never fires,
when the page loads,
then all content is visible.
Given a visitor with default settings,
when a block enters the viewport,
then it fades in with at most 12px of vertical movement, within 400ms or less, using a strong
ease-out curve (for example `cubic-bezier(0.23, 1, 0.32, 1)`). Horizontal slide-ins
(`slide-in-left` / `slide-in-right`) are no longer used.

**AC-005: One solid primary action, and the catalog request uses the contact form** (MUST)
Given the header "Contacto" link (desktop) and the contact form's submit button,
when they render,
then both use one shared solid style: red `#DA2428` background with white text. Hover and press
states are visible, and the press state is a `scale(0.97)` transform of about 160ms. Hover effects
apply only under `@media (hover: hover)`.
Given the "Solicitar catálogo" button,
when it is clicked,
then the page scrolls to the contact form, the message field is pre-filled with
"Me gustaría recibir el catálogo cuando esté disponible.", and the email subject sent through
Web3Forms becomes "Solicitud de catálogo desde iii.cl". The visitor can still edit the message
before sending. The button keeps its current secondary style.
Given a visitor who reaches the form any other way,
when they send it,
then the subject stays "Nuevo mensaje desde iii.cl" and the message field starts empty.

**AC-008: Service cards ask through the contact form too** (SHOULD)
Given a service card's "Obtener más información" link,
when it is clicked,
then the page scrolls to the contact form and the message field is pre-filled with
"Me gustaría recibir más información sobre <service title>.", where <service title> is that card's
title ("Cucharas de Cobre", "Horno de Clinker" or "Asesoría Técnica"). The email subject becomes
"Consulta: <service title> desde iii.cl". It no longer opens a mailto link. This uses the same
mechanism as the catalog request in AC-005, built once rather than twice.

**AC-006: Seminar stats don't collide on mobile** (MUST)
Given a 390px-wide viewport,
when the seminar stats render,
then no stat label overlaps or touches the next column, and nothing overflows horizontally.

**AC-007: Images request a sensible size** (SHOULD)
Given the hero, service card and industry images (all `fill`),
when they load,
then each has a `sizes` prop that matches its rendered width, and the console shows no
"missing sizes" warnings on the homepage.

## Existing behaviour relied on
- Industry descriptions use `text-[#6B6B6B]` on the dark section: src/components/IndustriesSection.tsx:44
- Industry stat subtitles use `text-[#6B6B6B]`: src/components/IndustriesSection.tsx:70
- Industries section background is `#0E0E0E`: src/components/IndustriesSection.tsx:170
- Partner logos render at `opacity-50`: src/components/RepresentationBanner.tsx:113
- Partner names use `text-white/50`: src/components/RepresentationBanner.tsx:120
- Text-only partner names use `text-white/50`: src/components/RepresentationBanner.tsx:125
- The "25 años" line uses `text-white/40`: src/components/RepresentationBanner.tsx:171
- The partners list holds 17 entries: src/components/RepresentationBanner.tsx:13
- Footer body and link text use `text-[#6B6B6B]`: src/components/Footer.tsx:13
- Footer bottom bar uses `text-[#6B6B6B]`: src/components/Footer.tsx:108
- The copyright year is hard-coded: src/components/Footer.tsx:110
- "Brand System v1.1" text: src/components/Footer.tsx:114
- The cookie banner state starts as visible on every load: src/components/CookieBanner.tsx:6
- "Saber Más" is a `<button>` with no handler: src/components/CookieBanner.tsx:19
- "Aceptar" only hides the banner in memory: src/components/CookieBanner.tsx:24
- AnimateOnScroll renders children at `opacity-0` until the observer fires: src/components/AnimateOnScroll.tsx:46
- The observer adds the animation class after a `setTimeout` delay: src/components/AnimateOnScroll.tsx:27
- Animations are 30px slides over 0.6s `ease-out`: src/app/globals.css:51
- Global smooth scroll: src/app/globals.css:8
- Header "Contacto" is an outline pill: src/components/Header.tsx:85
- "Solicitar catálogo" links to `#contacto`: src/components/ServicesSection.tsx:86
- The submit button is a white pill: src/components/ContactSection.tsx:190
- The form's subject is a fixed hidden input "Nuevo mensaje desde iii.cl": src/components/ContactSection.tsx:102
- The form submits FormData to Web3Forms: src/components/ContactSection.tsx:20
- The message field is the `message` textarea: src/components/ContactSection.tsx:177
- Service cards link to a plain `mailto:` with no subject: src/components/ServicesSection.tsx:40
- Service titles come from the `services` array: src/components/ServicesSection.tsx:50
- ServicesSection and ContactSection are separate sibling components on the page: src/app/page.tsx:21
- The seminar stats are a fixed 3-column grid at every width: src/components/SeminarySection.tsx:79
- The seminar stat labels are uppercase and tracked: src/components/SeminarySection.tsx:85
- The hero image is `fill` with no `sizes`: src/components/Hero.tsx:10
- The service card image is `fill` with no `sizes`: src/components/ServicesSection.tsx:26
- The industry image is `fill` with no `sizes`: src/components/IndustriesSection.tsx:84
- The privacy page exists: src/app/privacidad/page.tsx:1

## Inputs
The cookie banner reads a stored consent value from browser storage.
- Handled: the stored value says the visitor accepted → no banner.
- Handled: no stored value, or any other value → show the banner.
- Handled: storage is unavailable or throws (private mode, blocked storage) → show the banner and
  don't crash. Accepting still hides it for the current page view.
- Out of scope: consent categories, rejecting cookies, and any analytics or tracking changes.

The contact form receives a pre-fill request (catalog or a service title) from another section.
- Handled: a catalog request or one of the three known service titles → pre-fill message and set
  the subject as in AC-005 and AC-008.
- Handled: a second pre-fill request replaces the first one (the last click wins). If the visitor
  already typed in the message field, their text is replaced only by a new click, never silently
  on page load.
- Out of scope: any new form, new fields, a catalog download, or changes to Web3Forms itself.

## Out of scope
- Copy changes (ticket C) and eyebrows, radii, the partner grid layout and headings (ticket B).
- The mobile menu's motion and decoration (ticket B, if at all).
- Removing any partner or logo: never.

## Verification
`npm run lint`, `npx tsc --noEmit` and `npm run build` pass. Playwright screenshots at 1440px and
390px show each AC. A check with JavaScript disabled shows all content. A check with reduced motion
emulated shows no movement.
