# Phoxel Wiki - Agent Context

## Project State

- December 3, 2026: **0.1.2 - Interface Foundation accepted and finalized by the owner**. Owner authorized this cycle from finalized v0.1.1 boundary 2490f1fc691861990b40cfda06c9e3a854f4a3a3. No publication authorization.
- Branch main, upstream origin/main; finalization intake clean at fdc619de1aece587ae767bef62ff2926ed783a5a, three commits ahead of local upstream. Preserve owner changes. No push, tag, deployment or remote change.
- Reports/screenshots remain ignored under docs/reports/; this context and docs/design/theme.md are tracked and excluded from generated website/search output.

## Established Decisions

- Independent static Astro + Starlight Wiki; patched Node 26 LTS, npm, one package-lock.json, Markdown/MDX, native navigation/Pagefind and American English.
- Public repository by owner decision: all tracked files/history are public information. Never commit other projects' confidential information, private infrastructure, credentials or administrative systems. Public source does not constitute website publication or deployment authorization. Visibility changes, pushes, releases and deployment remain owner-controlled. Phoxel is independently maintained, not incorporated.
- WCAG 2.2 AA baseline plus AAA reading contrast: normal 7:1 / WCAG large 4.5:1 in both appearances; interface text 4.5:1 / large 3:1 and applicable essential non-text 3:1. No formal conformance claim. Manual and assistive-technology verification remain required before publication.
- Approved Sandstone light and Night dark appearances share immutable Neon Dusk source colors and exact Tangerine #FF7800 signature. Solid colors, native Starlight customization, locally hosted Inter/Adwaita Mono typography. See visual specification for source/semantic palettes, derived functional roles and placement limits.
- Owner-approved public content remains only introduction and development status. No product migration, policy drafting, major layout redesign, final artwork, production workflow or hosting configuration in this cycle.
- Local Conventional Commits are persistently authorized within approved work. Version changes/finalization, future cycles and publication require separate owner authorization. Upcoming goals are planning information only.

## Current Implementation

- Astro 7.4.14 + Starlight 0.43.2; package/lock metadata 0.1.2. Dependencies unchanged this cycle. Native docsLoader/docsSchema, en-US root locale, sidebar, Pagefind and default 404; no adapter/community plugin. Empty local SVG favicon avoids invented artwork.
- tokens.css separates 40 original accent colors/seven studio neutrals and appearance semantics; theme.css maps native Starlight variables and scoped search/code/callout treatments; accessibility.css supplies semantic focus/selection/link states. Header-only Tangerine stripe; no gradients or layout replacement.
- Derived Sandstone reading accent #6B2B00 replaces starting #843600 for reading contrast across surfaces; #843600 retained for controls. Night roles retain supplied values. Elevated reading needs primary text where secondary/accent combinations fall below 7:1; consult specification before new placements.
- Native Expressive Code theme data and styleOverrides; syntax contrast target 9 for highlighted-surface headroom, solid code tabs/markers. Callouts retain text/icons beyond color. Inter 4.1 variable WOFF2 normal/italic 100-900 and Adwaita Mono 51.0 TTF 400/700 normal/italic locally hosted in public/fonts with OFL-1.1 notices. Native fallback stacks preserved; no dependencies added. No fox emblem is planned or permitted. interface.css maps native font/layout variables: 3.75/4.25rem header, 17.5rem sidebar, 44rem reading max, 1.8 body line height, 700 h1, consistent control/table/radius spacing. Palette and 9:1 syntax target unchanged.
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

- v0.1.2 owner acceptance and finalization complete; stop. No version increment, dependency installation, font conversion/subsetting, v0.1.3 implementation, push, tag, deployment or publication.

## Next Goals

Owner roadmap only; no implementation authorization:

