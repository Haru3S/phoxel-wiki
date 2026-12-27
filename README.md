<div align="center">
<picture>
  <source media="(prefers-color-scheme: dark)" srcset=".github/assets/phoxel-wiki-on-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset=".github/assets/phoxel-wiki-on-light.svg" />
  <img src=".github/assets/phoxel-wiki-on-light.svg" alt="Phoxel Wiki logo" width="500" />
</picture>
</div>

<h3 align="center">Phoxel Wiki</h3>

<h6 align="center">/ˈfɑksəl ˈwɪki/</h6>

<p align="center">
    <img src=".github/assets/TransFlag%20Colours.svg" alt="Transgender pride colours" width="400" />
</p>

<p align="center">
    <a href="package.json">
        <img
            alt="Development version 0.2.0"
            src="https://img.shields.io/badge/Version-0.2.0-FF7800?style=for-the-badge&amp;labelColor=17121F"
        />
    </a>
    <a href="#technical-foundation">
        <img
            alt="Astro 7.4.14"
            src="https://img.shields.io/badge/Astro-7.4.14-C044FF?style=for-the-badge&amp;labelColor=17121F"
        />
    </a>
    <a href="#how-to-use">
        <img
            alt="Status In development"
            src="https://img.shields.io/badge/Status-Development-FF6252?style=for-the-badge&amp;labelColor=17121F"
        />
    </a>
</p>

**Phoxel Wiki** is being developed as the unified documentation platform for the Phoxel ecosystem. It is an independent documentation project maintained by Phoxel, built with Astro and Starlight.

The current development version is **0.2.0 — Documentation Capabilities**, implemented and locally validated, awaiting owner review. v0.1.3 is accepted and finalized.

> [!IMPORTANT]
> Direct manual accessibility, assistive-technology, cross-browser, and physical-device checks remain explicit pre-publication requirements. Version finalization does not constitute public release or authorization to publish.

## 📦 Installing

### Requirements

- **Node.js 26.14.0**, as pinned in `.node-version`; the declared range is `>=26.14.0 <27`.
- **npm 11.21.3**, as declared in `package.json`.
- **Git** to clone the repository.
- **Playwright Chromium** for build-time static Mermaid rendering and browser tests, installed using the command below.

Keep the runtime and package manager consistent when updating the lockfile.

### Repository Installation

Clone the repository and enter it:

```powershell
git clone https://github.com/Haru3S/phoxel-wiki.git
Set-Location phoxel-wiki
```

On Windows, use the `.cmd` launchers if PowerShell blocks npm's `.ps1` launcher.
Do not change execution policy just to run these commands. In this checkout, a
verified portable runtime is available under ignored `.cache/runtime/`. Select
it for the current PowerShell process with:

```powershell
$runtimePath = Join-Path (Get-Location) '.cache/runtime/node-v26.14.0-win-x64'
$env:Path = $runtimePath + ';' + $env:Path
node --version
npm.cmd --version
```

The portable runtime is machine-local and is not included in Git. A fresh clone
needs the same supported runtime, obtained from the official Node.js distribution
or an existing version manager. Do not commit downloaded executables.

Install the exact dependency graph from the lockfile:

```powershell
npm.cmd ci --ignore-scripts
npm.cmd run browsers:install
```

The second command downloads Playwright's Chromium into ignored `.cache/browsers/`.
Chromium is required for build-time static Mermaid rendering as well as browser tests.
On other platforms, use `npm` in place of `npm.cmd`. Dependencies and the local npm
cache are ignored; `package-lock.json` is tracked.

<a id="how-to-use"></a>

## 📖 How to Use

### Local Development

```powershell
npm.cmd run dev
npm.cmd run check
npm.cmd run build
npm.cmd run preview
```

`dev` provides a live development server. `check` runs Astro diagnostics. `build`
generates static output in `dist/`; `preview` serves the last build locally.
Follow the terminal's local URL. Use Ctrl+C to stop a server. Production Pagefind
search requires a build and preview; development mode does not provide the built
search index.

Repository scripts set `ASTRO_TELEMETRY_DISABLED=1` for each Astro process before
Astro executes. This does not modify global telemetry preferences. Set the same
environment variable before any direct Astro initialization or upgrade command.

### Validation

```powershell
npm.cmd run validate
```

The validation pipeline runs diagnostics, a production build, artifact inspection,
Playwright checks against production preview, and temporary reading fixtures.
Individual commands are available for focused checks:

| Command | Purpose |
| --- | --- |
| `npm.cmd run check` | Astro and TypeScript diagnostics |
| `npm.cmd run test:authoring` | Native parser behavior, rejected input, asset safety and cold static-diagram reproducibility |
| `npm.cmd run build` | Production build with native Pagefind indexing |
| `npm.cmd run validate:output` | Inspect built files for internal material and required output |
| `npm.cmd test` | Production pages, links/assets, navigation/search, keyboard, reflow, network/storage, axe, and rendered reading contrast |
| `npm.cmd run test:fixtures` | Reading content, temporary space extension, negative registry/link checks, exclusions, cleanup, and a final production rebuild |
| `npm.cmd run validate:production` | Full browser/fixture qualification at the GitHub project-site base |

