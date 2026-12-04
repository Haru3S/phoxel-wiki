# Phoxel Wiki ? Agent Context

## Project State

- December 3, 2026: owner accepted pre-development research and authorized v0.1.0 ? Foundation.
- No application version initialized yet. The next action is the authorized local pre-development checkpoint, then implementation of 0.1.0. Owner acceptance/version finalization remain separate.
- Branch main, upstream origin/main; initial HEAD 3b56b41. Existing owner files were untracked; the checkpoint will track AGENTS.md, .gitignore, and this context. Reports remain ignored.

## Established Decisions

- Independent static Astro + Starlight Wiki; patched Node 26 LTS, npm, one package-lock.json; Markdown/MDX; native navigation and Pagefind; American English.
- Playwright, axe-core and manual accessibility validation approved. WCAG 2.2 AA baseline plus AAA reading contrast: normal 7:1, large 4.5:1, in both themes. No formal conformance claim.
- Disable Astro CLI telemetry before initialization/development. Use system/local fonts, retain native themes, and limit styling to justified accessibility changes.
- Public content: src/content/docs/. Internal continuity: docs/agents/context.md. Local engineering reports: ignored docs/reports/. Neither internal content nor temporary validation fixtures may enter the final website/search index.
- Owner approved only a Wiki introduction and development status page. No broader hierarchy, branding, migration, policy drafting, version switchers, translations, production workflow, hosting qualification, or deployment.
- Local Conventional Commits are persistently authorized within approved work. Pushes are exclusively the owner's responsibility. Version increments/finalization, releases and deployment need separate owner authorization.
- Repository remains private by owner direction; remote settings are not to be changed. Phoxel is independently maintained, not an incorporated business.

## Current Implementation

- README contains only the repository title. .gitignore covers Node/Astro output, caches, secrets, local artifacts and reports while retaining source/configuration/lockfiles.
- AGENTS.md already contained the owner's detailed local-commit authorization; two older restrictions were reconciled with it for consistency. All other requirements preserved.
- Environment: Windows/PowerShell; Node 26.7.0 and npm 12.0.2. Use .cmd launchers to avoid blocked .ps1 scripts. No execution-policy or global tooling changes authorized.
- Research identified Astro 7.4.14 and Starlight 0.43.2 with compatible declared peers; reverify before selecting actual dependencies. Node 26.7.0 is behind current patched LTS; prefer a verified portable runtime local to this checkout.

## Known Limitations

- No installed application or build exists yet; browser/search/accessibility/output checks remain pending.
- GitHub Pages remains intended hosting, but account eligibility, final URL/base, visibility and deployment qualification are deferred. Private source does not guarantee a private website; GitHub documents visitor IP processing.
- Expressive Code's documented default syntax contrast (5.5:1) needs a supported 7:1 setting plus rendered checks. Preserve native accessibility features and check non-code reading content separately.
- No other Phoxel repository inspected. MDX must be treated as trusted executable build input. Native Pagefind avoids an external search backend; that is not a zero-data-processing guarantee.

## Current Goals

- Create the approved pre-development checkpoint, record its hash, and implement/validate v0.1.0 Foundation within the owner's pasted authorization.
- Reverify releases/security, select patched process-local runtime, initialize without overwriting owner files, establish minimum content and validation, maintain report/context, and preserve meaningful local commits.

## Next Goals

- Owner review and acceptance after implementation. Do not finalize 0.1.0 or begin a subsequent cycle without authorization. Future hierarchy, identity, migration and hosting work remain proposals.

## Pending Owner Decisions

- Acceptance and eventual finalization after validation; future public hierarchy/identity/product applicability and migration sources.
- Eventual hosting/account/visibility/URL choices, deferred in this cycle.

## Validation State

- Accepted pre-development phase: environment/Git inspection, 50 ignore probes, source research, reference/whitespace review. Its report is a historical record of that phase's authorization.
- Current scope: implementation checks not run yet. No deployment/publication readiness or WCAG conformance claim.

## Relevant References

- AGENTS.md and README.md.
- docs/reports/pre-development-research.md (accepted historical research; ignored).
- Current detailed engineering record will be docs/reports/v0.1.0-foundation.md (ignored).
- Official current references: https://starlight.astro.build/getting-started/ ; https://starlight.astro.build/reference/configuration/ ; https://docs.astro.build/en/install-and-setup/ ; https://astro.build/telemetry/ ; https://www.w3.org/TR/WCAG22/
