# Phoxel Wiki visual system

Development version: 0.2.0 Documentation Capabilities, implemented and locally validated, awaiting owner review. The 0.1.3 visual foundation remains accepted.

## Original Neon Dusk palette

| Family | Lightest | Light | Primary | Deep | Darkest |
| --- | --- | --- | --- | --- | --- |
| sunlight | #FFF1B8 | #FFE18A | #FFB800 | #F5A900 | #CE8500 |
| amber | #FFE2AA | #FFC977 | #FFAE00 | #FF9700 | #CC7100 |
| tangerine | #FFD0A3 | #FFAA70 | #FF7800 | #E86600 | #B94D00 |
| coral | #FFD0C6 | #FF9C87 | #FF6252 | #E94C44 | #B9333B |
| rose | #FFC2D2 | #FF8FAF | #FF327D | #DB1765 | #A90C4B |
| magenta | #FFC0EA | #FF82DA | #F02AC6 | #CA12A7 | #930D7D |
| orchid | #EEC5FF | #DFA0FF | #C044FF | #9B22E6 | #7115B3 |
| dusk | #D9C8FF | #B7A0FF | #913DFF | #7225DC | #5019A6 |

Studio dark neutrals: Night #17121F, Night Surface #282036, Deep Plum #3B2D47, Muted Mauve #8C7D91. Studio light neutrals: Warm Ivory #FFF7F2, Rose Porcelain #FFF0F2, Soft Lavender #F6F2FC. Source values are immutable identity resources, not automatically accessible foregrounds. Tangerine #FF7800 is the signature; Rose #FF327D and Orchid #C044FF remain supporting identity colors.

## Semantic appearances

| Role | Sandstone | Night |
| --- | --- | --- |
| bg | #F6F0E5 | #17121F |
| surface | #EDE4D5 | #282036 |
| elevated | #E0D3BF | #3B2D47 |
| border | #C8B9A4 | #51415E |
| text | #29231D | #FFF0F2 |
| secondary | #574B3D | #C8BBCF |
| reading | #6B2B00 | #FFAA70 |
| control | #843600 | #FFAA70 |
| selected | #843600 | #FFD0A3 |
| selected-text | #FFF7F2 | #29231D |

Sandstone starts from warm earthy surfaces; Night retains deep twilight surfaces. Tangerine is used as a restrained identity stripe and source accent, not forced into reading text. Original light reading accent #843600 measures 7.38:1 on the page, 6.64:1 on the surface and 5.68:1 on the elevated surface. It is retained for controls; reading links use derived #6B2B00 (9.39/8.45/7.23:1 respectively) for reading contrast and headroom. Original surface/border/text roles remain available as supplied; borders are decorative unless promoted to the stronger control color for essential controls.

## Implementation and maintenance

`src/styles/tokens.css` separates source colors and appearance semantics. `theme.css` maps these to native Starlight variables and targeted search/code/callout treatments. `accessibility.css` supplies focus and readable interaction states, integrating the former foundation corrections. No font dependencies, artwork, layout replacement, gradients or visitor services are introduced. The native search accessibility wrapper remains.

Reading text must meet 7:1 normal / 4.5:1 WCAG large text; interface text 4.5:1 normal / 3:1 large; essential non-text indicators 3:1. Expressive Code uses custom native theme data and a 9:1 syntax target to allow headroom for highlighted backgrounds; rendered checks remain decisive. Code, asides and matches use solid surfaces. Selected sidebar entries use elevated/primary roles with a narrow control-colored indicator; search matches use selected/selected-text. Strong control-colored focus outlines have 6.64:1 Sandstone / 8.32:1 Night contrast against header surfaces; subtle borders are decorative.

Run `npm run validate` on the pinned runtime before accepting changes. Inspect both appearances, hover/focus/selected/search states, code tokens and line markers, viewport reflow and saved screenshots. Do not weaken assertions. Update mappings deliberately on upstream changes; expand artifact allowlists only for approved public output. Direct manual, assistive-technology, cross-browser and physical-device validation remain pre-publication requirements. No formal WCAG conformance claim.

## Functional contrast reference

Ratios below are sRGB token-pair calculations; rendered test evidence is recorded separately. Surface-dependent assignments must still be checked in the browser.

