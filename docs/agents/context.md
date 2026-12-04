# Phoxel Wiki - Agent Context

## Project State

- December 3, 2026: **0.1.1 - Visual Foundation accepted and finalized by the owner**. Owner explicitly authorized this cycle after accepting/finalizing v0.1.0 at 1348cde62393ac4ab7545b679556405d9f0a479c. No public release or publication authorization.
- Branch main, upstream origin/main. Intake was clean at 30499a5 (public repository policy). Local Conventional Commits preserve this work; inspect git log for current hashes. No push, tag, deployment, release or remote setting change.
- Reports/screenshots remain ignored under docs/reports/; this context and docs/design/theme.md are tracked and excluded from generated website/search output.

## Established Decisions

- Independent static Astro + Starlight Wiki; patched Node 26 LTS, npm, one package-lock.json, Markdown/MDX, native navigation/Pagefind and American English.
- Public repository by owner decision: all tracked files/history are public information. Never commit other projects' confidential information, private infrastructure, credentials or administrative systems. Public source does not constitute website publication or deployment authorization. Visibility changes, pushes, releases and deployment remain owner-controlled. Phoxel is independently maintained, not incorporated.
- WCAG 2.2 AA baseline plus AAA reading contrast: normal 7:1 / WCAG large 4.5:1 in both appearances; interface text 4.5:1 / large 3:1 and applicable essential non-text 3:1. No formal conformance claim. Manual and assistive-technology verification remain required before publication.
- Approved Sandstone light and Night dark appearances share immutable Neon Dusk source colors and exact Tangerine #FF7800 signature. Solid colors, native Starlight customization, existing system typography. See visual specification for source/semantic palettes, derived functional roles and placement limits.
- Owner-approved public content remains only introduction and development status. No product migration, policy drafting, major layout redesign, fonts/final artwork, production workflow or hosting configuration in this cycle.
- Local Conventional Commits are persistently authorized within approved work. Version changes/finalization, future cycles and publication require separate owner authorization. Upcoming goals are planning information only.

## Current Implementation

- Astro 7.4.14 + Starlight 0.43.2; package/lock metadata 0.1.1. Dependencies unchanged this cycle. Native docsLoader/docsSchema, en-US root locale, sidebar, Pagefind and default 404; no adapter/community plugin. Empty local SVG favicon avoids invented artwork.
- tokens.css separates 40 original accent colors/seven studio neutrals and appearance semantics; theme.css maps native Starlight variables and scoped search/code/callout treatments; accessibility.css supplies semantic focus/selection/link states. Header-only Tangerine stripe; no gradients or layout replacement.
- Derived Sandstone reading accent #6B2B00 replaces starting #843600 for reading contrast across surfaces; #843600 retained for controls. Night roles retain supplied values. Elevated reading needs primary text where secondary/accent combinations fall below 7:1; consult specification before new placements.
- Native Expressive Code theme data and styleOverrides; syntax contrast target 9 for highlighted-surface headroom, solid code tabs/markers. Callouts retain text/icons beyond color. Current typography remains system fonts. Inter and Adwaita Mono are selected for future local integration; no fonts installed. No fox emblem is planned or permitted.
- Small src/components/Search.astro wrapper still preserves native search and fixes visible/accessibility name spacing (Search Ctrl K). Review its trigger/span/nested-kbd dependency on Starlight upgrades.
- Script wrappers disable Astro telemetry per process before execution. Runtime/browser/cache artifacts stay ignored. Portable Node 26.14.0/npm 11.21.3 via process-local PATH; original global Node/npm unchanged. Use .cmd launchers, no execution-policy changes.
- Tooling: @astrojs/check 0.9.12, TypeScript 6.0.3, @playwright/test 1.65.2, @axe-core/playwright 4.14.1; local Chromium 159.0.8154.6/revision 1255.
- Validation runner owns temporary MDX/draft/search-exclusion/report-sentinel fixtures, refuses overwrites, cleans in finally and rebuilds/scans final output. Output allowlist must be intentionally expanded only with approved content/assets.

## Known Limitations

- Browser-control service still unavailable (native-pipe os error 2); prior Windows computer-use service also unavailable. Saved screenshots inspected, but direct manual interaction/accessibility, real browser zoom, screen readers (NVDA/VoiceOver), Firefox/WebKit and physical-device testing remain unperformed pre-publication requirements. Automated root-font resize is not real browser zoom.
- Axe reports zero violations but leaves table-of-contents contrast nodes incomplete because it cannot determine overlapping backgrounds. Supplemental rendered text checks and screenshots pass; retain direct manual follow-up. Automated coverage and screenshots do not establish formal WCAG conformance.
- Existing optional i18n/custom-404 warnings and skipped sitemap without site remain. Native English/404 work. Hosting qualification, final URL/base, website visibility, HTTPS and deployment remain deferred; no production URL invented.
- Limited tracked-file/local-history exposure review found no unintended sensitive material or credential-pattern candidates (six commits, 34 unique blobs). This is not a comprehensive secret-detection or security guarantee. No history changes or other Phoxel repository access.
- MDX is trusted executable build input. Local Pagefind avoids external search infrastructure; local request observations are not hosting-provider privacy guarantees.

