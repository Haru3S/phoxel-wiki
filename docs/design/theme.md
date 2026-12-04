# Phoxel Wiki visual system

Development version: 0.1.1, owner accepted and finalized.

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

Typography currently remains the existing system stack. Inter (documentation/interface) and Adwaita Mono (technical/monospace) are owner-selected for future local integration and license verification in v0.1.2; no fonts are installed in v0.1.1. No fox emblem is planned; do not invent or integrate one. The standalone Brand Identity cycle is removed. The Phoxel_ wordmark direction (DM Sans 800-900) is reference only: the vector wordmark remains owner-controlled. This reference does not replace the selected documentation typefaces or authorize artwork integration.

## Selected navigation and search matches

| State | Sandstone background / text | Night background / text |
| --- | --- | --- |
| Selected sidebar (native reading / selected-text) | #6B2B00 / #FFF7F2 | #FFAA70 / #29231D |
| Search match and hovered result link (selected / selected-text) | #843600 / #FFF7F2 | #FFD0A3 / #29231D |

The semantic selected token names the search-match treatment; native sidebar selection uses Starlight text-accent (mapped to reading), not that selected background. Focus outlines use control. These are separate tested combinations. Future distinct admonition direction is note violet, tip green, caution amber, danger coral/red, pending contrast validation and separate implementation authorization; v0.1.1 retains shared restrained callout colors.
