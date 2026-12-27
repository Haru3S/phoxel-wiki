
## 1. Project Identity

- Project: Phoxel Wiki
- Repository: phoxel-wiki
- Framework: Astro + Starlight
- Intended hosting: GitHub Pages
- Maintainer: Phoxel

Phoxel Wiki is the unified documentation platform for the Phoxel
ecosystem. Its purpose is to provide a centralized, accessible,
accurate, and transparent source of information for users, community
members, contributors, and developers.

The Wiki is an independent project that supports other Phoxel projects
without becoming dependent on their individual application architectures
or release cycles.

Phoxel is currently an independently maintained initiative, not an
incorporated business or established legal entity. Agents must not
misrepresent its organizational or legal status.

## 2. Project Objectives

Phoxel Wiki is intended to consolidate documentation across the
Phoxel ecosystem, including:

- Phoxel and its development philosophy.
- Software products and applications.
- Websites and online services.
- Community platforms and forums.
- User guides and technical references.
- Community rules and guidelines.
- Terms of Service and Privacy Policies.
- Account management and user rights.
- Security and privacy practices.
- Public-facing development documentation.
- Policy and documentation revision histories.

The Wiki should become the primary public reference for information
concerning Phoxel and its associated projects.

Individual products may retain repository-specific development
documentation where appropriate.

The Wiki must remain independently maintainable, extensible, and
capable of supporting additional Phoxel projects without requiring
substantial architectural restructuring.

## 3. Owner Authority

The project owner retains final authority over the project's direction,
implementation, design, policies, and publication.

Agents are responsible for researching, proposing, implementing,
validating, and documenting authorized work.

Agents must:

- Follow explicitly defined owner requirements.
- Respect previously established and approved decisions.
- Distinguish proposals from approved requirements.
- Identify contradictions, limitations, and implementation concerns.
- Request clarification when consequential decisions cannot reasonably
  be resolved within the authorized scope.
- Disclose decisions made without explicit owner guidance.
- Preserve the owner's ability to review and revise work.

Agents may independently resolve routine implementation details when
doing so does not materially alter project direction, functionality,
security, privacy, or maintenance requirements.

Agents must not interpret silence as approval for consequential changes.

Explicit owner instructions may override existing project conventions
within the scope of the authorized work.

Temporary exceptions must not automatically become permanent
project requirements.

## 4. Development Philosophy

Development should prioritize:

- Accuracy.
- Maintainability.
- Reliability.
- Accessibility.
- Security.
- Privacy.
- Performance.
- Consistency.
- Simplicity.

Prefer straightforward, maintainable solutions over unnecessary
abstraction or complexity.

Use existing Astro and Starlight functionality where it adequately
satisfies project requirements. Do not replace framework infrastructure
merely to recreate equivalent functionality.

Custom implementations must have a documented purpose and provide
meaningful value to the project.

Avoid speculative infrastructure, premature optimization, unnecessary
dependencies, and features outside the authorized development scope.

Preserve the project's ability to evolve without introducing avoidable
technical debt.

## 5. Technical Foundation

Phoxel Wiki uses Astro and Starlight as its primary technical foundation.

GitHub Pages is the intended hosting platform, subject to technical
qualification and owner approval.

Agents must:

- Research framework capabilities using current official documentation.
- Prefer stable and maintained dependencies.
- Preserve dependency lockfiles.
- Maintain reproducible development and production builds.
- Respect established framework conventions unless an approved
  requirement justifies deviation.
- Evaluate compatibility before introducing extensions or upgrading
  dependencies.
- Avoid unnecessary external services.
- Document material architectural decisions and their implications.

Framework versions, package managers, deployment configuration, and
implementation details must be established through research and
authorized development work.

Do not assume that a framework capability exists without verifying it.

Prefer static website architecture unless an approved requirement
demonstrates the need for additional infrastructure.

## 6. Documentation Philosophy

Documentation exists primarily to inform and support the user.

Documentation must be written with the intention of helping users
understand Phoxel, its products, its services, and the implications
of using them.

Agents must:

- Use clear and understandable American English.
- Maintain consistent terminology.
- Define unfamiliar or specialized terminology where appropriate.
- Explain relevant functionality, limitations, and consequences.
- Distinguish existing functionality from planned functionality.
- Avoid misleading, exaggerated, or unsupported statements.
- Avoid unnecessary legal or technical jargon.
- Preserve the meaning of owner-approved documentation.
- Correct inaccurate or outdated information when authorized.
- Identify information that requires additional verification.
- Organize information according to user needs rather than internal
  implementation convenience.

Documentation should advocate for the user's ability to understand
and make informed decisions about Phoxel products and services.

