# Phoxel Wiki — Agent Context

## State and authority

- December 4, 2026: **0.2.0 Documentation Capabilities is implemented and has passed
  local automated qualification. Awaiting owner review; not finalized or accepted.** Intake: clean
  main, aligned with observed origin/main, at `788bae58310f7a0578b686fb331d99614870bd5a`
  for the owner-authorized cross-platform CI correction. No owner edits were present.
- Implementation/local Conventional Commits authorized. Do not finalize, increment
  beyond 0.2.0, push, tag, deploy, change remote settings or start another cycle.
  Owner controls remote actions and publication. Reports remain ignored.
- Public repository/history is public information, not website launch/deployment
  authorization. Phoxel is independently maintained, not incorporated. Never track
  other projects' confidential material, credentials or infrastructure.

## Branding and README update

- December 27, 2026: owner-authorized supplied Phoxel Wiki branding applied within
  the existing 0.2.0 scope. Version/review status, runtime/dependencies and workflows
  are unchanged. Native Starlight header mark, complete supplied web icon set and
  relative-URL manifest are configured for both root and project-site bases.
- README now has theme-aware Wiki lockups, IPA, the supplied pride stripe, hosted
  Neon Dusk Shields badges, installation/usage/documentation sections and a
  theme-aware Phoxel gradient-wordmark footer. Details: docs/design/theme.md.
- Checks: Astro diagnostics (80 files, zero errors/warnings/hints); root and
  /phoxel-wiki/ builds, 599 rendered references and 98 output files per base;
  original Phosphor integrity and workflow invariants. All nine existing root
  foundation browser tests passed. A new branding test initially found a missing
  SVG head link when fallbacks were configured; explicit SVG retention fixed it,
  and the focused root rerun passed. All ten project-base foundation tests passed.
- Both README themes inspected; all twelve image instances decoded, including
  hosted badges (all three URLs returned HTTP 200 SVG). Supplied artwork matches
  original files. README assets/internal documentation are absent from site output.
  Evidence: ignored docs/reports/wiki-branding.md and wiki-branding-readme.png.
- Full authoring/fixture suites were not rerun for this asset/configuration scope.
  Existing manual/AT/cross-browser and live-hosted qualification limits remain.
  No remote push, workflow dispatch, deployment or version finalization performed.

## Persistent direction

- Static Astro/Starlight, native capabilities first. New spaces are content plus
  typed configuration; all inherit the complete toolbox. No per-space feature
  flags/plugin framework/project forks. Only Phoxel is permanently registered.
  PSS retains its independent GitHub Wiki; no migration/duplication.
- American English, sourced statements and explicit applicability/version scope.
  Demonstrations/templates are neutral, not product/scientific/policy assertions.
- Sandstone/Night, unchanged original Neon Dusk palette, exact #FF7800 Tangerine,
  solid interface colors. Obsidian-inspired compact navigation/metadata; Phosphor
  custom icons with appropriate native exceptions. Local Inter primary/interface,
  Adwaita Mono technical. No fox emblem or standalone Brand Identity cycle.
- WCAG 2.2 AA baseline plus AAA reading contrast 7:1 normal/4.5:1 WCAG-large;
  interface 4.5:1/3:1 and essential non-text 3:1. EC syntax target remains 9:1.
  No formal WCAG conformance claim; automated evidence does not replace manual checks.
- Owner versioning: major.minor.patch. Majors consolidate preceding development
  versions into a cohesive baseline; minors add substantial capabilities; patches
  refine/fix. Majors do not inherently imply launch, breakage or architectural rewrite.

## Retained foundation

- Package/lock 0.2.0. Node 26.14.0/npm 11.21.3, Astro 7.4.14/Starlight 0.43.2,
  Pagefind/default-ui 1.6.0 unchanged. npm ci --ignore-scripts; preserve lockfile.
  Portable Windows runtime under ignored .cache/runtime; no global runtime change.
  Astro telemetry disabled per process. Root and /phoxel-wiki/ use the same source.
