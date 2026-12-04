import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

// Hosting URL and base remain unset until hosting qualification is authorized.
export default defineConfig({
  output: 'static',
  integrations: [
    starlight({
      title: 'Phoxel Wiki',
      description: 'Documentation for the Phoxel ecosystem.',
      defaultLocale: 'root',
      locales: { root: { label: 'English', lang: 'en-US' } },
      favicon: '/favicon.svg',
      customCss: ['./src/styles/tokens.css', './src/styles/theme.css', './src/styles/accessibility.css', './src/styles/interface.css'],
      components: { Search: './src/components/Search.astro' },
      sidebar: [
        { label: 'Introduction', slug: '' },
        { label: 'Development status', slug: 'development-status' },
      ],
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