| Appearance | Foreground | Background | Ratio |
| --- | --- | --- | --- |
| Sandstone | #29231D | #F6F0E5 | 13.69:1 |
| Sandstone | #29231D | #EDE4D5 | 12.32:1 |
| Sandstone | #29231D | #E0D3BF | 10.53:1 |
| Sandstone | #574B3D | #F6F0E5 | 7.47:1 |
| Sandstone | #574B3D | #EDE4D5 | 6.72:1 |
| Sandstone | #574B3D | #E0D3BF | 5.74:1 |
| Sandstone | #6B2B00 | #F6F0E5 | 9.39:1 |
| Sandstone | #6B2B00 | #EDE4D5 | 8.45:1 |
| Sandstone | #6B2B00 | #E0D3BF | 7.23:1 |
| Night | #FFF0F2 | #17121F | 16.63:1 |
| Night | #FFF0F2 | #282036 | 14.07:1 |
| Night | #FFF0F2 | #3B2D47 | 11.50:1 |
| Night | #C8BBCF | #17121F | 10.03:1 |
| Night | #C8BBCF | #282036 | 8.49:1 |
| Night | #C8BBCF | #3B2D47 | 6.94:1 |
| Night | #FFAA70 | #17121F | 9.83:1 |
| Night | #FFAA70 | #282036 | 8.32:1 |
| Night | #FFAA70 | #3B2D47 | 6.80:1 |

Secondary reading text is safe on the Sandstone page background and Night page/surface. Sandstone surface/elevated reading and Night elevated reading use primary text. Secondary navigation text remains subject to interface AA, not reading AAA. Reading accent and inline code roles are independently checked on their rendered surfaces. Do not infer a pass for untested placements.

Inter is the primary documentation/interface face; Adwaita Mono is the technical/monospace face. Both are locally hosted with readable native system fallbacks. No fox emblem, mascot or vector wordmark is introduced.

## Selected navigation and search matches

| State | Sandstone background / text | Night background / text |
| --- | --- | --- |
| Selected sidebar (elevated / primary text) | #E0D3BF / #29231D | #3B2D47 / #FFF0F2 |
| Search match and hovered result link (selected / selected-text) | #843600 / #FFF7F2 | #FFD0A3 / #29231D |

The semantic selected token names the search-match treatment. Sidebar selection now uses elevated/primary roles with a narrow control-colored indicator and native aria-current. Focus outlines use control. These are separate tested combinations. All four semantic admonition types are implemented with the qualified values below; native labels/icons remain.

## Typography and interface foundation (0.1.2)

interface.css follows existing theme/accessibility mappings. Native Starlight --sl-font/--sl-font-mono feed body, headings, controls and Expressive Code; search and kbd are explicitly mapped. Inter 4.1 upstream variable WOFF2 normal/italic supports weights 100-900; Adwaita Fonts 51.0 Mono upstream TTF (now locally converted to WOFF2) provides regular/italic 400 and bold/bold-italic 700. font-display: swap keeps fallback text available. No Adwaita Sans or font-management dependency. No external visitor requests. Inter remains unmodified. Mono is format-converted without subsetting as qualified below; OFL-1.1 copyright/license notices remain alongside assets and in output.

Sources: https://rsms.me/inter/ and https://rsms.me/inter/inter.css (version 4.1 assets); https://raw.githubusercontent.com/rsms/inter/v4.1/LICENSE.txt ; https://download.gnome.org/sources/adwaita-fonts/51/adwaita-fonts-51.0.tar.xz and its .sha256sum ; https://gitlab.gnome.org/GNOME/adwaita-fonts . Accessed December 3, 2026. Inter upstream advertises over 2,000 glyphs/147 languages. Sampled Adwaita Mono cmap covers ASCII, Greek, Cyrillic, em dash and arrows, not sampled CJK; fallback stacks remain essential. Actual glyph use is Chromium-tested, not a universal language/browser guarantee. WOFF2 variable and TrueType formats are standard webfont formats (https://developer.mozilla.org/en-US/docs/Web/CSS/@font-face); other browser/device coverage remains pending.

Adwaita upstream ships TTF. v0.1.3 replaces distributed TTFs with qualified WOFF2 while retaining all four styles, identity, coverage, metrics and shaping data. Original source hashes remain below; the superseded TTFs are retained only in the verified upstream archive/Git history, not distributed output.

Geometry: native header 3.75rem mobile / 4.25rem desktop, sidebar 17.5rem, reading max 44rem, body line height 1.8 and heading 1.25, h1 700 at clamp(2rem,4vw,2.75rem). The larger header accommodates 2.5rem controls; sidebar links have 0.55rem vertical padding. Shared radius 0.375rem; tables gain 0.65rem/0.85rem cell padding; pagination loses decorative shadow. Intro/status content and hierarchy remain unchanged, with improved typography/presentation. Native responsive layout, asides, search, themes and focus preserved. Semantic admonition colors are specified below.