- Typed src/config/spaces.ts derives directory/native topics/details selector and
  independent navigation; invalid registration/content fails. Phoxel /phoxel/,
  stable /development-status/, root directory. Native MarkdownContent emits global
  Pagefind Space/Tag filters/titles. Shared normalized tags have AND discovery,
  title/space filters, counts/clear/empty and static initial results. Draft/search-
  excluded pages stay out of discovery and wikilink resolution.
- sidebar-topics 0.9.0/links-validator 0.27.1 unchanged. Supported Sidebar/PageTitle/
  MarkdownContent/Search overrides retain native behavior. Compact title metadata,
  selected sidebar colors and search-match roles remain distinct. Qualified native
  violet/green/amber/coral asides and shared surface/focus tokens remain.
- Inter 4.1, Adwaita Mono 51.0 WOFF2/assets/notices unchanged. Prior lossless Mono
  conversion: 5832508 → 1543484 bytes (73.54% smaller), no subset, FontTools 4.61.1/
  Brotli 1.2.0/zopfli 0.4.3. Provenance/reproduction in theme.md/architecture.md.
  Six original Phosphor core 2.1.1 Regular SVGs, 2643 bytes; exact grammar/hashes
  and MIT notice checked by scripts/validate-icons.mjs. No new custom icons needed.
- Main/PR validation and separate main-only manual deployment workflows unchanged:
  exact official action revisions, least privilege, production artifact restoration.
  Owner procedures in docs/architecture.md; no agent remote changes or dispatch.

## Shared authoring implementation

- Native @astrojs/markdown-satteri 0.4.10 resolves Satteri 0.11.7; a pre-existing
  0.10.5 is used elsewhere in the graph. scripts/authoring/parser.mjs resolves via
  the adapter for helpers/tests. Both versions unchanged; no second Markdown engine.
- Native math/subscript/superscript/wikilinks plus bounded AST visitors implement
  ==mark==, ++underline++, ||spoiler||, alerts and registered image embeds. Tests
  cover escaping/code/MDX/malformed syntax. Native GFM tasks get accessible names.
  Base rewriting/final rendered-link validation retained; no whole-document regex.
- Wikilinks resolve canonical/content path or space-qualified identity, local title,
  unique global title, else fail. NFC/case/whitespace normalization; exact heading
  slug then unique normalized title. Complex MDX/math headings use ordinary links
  validated against output. Wiki aliases in GFM tables use ordinary Markdown links
  because native escaped-pipe handling conflicts; alias syntax works outside tables.
  No graph/backlinks. src/config/media.ts supplies deliberate
  alternatives/dimensions; embed sizes are bounded and aspect-preserving.
- @authoring exports ArticleNotice, Infobox, Hatnote, Timeline, ArticleContents,
  Definition, FeatureStatus, Kbd, Figure, Gallery, ImageComparison, AnnotatedFigure,
  LocalMedia, Equation, Diagram, ColorScale, ColorSwatch, Disclosure and Spoiler.
  Typed/runtime-validated Astro components reuse tokens/native semantics. Up to five
  frontmatter notices; Contents reads native headings. ProductInfo/DataSource/
  compatibility reuse Infobox; revisions reuse Timeline; units/See also/References
  use Markdown. No unnecessary component framework or project-specific schemas.
- KaTeX 0.19.1 (MIT code), build HTML+MathML, trust false, strict errors and bounded
  commands/input/expansion. Twenty original local WOFF2 fonts (259792 bytes), family
  copyright/Reserved Font Name notices and OFL 1.1. CSS 22799 bytes has only local
  WOFF2 src changes; validator compares exact generation and font bytes/hashes.
  No font conversion/subsetting/global installation or visitor mathematics engine.
- Mermaid 12.4.1 dev/build-only, isolated pinned Chromium, all requests blocked,
  local Inter, five families/two solid appearances. Source/type/style/resource/action
  restrictions, deadline, safe SVG and namespaced IDs/references/selectors. Ignored
  validated content-addressed caches; all ten cold renders reproduce bytes. D3/
  Cytoscape/ELK are Mermaid internals, not direct graph/D3 integration. No graph data.
