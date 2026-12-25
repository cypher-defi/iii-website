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
- No test framework in this repo: verification is lint + `tsc --noEmit` + build + Playwright
  visual QA.

## After the build
Files actually changed: · Cost (`npm run metrics -- iii-website`): ·
Issues caught in review: · Was the path right?
