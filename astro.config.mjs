// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { routes } from './src/i18n/config.ts';

// TODO: sostituire con il dominio definitivo prima della messa online.
const SITE = process.env.SITE_URL ?? 'https://www.ripieno.it';

export default defineConfig({
  site: SITE,
  trailingSlash: 'always',
  i18n: {
    locales: ['it', 'en'],
    defaultLocale: 'it',
    routing: { prefixDefaultLocale: false },
  },
  integrations: [
    sitemap({
      // fuori finché i testi legali sono placeholder
      filter: (page) => !/\/(privacy|cookie)\/?$/.test(page) && !page.includes('/404'),
      // hreflang dalla mappa delle rotte: gli slug cambiano tra le lingue
      serialize(item) {
        const pathname = new URL(item.url).pathname;
        const route = Object.values(routes).find((r) => r.it === pathname || r.en === pathname);
        if (!route) return item;
        const abs = (/** @type {string} */ p) => new URL(p, SITE).href;
        return {
          ...item,
          links: [
            { lang: 'it', url: abs(route.it) },
            { lang: 'en', url: abs(route.en) },
            { lang: 'x-default', url: abs(route.it) },
          ],
        };
      },
    }),
  ],
  image: { layout: 'constrained' },
  prefetch: { prefetchAll: true },
});