Browser tests own loopback preview servers on ports 4322 and 4323. Stop unrelated
servers on those ports before running validation. Results are local under
`.cache/validation/` and `test-results/`; screenshots are local in `docs/reports/`.

Temporary fixtures live outside public content in `tests/fixtures/`. The fixture
runner copies them into the documentation collection only for validation, refuses
to overwrite an existing page, and removes its files in a `finally` block before
rebuilding the approved site. If execution is forcibly interrupted, inspect for
`src/content/docs/foundation-validation*`, `src/content/docs/temporary-space/`,
`src/config/fixture-spaces.json` and the report sentinel before building
for review. Output inspection rejects fixture paths and markers.

The accessibility target is WCAG 2.2 AA plus AAA reading contrast: 7:1 for normal
reading text and 4.5:1 for large reading text. Automated checks cover a baseline;
manual keyboard, focus, zoom/reflow, theme, and assistive-technology review remain
necessary. The project does not claim formal WCAG conformance.

## 📖 Documentation

### Technical Foundation

- Astro 7.4.14 and Starlight 0.43.2, with static site generation.
- Markdown and MDX in a native Starlight content collection.
- Native navigation, light/dark appearance modes, and Pagefind search.
- Locally hosted Inter and Adwaita Mono with system fallbacks. No external search, analytics, or font service.

Local root/project-site qualification and manual Pages workflow preparation are in scope. Remote execution/deployment remains owner-controlled.

The repository is public by owner decision. Tracked files and Git history are
public information; this does not authorize website publication. Local reports
remain ignored and confidential material must not be committed.

Sandstone (light) and Night (dark) use the shared Neon Dusk source palette and
exact Tangerine #FF7800 signature. See [the visual specification](docs/design/theme.md)
for semantic roles, locally hosted Inter/Adwaita Mono, font licenses/provenance, native Starlight mappings, layout decisions and upkeep.

### Repository Organization

| Location | Responsibility |
| --- | --- |
| `AGENTS.md` | Persistent project and agent instructions |
| `README.md` | Repository overview and local workflow |
| `docs/agents/context.md` | Tracked current development state and upcoming objectives |
| `docs/reports/` | Ignored local engineering reports and validation evidence |
| `src/content/docs/` | Public Wiki source content |
| `tests/` and `scripts/` | Local validation and development tooling |
| `public/` | Files intentionally copied into website output |

Internal documentation, credentials, Git metadata, and validation fixtures must
remain outside generated website output and search indexes. Git ignore rules
alone do not establish output exclusion. Review the actual build before any
separately authorized publication.

Local commits follow Conventional Commits 1.0.0. Remote pushes are reserved
exclusively for the owner; local implementation does not authorize deployment,
release publication, or development-version finalization.

### Documentation Spaces and Development Hosting

The shared registry drives the Wiki directory and independent space navigation. Global tags and native Pagefind filters share one collection/index/toolbox. Only Phoxel is permanently registered, with introduction, development information and the shared authoring reference; no speculative product spaces or PSS documentation are included.

See [architecture and owner-side hosting procedures](docs/architecture.md) for adding spaces, tag conventions, font conversion and manually initiated deployment.

`npm.cmd run validate` checks root-path development; `npm.cmd run validate:production` checks the actual `/phoxel-wiki/` project base, fonts, search, canonical/sitemap/404, generated links and fixture cleanup. The expected project URL derives from the actual remote: https://haru3s.github.io/phoxel-wiki/ . These local checks do not establish live hosting or GitHub Actions execution.

Validation runs on main pushes/PRs; deployment is a separate main-only manual workflow. The agent does not push, alter remote settings, dispatch workflows or publish. Remaining manual accessibility, real zoom, assistive-technology, cross-browser/device and axe TOC follow-up requirements are not waived for hosted development.

The accepted v0.1.3 interface foundation provides compact navigation, title metadata pills and
shared filter surfaces. Custom icons use a qualified local Phosphor Regular subset;
the MIT notice is included in output. See the visual specification for provenance
and native-icon exceptions. Hosting setup is owner-reported; live qualification is
separate from these local checks.

The authorized v0.2.0 scope adds shared authoring syntax, components and templates.
See the [living authoring catalogue](src/content/docs/phoxel/authoring/index.mdx) and
[authoring architecture](docs/architecture.md#shared-authoring-toolbox) for supported
syntax, component APIs, extension procedures and explicit limitations. Ten editable
draft templates live in `templates/`; they are excluded from website output.
Native Markdown/Starlight remains the foundation. Math uses local build-time KaTeX;
Mermaid produces safe static SVG with no visitor renderer. Figures use local assets,
native enlargement dialogs and native audio/video controls. Static scientific data
scales preserve source colors and supply textual equivalents.

Owner review and separate finalization remain required. No subsequent cycle is authorized.
Knowledge graph work is deferred until after the 1.0 consolidation milestone.
Local version finalization does not waive pre-publication verification.

---

<div align="center">
<picture>
  <source media="(prefers-color-scheme: dark)" srcset=".github/assets/phoxel-logo-gradient-on-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset=".github/assets/phoxel-logo-gradient-on-light.svg" />
  <img src=".github/assets/phoxel-logo-gradient-on-light.svg" alt="Phoxel logo" width="240" />
</picture>
</div>