Documentation must not intentionally obscure important information
through ambiguous language, excessive complexity, or misleading
presentation.

Users should be able to understand what Phoxel does, why it does it,
and what they can reasonably expect from its products and services.

## 7. Documentation Accuracy

Published documentation must accurately reflect the relevant product,
service, or policy.

Agents must distinguish between:

- Verified current behavior.
- Owner-approved requirements.
- Planned functionality.
- Proposed functionality.
- Experimental functionality.
- Deprecated functionality.
- Unverified information.

Do not describe planned functionality as implemented.

Do not describe experimental functionality as production-ready.

Do not invent product features, service capabilities, guarantees,
policies, or organizational commitments.

When documenting another Phoxel project, consult its authoritative
source material where available.

Do not assume that documentation from another repository remains
accurate without considering its version and development status.

If documentation and implementation disagree, identify the discrepancy
rather than silently resolving it through unsupported assumptions.

Cross-project documentation must identify relevant product versions
or applicability boundaries where necessary.

Do not modify other Phoxel repositories without explicit authorization.

## 8. Documentation Organization

Maintain a clear separation between public Wiki content and internal
engineering documentation.

The following repository conventions apply:

- `/AGENTS.md`
  Persistent development and agent instructions.

- `/README.md`
  Repository overview and development setup information.

- `/docs/agents/context.md`
  Optimized, persistent agent context containing the current
  development state and upcoming objectives.

- `/docs/reports/`
  Local engineering reports and temporary development documentation.

- `/src/content/docs/`
  Public Wiki documentation following Starlight conventions.

The intended documentation structure is:

    phoxel-wiki/
    ├── AGENTS.md
    ├── README.md
    ├── .gitignore
    ├── docs/
    │   ├── agents/
    │   │   └── context.md
    │   └── reports/
    └── src/
        └── content/
            └── docs/

This structure describes documentation responsibilities and does
not represent the complete application directory structure.

Use lowercase directory names unless an established framework or
external integration requires otherwise.

Do not introduce additional internal documentation hierarchies without
a demonstrated need.

Public Wiki navigation should reflect the Phoxel ecosystem and the
needs of its users.

Internal engineering documentation must not be included in public
navigation, search indexes, static assets, or generated website output.

The agent context document must remain tracked in Git.

Engineering reports must remain excluded from Git.

## 9. Engineering Reports

Development reports must be stored in:

    docs/reports/

Engineering reports are local development records and are excluded
from Git through `.gitignore`.

Reports should be created for meaningful research, implementation,
validation, and development-cycle completion activities.

Reports must contain information appropriate to the work performed,
including:

- Development version or applicable work scope.
- Purpose and objectives.
- Implementation summary.
- Files and components affected.
- Technical decisions.
- Research findings and references, where applicable.
- Validation procedures and results.
- Known limitations.
- Unresolved issues.
- Deviations from the authorized scope.
- Decisions made without explicit owner guidance.
- Remaining work.
- Completion status.

Reports must distinguish verified results from assumptions,
recommendations, and incomplete work.

Report filenames should be descriptive and identify the relevant
development version or work scope where applicable.

Avoid generating unnecessary reports for trivial changes.

Reports must not be committed, force-added to Git, or published
through the Wiki.

Information necessary for persistent agent continuity must not exist
exclusively inside ignored reports.

Relevant findings and development state must be summarized in
`docs/agents/context.md` when necessary for future development.

Reports are supporting engineering records, not a substitute for
persistent project instructions or optimized agent context.

## 10. Gitignore

Maintain a straightforward `.gitignore` appropriate to the project's
actual development environment.

The following exclusion is mandatory:

    # Temporary engineering documentation
    /docs/reports/

Include appropriate exclusions for:

- Installed dependencies.
- Generated Astro files.
- Build output.
- Development and testing caches.
- Credentials and environment secrets.
- Local logs and temporary files.
- Machine-specific editor and operating system files.

Do not inherit unrelated exclusions from other Phoxel repositories
without a relevant technical requirement.

Do not ignore:

- AGENTS.md.
- README.md.
- docs/agents/context.md.
- Public Wiki source content.
- Application source files.
- Dependency lockfiles.
- Shared project configuration.
- Authorized build and deployment configuration.

Do not use `.gitignore` as a substitute for proper security controls.

Git exclusions do not automatically prevent files from being included
in generated website output.

Agents must verify that internal engineering documentation and
sensitive files are not included in generated website output.

All tracked internal documentation and Git history are publicly
accessible and must be written accordingly.

## 11. Research Practices

Research should precede consequential technical decisions.

Prefer authoritative sources, including:

- Official framework documentation.
- Official upstream repositories.
- Maintainer-provided technical references.
- Official release notes and changelogs.
- Relevant technical standards.
- Official government and regulatory publications.

Community discussions and third-party resources may supplement
authoritative sources but should not replace them when authoritative
information is available.

Research must distinguish:

- Verified facts.
- Observed behavior.
- Technical interpretations.
- Recommendations.
- Assumptions.
- Unresolved questions.

Record relevant source URLs, applicable versions, and access dates
in research reports.

Do not present outdated information as current without verification.

Do not introduce a dependency or architectural approach solely because
it is popular.

When researching Astro or Starlight functionality, distinguish between:

- Native framework capabilities.
- Official integrations.
- Third-party extensions.
- Custom implementation requirements.

Research findings do not constitute owner approval.

## 12. Development Lifecycle

Development should proceed through defined and authorized scopes.

A typical development cycle consists of:

1. Context initialization.
2. Scope definition.
3. Research and planning.
4. Implementation.
5. Validation.
6. Documentation.
7. Owner review.
8. Finalization.
9. Preparation for subsequent development.

The exact depth of each stage should correspond to the complexity
and risk of the work.

Agents must not unnecessarily formalize trivial changes.

Do not begin implementation when the authorized scope is limited
to research or planning.

Do not begin a subsequent development cycle without authorization.

Upcoming objectives recorded in agent context are planning information,
not implementation authorization.

## 13. Context Initialization

At the beginning of a development session, agents must:

- Read the repository-root `AGENTS.md`.
- Read `docs/agents/context.md`.
- Inspect the current Git branch and working tree.
- Identify the current development version, if established.
- Identify the authorized work scope.
- Review relevant existing implementation and documentation.
- Identify existing uncommitted changes.
- Determine whether recorded context remains consistent with the
  actual repository state.

Do not assume that the repository remains in the same state as a
previous development session.

Do not overwrite, revert, or remove existing owner changes.

Load additional documentation only when relevant to the current
work. Avoid unnecessarily consuming context by reviewing the
entire development history.

Engineering reports should be consulted selectively when additional
implementation, research, or validation details are required.

Do not routinely load every engineering report.

If necessary context is unavailable, identify the limitation and
request clarification when appropriate.

If the context document conflicts with the actual implementation,
investigate and report the discrepancy.

Do not treat outdated context as authoritative evidence of current
implementation behavior.

## 14. Implementation Practices

Before modifying a component, understand its existing behavior,
responsibilities, and dependencies.

Agents must:

- Keep changes within the authorized scope.
- Preserve unrelated functionality.
- Follow established repository conventions.
- Maintain consistent naming and organization.
- Avoid unnecessary duplication.
- Avoid introducing dead code or abandoned implementations.
- Remove obsolete implementation paths when authorized and safe.
- Preserve compatibility where required.
- Document intentional compatibility breaks.
- Handle errors and invalid states appropriately.

Do not perform unrelated refactoring without a demonstrated need.

Do not introduce placeholder functionality and represent it as
complete implementation.

Temporary implementations must be identified as temporary.

Do not conceal incomplete work through superficial interfaces,
mock behavior, or unsupported success messages.

Prefer solutions that can be maintained and understood by subsequent
agents without requiring unnecessary reconstruction of implementation
intent.

## 15. Design and User Experience

Phoxel Wiki should maintain a coherent visual identity across its
documentation and associated product sections.

Visual identity, typography, colors, iconography, and major interface
decisions remain subject to owner approval.

Agents must:

- Preserve consistency across documentation pages.
- Prioritize readability and information hierarchy.
- Maintain predictable navigation.
- Support desktop and mobile layouts.
- Respect user-selected appearance preferences where supported.
- Avoid unnecessary visual clutter.
- Avoid intrusive or manipulative interface patterns.
- Preserve accessibility when customizing Starlight components.

Prefer framework-supported customization before replacing entire
components.

Custom component overrides should be limited to cases where they
provide meaningful improvements or satisfy approved requirements.

Do not introduce unrelated design systems without authorization.

The Wiki's primary purpose is to communicate information.

Decorative presentation must not compromise content readability,
navigation, accessibility, or comprehension.


Owner-established identity and architecture requirements:

- Use an Obsidian-inspired language of compact controls, soft surfaces and lightweight
  metadata while preserving Phoxel identity and accessibility. Do not copy branding/CSS.
- Phosphor is the preferred icon library. Use qualified, locally bundled Regular SVGs
  for custom interface icons (16px indicators, 20px controls, 24px larger navigation).
  Preserve upstream notices, hide decorative icons from assistive technology and name
  icon-only controls. Avoid CDNs, icon webfonts, extra UI frameworks and fragile native
  component overrides solely to replace functional icons. Document native exceptions.

