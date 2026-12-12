// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://luisbobadilladias.com',
  trailingSlash: 'always',
  // English became the main version in Dec 2026 (Spanish moved from / to /es/), and the
  // Consulting, Career and Projects pages were removed. Old links land on the one-page home.
  redirects: {
    '/en/': '/',
    '/consultoria/': '/es/',
    '/en/consulting/': '/',
    '/carrera/': '/es/',
    '/en/career/': '/',
    '/proyectos/': '/es/#proyectos',
    '/en/projects/': '/#projects',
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