Validate actual custom glyph fonts (Chromium CDP), loaded regular/italic/bold faces, body >=16px/400 and line height >=1.65, h1 >=700, navigation/table/caption/search family, existing reading contrast/large-text classification, 320px reflow and root-font resize. These checks supplement existing keyboard/reduced-motion/axe/output/privacy tests. No formal WCAG conformance claim.

### Vendored asset SHA-256

| Asset under public/fonts | SHA-256 |
| --- | --- |
| inter/InterVariable-Italic.woff2 | e564f652916db6c139570fefb9524a77c4d48f30c92928de9db19b6b5c7a262a |
| inter/InterVariable.woff2 | 693b77d4f32ee9b8bfc995589b5fad5e99adf2832738661f5402f9978429a8e3 |
| adwaita-mono/AdwaitaMono-Bold.ttf | 9963c9a54805dd29cd803aa5f816c9f7c74c7bdae015467a485ae729868d2325 |
| adwaita-mono/AdwaitaMono-BoldItalic.ttf | 7108404fc597fa8586b822c6d03b676caad353be1bc4a89adfab77084663a04e |
| adwaita-mono/AdwaitaMono-Italic.ttf | 20795e28c01f7df230002925d93e16cfe1bc1ab9e84426ac106344fb419cb57b |
| adwaita-mono/AdwaitaMono-Regular.ttf | ffc549b7fc28057d624086111f1ba0b1f752d2d7ff7c5363dfa064e4dca17d47 |

## Semantic admonitions (0.1.3)

| Appearance | Type | Starting accent | Qualified heading/icon/border/link | Background | Accent contrast |
| --- | --- | --- | --- | --- | --- |
| Sandstone | Note | #5019A6 | #5019A6 | #EAE2F1 | 8.197:1 |
| Sandstone | Tip | #285C32 | #214A28 | #E4EBDD | 8.303:1 |
| Sandstone | Caution | #784600 | #5C3300 | #F1E3C7 | 8.583:1 |
| Sandstone | Danger | #922B32 | #741C24 | #F1DDDA | 8.321:1 |
| Night | Note | #B7A0FF | #C5B3FF | #282036 | 8.345:1 |
| Night | Tip | #A8D8A0 | #A8D8A0 | #202C26 | 8.964:1 |
| Night | Caution | #FFC977 | #FFC977 | #30271E | 9.670:1 |
| Night | Danger | #FF9C87 | #FFAA98 | #352127 | 8.193:1 |

Each type maps its background, border, heading, icon and link to dedicated semantic roles. Body reading uses wiki-text; inline code uses wiki-text on wiki-bg; links keep underlines and use type accent, hover uses wiki-text, focus uses the existing strong control outline. Derived accents add headroom above 7:1 normal reading on actual opaque aside surfaces; unchanged starting values already provide that headroom. Borders/icons exceed interface 3:1. No Neon Dusk source value is modified; green is supplementary semantics. Rendered fixtures verify body/link/code/hover/focus in all types, not only isolated color pairs.

## Mono WOFF2 assets (0.1.3)

| Style | Original TTF bytes / SHA-256 | WOFF2 bytes / SHA-256 | Glyphs |
| --- | --- | --- | --- |
| Regular | 1419152 / ffc549b7fc28057d624086111f1ba0b1f752d2d7ff7c5363dfa064e4dca17d47 | 367528 / 1fdcc4654b9cf6c8156a6cff77caa1c3e60c760bc79d9316fb5141bec283c409 | 8818 |
| Italic | 1493960 / 20795e28c01f7df230002925d93e16cfe1bc1ab9e84426ac106344fb419cb57b | 404540 / 8e4c0e35d1e3e0ada88d6b06cdd677c578d79f9adcb2b27d6c9eb04c0108af77 | 8835 |
| Bold | 1416196 / 9963c9a54805dd29cd803aa5f816c9f7c74c7bdae015467a485ae729868d2325 | 365652 / 61193f698fd9a9f9e2181a89e32b75dbc6304f6b86e84f8533ccdc68880b995e | 8818 |
| BoldItalic | 1503200 / 7108404fc597fa8586b822c6d03b676caad353be1bc4a89adfab77084663a04e | 405764 / e66775ed1141bfb451517c8d7debd40d34e92945609561d66d4a26793c42bbb0 | 8835 |