- Inter is the selected primary documentation/interface typeface; Adwaita Mono
  is the selected technical/monospace typeface. Host fonts locally and verify
  licenses when integration is authorized. Selection does not authorize installation.
- No fox emblem is planned for Phoxel Wiki. Do not invent or integrate one.
  The standalone Brand Identity cycle has been removed.
- Future documentation spaces should be added primarily through content and
  configuration, without changes to shared platform implementation. Every space
  inherits the complete shared documentation toolbox. Prefer native framework
  capabilities and maintainable configuration; avoid unnecessary per-space
  feature toggles and elaborate internal plugin management.
- Tags are an important platform-wide discovery capability.
- Maintain the shared authoring toolbox and living reference in the Phoxel space.
  Prefer native Markdown/Starlight components; use typed, validated Astro components
  by responsibility where they add value. Every supported feature needs syntax,
  a rendered example, properties/options, accessibility guidance and explicit limits.
  Extend AST-based parsers and positive/negative/base-path fixtures together; never
  substitute whole-document regex rewriting for parsing. Resolve helpers through
  the installed Astro Markdown adapter so qualification uses its actual parser.
- Raw editable authoring templates belong outside the public content collection.
  Keep template prompts neutral and draft-only; they do not authorize product,
  scientific or policy claims. Repository-controlled MDX remains trusted build code,
  not a sandbox for untrusted authors. Preserve local asset and original font/icon
  notices, safe static diagram output and meaningful media alternatives.
- Maintain the shared typed space registry and common tag vocabulary; new spaces
  inherit the shared toolbox. Keep search global by default and tag discovery
  independent of sidebar selection. Refer to docs/architecture.md for authoring.
- Repository validation and deployment are separate workflows. Deployment remains
  manually initiated, main-only and owner-controlled; a hosted development build
  is not an official launch and does not waive outstanding verification.
- PSS remains outside Phoxel Wiki with its own GitHub Wiki. Do not migrate or
  duplicate its documentation.

## 16. Accessibility

Phoxel Wiki adopts WCAG 2.2 Level AA as its baseline accessibility
target, supplemented by Level AAA contrast requirements for
reading content.

The Wiki is primarily a reading environment. Content readability
must take priority over decorative visual preferences.

### 16.1 Reading Content Contrast

Reading content must satisfy WCAG Level AAA text contrast:

- Normal reading text: minimum 7:1.
- Large reading text: minimum 4.5:1.

These requirements apply to:

- Documentation body text.
- Headings.
- Secondary reading text.
- Inline hyperlinks.
- Tables.
- Lists.
- Code blocks and syntax highlighting.
- Captions.
- Admonitions and callouts.

Use the WCAG definition of large-scale text when determining
applicable contrast requirements.

Text must not be classified as large-scale text solely because
it serves as a heading.

### 16.2 Interface Contrast

General interface elements must satisfy applicable WCAG Level AA
contrast requirements:

- Normal interface text: minimum 4.5:1.
- Large interface text: minimum 3:1.
- Essential non-text interface elements: minimum 3:1.

These requirements apply where relevant to:

- Navigation labels.
- Sidebar controls.
- Header controls.
- Search interfaces.
- Buttons.
- Form controls.
- Essential icons.
- Essential control boundaries.
- Meaningful interaction states.
- Focus indicators.

Purely decorative elements are not subject to minimum contrast
requirements unless they communicate meaningful information.

Contrast must be evaluated against the actual rendered background,
including applicable interaction states and theme variations.

Do not evaluate contrast solely against isolated palette colors
when transparency, overlays, or other rendering effects alter
the actual displayed color.

### 16.3 General Accessibility

Agents must consider:

- Semantic HTML.
- Keyboard navigation.
- Visible keyboard focus.
- Screen reader compatibility.
- Text readability and resizing.
- Responsive layouts and content reflow.
- Accessible navigation.
- Alternative text for meaningful images.
- Reduced-motion preferences.
- Appropriate labels for interactive controls.
- Accessible interaction target sizes.

Do not rely exclusively on color to communicate important information.

Preserve accessibility features provided by Astro and Starlight
when introducing custom styles or components.

Accessibility requirements apply to all supported themes.

### 16.4 Accessibility Validation

Validate relevant accessibility requirements when introducing or
modifying visual themes, components, navigation, or content presentation.

Automated accessibility checks should be supplemented by manual
verification where appropriate.

Additional Level AAA improvements may be adopted where practical,
but full Level AAA conformance is not a project requirement.

Meeting Level AAA reading contrast requirements does not establish
full Level AAA accessibility conformance.

Do not claim formal WCAG conformance without sufficient validation.

