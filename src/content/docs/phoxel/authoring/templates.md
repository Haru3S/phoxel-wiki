---
title: Templates
description: Editable starting points and the shared authoring workflow.
tags: [authoring]
sidebar:
  order: 6
---

Templates live in the repository's `templates/` directory, outside public content.
They are editable starting points, not mandatory article schemas. Copy the relevant
file into an approved documentation space, replace its title and draft prompts,
verify sources/applicability, then remove `draft: true` only when publication is
authorized. Do not publish the prompts as substantive documentation.

| Template filename | Intended use |
| --- | --- |
| `wiki-article.mdx` | General article, definitions and related references |
| `product-overview.mdx` | Sourced product identity, purpose and applicability |
| `user-guide.mdx` | Prerequisites, tasks, expected results and recovery |
| `technical-reference.mdx` | Exact syntax, parameters and version scope |
| `scientific-product-reference.mdx` | Source data, units, scale, uncertainty and limitations |
| `interpretation-guide.mdx` | Responsible interpretation with assumptions and counterexamples |
| `case-study.mdx` | Reproducible question, methods, observations and uncertainty |
| `troubleshooting.mdx` | Symptoms, diagnostic steps and safe recovery |
| `policy.mdx` | Owner-controlled applicability, approved terms and revision history |
| `development-history.mdx` | Sourced chronology distinguishing plans and completed work |

## Authoring workflow

1. Choose an existing approved space. Register a new approved space through
   `src/config/spaces.ts`; shared authoring features need no per-space toggles.
2. Start with ordinary Markdown, native Starlight components and the shared catalogue.
   Import custom components from `@authoring` only when useful.
3. Put deliberate media under `public/media/`. Verify redistribution rights,
   descriptive alternatives, intrinsic dimensions and transfer sizes. Wiki embed
   shorthand additionally needs a `src/config/media.ts` registration.
4. Use canonical links or qualified wikilinks and approved tags. Do not reference
   drafts or internal material. Add source versions and applicability boundaries.
5. Run both validation modes and inspect the actual rendered article in both
   appearances and narrow layouts. Automated checks supplement manual verification.
6. Obtain required owner review before publication. Product/legal/scientific facts
   must come from authoritative sources; these templates do not approve them.

## Extending the toolbox

Add a parser capability only after checking native support and syntax conflicts.
Use AST extensions, never whole-document regex substitution. Add reusable Astro
components by responsibility under `src/components/authoring/`, export stable names
from its index, validate properties, reuse shared appearance tokens, and update this
catalogue with syntax, a rendered example, properties, accessibility and limits.
Prefer native components and ordinary Markdown when sufficient. A template needs
only a clear purpose, neutral draft prompts and no platform switch. Custom icons
must use the qualified local Phosphor provenance/notice procedure. Add positive,
negative and base-path fixtures for meaningful new behavior, retaining existing
tests and contrast thresholds. Record internal evidence in ignored reports and
persistent architectural decisions in tracked development context.
