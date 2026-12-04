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
      customCss: ['./src/styles/accessibility.css'],
      components: { Search: './src/components/Search.astro' },
      sidebar: [
        { label: 'Introduction', slug: '' },
        { label: 'Development status', slug: 'development-status' },
      ],
      expressiveCode: { minSyntaxHighlightingColorContrast: 7 },
    }),
  ],
});
