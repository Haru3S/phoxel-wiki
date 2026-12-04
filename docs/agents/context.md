# Phoxel Wiki - Agent Context

## Project State

- December 4, 2026: **0.1.3 - Documentation Architecture & Hosting accepted and finalized by the owner, including interface refinements. Local qualification only; outstanding pre-publication requirements remain.** Authorized from finalized v0.1.2 boundary c253258c9c36e2108e9489424c862328fe3813ea. No publication authorization.
- Accepted implementation boundary: 278dfe8a6540e3fca611b770efc1198ee8af67dc. Owner explicitly authorized local v0.1.3 finalization; no publication authorization.
- Main tracks origin/main. Intake was clean; preserve owner changes and inspect actual Git state each session. Local Conventional Commits within scope are authorized; remote pushes remain exclusively owner-controlled.
- Reports/screenshots/cache are ignored. This context, docs/architecture.md and docs/design/theme.md are tracked public development records and excluded from website/search output.

## Established Decisions

- Independently maintained static Astro + Starlight Wiki, American English. Phoxel is not incorporated. Public repository/history does not constitute website publication, deployment authorization or official launch. No confidential cross-project or infrastructure information in tracked files/history.
- WCAG 2.2 AA baseline plus AAA reading contrast: normal 7:1 / WCAG large 4.5:1; interface normal 4.5:1 / large 3:1 and applicable essential non-text 3:1. Expressive Code syntax target remains 9:1. No formal WCAG conformance claim; manual verification is still required.
- Sandstone/Night, solid colors, immutable original Neon Dusk palette and exact Tangerine #FF7800 signature. Locally hosted Inter primary/interface and Adwaita Mono technical fonts; no fox emblem or separate Brand Identity cycle.
- New documentation spaces primarily require content and one typed registry registration. All inherit the complete shared toolbox; no per-space feature switches or plugin-management framework. Global tags and search are independent of sidebar selection.
- Public content remains the approved Wiki introduction and development information. Only Phoxel is permanently registered. No invented product documentation, legal/policy commitments or prospective-space placeholders. PSS remains outside the Wiki with its own GitHub Wiki.
- Repository validation and deployment are separate. Deployment is main-only, manually initiated and owner-controlled. Hosted development is not an official launch and does not waive outstanding verification.

## Current Implementation