- Matched EC line-numbers/collapsible-sections 0.44.4; numbering off by default,
  native details collapse. Supported AST hook names static keyboard code regions;
  native EC removes unnecessary tab stops after layout. Local MIT/Octicons notices.
  No pre-existing lockfile package version changed; 118 new graph nodes.
- Pagefind indexes labels, variable definitions, diagram prose and original captions;
  duplicate symbolic/hidden SVG/dialog representations use native ignore attributes.
  This avoids KaTeX concatenation/prefix false positives, retaining old sentinel tests.
- Local figures/dialog enlargement restore focus; static galleries/comparisons,
  numbered annotation prose; native local audio/video, VTT/transcripts, no autoplay.
  Scientific source colors remain faithful; only continuous data scales use gradients,
  with readable value/unit/meaning/color equivalents outside the graphic.
- Public catalogue: src/content/docs/phoxel/authoring/ (six pages). Ten editable
  neutral draft templates outside content in templates/. Extension procedures are
  in architecture.md/catalogue/AGENTS.md; update APIs/examples/fixtures/allowlists.

## Explicit limits and outstanding requirements

- Section/article transclusion deferred and rejected, including cycles; recursion,
  heading IDs/attribution/search need separate qualification. Obsidian +/- collapse
  and rich alert titles fail: use native Disclosure/Aside. Inline custom nesting is
  bounded to a text run; rich emphasis/link compositions use MDX markup. Spoilers
  are presentation, never confidentiality. Other Mermaid families are unqualified.
- MDX is trusted executable repository input, not an untrusted sandbox. Property
  validation cannot prove alt/caption/transcript accuracy, scientific interpretation,
  policy approval or comprehensive security/privacy. Audit zero findings is limited.
- Full hosted revision/functional/HTTPS qualification and successful GitHub Actions
  execution remain outstanding. The owner reported a Linux Actions asset failure;
  focused local WSL/Linux reproduction and correction evidence is recorded below.
  Prior owner setup report and read-only HTTPS 200/development
  notice establish limited availability only, not full hosted qualification.
- Direct manual accessibility/keyboard, real zoom, AT (NVDA/VoiceOver), Firefox/
  WebKit/cross-browser and physical-device checks remain pre-publication requirements.
  Automated keyboard/font resizing/screenshots do not replace them. This cycle's
  direct-UI inventory worked; capture twice failed with unknown/expired node_repl
  continuation after reset/reselection. No UI inputs were performed.
- Axe TOC overlapping-background incompletes need manual follow-up. New MathML,
  graphic equivalents/native controls/media caption timing need real AT/device checks.
  Optional actionlint 1.7.12 remains unqualified after prior download timeout; local
  YAML/workflow checks only. Native optional i18n/custom-404 warnings remain; English/
  404 work. System glyph/codec fallbacks and Chromium-only evidence have limits.
- No full Parhelion/Phoxy-Web/Forum/policy content or PSS documentation introduced.

## Validation and next objective

Initial implementation: `npm.cmd ci --ignore-scripts` passed, lockfile unchanged, 487 audited/zero findings
(limited package-audit evidence). Both `npm.cmd run validate` and
`npm.cmd run validate:production` exited 0: 16 authoring units, 13 browser tests,
six fixture tests and 17 rejection cases per mode; zero skipped/unexpected/flaky.
Original nine/four/seven coverage and thresholds remain. Diagnostics: 78 files,
zero errors/warnings/hints; native optional i18n/404 build warnings remain separate.
Final restored project-base artifact: 14 pages, 501 rendered references, 92 files;
all owned fixtures/config/sentinel removed. Final project authoring rerun passed
four tests after documentation/helper corrections. Existing reading fixture keeps
60 samples/appearance and 8.1974/7.8586 minima. Catalogue now has 918 reading samples/
appearance including visual math, minima 7.2256/8.3223; 18 SVG labels/appearance,
12.3178/14.0717 minima. Both appearances/screenshots inspected; all manual/hosted
limits above remain. Original palette/fonts/Phosphor/workflows unchanged. New LF
attributes preserve exact new notices/CSS across checkouts. `href` from @authoring
mounts native component URL props; shared components handle canonical paths already.
Search allowlist derives from approved content; all original exclusion assertions
remain. Output rejects internal/raw templates/owned fixtures and rendering engines
in visitor JS. Evidence is ignored under docs/reports/ and .cache/validation/.