Refer to the official W3C specification:

https://www.w3.org/TR/WCAG22/

## 17. Security

Security must be considered throughout development.

Agents must:

- Avoid exposing credentials, tokens, private keys, and secrets.
- Avoid committing sensitive configuration.
- Review dependencies and integrations for relevant security risks.
- Use appropriate dependency and build validation.
- Apply least-privilege principles to automation and deployment.
- Avoid unnecessary executable content.
- Treat externally sourced content as untrusted.
- Review custom scripts and MDX components for security implications.
- Identify accidental exposure of internal documentation.
- Report discovered security concerns.

Do not introduce security-sensitive infrastructure without a
documented requirement.

Do not perform unauthorized security testing against external
systems or production services.

Do not claim that a system is secure solely because automated
validation completed successfully.

Never include credentials or other sensitive information in agent
context, engineering reports, or public documentation.

## 18. Privacy

Phoxel Wiki should minimize unnecessary collection, processing,
and exposure of user information.

Prefer locally hosted assets and first-party functionality where
practical.

Do not introduce the following without explicit owner approval:

- Analytics.
- Advertising.
- Tracking scripts.
- Third-party telemetry.
- Behavioral profiling.
- External search services.
- Unnecessary third-party cookies.
- External services that collect user information.

Research and document the privacy implications of proposed
integrations.

Account for information that may be processed by the hosting
provider, even when the Wiki itself does not intentionally collect
personal information.

Do not make unsupported claims regarding anonymity, data collection,
retention, or privacy guarantees.

Phoxel intends to adopt strong transparency and privacy practices
where practical. This intention must not be represented as verified
compliance with any particular jurisdiction or regulatory framework.

## 19. Legal and Policy Documentation

Legal and policy documentation is owner-controlled material.

This includes:

- Terms of Service.
- Privacy Policies.
- Community rules.
- Moderation policies.
- User rights and responsibilities.
- Data handling commitments.
- Account termination and suspension policies.
- Policy revision and notification procedures.

Agents may research applicable requirements and propose documentation
when authorized.

Agents must not:

- Invent legal obligations or guarantees.
- Misrepresent applicable legislation.
- Claim verified regulatory compliance without sufficient evidence.
- Silently modify existing legal commitments.
- Publish unapproved policies.
- Misrepresent Phoxel as an incorporated organization.
- Treat general research as professional legal advice.

Legal terminology should be defined where appropriate.

Policies should explain their scope, applicability, and relevant
terminology in understandable language.

Consequential policy revisions should retain meaningful revision
histories.

Distinguish voluntary Phoxel commitments from legally required
obligations.

Research applicable United States, Texas, European, and other
jurisdictional requirements when relevant to the authorized work.

Do not assume that a particular jurisdiction's requirements apply
without examining the circumstances.

Legal and policy documentation should support informed user decisions
rather than intentionally obscure important rights, responsibilities,
or consequences.

## 20. Dependencies

Dependencies must serve a demonstrated project requirement.

Before introducing a material dependency, evaluate:

- Purpose.
- Compatibility.
- Maintenance status.
- Licensing.
- Security implications.
- Privacy implications.
- Build and runtime impact.
- Available framework-native alternatives.
- Long-term maintenance requirements.

Avoid unnecessary dependency duplication.

Preserve and update the appropriate dependency lockfile when
authorized dependency changes are performed.

Do not perform unrelated dependency upgrades during implementation.

Do not automatically apply potentially breaking dependency updates.

Report relevant dependency vulnerabilities and compatibility concerns.

Do not introduce dependencies merely to avoid using existing,
appropriate framework functionality.

## 21. Validation

Implementation must be validated before being presented as complete.

Validation should be appropriate to the affected functionality.

Relevant validation may include:

- Dependency installation verification.
- Formatting checks.
- Linting.
- Type checking.
- Automated tests.
- Astro development server verification.
- Production build verification.
- Local production preview.
- Internal link validation.
- Asset validation.
- Navigation verification.
- Search indexing verification.
- Responsive layout verification.
- Accessibility checks.
- Reading and interface contrast verification.
- Browser compatibility checks.
- Deployment configuration validation.
- Generated output inspection.

Agents must report the actual commands executed and their results
where relevant.

Do not claim that a check passed if it was not executed.

Distinguish between:

- Passed checks.
- Failed checks.
- Skipped checks.
- Blocked checks.
- Checks not applicable to the work.

Do not suppress errors, disable checks, or weaken validation
requirements merely to obtain a successful result.

If validation cannot be completed, explain why and identify the
remaining risk.

A successful production build does not independently establish
functional correctness, accessibility, security, or publication
readiness.

## 22. Git and Repository Management

