// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { routes, locales, localeMeta } from './src/i18n/config.ts';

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
      // Le pagine legali placeholder e la 404 restano fuori dalla sitemap finché non hanno contenuti reali.
      filter: (page) => !/\/(privacy|cookie)\/?$/.test(page) && !page.includes('/404'),
      // Alternate hreflang ricavati dalla mappa delle rotte (gli slug cambiano per lingua:
      // /chi-siamo/ ↔ /en/about/), con gli stessi codici e x-default usati in SEO.astro.
      serialize(item) {
        const pathname = new URL(item.url).pathname;
        const pair = Object.values(routes).find((r) => locales.some((l) => r[l] === pathname));
        if (pair) {
          item.links = [
            ...locales.map((l) => ({ lang: localeMeta[l].hreflang, url: new URL(pair[l], SITE).href })),
            { lang: 'x-default', url: new URL(pair.it, SITE).href },
          ];
        }
        return item;
      },
    }),
  ],
  image: { layout: 'constrained' },
  prefetch: { prefetchAll: true },
});
