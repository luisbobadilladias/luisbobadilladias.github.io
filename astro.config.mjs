// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://luisbobadilladias.com',
  trailingSlash: 'always',
  // Consulting was removed in Dec 2026; old links land on the home page.
  redirects: {
    '/consultoria/': '/',
    '/en/consulting/': '/en/',
  },
  integrations: [
    sitemap({
      // Tag listings and the 404 page are noindex, so keep them out of the sitemap.
      filter: (page) => !page.includes('/tags/') && !page.endsWith('/404/'),
    }),
  ],
  markdown: {
    shikiConfig: { theme: 'github-dark' },
  },
});
