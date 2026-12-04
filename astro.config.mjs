import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import sidebarTopics from 'starlight-sidebar-topics';
import linksValidator from 'starlight-links-validator';
import { topics } from './src/config/spaces';
import { validateContent } from './scripts/content-data.mjs';
import { baseLinks } from './scripts/base-links.mjs';
import { satteri } from '@astrojs/markdown-satteri';
validateContent();

// Local root development and qualified GitHub project-site builds use the same source.
const production = process.env.PHOXEL_PRODUCTION === '1';
export default defineConfig({
  output: 'static',
  site: 'https://haru3s.github.io',
  base: production ? '/phoxel-wiki' : '/',
  trailingSlash: 'always',
  markdown: { processor: satteri({ hastPlugins: [baseLinks(production ? '/phoxel-wiki' : '')] }) },
  integrations: [
    starlight({
      title: 'Phoxel Wiki',
      description: 'Documentation for the Phoxel ecosystem.',
      routeMiddleware: './src/route-data.ts',
      defaultLocale: 'root',
      locales: { root: { label: 'English', lang: 'en-US' } },
      favicon: '/favicon.svg',
      customCss: ['./src/styles/tokens.css', './src/styles/theme.css', './src/styles/accessibility.css', './src/styles/interface.css', './src/styles/architecture.css'],
      components: { PageTitle: './src/components/PageTitle.astro', Search: './src/components/Search.astro', Sidebar: './src/components/Sidebar.astro', MarkdownContent: './src/components/MarkdownContent.astro' },
      plugins: [sidebarTopics(topics, { exclude: ['/', '/tags/**', '/404'], topics: { phoxel: ['/foundation-validation*'] } }), linksValidator()],
      expressiveCode: {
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