## Current Goals

- v0.1.1 finalization complete; owner acceptance recorded. Stop. Do not increment versions, begin v0.1.2, install fonts/plugins, push, tag, deploy or publish.

## Next Goals

Owner roadmap only; no implementation authorization:

- **v0.1.2 - Interface Foundation:** locally hosted Inter and Adwaita Mono integration/license verification; interface layout/hierarchy, header/sidebar and responsive refinement, native documentation component presentation; preliminary plugin/Markdown extension research.
- **v0.1.3 - Documentation Architecture & Hosting:** modular spaces, straightforward future-project registration, independent navigation, shared tags, global search with potential space/tag filtering; distinct semantic admonitions (note violet, tip green, caution amber, danger coral/red; exact colors require contrast validation). GitHub Actions automatic validation and manually initiated deployment, Pages configuration, owner-authorized hosted development qualification. Hosted development is not official launch.
- **v0.1.4 - Documentation Capabilities:** approved Markdown extensions/Starlight plugins, shared reusable components, extended authoring/discovery.
- Future: documentation writing/migration, remaining publication verification, owner-approved official launch. Standalone Brand Identity cycle removed. No fox emblem. Fonts selected, integration deferred.
- Future spaces inherit the complete shared toolbox; primarily content/configuration registration, no unnecessary per-space toggles/internal plugin system. Native maintainable configuration preferred. Tags are platform-wide discovery. PSS stays outside this Wiki with its own GitHub Wiki; do not migrate/duplicate it.

## Pending Owner Decisions

- Separate authorization for v0.1.2 and each future scope. Font licenses/integration remain unverified; nothing installed.
- Manual accessibility/real browser zoom/assistive-technology/cross-browser/physical-device checks remain explicit pre-publication requirements, unperformed, not waived by acceptance.
- Exact future admonition colors, hosting/account/URL choices and eventual official launch remain deferred. Public repository visibility already decided.

## Validation State

- Finalization rerun npm.cmd run validate exited 0 on Node 26.14.0/npm 11.21.3: diagnostics zero errors/warnings/hints (12 files), production builds, 30-file output inspection, seven production tests and two fixture tests; no skipped/unexpected/flaky results. Owned fixtures removed and approved artifact restored. No assertions/thresholds/exclusion rules weakened.
- Both appearances: pages/links/assets/anchors, native navigation/search/Search wrapper, keyboard/focus, theme switching/persistence, exact signature, solid visible backgrounds, 320px reflow, 200% root-font resize, reduced-motion setting, axe and rendered reading/interface contrast. Fixture code tokens/highlighted lines/titles, callouts, inline code, tables, links hover/focus and draft/search/internal exclusion passed.
- Minimum normal reading: actual pages 9.3946:1 Sandstone / 9.8324:1 Night; 48-sample reading fixtures 8.2472:1 / 7.8586:1. Large reading minima 13.6894:1 / 16.6251:1. Search interface normal minima 7.9076:1 / 10.9456:1, with hover/focus checks also passing.
- 34 local requests per appearance through search, no failed/external requests, no cookies. Observed storage remains theme localStorage and sidebar sessionStorage only. No new visitor service or dependency.
- Version consistency and npm ls --depth=0 passed; dependency declarations/tree match and lockfile differs only in version metadata. Git whitespace review passed. Reports/screenshots/cache remain ignored. Preview ports no longer listening after validation.

Fixture reconciliation: unchanged fixture and reading-mode filters/thresholds; code rendering combines adjacent equal-style tokens (22 old nonblank code text nodes -> 10 new), accounting for all 12 fewer samples. Other 38 reading nodes remain: 60 = 38 + 22; 48 = 38 + 10. Non-whitespace code text matches; no intended reading category lost. Local AST comparison evidence in the ignored report directory.

## Relevant References

- AGENTS.md, README.md and docs/design/theme.md (tracked maintenance specification).
- docs/reports/v0.1.1-visual-foundation.md (ignored engineering record), v0.1.1-finalization-validation.log and v0.1.1-*.png screenshots; browser JSON summaries in .cache/validation/.
- docs/reports/v0.1.0-foundation.md and pre-development-research.md are historical local records, not prerequisites for understanding current implementation.
- Official references accessed December 3, 2026: https://starlight.astro.build/guides/css-and-tailwind/ ; https://expressive-code.com/reference/style-overrides/ ; https://www.w3.org/TR/WCAG22/
