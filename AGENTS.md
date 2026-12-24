# AGENTS.md

Guidance for AI coding agents working in this repository. This file applies to
the whole repository unless a more specific nested `AGENTS.md` overrides it.

## Start Here

Before making changes, read the documents relevant to the task:

- `README.md` for the public project overview.
- `docs/CONVENTIONS.md` for durable implementation lessons established through
  accepted product feedback and code review.
- `docs/superpowers/specs/2026-08-04-vulnbench-website-design.md` for the
  approved product, content, visual, architecture, accessibility, and delivery
  requirements.
- `docs/superpowers/specs/2026-08-05-snyk-2026-brand-theme-design.md` for the
  approved build-selected Snyk 2026 visual system.
- `docs/superpowers/specs/2026-08-06-snyk-light-defaults-design.md` for the
  approved Snyk 2026 and Light default-resolution contract.
- `docs/superpowers/specs/2026-08-04-js-1.0-source-import-design.md` before
  changing anything related to the vendored JS 1.0 source.
- `docs/superpowers/plans/2026-08-05-foundation-homepage.md` for the initial
  implementation plan and file boundaries.
- `docs/superpowers/plans/2026-08-05-phase-1-evidence-completion.md` for the
  scorecard, published evidence, and release-narrative completion plan.
- `docs/superpowers/plans/2026-08-05-core-explorer.md` for Phase 2 explorer
  state, filtering, comparison, view, and export requirements.
- `docs/superpowers/specs/2026-08-05-explorer-three-column-layout-design.md`
  and `docs/superpowers/plans/2026-08-05-explorer-three-column-layout.md` for
  the approved wide-screen explorer layout and responsive behavior.
- `docs/superpowers/plans/2026-08-05-evidence-depth.md` for Phase 3 normalized
  findings, project detail, share-card, and correction-history requirements.
- `docs/superpowers/plans/2026-08-05-release-system-validation.md` for Phase 4
  internal fixtures, metric compatibility, and public-release isolation.
- `docs/superpowers/plans/2026-08-05-snyk-2026-brand-theme.md` for the
  build-selected Snyk 2026 implementation and verification boundaries.
- `snyk-vulnbench-js-1.0/UPSTREAM-PROVENANCE.md` for the imported research
  source revision and immutability policy.

Treat the approved design specs as the source of truth. Keep implementation and
documentation aligned with them.

## Project Context

This repository is the canonical static website for the Snyk VulnBench
benchmark initiative. The current public release is Snyk VulnBench 2.0, an
attacker-reachable recall study against an independent curated reference set.
The superseded Snyk VulnBench JS 1.0 release studies repeatability and
agreement with a deterministic Snyk Code reference set; its pages and data stay
unchanged apart from the status label.

The implemented foundation includes:

- A statically generated Astro site and release routes.
- Strict TypeScript release contracts validated with Zod.
- React islands only where client-side interaction is needed.
- Accessible narrative pages and a lightweight recurrence visualization.
- Immutable JS 1.0 source downloads generated from the vendored snapshot.
- Vitest, Playwright, Axe, source-integrity, build, and JavaScript-budget tests.

## Repository Map

- `src/pages/` — Astro routes and static download endpoints.
- `src/layouts/` — shared document shell, metadata, and structured data.
- `src/components/site/` — global navigation, footer, wordmark, and page shell.
- `src/components/home/` — homepage narrative sections.
- `src/components/charts/` — typed interactive analytical components.
- `src/components/explorer/` — Phase 2 URL state, selectors, controls,
  comparison, exports, and guided explorer views.
- `src/components/release-2.0/` — 2.0 paper figures, exact-value tables,
  disclosure, and release sections.
- `src/data/explorer/` — validated browser-safe explorer dataset.
- `src/data/evidence/` — normalized finding signatures, fixture references,
  and licensed project source context.
- `src/data/releases/` — release schema, manifests, selectors, and contract
  tests.
- `src/data/releases/content/2.0/` — imported 2.0 copy, tables, and figure
  metadata; regenerate with `scripts/import-vulnbench-2.0.mjs`, never edit by
  hand (see `docs/CONVENTIONS.md`).
- `src/data/releases/fixtures/` — non-public release-system validation
  fixtures; never expose these through public registries or routes.
- `src/styles/` — global design tokens and shared styles.
- `public/` — static crawl, favicon, and social assets.
- `public/decks/` — self-contained interactive decks embedded in pages; see
  each deck's `PROVENANCE.md`.
- `scripts/` — source-integrity and build-budget checks.
- `tests/e2e/` — route, accessibility, metadata, responsive, and no-JavaScript
  browser tests.
- `snyk-vulnbench-js-1.0/` — immutable upstream research snapshot; not
  application source.

## Architecture and Invariants

- The deployed product is fully static. Do not add a runtime API, database,
  accounts, server sessions, or required analytics.
- Astro owns routing, layouts, metadata, and narrative rendering.
- Use React only for stateful analytical islands; narrative content must remain
  useful when JavaScript fails.
- Keep TypeScript strict and validate release metadata and published evidence
  at build/test time.
- Release-specific behavior belongs behind typed release manifests rather than
  hard-coded global assumptions.
- Preserve stable release URLs and dataset versions.
- Keep narrative-page JavaScript below the 200 KB compressed budget.
- Meet WCAG 2.2 AA. Charts require exact keyboard-accessible values and an
  equivalent table.

## Scientific and Editorial Guardrails

- Describe JS 1.0 as a repeatability and Snyk-reference agreement study, not a
  universal vulnerability-detection benchmark.