- **v0.1.3 - Documentation Architecture & Hosting:** modular spaces, straightforward future-project registration, independent navigation, shared tags, global search with potential space/tag filtering; distinct semantic admonitions (note violet, tip green, caution amber, danger coral/red; exact colors require contrast validation). GitHub Actions automatic validation and manually initiated deployment, Pages configuration, owner-authorized hosted development qualification. Hosted development is not official launch.
- **v0.1.4 - Documentation Capabilities:** approved Markdown extensions/Starlight plugins, shared reusable components, extended authoring/discovery.
- Future: documentation writing/migration, remaining publication verification, owner-approved official launch. Standalone Brand Identity cycle removed. No fox emblem. Fonts now integrated in v0.1.2; final artwork remains deferred.
- Future spaces inherit the complete shared toolbox; primarily content/configuration registration, no unnecessary per-space toggles/internal plugin system. Native maintainable configuration preferred. Tags are platform-wide discovery. PSS stays outside this Wiki with its own GitHub Wiki; do not migrate/duplicate it.

## Pending Owner Decisions

- Separate owner authorization for future cycles/plugins and pre-adoption qualification. v0.1.2 is accepted/finalized.
- Manual accessibility/real browser zoom/assistive-technology/cross-browser/physical-device checks remain explicit pre-publication requirements, unperformed, not waived by acceptance.
- Exact future admonition colors, hosting/account/URL choices and eventual official launch remain deferred. Public repository visibility already decided.

## Validation State

- Finalization rerun of unchanged v0.1.2 npm.cmd run validate exited 0 on Node 26.14.0/npm 11.21.3: 13 diagnostic files, zero errors/warnings/hints, production builds, 38-file output scan, seven production tests (58.8s) and two fixture tests, zero skipped/unexpected/flaky. All owned fixtures removed; final output two approved pages, native 404, existing assets/search and eight exact font/license additions. No thresholds weakened.
- Actual custom font glyph use verified via Chromium CDP, all normal/italic 400/700 faces loaded; body >=16px/400/line ratio >=1.65, h1 >=700, interface/table/caption/search font checks. First computed run caught inherited 600-weight h1; explicit 700 implemented and verified. Fixture screenshot capture order corrected after code close-up scroll affected full-page capture; final screenshots inspected.
- Existing both-theme page/navigation/search, keyboard/focus, switching/persistence, solid colors/signature, 320px reflow, 200% root-font resize, reduced motion, axe, reading/interface contrast, draft/search/internal exclusions passed. Normal reading minima remain 9.3946/9.8324:1 real pages, 8.2472/7.8586:1 fixtures (Sandstone/Night); fixture sample count 48 each. Prior 60-to-48 difference is code token grouping, not lost content/threshold coverage.
- Observed search: 38 local requests per appearance, no failed/external requests or cookies; only theme localStorage/sidebar sessionStorage. No new visitor services. Diagnostics, dependency tree/version consistency and Git whitespace passed; lock unchanged except 0.1.2 metadata. Palette unchanged. Reports/screenshots/cache remain ignored.
- Limitations above still apply: screenshot/automated coverage is not direct manual/zoom/AT/cross-browser/device validation, TOC axe incomplete items not waived. No formal WCAG conformance.

## Relevant References

- AGENTS.md, README.md and docs/design/theme.md (tracked maintenance specification).
- docs/reports/v0.1.2-interface-foundation.md and v0.1.2-plugin-research.md (ignored records), v0.1.2-finalization-validation.log and v0.1.2-*.png screenshots; browser JSON summaries in .cache/validation/.
- docs/reports/v0.1.0-foundation.md and pre-development-research.md are historical local records, not prerequisites for understanding current implementation.
- Official references accessed December 3, 2026: https://starlight.astro.build/guides/css-and-tailwind/ ; https://expressive-code.com/reference/style-overrides/ ; https://www.w3.org/TR/WCAG22/

## v0.1.2 research and continuity

