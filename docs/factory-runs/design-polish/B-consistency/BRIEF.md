# Brief: B, Visual consistency   (design-polish, 2026-12-26)

Light path. Frontend only, styling and markup. No copy rewrites (ticket C), and no new
dependencies. **All 17 partners and their logos stay, and every partner name stays visible.**
The goal is subtraction: remove template habits and keep the existing direction (red, black and
white, Inter, industrial photography).

## Acceptance criteria

**AC-001: Fewer eyebrow labels, no decorative red bars** (MUST)
Given the homepage,
when it renders,
then:
- the small uppercase labels above section headings are removed: "Sobre Nosotros", "Partners
  Globales", "Eventos Recientes" and "Visitas Industriales";
- the three red bars (`w-16 h-1 bg-[#DA2428]`) are removed;
- the spacing the bars used to provide is kept, so headings don't jam into the text below.

Kept on purpose: the industry tags above each industry title (their wording is fixed in ticket C)
and the seminar date and venue line, which is information, not decoration.

**AC-002: Two corner radii** (MUST)
Given every rounded element on the homepage,
when it renders,
then exactly two radius values are in use:
- `rounded-full` for buttons, pills and circular elements (spinner, menu dots);
- one container radius, `rounded-xl`, for everything else: partner tiles, the form, inputs and
  textarea, form status messages, the contact icon boxes, the copper stat cards and the founder
  quote.

Service card images sit directly on the section background (see AC-003), so no nested radii
remain.

**AC-003: Only clickable things react to hover** (MUST)
Given an element that is not a link or button,
when the pointer hovers over it,
then it doesn't move, scale, lift, change shadow or change colour. Specifically:
- The founder quote keeps a uniform radius, loses the one-sided thick red border and the
  `hover:translate-x-2`.
- The About icons lose `group-hover:scale-110`.
- The service cards lose the white card, its hover lift, shadow and border, and the title colour
  change. Image, title, text and link sit directly on the grey section. Images stay greyscale on
  desktop at rest, and lose the hover zoom and colour reveal.
- The copper stat cards lose `hover:border-[#DA2428]`.
- The industry images lose `group-hover:scale-105`.
- The seminar filmstrip images lose `group-hover:scale-105`.
- The contact icon boxes lose their hover colour change.
- The form loses `hover:shadow-xl`.

Links, buttons and partner tiles keep their hover states.

**AC-004: The partner grid has no stranded last row** (MUST)
Given the partners section at desktop width,
when it renders,
then the last row of tiles is centred, not left-aligned with empty cells (17 tiles; for example
6 + 6 + 5 centred). Tile size, logos, names and links are unchanged at every width, all 17 are
present, and mobile shows 2 per row with the last tile centred.

**AC-005: A sound heading order and complete navigation** (MUST)
Given the homepage,
when its heading outline is read:
- there is one `h1`, and no level is skipped;
- the industries section has an `h2`. It is visually hidden (`sr-only`), reading "Industrias", so
  there is no visual change;
- the footer column titles "Navegación", "Industrias" and "Legal" become headings one level below
  the page's section headings, with the same visual style as today.

Given the header nav (desktop and mobile menu) and the footer "Navegación" list,
when they render,
then each includes a "Seminario" link to `#seminario`, placed after "Partners".

**AC-006: A calmer mobile menu** (SHOULD)
Given the mobile menu,
when it opens,
then the two blurred red circles are gone. Links, their stagger and the bottom info line are
unchanged.

**AC-007: The smoke suite covers B** (MUST)
Given `npm run test:e2e`,
when it runs,
then it still passes 100%, and adds at most 2 tests, which must be able to fail:
- the heading outline has one `h1`, no skipped levels, and an `h2` named "Industrias" exists;
- the header nav has a "Seminario" link that brings `#seminario` into view.

Existing tests are updated only where B legitimately changes what they locate.

## Existing behaviour relied on
- About eyebrow "Sobre Nosotros": src/components/AboutSection.tsx:13
- About red bar: src/components/AboutSection.tsx:19
- Founder quote with a one-sided border, one-sided radius and hover shift: src/components/AboutSection.tsx:42
- About icons scale on hover: src/components/AboutSection.tsx:61
- Service card wrapper with lift, shadow and `rounded-2xl`: src/components/ServicesSection.tsx:25
- Service image box `rounded-lg`: src/components/ServicesSection.tsx:26
- Service image greyscale and zoom on hover: src/components/ServicesSection.tsx:32
- Service title colour on card hover: src/components/ServicesSection.tsx:35
- Copper stat cards with hover border: src/components/IndustriesSection.tsx:65
- Industry image zoom on hover: src/components/IndustriesSection.tsx:89
- Industry blocks use `h3` with no `h2` above: src/components/IndustriesSection.tsx:40
- Partners eyebrow: src/components/RepresentationBanner.tsx:144
- Partner tile `rounded-xl` with hover: src/components/RepresentationBanner.tsx:100
- Partner grid with 5 columns at lg: src/components/RepresentationBanner.tsx:162
- Seminar eyebrow: src/components/SeminarySection.tsx:39
- Seminar red bar: src/components/SeminarySection.tsx:60
- Filmstrip zoom on hover: src/components/SeminarySection.tsx:142
- Visits eyebrow: src/components/IndustrialVisitsSection.tsx:40
- Visits red bar: src/components/IndustrialVisitsSection.tsx:49
- Contact icon boxes change colour on hover: src/components/ContactSection.tsx:74
- Form `rounded-3xl` with hover shadow: src/components/ContactSection.tsx:115
- Inputs `rounded-lg`: src/components/ContactSection.tsx:147
- Status messages `rounded-lg`: src/components/ContactSection.tsx:121
- Header nav links list: src/components/Header.tsx:50
- Mobile menu blurred circles: src/components/Header.tsx:120
- Footer column titles are `h4`: src/components/Footer.tsx:22
- The hero is the only `h1`: src/components/Hero.tsx:23

## Inputs
Not required. No new external input.

## Out of scope
- Copy changes, including industry tag wording and the hero (ticket C).
- Fonts and colours.
- Removing or reordering partners.
- The header "Contacto" on the red hero (noted in ticket A; revisit after C).

## Verification
`npm run lint`, `npx tsc --noEmit` and `npm run test:e2e` pass. I take screenshots at 1440px and
390px of each changed section and compare them with the pre-B state. A `grep` for `rounded-` under
`src/components` shows only `rounded-full` and `rounded-xl`. Then the diff review and
`contract-reviewer` (max 2 rounds).
