import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://janeskin.cz',
  output: 'static',
  // Všechny adresy končí lomítkem, stejně jako v sitemapě (jinak Google vidí každou stránku dvakrát).
  trailingSlash: 'always',
  integrations: [
    sitemap({
      // interní přehled stylů do vyhledávání nepatří
      filter: (page) => !page.includes('/styleguide'),
      changefreq: 'weekly',
      priority: 0.7,
      lastmod: new Date(),
    }),
  ],
  build: {
    inlineStylesheets: 'auto',
  },
  vite: {
    build: {
      cssMinify: true,
    },
  },
});