- Package/lock version 0.1.3. Node 26.14.0/npm 11.21.3; Astro 7.4.14/Starlight 0.43.2 unchanged. Pagefind/default-ui 1.6.0 unchanged. Reproducible npm ci --ignore-scripts; one lockfile. Process-local Astro telemetry opt-out and portable Windows runtime under ignored .cache/runtime/; no global runtime changes.
- src/config/spaces.ts defines typed IDs, labels/descriptions, roots, entries/files, generic icons and native sidebar items. It derives topics, selector and directory. Registration/frontmatter checks reject duplicate/invalid roots/IDs/routes, missing/mismatched entries and invalid navigation. Native Starlight retains its own schema validation.
- Qualified/pinned starlight-sidebar-topics 0.9.0 and starlight-links-validator 0.27.1 (MIT). Native @astrojs/markdown-satteri 0.4.10 and YAML 2.9.1 are explicitly declared at their original resolved versions. No pre-existing package version upgrades; 16 new graph nodes. Metadata peers alone are not compatibility evidence: root/project temporary-space browser/build tests provide combined local runtime evidence.
- Small supported Sidebar override keeps DefaultSidebar and adds a native details selector at the top, including mobile drawer. Shared directory/tag resources remain accessible. Native route middleware adds the development notice, prevents pagination crossing topic boundaries using mounted URLs, and corrects native 404 canonical to emitted 404.html.
- Root is a registry-generated Wiki directory using approved information. Phoxel content is under src/content/docs/phoxel/; /phoxel/ is the introduction, /development-status/ remains stable through its slug. No shared component changes are needed to add an approved space; see docs/architecture.md.
- src/config/tags.ts supplies shared normalized vocabulary (overview/development/installation/configuration/troubleshooting). Tags trim/lowercase, normalize whitespace/underscores to hyphens, deduplicate and reject unknown terms. Static /tags/ and used-tag routes provide local checkbox bubbles, AND matching, optional space/title filtering, counts/clear/empty states. Initial per-tag results are server-rendered; interactive filtering needs JavaScript. Draft/search-excluded articles are omitted.
- MarkdownContent wrapper supplies explicit Pagefind Space/Tag filters and owning-space result titles, retaining native MarkdownContent. Native Pagefind checkbox groups are used rather than a second search UI/engine. Search remains global, with existing wrapper/shortcut/dialog/escape/focus behavior. Directory CTA delegates to that dialog and restores focus.
- Dedicated semantic asides retain native labels/icons/semantics. Sandstone accents: Note #5019A6, Tip #214A28, Caution #5C3300, Danger #741C24. Night: #C5B3FF, #A8D8A0, #FFC977, #FFAA98 respectively. Backgrounds, original starting values and exact measured ratios are in theme.md; supplementary green/derived colors do not alter source Neon Dusk tokens. All eight accent/background pairs exceed 8:1; actual rendered checks remain decisive.
- Inter 4.1 variable WOFF2 files/notices unchanged. Adwaita Mono 51.0 four normal/italic 400/700 styles are format-converted, not subset, to WOFF2: 5,832,508 -> 1,543,484 bytes (73.54% smaller). Isolated FontTools 4.61.1/Brotli 1.2.0/zopfli 0.4.3; no application font-tool dependency or global installation. Glyph coverage/order, cmap/name/copyright, metrics, shaping, outlines, point/overlap semantics and hinting verified; actual Chromium loading/custom glyph use checked. Original OFL notices retained; no Reserved Font Names declared. Hashes/commands in theme.md, architecture.md and scripts/convert-fonts.py. Superseded TTFs are absent from output.
- Native Satteri HAST hook prefixes root Markdown URLs in production; components use BASE_URL and Vite adjusts CSS fonts. Supplemental rendered link/asset/anchor checks cover generated routes as well as plugin-validated Markdown.
- Actual remote Haru3S/phoxel-wiki establishes expected URL https://haru3s.github.io/phoxel-wiki/ . PHOXEL_PRODUCTION=1 selects /phoxel-wiki/; local development uses /. No custom domain assumed. Root and project base, canonical/sitemap/404, fonts/assets/tags/Pagefind are locally qualified.
- .github/workflows/validate.yml: main push/PR/manual, Ubuntu 24.04, pinned Node/npm, reproducible install, Chromium prerequisites, full root/project validation, contents-read only. deploy.yml: workflow_dispatch only, both jobs main-guarded, same checked revision validated, dist-only upload after fixture cleanup, dependent deploy job alone gets Pages/OIDC permissions, github-pages environment and non-canceling concurrency. Official action refs pinned after source/API provenance checks; deploy-pages v5 uses Node24. No remote action executed by agent.
- Validation owns temporary reading/draft/search/report fixtures plus a second space/config, refuses overwrites, removes owned files in finally and rebuilds/scans the approved artifact. Negative checks assert specific registry/link errors. Fixture config is ignored and must be absent before handoff. See README for interrupted-run recovery.

## Known Limitations

- Direct manual accessibility and keyboard interaction, real browser zoom, assistive technology (including NVDA/VoiceOver), Firefox/WebKit/cross-browser and physical-device verification remain unperformed pre-publication requirements. Earlier browser-control attempts failed with native-pipe os error 2. The refinement session can inventory native apps, but the browser access host is unavailable; limited native checks are recorded separately if performed. Automated keyboard/root-font resizing/screenshots do not replace these checks.
- Axe reports zero violations in tested flows, but table-of-contents overlapping-background contrast nodes remain incomplete and require direct manual follow-up. Supplemental rendered contrast does not establish formal WCAG conformance.
- GitHub Actions/Linux runner execution, remote Pages settings/source/domain, deployed revision and complete live functional/HTTPS qualification are unverified. A limited read-only HTTPS GET returned 200 with the development notice after owner-reported setup. Earlier Pages settings API retrieval timed out. Agent made no remote settings change. Owner procedures are in docs/architecture.md; requirements are not waived for hosted development.
- Optional actionlint v1.7.12 download timed out before checksum qualification or execution. YAML parsing and local workflow invariants passed; actionlint is not a passed check. Native optional i18n/custom-404 warnings remain; native English/404 work.
- WOFF2 preserves original coverage; system fallback is still needed for unsupported scripts. Chromium font loading is not universal shaping/browser/device proof. No subsetting; source archive/Git retain original TTF provenance.
- MDX is trusted executable build input. Observed local requests/storage and a point-in-time zero-vulnerability audit are limited evidence, not privacy/security guarantees. GitHub can process visitor request metadata independently of application services. Prior tracked-file/history exposure checks were limited, not comprehensive secret detection.

