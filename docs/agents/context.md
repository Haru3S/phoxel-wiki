# Phoxel Wiki — Agent Context

## Project State

- December 3, 2026: owner accepted pre-development research and authorized v0.1.0 — Foundation.
- Current development version: **0.1.0 — Foundation, finalized**. Owner acceptance and finalization authorization recorded. Final validation passed; outstanding manual accessibility checks remain explicitly deferred pre-publication requirements, not passed. This is not a public release.
- Branch main, upstream origin/main. Pre-development checkpoint: `91d009ee14b670f2ba77220a680bfaffaa8ee5a8`. AGENTS.md, .gitignore and context are tracked; reports remain ignored. No pushes or remote changes.
- Implementation checkpoint: `ccabb85c51362b1cb3e8f1fa93114a376d294811` (`feat(wiki): establish v0.1.0 foundation`). Repository workflow/handoff documentation is preserved in a separate local docs commit; inspect `git log` for the current final hash.

## Established Decisions

- Independent static Astro + Starlight Wiki; patched Node 26 LTS, npm, one package-lock.json; Markdown/MDX; native navigation and Pagefind; American English.
- Playwright, axe-core and manual accessibility validation approved. WCAG 2.2 AA baseline plus AAA reading contrast: normal 7:1, large 4.5:1, in both themes. No formal conformance claim.
- Disable Astro CLI telemetry before initialization/development. Use system/local fonts, retain native themes, and limit styling to justified accessibility changes.
- Public content: src/content/docs/. Internal continuity: docs/agents/context.md. Local engineering reports: ignored docs/reports/. Neither internal content nor temporary validation fixtures may enter the final website/search index.
- Owner approved only a Wiki introduction and development status page. No broader hierarchy, branding, migration, policy drafting, version switchers, translations, production workflow, hosting qualification, or deployment.
- Local Conventional Commits are persistently authorized within approved work. Pushes are exclusively the owner's responsibility. Version increments/finalization, releases and deployment need separate owner authorization.
- Repository is public by owner decision. All tracked files/history are publicly accessible; never commit confidential material from other Phoxel projects, private infrastructure, credentials or administrative systems. Local engineering reports remain ignored. Public source is not website publication, product release or deployment authorization; visibility changes, pushes, releases and deployment remain owner-controlled. Phoxel is independently maintained, not an incorporated business.

## Current Implementation

