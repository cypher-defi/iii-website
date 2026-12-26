# Triage: design-polish   (2026-12-25)

Source: design audit of the homepage (skills: simple-stick, frontend-design,
mengto-audit-ai-design-slop, emil-emil-design-eng), screenshots at 1440px and 390px.

Kind: brownfield · Files (est.): ~13 overall · AC: ~17 overall · Risk flags: none
(no money, auth, security, migration or public API) · Open decisions: none (settled with the
operator on 2026-12-25, see below)

Path: row 2 (split) → three tickets, each on row 5, the **light path**. Because: more than ~10 AC
as one change; each ticket is brownfield, frontend only, settled design, ~5–7 AC.

| Ticket | Folder | Scope | Files (est.) | AC |
|---|---|---|---|---|
| A: Quality fixes | `A-quality/` | contrast on dark sections, footer leftovers and year, cookie banner persistence, lighter motion with reduced-motion and no-JS safety, one solid primary button, catalog and service requests pre-fill the contact form, mobile stats overlap, image `sizes` | ~10 | 8 |
| B: Visual consistency | `B-consistency/` | fewer eyebrows and red bars, two radii, no hover motion on non-clickable elements, partner grid layout, heading order, nav links | ~8 | 5 |
| C: Copy | `C-copy/` | hero rewrite, About, services descriptions, industry tags, *usted* register, "25 años" once | ~6 | 5 |

| A-tests: E2E smoke suite | `A-tests/` | `@playwright/test` dev dependency, config against `next build` + `next start`, Chromium + mobile Chrome, 8 smoke tests on ticket A's business-critical behaviour (scaled down from a full suite by the operator) | ~9 | 6 |

A-tests was added on 2026-12-25 after the round-1 contract review of A. It found a
contract-defect: the global rule "every new behaviour gets a test" vs. a repo with no test
framework. The operator chose option 1 (add a real suite). Path: row 5 (light path), because it is
brownfield, ~5 files, 6 AC, and one new dev dependency (not a risk flag). It follows the
`e2e-pipeline` skill, scaled to this site: Phase 0 codebase audit (`E2E_TEST_CATEGORIES.md`,
checked by `audit-agent`), Phase 1 infra, Phase 2 generation, Phase 2b test audit, and a 100%
pass gate on all three browsers (max 5 fix loops, then escalate).

Order: A → A-tests → B → C. B and C extend the same suite. Each ticket gets its own BRIEF.md and operator approval before building.

Agents: frontend-builder (one per ticket); main session runs lint, `tsc --noEmit`, build and
Playwright visual QA, then the diff review; contract-reviewer (max two rounds).
Model/effort used: frontend-builder: session model/medium · diff review: session model/high ·
contract-reviewer: high

## Decisions settled (operator, 2026-12-25)
1. Cookie banner: keep it and remember the choice.
2. "Solicitar catálogo": scrolls to the existing contact form, pre-filled, with the subject
   "Solicitud de catálogo desde iii.cl" (not a mailto, not a new form). No catalog exists yet.
   The service cards' "Obtener más información" works the same way.
3. Founder quote: stays unsigned ("Dirección General").
4. Hero copy: simple-stick rewrite approved (ticket C).
5. Contact form: the phone field stays required.

## Constraints
- Never remove a partner company or its logo. All 17 stay in RepresentationBanner.
- No new fonts (the Inter swap was offered as optional and is not in scope).
- Verification is lint + `tsc --noEmit` + build + the Playwright smoke suite (`npm run test:e2e`,
  added in A-tests).

## After the build (tickets A and A-tests, 2026-12-25)
**Files actually changed**
- A: 13 changed and 2 new under `src/` (`buttonStyles.ts`, `contactPrefill.ts`).
- A-tests: `playwright.config.ts`, `e2e/` (fixtures plus 5 specs), `package.json`,
  `package-lock.json` and `.gitignore`, plus 1 `src/` fix (`ContactSection.tsx`, autoComplete).

**Cost:** `npm run metrics` belongs to the feature-factory harness and doesn't exist in this repo
(no factory run), so it is not measured.

**Issues caught in review**
- *Main-session Playwright QA (A):* all 8 ACs passed. One false alarm (blocks mid-fade) was ruled
  out.
- *Contract review A, round 1:* 0 defects. 1 contract-defect, "every new behaviour gets a test"
  with no test framework, which led to A-tests.
