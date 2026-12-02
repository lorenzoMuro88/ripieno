export const locales = ['it', 'en'] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = 'it';

export const localeMeta: Record<Locale, { label: string; short: string; og: string; hreflang: string }> = {
  it: { label: 'Italiano', short: 'IT', og: 'it_IT', hreflang: 'it' },
  en: { label: 'English', short: 'EN', og: 'en_GB', hreflang: 'en' },
};

/** Ogni pagina ha uno slug localizzato: la chiave è stabile, il percorso cambia per lingua. */
export const routes = {
  home: { it: '/', en: '/en/' },
  about: { it: '/chi-siamo/', en: '/en/about/' },
  menu: { it: '/menu/', en: '/en/menu/' },
  stores: { it: '/store/', en: '/en/stores/' },
  franchising: { it: '/franchising/', en: '/en/franchising/' },
  contact: { it: '/contatti/', en: '/en/contact/' },
  privacy: { it: '/privacy/', en: '/en/privacy/' },
  cookie: { it: '/cookie/', en: '/en/cookie/' },
} as const satisfies Record<string, Record<Locale, string>>;

export type RouteKey = keyof typeof routes;

export const navKeys: RouteKey[] = ['home', 'about', 'menu', 'stores', 'franchising', 'contact'];

export const path = (key: RouteKey, lang: Locale) => routes[key][lang];
