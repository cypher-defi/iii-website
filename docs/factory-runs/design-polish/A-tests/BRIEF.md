# Brief: A-tests, an E2E suite for ticket A   (design-polish, 2026-12-25)

Light path. Test infrastructure plus specs only. **No changes to anything under `src/`.** If a
test cannot pass without changing app code, stop and report it; that is a finding, not a fix.
Test scenarios and their code references live in `E2E_TEST_CATEGORIES.md` in this folder, the
Phase 0 audit. This brief is the contract.

> **Scope change (operator, 2026-12-25):** scaled down to a **smoke suite**, proportionate for a
> static marketing site. It runs 2 browsers and about 8 tests covering business-critical behaviour
> only. AC-002, AC-003 and AC-005 below are amended to match. The dropped scenarios (motion
> parameters, contrast ratios, button press and rest colours, never-flashes, the pending state,
> blocked storage, last-click-wins, typed text) stay documented in `E2E_TEST_CATEGORIES.md` as
> reference, but are out of scope.
>
> **One approved `src/` change:** `autoComplete="off"` on the message textarea
> (src/components/ContactSection.tsx). It fixes a bug the suite found, where Firefox restored a
> pre-filled message on reload while the subject reset. It was verified by hand in Firefox, and no
> test was added, since Firefox is no longer a project.

## Acceptance criteria

**AC-001: Playwright is installed and runs against a production build** (MUST)
Given a clean checkout of `feat/design-polish-a`,
when `npm run test:e2e` runs,
then Playwright builds the app (`next build`), serves it with `next start` on a dedicated port
(not 3000 and not 3123), and runs the suite. `@playwright/test` is the only new dependency, and it
is a devDependency. The `playwright-report/`, `test-results/` and `blob-report/` folders are
gitignored.

**AC-002: Two browser projects** (MUST, amended)
Given the Playwright config,
when the suite runs,
then it runs on two projects: Desktop Chromium (1440×900) and mobile Chrome (Pixel 7 device
profile). Tests that need a specific width (the 390px stats layout) set it explicitly, with a
viewport override.

**AC-003: Business-critical smoke coverage of ticket A** (MUST, amended)
Given the smoke list,
when the suite runs,
then each of these has at least one test, titled with the ticket A AC it covers:
- AC-003: first visit shows the banner; accepting keeps it hidden after reload; the server HTML has
  no banner.
- AC-005: the catalog click pre-fills, the sent payload carries the catalog subject and message
  (UTF-8), the success text shows and the form resets.
- AC-008: each of the 3 service cards pre-fills its own message and subject, and the links are
  `#contacto` (no mailto).
- AC-005: with no click, the payload subject is the default; `{ success: false }` shows the error.
- AC-004: content is visible without JavaScript, and when IntersectionObserver never reports.
- AC-001/002: exactly 17 partner tiles; the footer has the current year and no "Brand System".
- AC-006: at 390×844, the seminar stats don't overlap and nothing overflows horizontally.
- AC-007: the hero, service and industry images carry the exact `sizes` values ticket A set, and
  there are no console or page errors on load. (Amended after contract review F3: Next.js renders
  `sizes="100vw"` for any `fill` image without the prop, so "non-empty" could never fail.)

**AC-004: The suite never reaches Web3Forms** (MUST)
Given any test,
when it runs,
then every request to `api.web3forms.com` is intercepted (aborted, or fulfilled with a stub), via a
shared fixture or `beforeEach` that every spec uses. No test types a real email address. Stubbed
submits use clearly fake data (`test@example.com`).

**AC-005: Tests are robust** (MUST)
Given the suite,
when it runs repeatedly,
then:
- it uses semantic locators first (`getByRole`, `getByLabel`, `getByText`), with CSS and ids only
  where no accessible name exists;
- it has no fixed `waitForTimeout` sleeps (it uses web-first assertions and `expect.poll`);
- each test gets a fresh browser context, so storage never leaks between tests;
- `npm run test:e2e` passes with 0 failures and 0 retries (amended from three runs in a row to
  one, after the final `src/` change).

**AC-006: Lint and typecheck cover the tests** (MUST)
Given the new files (`playwright.config.ts` and `e2e/**`),
when `npm run lint` and `npx tsc --noEmit` run,
then both pass. `npm run build` still passes, and the new files don't end up in the app bundle.

## Existing behaviour relied on
- There are no test scripts and no test framework today: package.json:5
- The homepage is static, so `next start` serves the built page: src/app/page.tsx:15
- The only outbound request is Web3Forms: src/components/ContactSection.tsx:34
- Cookie consent storage key and value: src/components/CookieBanner.tsx:6
- The server snapshot hides the banner in the HTML: src/components/CookieBanner.tsx:40
- Pre-fill strings and the event name: src/components/contactPrefill.ts:4
- Service titles: src/components/ServicesSection.tsx:57
- The hidden subject input is bound to state: src/components/ContactSection.tsx:118
- The message textarea `#message` is controlled: src/components/ContactSection.tsx:194
- Reveal classification logic: src/components/AnimateOnScroll.tsx:28
- Reveal CSS only under no-preference: src/app/globals.css:66
- Smooth scroll only under no-preference: src/app/globals.css:18
- The shared primary button class: src/components/buttonStyles.ts:3
- Seminar stats grid: src/components/SeminarySection.tsx:79
- Footer year: src/components/Footer.tsx:112
- The partner list starts here: src/components/RepresentationBanner.tsx:13
- `.gitignore` has no Playwright entries yet: .gitignore:13

## Inputs
Not required. The suite handles no external input. Its only external dependency (Web3Forms) is
always stubbed (AC-004).

## Out of scope
- Any change under `src/`.
- Visual snapshot baselines.
- CI wiring (GitHub Actions). It can come later, once B and C land.
- Tests for tickets B and C.

## Verification
- Phase 2b: `audit-agent` checks every selector and assertion against the code at `a3362ba`, and
  confirms no test exercises behaviour that doesn't exist.
- Gate: `npm run test:e2e` passes at 100% on all three projects, three consecutive times. A
  failure enters the fix loop, with at most 5 iterations before escalating to the operator.
- Then the main-session diff review and `contract-reviewer` (max 2 rounds).
