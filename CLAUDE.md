# iii-website

Marketing site for Inversiones Industriales Ibarra (iii.cl). Spanish only, all copy
hard-coded in components. Serves Chile and other countries — keep copy geographically generic.

## Stack and commands
- Next.js 16 App Router, React 19, Tailwind v4 (tokens in src/app/globals.css), TypeScript
- `npm run dev` · `npm run build` · `npm run lint` · `npx tsc --noEmit`
- `npm run test:e2e` — Playwright smoke suite (Chromium + mobile Chrome) against a production
  build on port 3210; Web3Forms is always stubbed
- Deploys: Vercel, from `main`. Merge PRs with merge commits.

## Rules
- Never remove a partner or logo from RepresentationBanner.tsx (17 today).
- Two corner radii only: `rounded-full` (actions) and `rounded-xl` (containers).
- Hover effects only on links, buttons and partner tiles.
- Buttons use buttonStyles.ts (`primaryButtonClass`, `inverseButtonClass`); nav links come
  from src/lib/navigation.ts.
- Contact pre-fill (contactPrefill.ts) uses service titles verbatim — don't rename them
  without updating it.
- Logos must be transparent PNG/SVG; they render as white silhouettes.

## Factory flow override (small static site)
- Default path: inline or light path. Full chain only for new subsystems or anything
  touching auth, money or the form backend.
- Tests: proportionate smoke tests for behaviour that can break silently (form, consent,
  visibility). Playwright screenshot checks count as verification for pure styling and copy.
- One brief approval, one contract-review round; screenshots of visual changes go on a
  before/after page for the operator.
