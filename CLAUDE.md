@AGENTS.md
# CLAUDE.md — Connecting Solutions Website Rules

This is the marketing website for **Connecting Solutions LLC** — a Next.js 16 / React 19
app. See `"HANDOFF.md"` for the full project brief, positioning, and desired architecture.
Read `AGENTS.md` (forwarded above) for framework guidance before writing code — this is a
modified Next.js 16 and APIs may differ from training data.

## Always Do First
- **Invoke the `frontend-design` skill** before writing any frontend code, every session, no exceptions.

## Project Shape
- App Router under `src/` with the path alias `@/*`.
- Business copy lives in `src/lib/content.ts` — never hardcode marketing copy in components.
  The homepage composes sections; sections read from `content.ts`.
- Components are organized as:
  - `src/components/layout/` — navbar, footer
  - `src/components/sections/` — hero, featured-work, services, technologies, about, cta
  - `src/components/ui/` — shadcn components
- Prefer Server Components. Add `"use client"` only when interactivity requires it.

## Local Dev & Verification
- **Start the dev server with the browser tooling**, not raw shell: run `npm run dev`
  (Next.js serves at `http://localhost:3000`). Do not spawn a second instance if one is running.
- **Verify visually via the in-app Browser tools** (`mcp__Claude_Browser__*`): navigate to
  `http://localhost:3000`, take a screenshot, and read it back. Never screenshot a `file:///` URL.
- Check responsive behavior at mobile (375px) and desktop widths.
- Before considering work done, confirm `npm run build` and `npm run lint` are clean.
- Do at least two review passes on any new section: screenshot → note specific mismatches
  ("heading is 32px, should read closer to 28px"; "card gap 16px, should be 24px") → fix → re-screenshot.

## Git & Deployment Workflow
- **`main` is protected and auto-deploys to production** (`connecting-solutions.com`). Never commit
  or push directly to `main` — the push is rejected, and it would ship live with no review.
- **Every change goes through a branch + PR.** Branch off `main`
  (`git checkout -b <type>/<short-name>`, e.g. `feat/…`, `fix/…`, `docs/…`), commit there, push the
  branch, and open a PR. Keep branch names short (≤ ~30 chars) so the Vercel preview alias stays
  under the 63-char DNS limit.
- **CI runs on the PR** (`.github/workflows/ci.yml`: lint → production build → Playwright smoke +
  axe a11y). It must be green before merge.
- **Vercel builds a preview deploy** for the branch. Preview protection is off, so the URL is
  publicly shareable: `https://connecting-solutions-git-<branch-slug>-<team>.vercel.app`. Review the
  change there before merging — use the `vercel-url` skill (or ask for "the preview url") to derive
  and verify it.
- **Merging the PR into `main` is what deploys to production.** Do not merge on a red CI run.
- `gh` isn't installed and the GitHub connector isn't authorized, so hand the user the compare URL
  (`https://github.com/blair-keck/connecting-solutions/compare/<branch>?expand=1`) to open the PR.

## Reference Images
- If a reference image is provided: match layout, spacing, typography, and color exactly.
  Swap in placeholder content only where real content isn't available. Do not "improve" or add to it.
- If no reference: design from scratch with high craft, following the design direction below.

## Design Direction
- Target quality bar: **Vercel, Linear, Stripe, Raycast.** Clean, premium, minimal, fast, accessible.
- Typography and whitespace carry the design. Strong type hierarchy, generous negative space.
- **Avoid:** giant gradients, glassmorphism, busy backgrounds, excessive animation, generic
  freelancer aesthetics, and "AI hype." Messaging emphasizes business outcomes, not selling AI.
- Use shadcn (base-nova style, `@base-ui/react` primitives — not Radix) before hand-rolling UI.
  Add components through the shadcn registry so primitives stay consistent.

## Brand Assets
- The brand mark is the **Confluence** CS monogram — an open C whose gap is resolved by a nested S.
  It ships as `LogoMark` (`src/components/icons/logo.tsx`) with the path geometry in `src/lib/brand.ts`;
  standalone files (marks, lockups, app icons, PNGs) live in `brand_assets/`. The wordmark is Geist.
- Check `brand_assets/` before designing. Use the real assets there — do not invent brand colors or
  use placeholders where a real asset is available.

## Anti-Generic Guardrails
- **Colors:** Use the project's design tokens — the slate neutral ramp in `globals.css` plus the
  `--brand` accent, **Deep Indigo `#4338CA`** (light) / `#818CF8` (dark). Don't introduce ad-hoc
  colors outside these tokens.
- **Typography:** Headings use `font-heading` (Bricolage Grotesque); body uses `font-sans` (Geist).
  Tight tracking on large headings; generous line-height on body. Never one font for both.
- **Shadows:** Prefer subtle, layered, low-opacity shadows over flat `shadow-md`. Restraint over drama.
- **Animations:** Only animate `transform` and `opacity`. Never `transition-all`. Keep motion minimal
  and purposeful — no unnecessary animation (per the brief).
- **Interactive states:** Every clickable element needs hover, focus-visible, and active states.
- **Spacing:** Use intentional, consistent spacing — not random Tailwind steps.
- **Depth:** Layer surfaces (base → elevated) rather than sitting everything on one plane.

## Development Principles
- Strict TypeScript. No `any`. Keep components focused and reusable; composition over abstraction.
- Tailwind utilities first. Maintain accessibility (landmarks, contrast, keyboard, reduced-motion).
- Work incrementally with small, clean commits.

## Hard Rules
- Never commit or push directly to `main` — always branch + PR (`main` is protected and auto-deploys to production).
- Do not add sections, features, or content not in the brief or a provided reference.
- Do not "improve" a reference design — match it.
- Do not stop after one screenshot pass.
- Do not use `transition-all`.
- Use the `--brand` token (Deep Indigo `#4338CA`) for the accent; don't introduce other ad-hoc accent colors.
