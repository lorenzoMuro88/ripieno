// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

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
      i18n: { defaultLocale: 'it', locales: { it: 'it-IT', en: 'en' } },
      // Le pagine legali placeholder e la 404 restano fuori dalla sitemap finché non hanno contenuti reali.
      filter: (page) => !/\/(privacy|cookie)\/?$/.test(page) && !page.includes('/404'),
    }),
  ],
  image: { layout: 'constrained' },
  prefetch: { prefetchAll: true },
});
