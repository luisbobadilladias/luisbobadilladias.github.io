// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://luisbobadilladias.com',
  trailingSlash: 'always',
  // Consulting, Career and Projects pages were removed in Dec 2026; old links land on the one-page home.
  redirects: {
    '/consultoria/': '/',
    '/en/consulting/': '/en/',
    '/carrera/': '/',
    '/en/career/': '/en/',
    '/proyectos/': '/#proyectos',
    '/en/projects/': '/en/#projects',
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