- *Phase 0 audit check (A-tests):* scored 84%, rejected. It found 2 critical errors that would have
  made bad tests:
  - typed text "survives" a reload (false);
  - a "sizes" console warning that never fires in production (a ghost test).
- *Test writer:* found a real app bug. Firefox form restoration mislabelled catalog requests;
  fixed in `428bd65`.
- *Contract review A-tests, round 1:* 2 defects and 1 contract-defect, all three tests that could
  never fail:
  - the stats check measured grid cells;
  - ids were used instead of region names;
  - "non-empty sizes" (Next defaults to `100vw`).

  All fixed in `1e75e4b`, and the F1 fix was proven red on the old layout with a CSS mutation
  check.
- *Contract review A-tests, round 2:* 0 defects. 1 scope note (the hero `sizes` check can't detect a
  removed prop).

**Was the path right?**
- *Ticket A:* yes. The light path fit, and both reviews were worth running.
- *A-tests:* not as first scoped. The full `e2e-pipeline` treatment (3 browsers, ~25 tests, a
  95%-scored audit) was disproportionate for a static marketing site. The operator scaled it to an
  8-test smoke suite mid-build, which was the right size; the e2e-pipeline skill is written for a
  much larger app and needs explicit scaling. The reviews still paid off: they caught 3 tests that
  could never fail and 1 real Firefox bug.
- *Next time:* propose the smoke-suite scope upfront for small sites.

## After the build (ticket B, 2026-12-26)
**Files actually changed:** 9 components under `src/components/`, plus `e2e/` (1 new spec with 2
tests; 1 constant updated).

**Issues caught in review**
- *Builder:* found 2 forced follow-ons itself, and the operator saw both in its report:
  - the service image `sizes` (cards removed);
  - the nav overflow at 768px once "Seminario" was added.

  Its first heading test missed a footer `h4`; its own mutation check caught that.
- *Main-session screenshot comparison:* 2 polish fixes, approved by the operator:
  - seminar gap `mb-16` → `mb-10`;
  - a forced "PRESENTACIO-NES" hyphenation left over from ticket A's `hyphens-auto`.
- *Contract review, round 1:* 0 defects. 1 scope note: the footer nav list duplicates the header
  `navLinks`. It predates B and is noted in the PR.

**Was the path right?** Yes. The light path at smoke-suite scale was proportionate: one builder,
one review round, and before/after screenshots for the operator.

## After the build (ticket C, 2026-12-26)
**Files actually changed:** 10 components plus `layout.tsx`, 4 e2e specs (1 new test), and the hero
photo, cropped and renamed.

**Issues caught along the way**
- *Operator, before building:* the company serves other countries too, not only Chile. The hero,
  About, footer and metadata copy was made geographically generic before any code was written.
- *Screenshot comparison:* the mobile hero's dark strip turned out to be letterbox bars baked into
  `hero_section.webp`. It was cropped to 1024×733 and renamed to `hero-industria.webp`, because
  Next's optimized-image cache kept serving the old file under the same URL.
- *Main session:* a staged `git mv` leaked into the docs commit. The unpushed commits were rebuilt
  cleanly before review.
- *Contract review, round 1:* 0 defects. 1 scope note: the mobile menu label "Chile" predates C and
  was left as a location tag.

**Was the path right?** Yes. Putting the copy table in the brief (current vs proposed, approved
word for word) let the operator correct the positioning before a single file changed.

## Follow-ups (2026-12-26)
Path: inline, with one plan approval and one review round. This is the first change under the new
project `CLAUDE.md` override.

**Changes**
- ESLint ignores Playwright output.
- Shared nav list in `src/lib/navigation.ts`.
- The header "Contacto" is white over the hero and red once scrolled, with 1 test shown red and
  then green.
- `npm audit fix`.
- Next.js 16.1.4 → 16.5.3, together with `eslint-config-next`, after the audit surfaced critical
  advisories in Next (including RCE in the image optimizer). `npm audit` now reports 0
  vulnerabilities.
- Project `CLAUDE.md` with facts, rules and a lighter flow for this site.

**Verification:** build is clean with no warnings; lint and tsc pass; the e2e suite gives 23 passed
and 1 skipped (the header test is desktop-only). Screenshots of the hero, the scrolled header and
the footer were checked after the upgrade.

**Noted, not fixed:** in the header logo, "Industriales" is dark on the red hero and low contrast.