## Current Goals

- v0.1.3 is accepted and finalized locally; stop. Do not push, tag, deploy, publish, alter remote settings or begin v0.2.0.

## Next Goals

Owner roadmap only; no implementation authorization:

- v0.2.0 — Documentation Capabilities (next proposed minor version): approved Markdown extensions/Starlight plugins, shared reusable components and extended authoring/discovery. Prefer native components. Prior conditional research considered kbd, image zoom for actual images, GitHub alerts for real migrations, math/KaTeX, build-time Mermaid and matched Expressive Code extensions; none installed in this cycle. Defer speculative changelogs/versioning/raw-text/llms exports/page-actions/fullview. Exact starlight-copy-button lookup returned registry 404; native code copy already exists.
- Documentation writing/migration, remaining publication verification, owner-authorized hosted development qualification and eventual separately approved official launch. PSS remains excluded.

## Pending Owner Decisions

- v0.1.3 acceptance/finalization authorized and complete; future development requires separate authorization.
- Owner controls pushing approved commits, remote environment/Pages setup, deployment dispatch and eventual launch. Resolve remaining verification requirements before publication; technical acceptance is not a waiver.
- Future plugins/cycles/content require their own authorization and qualification.

## Validation State

Finalization rerun on December 4: both npm.cmd run validate and npm.cmd run validate:production exited 0. Each passed nine production tests, four fixture tests and seven specific negative cases, with zero skipped/unexpected/flaky results. Diagnostics: 33 files, zero errors/warnings/hints. Final production restoration: seven pages, 48 files, 117 rendered references; all owned fixtures/config removed. Coverage/thresholds unchanged. Logs: docs/reports/v0.1.3-finalization-{root,project}.log. Phosphor hashes/notices, fonts and original palette verified intact; all limitations above remain.

## Relevant References

- Tracked: AGENTS.md, README.md, docs/architecture.md, docs/design/theme.md. Ignored: docs/reports/v0.1.3-architecture-hosting.md, v0.1.3-dependency-qualification.md, font/semantic/negative JSON evidence, final root/project logs and v0.1.3-*.png screenshots; .cache/validation/ browser summaries.
- Exact reviewed candidates: sidebar-topics 0.9.0 (adopted), links-validator 0.27.1 (adopted), tags 2.0.1 (not installed). starlight-tags adds broader routed UI/taxonomy and its processor iterates unfiltered collection entries; native static routes give the required AND browser with explicit exclusions. No runtime compatibility claim for the uninstalled candidate.
- Primary upstream references, accessed December 3-4, 2026: https://github.com/HiDeoo/starlight-sidebar-topics ; https://github.com/HiDeoo/starlight-links-validator ; https://github.com/frostybee/starlight-tags ; exact version metadata at https://registry.npmjs.org/<package>/<version> ; https://pagefind.app/docs/filtering/ ; https://pagefind.app/docs/ui/ ; https://starlight.astro.build/guides/site-search/ ; https://docs.astro.build/en/guides/markdown-content/ ; https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages ; https://www.w3.org/TR/WCAG22/ . Font sources/licenses are in theme.md.
- v0.1.2 GitHub API research limitation is historical: three repository metadata reads succeeded this cycle (all public/unarchived; sidebar-topics pushed 2026-09-15, validator 2026-11-26, tags 2026-11-27). Pages settings and optional downloads remained network-limited. Source, declared peer compatibility, local combined runtime observations and unperformed remote/manual checks are distinct evidence.

## Owner-review interface refinements (December 4, 2026)