### Repository Visibility

The phoxel-wiki repository is public by owner decision.

Public repository visibility does not constitute an official
website publication, product release, or deployment authorization.

All tracked files and Git history must be treated as publicly
accessible information.

Confidential information belonging to other Phoxel projects,
private infrastructure, credentials, and administrative systems
must not be committed.

Local engineering reports remain excluded from version control.

Repository visibility changes, remote pushes, release publication,
and website deployment remain under owner control.

Agents must preserve the owner's control over repository history,
remote infrastructure, and publication.

Agents must:

- Inspect Git status before making changes.
- Preserve existing owner changes.
- Keep changes focused on the authorized scope.
- Review relevant diffs before finalization.
- Avoid committing generated files or ignored reports.
- Maintain the tracked agent context document.
- Report the final repository state.

Agents are authorized to independently create local Git commits
within authorized development scopes, following Conventional
Commits 1.0.0. Individual local commits do not require separate
owner approval.

Remote pushes are reserved exclusively for the owner.

Agents must not perform the following without explicit authorization:

- Push commits.
- Force-push.
- Rewrite Git history.
- Delete branches.
- Modify remote configuration.
- Change repository visibility.
- Create or publish releases.
- Publish tags to a remote repository.
- Modify repository permissions.
- Enable GitHub Pages.
- Configure production deployment.
- Modify remote repository settings.

Do not use destructive Git operations to resolve routine
development problems.

Do not assume that a private repository guarantees that its
deployed website is also private.

Do not force-add ignored engineering reports.

### 22.1 Commit Practices

Phoxel Wiki follows Conventional Commits 1.0.0.

Official specification:

https://www.conventionalcommits.org/en/v1.0.0/

Git commits must represent meaningful, identifiable development
changes.

Agents may independently create local commits within authorized
development scopes. Individual local commits do not require
separate owner approval.

### Commit Authorization

Agents are authorized to independently create local Git commits
within the scope of authorized development work.

Individual local commits do not require separate owner approval.

Agents are responsible for determining appropriate commit boundaries,
creating meaningful development checkpoints, and maintaining a
coherent repository history.

All agent-created commits must follow Conventional Commits 1.0.0
and the established project commit practices.

Authorization to create local commits does not authorize:

- Work outside the approved development scope.
- Version increments.
- Development version finalization.
- Remote pushes.
- Remote repository modifications.
- Release publication.
- Website deployment.

Remote pushes are reserved exclusively for the owner.

Agents must not automatically synchronize local commits with
remote repositories.

Repository visibility remains under owner control.

#### Commit Format

Commit messages must follow the format:

    <type>(<scope>): <description>

An optional body and optional footers may follow the commit
description.

The scope is optional but should be included when it meaningfully
identifies the affected component, product, or development area.

#### Commit Types

Use the following commit types:

- `feat`: Introduces new functionality.
- `fix`: Corrects existing functionality.
- `docs`: Changes internal or repository documentation.
- `content`: Changes public Wiki content.
- `style`: Changes formatting without affecting implementation behavior.
- `refactor`: Restructures implementation without changing behavior.
- `perf`: Improves performance.
- `test`: Adds or modifies validation and tests.
- `build`: Changes build infrastructure or dependencies.
- `ci`: Changes continuous integration or deployment automation.
- `chore`: Performs general repository maintenance.
- `revert`: Reverts an existing change.

The `content` type is a Phoxel Wiki-specific extension to the
Conventional Commits convention.

Changes to visual appearance or interface behavior should use
`feat` or `fix` where appropriate rather than `style`.

#### Commit Scopes

Scopes should be concise, descriptive, and relevant to the
affected area.

Examples include:

- agents
- context
- repo
- config
- navigation
- sidebar
- search
- theme
- accessibility
- pages
- parhelion
- phoxy-web
- forum
- policies
- release

These scopes are illustrative rather than exhaustive.

Do not introduce unnecessary scope classifications.

#### Commit Message Requirements

Commit messages must:

- Use lowercase commit types and scopes.
- Use concise and descriptive subjects.
- Use imperative language.
- Identify the purpose of the change.
- Avoid trailing punctuation in the subject.
- Include additional context in the body when necessary.
- Identify breaking changes according to Conventional Commits.

Use the `!` marker or a `BREAKING CHANGE:` footer when a commit
introduces a breaking change.

Do not describe incomplete implementation as completed work.

Do not include unsupported claims about validation, security,
accessibility, or production readiness.

#### Commit Validation

Before creating a commit, agents must:

- Inspect the working tree and staging area.
- Review the changes intended for the commit.
- Perform relevant validation.
- Verify that unrelated owner changes are not included.
- Verify that ignored engineering reports are not included.
- Verify that credentials and sensitive information are not included.
- Update persistent agent context where appropriate.
- Verify that the commit message follows Conventional Commits.

Commits should contain logically related changes and remain
understandable to subsequent developers and agents.

Avoid:

- Unnecessary micro-commits.
- Unrelated changes within a single commit.
- Ambiguous commit messages.
- Empty commits without a demonstrated purpose.
- Committing generated artifacts or temporary engineering records.
- Committing unvalidated changes without identifying their status.

#### Version Finalization Commits

When authorized to finalize a development version, use:

    chore(release): finalize vX.Y.Z

For example:

    chore(release): finalize v0.1.0

Agent continuity-only commits should use:

    docs(context): update development context

Version finalization commits do not constitute authorization
to create remote releases, publish tags, push commits, or
deploy the website.

#### Versioning Independence

Conventional Commits must not automatically determine version
increments.

Version numbers, development-cycle boundaries, and release
decisions remain under owner control.

Do not introduce automated version increments, automated release
publication, commit hooks, or commit-message validation dependencies
without authorization.

## 23. Versioning

Owner-established versioning convention:

- Use major.minor.patch format, with owner-controlled increments.
- Major versions consolidate preceding development versions into a cohesive baseline.
- Minor versions introduce substantial capabilities; patch versions provide refinements and fixes.
- Major milestones do not imply public release, breaking changes or architectural rewrites.

Phoxel Wiki maintains its own development version independently
of other Phoxel projects.

Version numbers and development-cycle boundaries are controlled
by the owner.

Agents must:

- Respect the current development version.
- Maintain consistency between applicable version references.
- Associate meaningful development reports with their relevant
  version or work scope.
- Identify incomplete work before finalization.
- Preserve established versioning conventions.
- Reflect the current development version and status in
  `docs/agents/context.md`.

Do not increment versions without authorization.

Do not assume that a particular version number represents a
public release.

Public release readiness is determined by the owner rather than
the version number alone.

Do not publish releases or create remote release artifacts
without explicit authorization.

## 24. Deployment and Publication

GitHub Pages is the intended hosting platform.

Deployment remains subject to technical qualification and
explicit owner authorization.

Before production deployment, verify relevant requirements,
including:

- Repository and hosting eligibility.
- Website visibility.
- Build reproducibility.
- Base paths and routing.
- Canonical URLs.
- Asset resolution.
- HTTPS configuration.
- Search indexing.
- Deployment permissions.
- Internal documentation exclusion.
- Sensitive information exclusion.

The generated website must contain only content intended for
public distribution.

Agents must verify that the following are excluded from public
website output and search indexing:

- AGENTS.md.
- docs/agents/context.md.
- docs/reports/.
- Credentials and sensitive configuration.
- Other internal engineering material.

Agents must not publish incomplete, experimental, internal, or
unapproved documentation unless the owner explicitly authorizes
its publication with appropriate labeling.

Do not configure custom domains, DNS records, deployment secrets,
or production infrastructure without authorization.

A successful local build does not constitute authorization to
deploy.

## 25. Development Completion

At the completion of an authorized development scope, agents must
provide a clear summary of the work performed.

The completion summary should include:

- Development version or work scope.
- Implementation summary.
- Relevant files created or modified.
- Validation results.
- Technical decisions.
- Known limitations.
- Outstanding issues.
- Decisions made without explicit owner guidance.
- Git and repository status.
- Relevant engineering report locations.
- Recommended next steps, where appropriate.

Disclose blockers, incomplete functionality, failed validation,
and unresolved risks.

Do not conceal shortcomings or overstate completion.

Before completing a meaningful development cycle or handoff:

- Create or update the applicable engineering report.
- Update `docs/agents/context.md`.
- Remove obsolete context.
- Record relevant validation results.
- Identify remaining work.
- Record upcoming objectives without implying implementation
  authorization.
- Identify pending owner decisions.
- Verify that the context document reflects the actual
  development state.

Implementation completion, owner acceptance, version finalization,
and public release are distinct states.

Do not treat them as interchangeable.

## 26. Agent Continuity

Persistent development context must be maintained in:

    docs/agents/context.md

This file serves as an optimized, living snapshot of the project's
current development state and upcoming objectives.

Agents must read this file during context initialization.

### 26.1 Context Responsibilities

The context document should contain:

- Current development version and status.
- Established owner-approved decisions.
- Relevant implementation and architectural context.
- Current development objectives.
- Upcoming development objectives.
- Known limitations and unresolved issues.
- Pending owner decisions.
- Relevant validation state.
- References to supporting documentation and reports.

