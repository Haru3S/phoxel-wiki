---
title: Markdown and links
description: Supported Markdown syntax and exact extension boundaries.
tags: [authoring]
sidebar:
  order: 2
---

Examples on this page are neutral demonstrations. Use Markdown for prose and
MDX when component properties or richer composition are needed.

## Native Markdown

| Source | Result |
| --- | --- |
| `**bold**`, `*italic*`, `~~deleted~~` | **bold**, *italic*, ~~deleted~~ |
| `` `code` `` | `code` |
| `==marked==`, `++underlined++` | ==marked==, ++underlined++ |
| `H~2~O`, `x^2^` | H~2~O, x^2^ |

- [x] Task-list example
- [ ] An unchecked item is not a product promise.

Footnotes use `reference[^name]` and `[^name]: Explanation.` Here is a reference.[^example]

[^example]: An illustrative source note, not a research citation.

Use meaningful link text, table headers and ordered steps where order matters.
Native fenced code retains syntax highlighting, copying, line emphasis and titles.
Add `showLineNumbers` or `collapse={2-3}` to a code-fence header when useful.
Do not hide essential instructions in collapsed sections. Line numbering defaults off.

## Inline extensions

`==text==` creates a semantic mark, `++text++` an underline, and `||text||`
a labeled native popover reveal. Example: ||An illustrative reveal||.
Underlining alone must not indicate a link. These delimiters require nonempty,
single-line text: no leading/trailing whitespace and no letter/digit immediately
before an opening marker. Escape the first delimiter: `\==literal==`.
Inline/fenced code is isolated. Nested custom spans within one text run work:
==marked ++underlined++ text==. Native emphasis or links split text runs; use
MDX `<mark>` and `<u>` for compositions crossing those boundaries. Unmatched
markers remain literal. Nested spoiler controls inside links are rejected.
In tables, use the `Spoiler` component to avoid GFM pipe parsing. Spoilers remain
in the HTML and are never a confidentiality mechanism. Escape dollar signs for
currency: \$5; write math deliberately as `$x+y$`.

## Admonitions

GitHub and compatible non-collapsible Obsidian syntax share native Starlight asides:

```md
> [!NOTE] Optional plain-text title
> Additional information.
```

> [!NOTE] Optional plain-text title
> Additional information.

> [!TIP]
> An illustrative suggestion.

> [!IMPORTANT]
> Important information uses the Note family and its own label.

> [!CAUTION]
> A caution about this example.

> [!WARNING]
> Warning maps to Caution, retaining the Warning label.

> [!DANGER]
> A neutral demonstration of the Danger category.

Categories are case-insensitive. NOTE/IMPORTANT → Note, TIP → Tip,
CAUTION/WARNING → Caution, DANGER → Danger. Native `:::note`, `:::tip`,
`:::caution`, `:::danger` remain supported. Titles must be plain text.
Unknown categories and Obsidian `[!NOTE]+` / `[!NOTE]-` collapse markers fail
rather than silently losing intent. Use `Disclosure` containing native `Aside`
in MDX for a collapsible callout. Article-wide notices are a separate capability.

## Wikilinks

| Source | Rendered example |
| --- | --- |
| `[[Authoring reference]]` | [[Authoring reference]] |
| `[[Authoring reference#Mathematics]]` | [[Authoring reference#Mathematics]] |
| `[[phoxel/Authoring reference]]` | [[phoxel/Authoring reference]] |

Alias syntax: `[[Authoring reference|Shared tools]]` → [[Authoring reference|Shared tools]].
Use ordinary Markdown links for aliases inside GFM tables; their pipe delimiters
conflict with table parsing, including the native parser's escaped-pipe handling.

Identities normalize Unicode NFC, surrounding/repeated whitespace and case.
Explicit canonical routes or content paths (without extensions) take precedence,
then space-qualified paths/titles, the current space's title match, then a unique
global title. Missing/ambiguous identities fail the build. Draft and search-excluded
articles, templates and internal files are unavailable. Aliases are display text,
not new identities. Escape the opening bracket to preserve literal text; code is isolated.
Headings resolve by exact emitted slug, then unique normalized plain heading text.
Repeated headings should use their explicit slug (such as `example-1`). Use ordinary
Markdown links for headings containing complex MDX or inline math; the final rendered
link validator remains authoritative. Renaming a heading requires updating references.
Root and project-base links use the same canonical source identity.
There are no backlinks or knowledge graph.

## Local image embeds

Register deliberate alt text and intrinsic dimensions in `src/config/media.ts`:

```md
![[example-a.svg]]
![[example-a.svg|320]]
![[example-a.svg|320x180]]
```

![[example-a.svg|320x180]]

The optional size is a bounding box, not a crop or aspect-ratio change (1–4096px).
The registered alternative is preserved; use Figure for a different alternative. IDs, exact registered
paths or unique basenames resolve; missing/ambiguous assets fail. Only registered
local images qualify. Use `Figure` for captions, decorative images or enlargement.
Article/section transclusion (`![[Article#Heading]]`) is deferred and rejected:
cycles, heading IDs, attribution and search participation need separate qualification.