- Owner accepted the implementation and refinements and authorized finalization at 0.1.3. Obsidian-inspired compact controls, soft surfaces and lightweight metadata are approved direction, without copying branding/CSS/layout. Phosphor is the persistent preferred custom icon library, Regular default. Native-icon exceptions and exact asset provenance are in theme.md.
- Six unmodified official @phosphor-icons/core 2.1.1 SVGs (2,643 bytes) are bundled inline through Icon.astro; no dependency/client renderer/CDN/webfont. Source SHA-512 and per-file SHA-256 are in src/icons/phosphor/provenance.json; exact SVG grammar/file/hash checks in scripts/validate-icons.mjs. Original MIT notice is public/icons/phosphor/LICENSE.txt and the exact output allowlist includes only that new notice.
- Native details selector is a labeled 44px control with Books/CaretUpDown and current-space Check; registry, mobile drawer and independent navigation remain. Sidebar active rows use elevated/primary roles and a narrow accent. Secondary Wiki resources use icon navigation rows. Supported PageTitle wrapper places 13px hashtag metadata links after native h1, with >=24px targets and 7:1 reading checks. Pagefind metadata remains in MarkdownContent. Tags/search architecture and exclusions unchanged; selectable filters retain native checkbox semantics, AND behavior and non-color selected checks. Shared tokens define surfaces, spacing and focus.
- Final npm.cmd run validate and npm.cmd run validate:production exited 0: nine production tests, four fixture tests and seven specific negative cases per mode, no skipped/unexpected/flaky tests. Final root rerun after spacing/screenshot refinements also exited 0; 33 diagnostic files, zero errors/warnings/hints. Restored production-base dist: seven pages, 48 files, 117 rendered references. All owned temporary content/config removed. Source palette, fonts, notices, dependency lock and workflows unchanged.
- Rendered normal reading minima including metadata: 7.2256:1 Sandstone / 8.9591:1 Night; fixtures retain 60 samples and 8.1974/7.8586:1 minima. Search UI minima remain 7.9076/10.9456:1. Metadata hover/focus, selector alignment/keyboard/current Check, icon rendering/notices, filters, 320px reflow and both URL bases passed without weakened thresholds. Initial Night 6.8:1 cascade failure was fixed, not waived. Representative screenshots inspected in both appearances; evidence stays ignored in docs/reports/.
- Owner reports hosting setup complete. Local manual/main-only deployment configuration inspected unchanged. Limited read-only HTTPS GET returned 200 with the development notice; deployed source revision, remote settings/Actions/Linux and full live functional/HTTPS qualification remain unverified. No remote modifications or deployment dispatch by agent.
- Browser inventory returned native apps, but browser access host was unavailable; native app selection then failed with unknown/expired node_repl continuation. No direct manual interaction verified. All manual accessibility/keyboard, real zoom, AT, cross-browser/device and axe TOC-background requirements remain open; no formal WCAG conformance. Prior optional actionlint limitation remains.
- Tracked design/architecture/README/AGENTS updated. Local refinement report: docs/reports/v0.1.3-interface-refinement.md; logs v0.1.3-refinement-root-final.log / v0.1.3-refinement-project.log; screenshots v0.1.3-{light,dark}-*.png include metadata, selector focus/closed/open, sidebar hover, drawer and default/selected/empty tag states. Local finalization authorized; no push, publication, deployment or subsequent-cycle work.


## Versioning and future research direction

- Owner convention: major.minor.patch. Major versions consolidate preceding development
  versions into a cohesive baseline; minor versions introduce substantial capabilities;
  patch versions provide refinements and fixes. Major milestones do not inherently
  imply public release, breaking changes or architectural rewrites.
- v0.2.0 Documentation Capabilities is proposed only. Retain existing authoring-extension
  research and reusable component proposals above; no implementation authorization.
- Knowledge graph work is deferred until after the 1.0 consolidation milestone.
  Future research references: D3 (https://d3js.org/), PixiJS (https://pixijs.com/),
  Obsidian (https://obsidian.md/) and Quartz (https://quartz.jzhao.xyz/).
  These are references for later research, not qualified/adopted dependencies.
- Persistent design remains Obsidian-inspired, Phosphor for custom icons, native
  framework components where appropriate, shared capabilities across all spaces,
  and independent PSS documentation. No graph dependencies/infrastructure installed.