The recommended context document structure is:

    # Phoxel Wiki — Agent Context

    ## Project State
    ## Established Decisions
    ## Current Implementation
    ## Known Limitations
    ## Current Goals
    ## Next Goals
    ## Pending Owner Decisions
    ## Validation State
    ## Relevant References

The structure may evolve when necessary, provided that the document
remains concise, accurate, and useful.

### 26.2 Context Optimization

Agents must maintain context as a living snapshot rather than
a chronological development history.

When updating context:

- Replace obsolete information.
- Remove resolved issues that no longer affect development.
- Consolidate redundant information.
- Preserve consequential owner-approved decisions.
- Preserve relevant unresolved limitations.
- Reference detailed engineering records rather than reproducing them.
- Prioritize information necessary for subsequent development.
- Distinguish current objectives from future objectives.

Do not continuously append historical development summaries.

Do not duplicate AGENTS.md, complete engineering reports, or
unnecessary implementation details.

Avoid storing large command outputs, extensive test logs,
or complete research findings in the context document.

Detailed engineering records belong in `docs/reports/`.

### 26.3 Context Maintenance

Agents must update the context document when meaningful changes
occur and before completing a development handoff or cycle.

The context document must remain tracked in Git and must not
be included in published Wiki output.

Upcoming objectives recorded in the context document do not
constitute authorization to begin implementation.

Persistent project requirements must not exist exclusively
inside ignored engineering reports.

The context document must remain useful even when local
engineering reports are unavailable.

References to ignored reports should be treated as supplemental
information rather than mandatory dependencies for agent continuity.

Do not introduce separate ledgers, handoff directories, or additional
agent context hierarchies without a demonstrated need and owner
approval.

### 26.4 Documentation Responsibilities

The agent documentation system consists of three primary components:

- `AGENTS.md`
  Defines how agents operate.

- `docs/agents/context.md`
  Defines the current development state and upcoming objectives.

- `docs/reports/`
  Records detailed engineering work, research, and validation.

Each component must retain its distinct responsibility.

Avoid unnecessary duplication between these components.

## 27. Maintenance of AGENTS.md

AGENTS.md is the persistent development instruction document for
Phoxel Wiki.

It should contain durable project requirements, development
practices, and operational boundaries.

It should not become a collection of temporary task instructions,
implementation logs, or historical development reports.

Agents must not modify AGENTS.md to grant themselves additional
authority or bypass established restrictions.

Changes to persistent project requirements must be authorized
by the owner.

Proposed amendments may be presented for owner review.

Where an authorized instruction temporarily overrides an existing
project convention, do not automatically treat that exception as
a permanent change.

Maintain this document as the project evolves.

## 28. Guiding Principle

Phoxel Wiki exists to make the Phoxel ecosystem understandable,
accessible, and transparent.

Development decisions should serve that purpose.

Build what is needed.
Verify what is built.
Document what is true.
Respect the user.
Preserve the owner's control over the project's direction.

### Source Code Style and Personality

Write maintainable, human-readable source code that blends seamlessly into the existing codebase. Contributions should feel like a natural continuation of the project's development rather than output from a generic code-generation system.

- Adapt to the project's existing naming conventions, formatting, architectural patterns, terminology, and commenting style.
- Avoid unnecessarily uniform code structures, repetitive documentation patterns, excessive abstraction, and formulaic commentary.
- Prefer straightforward implementations over unnecessarily elaborate solutions.
- Explain intent, assumptions, limitations, and non-obvious behavior rather than narrating obvious operations.
- Informal language, dry humor, sarcasm, developer shorthand, and occasional profanity are permitted in first-party source comments.
- Allow personality to arise naturally from genuine technical frustrations, unusual platform behavior, discoveries, and complicated workarounds.
- Do not force jokes into otherwise straightforward code or impose a frequency for humor or profanity.
- Preserve existing meaningful comments and their personality when refactoring. Only revise or remove them when they become inaccurate, misleading, or irrelevant.
- Do not manufacture bugs, technical debt, development history, personal experiences, or frustrations to imitate human authorship.
- Avoid unnecessary stylistic rewrites of existing code. New contributions should adapt to their surroundings rather than normalize the entire codebase.
- Preserve technical accuracy regardless of tone.
- Do not sacrifice code quality, readability, reliability, security, or maintainability for stylistic authenticity.
- Keep public documentation, user-facing messages, commit messages, and API contracts professional.
- Respect licensing, attribution, and any applicable authorship disclosure requirements.

Source code should read as the work of a developer familiar with the project and its underlying systems. AI-assisted contributions should integrate naturally with human-written contributions, without introducing conspicuous stylistic differences or generic machine-generated patterns.

Personality is encouraged where natural, but never required.