Total Mono bytes: 5832508 -> 1543484 (73.54% reduction). FontTools 4.61.1, Brotli 1.2.0, zopfli 0.4.3 in an isolated environment; original naming/copyright/OFL, cmap, metrics and shaping preserved, no subsetting. The standards transform normalizes redundant non-first-point overlap bits; meaningful overlap and every contour/instruction/point semantic are verified. Untransformed experimental files were rejected by Chromium and discarded. See docs/architecture.md and scripts/convert-fonts.py for reproduction and qualification. Inter hashes above remain unchanged.

## Shared architecture and hosting

Registry, selector, directory, tags and global Pagefind share these same styles/fonts/components. See docs/architecture.md for authoring, qualified dependency versions, local/project-base validation, workflow permissions and exact owner deployment steps. Production URL/base qualification is local until an owner-authorized deployment; no automatic publication or formal conformance claim.

## Owner-review interface refinements (0.1.3)

Obsidian-inspired compact controls, soft surfaces and lightweight metadata refine the
existing documentation interface. The owner concepts guide hierarchy and states;
no Obsidian CSS, branding or full layout is copied. Original Neon Dusk source values,
Sandstone/Night, Tangerine, typography and reading/syntax requirements are unchanged.

The native details/summary space selector has a separate 13px label, a 44px minimum
control, 6px radius, Books icon and right-aligned CaretUpDown. Its list derives from
the registry, with aria-current and a Check cue. The default marker is replaced by
the decorative Phosphor indicator; native keyboard/disclosure behavior remains.
Active sidebar rows use elevated surfaces, primary text and a 3px control-colored
indicator. Wiki resources use secondary navigation rows with SquaresFour/Tag icons.

Article tag links follow the native h1 through a supported PageTitle wrapper. They
use normalized #identifiers, Inter 13px, 4px/10px padding, 6px gaps, 26px minimum
height and elevated backgrounds without permanent borders/underlines. Night uses
#FFD0A3 metadata text; Sandstone uses #6B2B00. This separate metadata role meets
reading contrast on elevated surfaces; the original Night reading accent does not.
Hover uses the surface role; keyboard focus uses the existing control outline.

Discovery filters remain native checkboxes, with a transparent input covering each
44px pill target. The visible hash changes to a Check when selected; native checked
state, label and count remain. Selected background/foreground use existing selected
tokens. Keyboard focus is separate from selection. Pagefind's native checkbox rows
share neutral/selected surfaces, without replacing its engine, dialog or filters.

Phosphor @phosphor-icons/core **2.1.1**, Regular: six unmodified official SVGs (Books,
CaretUpDown, Check, Hash, SquaresFour, Tag), 2,643 bytes total, imported as build-time
raw SVG and rendered inline with currentColor. No application dependency, client
renderer, remote request or webfont. Provenance/SHA-512 archive integrity and per-file
SHA-256 hashes: src/icons/phosphor/provenance.json. Original MIT notice is distributed
at public/icons/phosphor/LICENSE.txt. scripts/validate-icons.mjs checks exact files,
hashes and a restricted SVG/path grammar without scripts, handlers or references.
Decorative wrappers are aria-hidden; icons default to 20px, indicators use 16px.

Native-icon exceptions: Starlight header search, appearance/menu controls, sidebar
group disclosure, TOC, pagination, admonitions and Expressive Code controls retain
their working framework icons. Replacing these would require broader component
overrides for cosmetic benefit. Use Phosphor for custom UI; reconsider native icons
only through practical supported replacement points.

Primary references accessed December 4, 2026: https://obsidian.md/ ;
https://help.obsidian.md/ ; https://minimal.guide/ ; https://phosphoricons.com/ ;
https://github.com/phosphor-icons/core ;
https://registry.npmjs.org/@phosphor-icons/core/2.1.1 ;
https://starlight.astro.build/reference/overrides/ . Official core README identifies
the package as its SVG source; the package repository retains the older phosphor-core
name. Package identity, license and all six selected SVGs were inspected directly;
no third-party icon port is used.

Owner acceptance includes the interface refinements. Obsidian-inspired conventions,
Phosphor custom icons and appropriate native framework components remain persistent
direction. Finalization is local and does not establish formal WCAG conformance or
waive hosted, manual, assistive-technology, browser/device and real-zoom verification.

## Shared authoring presentation