CI correction (December 4): the generated `public/fonts/katex/LICENSE.txt` working
file had 8013 CRLF bytes, SHA-256
`472acb9b945e8e1d1e3504b4224b266bccdfd0c20f44d58868fa2a8fa88c1480`.
The existing LF attributes stored 7830 LF bytes in the index/committed blob, SHA-256
`6a44791c17e8edd9576ce38c36a74eadd19352a892eae2a3f9ca46278dfbde2c`:
exactly the reported Linux actual hash. Manifest generation had hashed the CRLF
working copy. Corrected expectation describes the existing Git bytes; notice text,
upstream fonts/licenses/CSS and dependencies are unchanged. No attribute change or
repository-wide renormalization. Explicit `canonical-katex-license.mjs` writes
UTF-8/LF before hashing; validation retains strict raw-byte checks with asset-path
diagnostics. Two new tests protect generation and Git clean normalization.
Both Windows validation modes passed again: 18 authoring units, 13 browser tests,
six fixture tests and all 17 rejection cases per mode; thresholds unchanged.
Diagnostics: 80 files, zero errors/warnings/hints. Restored output remains 14 pages,
501 references, 92 files, with owned fixtures removed and internal material excluded.
An isolated Git-archive snapshot under Arch Linux WSL2, Node 26.14.0/npm 11.21.3,
reproduced the original failure, then passed corrected asset/regression checks.
Its clean installation, 16 non-browser authoring tests, Phosphor/workflow checks
and Astro diagnostics (80 files, zero errors/warnings/hints) also passed.
Two CSS generations reproduced committed bytes. Full Linux browser validation and
remote Actions success are not established by this focused reproduction. See
architecture.md for maintenance instructions and ignored v0.2.0-ci-correction.md
for detailed hashes, installation and qualification evidence. All manual/hosted
requirements above remain; 0.2.0 is still pending owner review, not finalized.

- Next: stop for **v0.2.0 owner review**, with local Conventional Commits. Acceptance/
  finalization remain separate. No next cycle authorized. Graph work deferred until
  after the 1.0 consolidation milestone. Future references: https://d3js.org/,
  https://pixijs.com/, https://obsidian.md/, https://quartz.jzhao.xyz/.
- Tracked references: AGENTS.md, README.md, docs/architecture.md, docs/design/theme.md,
  public catalogue, templates and validators. Ignored reports: v0.2.0-dependency-
  qualification.md, v0.2.0-authoring-architecture.md, v0.2.0-documentation-capabilities.md.
- Candidate continuity: remark-math 6.0.0/rehype-katex 7.0.1 (native preferred),
  rehype-mermaid 3.0.0 (local native renderer), image-zoom 0.16.3/kbd 0.4.0/github-
  alerts 0.5.0 (local/native composition), markdown-blocks 0.1.1 (requires unified,
  rejected). Uninstalled candidates have no verified runtime compatibility claim.
  Earlier starlight-tags 2.0.1 not adopted (broader routing/unfiltered entries).
- Exact publisher/SRI/gitHead/source snapshots remain in ignored research evidence.
  Upstreams consulted December 4, 2026: https://github.com/remarkjs/remark-math ;
  https://github.com/remcohaszing/rehype-mermaid ; https://github.com/HiDeoo/starlight-image-zoom ;
  https://github.com/HiDeoo/starlight-kbd ; https://github.com/HiDeoo/starlight-github-alerts ;
  https://github.com/delucis/starlight-markdown-blocks ; https://github.com/expressive-code/expressive-code ;
  https://github.com/KaTeX/KaTeX ; https://github.com/mermaid-js/mermaid ;
  https://docs.astro.build/en/guides/markdown-content/ ; https://pagefind.app/docs/indexing/ ;
  https://www.w3.org/TR/WCAG22/. Earlier GitHub API limitations remain historical;
  source/metadata, local runtime and unperformed hosted checks are distinct evidence.