- Static Astro 7.4.14 + Starlight 0.43.2; package version 0.1.0. One exact npm lockfile; docsLoader/docsSchema in src/content.config.ts. No adapter or community plugins.
- Approved public pages: introduction (root) and development status. Native sidebar/Pagefind, en-US root locale, native system fonts and light/dark themes. Empty local SVG favicon avoids unapproved branding.
- Expressive Code minimum syntax contrast set to 7. Minimal CSS uses native darker light-theme text accent and dark inline-code gray-6 background after measured failures (5.73:1 and 6.64:1 respectively). No finalized identity.
- Small src/components/Search.astro wrapper preserves native search and corrects visible/accessibility name spacing (`Search Ctrl K`). It depends on the native trigger/span/nested-kbd markup; review on Starlight upgrades.
- Astro/Playwright script wrappers opt out of Astro telemetry per process; browser binaries, npm cache and portable runtime stay under ignored .cache/. README describes setup and validation.
- Playwright/axe suite covers production pages/search/keyboard/reflow/network/storage/reading contrast. Temporary MDX/draft/search-exclusion fixtures live in tests/fixtures; the runner refuses overwrites, removes owned fixtures in finally, rebuilds and scans final output. Artifact allowlist must be intentionally expanded with future approved content/assets.
- AGENTS.md already contained the owner's detailed local-commit authorization; two older restrictions were reconciled with it for consistency. All other requirements preserved.
- Selected environment: portable Node 26.14.0 with bundled npm 11.21.3; official ZIP SHA-256 verified. Process-local PATH only; original system Node 26.7.0/npm 12.0.2 unchanged. Use .cmd launchers; no execution-policy/global-tooling changes.
- Development dependencies: @astrojs/check 0.9.12, TypeScript 6.0.3 (latest 7 was outside Check's peer range), @playwright/test 1.65.2, @axe-core/playwright 4.14.1. Chromium 159.0.8154.6/revision 1255 installed locally for validation.

## Known Limitations

- Direct browser-control and Windows computer-use services both returned unavailable native-pipe errors. Manual visual review of saved screenshots completed; direct manual interaction, real browser zoom and screen-reader testing were not performed. Chromium only; Firefox/WebKit and physical mobile devices untested. Automated checks are partial coverage; no formal WCAG conformance claim.
- GitHub Pages remains intended hosting, but hosting qualification, final URL/base and website visibility are deferred. Public repository visibility alone does not authorize website publication or establish publication readiness; GitHub documents visitor IP processing.
- Native build warns about absent optional i18n/custom 404 content and skips sitemap without site. Native English/404 work; no production URL is configured. Preserve/disclose warnings rather than invent hosting configuration.
- No other Phoxel repository inspected. MDX must be treated as trusted executable build input. Native Pagefind avoids an external search backend; that is not a zero-data-processing guarantee.

## Current Goals

- v0.1.0 finalization complete. Stop at this boundary; do not increment the version, begin v0.1.1, implement themes, push, tag, deploy or publish without the separately required authorization.

## Next Goals

- Proposed **v0.1.1 — Visual Foundation**: owner-selected Sandstone light appearance, Night dark appearance, shared Phoxel Neon Dusk accent system, Tangerine (`#FF7800`) signature accent, and solid colors without gradients. Retain WCAG 2.2 AA baseline, AAA reading contrast, and native Starlight customization wherever practical.
- This records the selected direction only. Detailed palette specifications and implementation authorization will be provided separately. Do not begin v0.1.1 or theme implementation.

## Pending Owner Decisions

- Technical foundation accepted. Direct manual accessibility, real browser zoom, assistive-technology, cross-browser and physical-device verification remain explicit pre-publication requirements. No formal WCAG conformance claim.
- Detailed v0.1.1 palette specifications and implementation authorization remain pending; future hierarchy/product applicability and migration sources are not established.
- Eventual hosting/account/website-visibility/URL choices remain deferred; repository visibility is already owner-decided as public.

## Validation State

- Finalization rerun: `npm.cmd run validate` passed on Node 26.14.0/npm 11.21.3: diagnostics, static builds, 30-file output inspection, six production tests and two fixture tests, zero skipped/flaky on the successful run. Fixtures removed and final output restored. Version/lockfile remain 0.1.0; no application/dependency changes. Initial interrupted attempt had a failed local navigation request; subsequent stale-port conflict resolved by terminating only its verified task-owned tree. Failures and successful log are preserved in the ignored report directory; checks were not weakened.

- Accepted pre-development phase: environment/Git inspection, 50 ignore probes, source research, reference/whitespace review. Its report is a historical record of that phase's authorization.
- Passed: clean npm ci (352 packages installed, 353 audited), unchanged lockfile SHA-256 `C622222CC71D42AB34947AEEF89AB03C7A34E3D32305C784601FE25D4A94A5D2`, npm audit zero vulnerabilities, final diagnostics zero errors/warnings/hints (12 files), valid dependency tree, static build, 30-file output scan.
- `npm run validate` passed: six production tests and two fixture tests, no skips/flaky results. Both themes: pages, links/assets/anchors, navigation, search/keyboard, axe, 320px reflow, 200% root-font resizing, reduced-motion setting, reading contrast and draft/search/internal exclusion. Fixtures removed; final output contains only two approved pages, native 404 and local assets/search.
- Minimum normal reading contrast: real pages 11.7098:1 light / 10.0583:1 dark; 60-sample fixtures 7.0219:1 light / 7.0099:1 dark. Axe reported no violations but flagged TOC overlap for review; direct rendered color/hit-target checks and screenshots showed no overlap, with TOC text >=7.0197:1 light / >=5.2696:1 dark (interface AA).
- Observed 33 local browser requests per theme through search, no failed/external requests, no cookies. Theme preference uses localStorage; sidebar state uses sessionStorage. This is a local observation, not a provider/privacy guarantee. Astro telemetry is process-disabled.
- Development server returned HTTP 200 with headings on both pages; production preview operated successfully. Task-owned servers stopped. No deployment/publication readiness claim.

## Relevant References

- AGENTS.md and README.md.
- docs/reports/pre-development-research.md (accepted historical research; ignored).
- Current detailed engineering record: docs/reports/v0.1.0-foundation.md (ignored); audit JSON and screenshots also local in docs/reports/. Browser result summaries: .cache/validation/.
- Official current references: https://starlight.astro.build/getting-started/ ; https://starlight.astro.build/reference/configuration/ ; https://docs.astro.build/en/install-and-setup/ ; https://astro.build/telemetry/ ; https://www.w3.org/TR/WCAG22/