v0.2.0 retains the original Neon Dusk table, Tangerine signature, Sandstone/Night,
Inter/Adwaita Mono assets and Phosphor conventions. `authoring.css` uses shared
background/surface/text/control roles for notices, infoboxes, definitions, disclosure,
spoilers, figure captions and dialogs. Normal reading remains 7:1, WCAG large text
4.5:1, interface 4.5:1/3:1 and essential non-text 3:1; the 9:1 Expressive Code syntax
target is unchanged. No new semantic alert palette is introduced: GitHub/compatible
Obsidian alerts map to the same native Note/Tip/Caution/Danger families. Important
uses Note with its own label; Warning uses Caution with its own label.

Figures preserve aspect ratios and provide captions/alternatives. Left/right wraps
return to normal flow below 50rem; infobox/equation definition rows also stack.
Native image dialogs retain Escape/Close and opener focus restoration, with no
animation. Spoiler controls use native popovers, meaningful labels and Escape;
concealment has no confidentiality meaning. Gallery/comparison layouts reflow;
annotation numbers have ordered textual explanations. Native audio/video controls,
local captions and transcript/visual descriptions remain author responsibilities.

KaTeX 0.19.1 adds a dedicated mathematical font exception, not a replacement body
typeface. Its 20 original WOFF2 fonts total 259792 bytes; individual faces load on
demand. Font hashes are in `scripts/authoring/katex-assets.json`. The package code
is MIT; its original family copyright/Reserved Font Name notices and full OFL 1.1
are retained separately in `public/fonts/katex/LICENSE.txt`. No font is converted,
subset or globally installed. The 22799-byte local stylesheet preserves upstream
rules except local WOFF2 source declarations; the validator checks exact generation
and original font bytes. Long display equations scroll locally. HTML+MathML provides
mathematical representation; actual assistive-technology qualification is outstanding.

Mermaid diagrams are static, plain SVG with two appearance-specific solid palettes
derived from existing roles: Sandstone #F6F0E5/#EDE4D5/#29231D/#843600 and Night
#17121F/#282036/#FFF0F2/#FFAA70. Text uses Inter, fills use readable surfaces and
lines/boundaries use the control role. Odd/even entity-attribute rows use the same
qualified surface rather than upstream white. Wide diagrams retain readable text
with a local scroll region and visible prose equivalents/source. SVG labels receive
separate actual-fill reading-contrast checks because their equivalent graphics
are hidden from assistive technology. Renderer/browser/hosted limits remain separate.

Scientific imagery and ColorScale data colors preserve source meaning independently
of interface accents. A continuous **data** scale can use an explicit gradient;
chrome, controls and reading backgrounds remain solid. Discrete scales retain
individual source colors. Values, units, meanings, missing categories and hex colors
are readable outside the swatches. This exception cannot justify gradient UI or
text over unqualified data colors. Swatches/annotations never communicate meaning
only through color.

Native Starlight cards, tabs, steps, file trees and asides remain native. Matched
Expressive Code 0.44.4 extensions add optional numbering and native collapsible
sections; numbering defaults off. Original Expressive Code and GitHub Octicons MIT
notices are under `public/notices/`. Native framework icon exceptions remain;
no new custom Phosphor assets or dependencies were needed.


## Wiki branding

The owner-supplied Phoxel Wiki mark is used by the native Starlight site-title
component and the browser icons. `src/assets/phoxel-wiki.svg` is the header mark;
its empty alternative text avoids repeating the adjacent, accessible Phoxel Wiki
home-link name. `public/` contains the supplied SVG/ICO favicon, 180px Apple touch
icon, and 192px/512px PNG icons. The web manifest names the Wiki and lists those
PNG assets with relative URLs. It introduces no service worker or offline claim.
Starlight head links include the configured project-site base.

README artwork lives separately in `.github/assets/`: light/dark Wiki lockups,
the transgender pride stripe, and light/dark Phoxel gradient wordmarks for its
footer. These assets are excluded from the website output. The README uses hosted
Shields badges with solid Neon Dusk colors. Owner-supplied logo/icon gradients
are confined to identity artwork; interface and reading surfaces remain solid.
Phosphor functional icons and their original notices/provenance are unchanged.

The branding browser check in `tests/foundation.spec.ts` verifies the named home
link, decoded header logo, icon links, ICO signature, and manifest PNG dimensions
at both the root and GitHub Pages project base. Supplied artwork is copied without
redrawing, recoloring, or conversion.