- Preliminary recommendations: starlight-sidebar-topics and starlight-links-validator for v0.1.3; starlight-tags conditional on shared tag/schema/route and Pagefind integration. Native sidebar/autogeneration/schema/static tag routes are alternatives. Global search stays global; Pagefind supports filter metadata, but frontmatter/tag pages alone do not implement filters. No architecture implemented.
- Conditional v0.1.4 authoring shortlist: native components first, kbd, image zoom for actual images, GitHub alerts for real migrations, remark-math/rehype-katex, build-time Mermaid, matched Expressive Code extensions. Defer changelogs/versioning/raw-text/llms exports; page-actions defaults unsuitable for current privacy/interface scope; fullview deferred. Exact starlight-copy-button returned registry 404, native code copy already exists. No candidate installed.
- Peer ranges match installed framework for main shortlist; metadata alone does not establish runtime compatibility/privacy/accessibility. Combined plugin/source-license audits remain pre-adoption requirements. Release dates/registry READMEs reviewed; web/GitHub API initially unavailable, direct PowerShell upstream/registry sources worked. Local report details each candidate; no custom plugin system or per-space feature switches.
- Font provenance/licenses/asset hashes and layout maintenance now in tracked docs/design/theme.md; unmodified GNOME archive SHA-256 verified. TTF transfer cost (about 1.42 MB normal Mono; 5.8 MB all styles) is a known tradeoff, loaded on demand; no conversion toolchain added. Future subset/conversion must preserve needed coverage and notices. Root-relative font URLs require future hosting/base qualification.
- Reports: docs/reports/v0.1.2-interface-foundation.md and v0.1.2-plugin-research.md (ignored). Screenshots v0.1.2-*.png and logs also ignored. Direct manual service again failed native-pipe os error 2; all established manual/real zoom/AT/cross-browser/device requirements remain unperformed. No formal WCAG conformance.

### Resumable v0.1.3 shortlist (research snapshot December 3, 2026)

These are exact evaluated versions, not installations or adoption authorization:

| Candidate | Version | Upstream / primary research reference |
| --- | --- | --- |
| starlight-sidebar-topics | 0.9.0 | https://github.com/HiDeoo/starlight-sidebar-topics ; https://starlight-sidebar-topics.netlify.app/docs/getting-started/ ; https://registry.npmjs.org/starlight-sidebar-topics/0.9.0 |
| starlight-links-validator | 0.27.1 | https://github.com/HiDeoo/starlight-links-validator ; https://registry.npmjs.org/starlight-links-validator/0.27.1 |
| starlight-tags | 2.0.1 | https://github.com/frostybee/starlight-tags ; https://frostybee.github.io/starlight-tags/ ; https://registry.npmjs.org/starlight-tags/2.0.1 |
| Native Pagefind filter capability | Pagefind / default-ui 1.6.0 in accepted lockfile | https://pagefind.app/docs/filtering/ ; https://starlight.astro.build/guides/site-search/ |

Sidebar topics and link validation are recommended proposals; tags/filtering remain conditional on shared schema, routes and global discovery design. All require owner authorization and pre-adoption qualification. Test topic/tag/validator ordering, static generation/base paths, metadata filters, accessible Search wrapper, draft/internal exclusion and global results together. Native filtering requires generated data-pagefind-filter metadata and UI wiring; it is not implemented by frontmatter alone.

Declared peers from the snapshot: sidebar-topics Astro ^7.2.10/Starlight >=0.42.0; links-validator Astro >=7.2.10/Starlight >=0.42.0; tags Starlight >=0.41.0. These ranges encompass installed Astro 7.4.14/Starlight 0.43.2 but do not verify runtime or combined-plugin compatibility. Recheck source licenses, dependencies, accessibility/privacy and current upstream state before adoption.

GitHub API probes timed out, limiting commit/issue activity auditing. Publisher registry release dates/READMEs were available; one earlier sidebar-topics snapshot reported pushed_at 2026-09-15 and archived false. Links-validator hosted guide retrieval also failed. Preserve these limits; no combined runtime tests or plugin installs performed.