- Use “Snyk-reference F1,” “reference agreement,” “reference-matched finding,”
  “unmatched finding,” and “deterministic reference reproduction.”
- Do not shorten reference agreement to “accuracy.”
- Do not call unmatched findings false positives or reference-matched findings
  true positives without independent adjudication.
- Keep metric definitions, units, denominators, dataset versions, provenance,
  and material caveats adjacent to results.
- Never imply that Snyk Code's 100% reference reproduction is universal
  accuracy or force comparisons between incompatible release protocols.

## Vendored Research Source

`snyk-vulnbench-js-1.0/` reproduces upstream commit
`7c944ea438a31ea4cbd6803f1bb9560d01f932e5` and tree
`e1490c821be5be869b91e482eb037e3f2672f432`.

- Do not edit, format, fix, or regenerate upstream files in this directory.
- Local provenance files are the only additions to the upstream snapshot.
- Run the source-integrity test after touching import or data plumbing.
- The fixture applications are intentionally vulnerable benchmark evidence.
  Never run them as services, “fix” their vulnerabilities, or treat their Snyk
  findings as defects in the website.
- Scope first-party security reviews to the website source and scripts, while
  documenting expected findings from the benchmark fixtures separately.

## Development Environment

Run development commands directly from the repository root:

```sh
npm install
npm run dev
npm run verify
```

The development server listens on port `4321`.

## Cursor Cloud specific instructions

- Node.js 24 is required (`package.json` `engines` is `>=24 <25`). Cloud Agent install pins Node.js 24.22.2 under `/usr/local` and links `node`, `npm`, and `npx` into `/usr/local/cargo/bin` so they precede the image Node 22 on `PATH`.
- Dependencies come from `npm ci`. Playwright Chromium and its system libraries are installed with `npx playwright install --with-deps chromium` because `npm run test:e2e` and `npm run verify` launch a browser.
- `npm run dev` listens on port 4321 and is started on boot. Leave ports 4322 and 4323 free: Playwright uses 4322 for the Snyk 2026 suite and 4323 for the Classic suite.
- Astro 7 allows one dev server per checkout. The boot server holds that lock, so `npm run test:e2e`, `npm run test:e2e:snyk-2026`, and `npm run verify` fail until you stop it with `npx astro dev stop`. Start the site again afterwards with `npm run dev`.
- `npm run check`, `npm run test:unit`, and `npm run build` are the day-to-day checks. `npm run verify` runs the full Classic and Snyk 2026 gates, including browser tests.
- Do not start the applications under `snyk-vulnbench-js-1.0/fixtures/`. They are intentionally vulnerable benchmark evidence.

## Testing and Verification

- `npm run check` — Astro and TypeScript diagnostics.
- `npm run test:unit` — release contracts, chart behavior, and source integrity.
- `npm run build` — static generation, routes, downloads, sitemap, and assets.
- `npm run check:budget` — compressed homepage JavaScript budget.
- `npm run test:e2e` — desktop/mobile routes, accessibility, metadata, and
  no-JavaScript behavior.
- `npm run verify:classic` — complete Classic build and browser verification.
- `npm run verify:snyk-2026` — complete branded build, audit, and browser
  verification.
- `npm run check:brand` — mechanical Snyk 2026 palette, type, asset, and CSS
  audit after a branded build.
- `npm run verify` — required full local gate; its standard build uses the
  Snyk 2026 default and it also runs the deterministic Classic override gate.

Add a failing test before implementing behavior changes, then run the focused
test and the proportional full verification suite.

## Design and color defaults

- Snyk 2026 is the default design theme; explicit
  `VULNBENCH_DESIGN_THEME=classic` remains the Classic override.
- Light is the default color mode regardless of system preference; only saved
  Light or Dark choices override it. No-JavaScript output is also Light.
- Use `npm run build` and `npm run verify` for the default Snyk workflow.
  `npm run verify:classic` remains the deterministic dedicated Classic gate;
  `npm run verify:snyk-2026` is the dedicated branded gate and includes the
  brand audit.

## Implementation Conventions

- Prefer focused components and typed data modules over large page files.
- Use semantic HTML first; add ARIA only when native semantics are insufficient.
- Reuse tokens in `src/styles/tokens.css` instead of introducing arbitrary
  colors or spacing.
- The warm-neutral and no-gradient editorial rules apply to Classic only.
  Follow its approved editorial research aesthetic: warm-neutral surfaces, deep
  ink, deliberate Snyk purple, no gradients, glass effects, decorative shadows,
  hacker imagery, or gratuitous motion.
- `data-design-theme="snyk-2026"` is governed by the Snyk 2026 brand design
  specification. Shared components consume semantic tokens rather than
  environment variables, and the Snyk specification controls the branded
  palette, typography, assets, and visual rules.
- Preserve URL, chart/table, keyboard, and no-JavaScript behavior when changing
  interactive evidence.
- Add dependencies through npm in the container, keep `package-lock.json` in
  sync, and run dependency/security checks for new packages.

## Documentation

- Keep documentation in sync when changing behavior, public interfaces,
  workflows, architecture, configuration, or scientific assumptions.
- Put durable project details in `docs/`; keep the root README focused on public
  project discovery.
- When accepted feedback establishes a reusable implementation principle,
  capture its essence and verification guidance in `docs/CONVENTIONS.md`.
- Prefer linking to the source of truth over duplicating long requirements.

## Git and Review

- Do not modify Git configuration.
- Do not commit, push, amend, force-push, or create a pull request unless the
  user explicitly requests it.
- Preserve unrelated user changes and generated-file ignore rules.
- Before handoff, report verification evidence and any expected security or
  license findings separately from actionable defects.
