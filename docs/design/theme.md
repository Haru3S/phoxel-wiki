# Phoxel Wiki visual system

Development version: 0.1.2 Interface Foundation, pending owner review; v0.1.1 accepted and finalized.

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

Reading text must meet 7:1 normal / 4.5:1 WCAG large text; interface text 4.5:1 normal / 3:1 large; essential non-text indicators 3:1. Expressive Code uses custom native theme data and a 9:1 syntax target to allow headroom for highlighted backgrounds; rendered checks remain decisive. Code, asides and matches use solid surfaces. Native selected sidebar entries use the reading accent as background with selected-text foreground; search matches use selected/selected-text. Strong control-colored focus outlines have 6.64:1 Sandstone / 8.32:1 Night contrast against header surfaces; subtle borders are decorative.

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
| Selected sidebar (native reading / selected-text) | #6B2B00 / #FFF7F2 | #FFAA70 / #29231D |
| Search match and hovered result link (selected / selected-text) | #843600 / #FFF7F2 | #FFD0A3 / #29231D |

The semantic selected token names the search-match treatment; native sidebar selection uses Starlight text-accent (mapped to reading), not that selected background. Focus outlines use control. These are separate tested combinations. Future distinct admonition direction is note violet, tip green, caution amber, danger coral/red, pending contrast validation and separate implementation authorization; v0.1.1 retains shared restrained callout colors.

## Typography and interface foundation (0.1.2)

interface.css follows existing theme/accessibility mappings. Native Starlight --sl-font/--sl-font-mono feed body, headings, controls and Expressive Code; search and kbd are explicitly mapped. Inter 4.1 upstream variable WOFF2 normal/italic supports weights 100-900; Adwaita Fonts 51.0 Mono upstream TTF provides regular/italic 400 and bold/bold-italic 700. font-display: swap keeps fallback text available. No Adwaita Sans or font-management dependency. No external visitor requests. Fonts remain unmodified; OFL-1.1 copyright/license notices are alongside assets and included in output.

Sources: https://rsms.me/inter/ and https://rsms.me/inter/inter.css (version 4.1 assets); https://raw.githubusercontent.com/rsms/inter/v4.1/LICENSE.txt ; https://download.gnome.org/sources/adwaita-fonts/51/adwaita-fonts-51.0.tar.xz and its .sha256sum ; https://gitlab.gnome.org/GNOME/adwaita-fonts . Accessed December 3, 2026. Inter upstream advertises over 2,000 glyphs/147 languages. Sampled Adwaita Mono cmap covers ASCII, Greek, Cyrillic, em dash and arrows, not sampled CJK; fallback stacks remain essential. Actual glyph use is Chromium-tested, not a universal language/browser guarantee. WOFF2 variable and TrueType formats are standard webfont formats (https://developer.mozilla.org/en-US/docs/Web/CSS/@font-face); other browser/device coverage remains pending.

Adwaita upstream ships TTF only. Four full Mono styles total about 5.8 MB on disk; normal is about 1.42 MB. These load on demand, without preload. Unmodified TTF avoids adding a conversion toolchain and preserves coverage, at the cost of transfer size; consider a documented reproducible WOFF2 conversion/subset only if a future performance requirement justifies it. Do not silently discard coverage. Local licenses are required output, not internal reports.

Geometry: native header 3.75rem mobile / 4.25rem desktop, sidebar 17.5rem, reading max 44rem, body line height 1.8 and heading 1.25, h1 700 at clamp(2rem,4vw,2.75rem). The larger header accommodates 2.5rem controls; sidebar links have 0.55rem vertical padding. Shared radius 0.375rem; tables gain 0.65rem/0.85rem cell padding; pagination loses decorative shadow. Intro/status content and hierarchy remain unchanged, with improved typography/presentation. Native responsive layout, asides, search, themes and focus preserved. Distinct admonition colors remain v0.1.3 work.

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
