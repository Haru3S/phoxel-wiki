import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import sidebarTopics from 'starlight-sidebar-topics';
import linksValidator from 'starlight-links-validator';
import { topics } from './src/config/spaces';
import { validateContent } from './scripts/content-data.mjs';
import { baseLinks } from './scripts/base-links.mjs';
import { inlinePlugin } from './scripts/authoring/inline.mjs';
import { wikilinksPlugin } from './scripts/authoring/wikilinks.mjs';
import { calloutsPlugin } from './scripts/authoring/callouts.mjs';
import { mathPlugin } from './scripts/authoring/math.mjs';
import { taskLabels } from './scripts/authoring/task-labels.mjs';
import { codeLabels } from './scripts/authoring/code-labels.mjs';
import { pluginLineNumbers } from '@expressive-code/plugin-line-numbers';
import { pluginCollapsibleSections } from '@expressive-code/plugin-collapsible-sections';
import { satteri } from '@astrojs/markdown-satteri';
validateContent();

// Local root development and qualified GitHub project-site builds use the same source.
const production = process.env.PHOXEL_PRODUCTION === '1';
const base = production ? '/phoxel-wiki' : '';
export default defineConfig({
  output: 'static',
  site: 'https://haru3s.github.io',
  base: base || '/',
  trailingSlash: 'always',
  markdown: { processor: satteri({ features: { math: true, subscript: true, superscript: true, wikilinks: true }, mdastPlugins: [mathPlugin, inlinePlugin, wikilinksPlugin, calloutsPlugin], hastPlugins: [taskLabels, baseLinks(base)] }) },
  integrations: [
    starlight({
      title: 'Phoxel Wiki',
      description: 'Documentation for the Phoxel ecosystem.',
      routeMiddleware: './src/route-data.ts',
      defaultLocale: 'root',
      locales: { root: { label: 'English', lang: 'en-US' } },
      logo: { src: './src/assets/phoxel-wiki.svg', alt: '', replacesTitle: false },
      favicon: '/favicon.svg',
      head: [
        { tag: 'link', attrs: { rel: 'icon', type: 'image/x-icon', sizes: '16x16 32x32 48x48', href: `${base}/favicon.ico` } },
        { tag: 'link', attrs: { rel: 'apple-touch-icon', sizes: '180x180', href: `${base}/apple-touch-icon.png` } },
        { tag: 'link', attrs: { rel: 'icon', type: 'image/png', sizes: '192x192', href: `${base}/icon-192.png` } },
        { tag: 'link', attrs: { rel: 'icon', type: 'image/png', sizes: '512x512', href: `${base}/icon-512.png` } },
        { tag: 'link', attrs: { rel: 'icon', type: 'image/svg+xml', sizes: 'any', href: `${base}/favicon.svg` } },
        { tag: 'link', attrs: { rel: 'manifest', href: `${base}/site.webmanifest` } },
      ],
      customCss: ['./src/styles/tokens.css', './src/styles/theme.css', './src/styles/accessibility.css', './src/styles/interface.css', './src/styles/architecture.css', './src/styles/katex.css', './src/styles/authoring.css'],
      components: { PageTitle: './src/components/PageTitle.astro', Search: './src/components/Search.astro', Sidebar: './src/components/Sidebar.astro', MarkdownContent: './src/components/MarkdownContent.astro' },
      plugins: [sidebarTopics(topics, { exclude: ['/', '/tags/**', '/404'], topics: { phoxel: ['/foundation-validation*'] } }), linksValidator()],
      expressiveCode: {
        plugins: [pluginLineNumbers(), pluginCollapsibleSections(), codeLabels()],
        defaultProps: { showLineNumbers: false },
        minSyntaxHighlightingColorContrast: 9,
        themes: [
          { name: 'night', type: 'dark', colors: { 'editor.background': '#17121F', 'editor.foreground': '#FFF0F2' }, tokenColors: [
            { scope: ['comment'], settings: { foreground: '#C8BBCF' } },
            { scope: ['keyword', 'storage'], settings: { foreground: '#FFAA70' } },
            { scope: ['string'], settings: { foreground: '#DFA0FF' } },
          ] },
          { name: 'sandstone', type: 'light', colors: { 'editor.background': '#F6F0E5', 'editor.foreground': '#29231D' }, tokenColors: [
            { scope: ['comment'], settings: { foreground: '#574B3D' } },
            { scope: ['keyword', 'storage'], settings: { foreground: '#6B2B00' } },
            { scope: ['string'], settings: { foreground: '#7115B3' } },
          ] },
        ],
        styleOverrides: {
          codeBackground: 'var(--wiki-bg)', codeForeground: 'var(--wiki-text)',
          borderColor: 'var(--wiki-border)',
          frames: { editorActiveTabBackground: 'var(--wiki-bg)', editorActiveTabForeground: 'var(--wiki-text)', editorTabBarBackground: 'var(--wiki-surface)' },
          textMarkers: { markBackground: 'var(--wiki-surface)', markBorderColor: 'var(--wiki-control)' },
        },
      },
    }),
  ],
});
