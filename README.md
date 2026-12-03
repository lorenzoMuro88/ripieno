# RIPIENO – sito web

Sito multilingua (IT/EN) in [Astro](https://astro.build) con animazioni GSAP e micro-interazioni. Contenuti e stile ripresi dalla brochure digitale (ott. 2026).

## Avvio

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # output statico in dist/
npm run check    # controllo tipi (astro check)
```

Variabili d'ambiente (opzionali):

| Variabile | Uso |
|---|---|
| `SITE_URL` | Dominio definitivo (canonical, hreflang, sitemap, OG). Default provvisorio `https://www.ripieno.it` |
| `PUBLIC_FORM_ENDPOINT` | URL che riceve il modulo contatti (Formspree, funzione serverless, CRM…). Senza, il form non invia nulla: all'invio avvisa che non è collegato e propone l'email di FRetail |

## Deploy su Cloudflare Workers

Il sito è statico: `wrangler.jsonc` dice al Worker di servire la cartella `dist/` (404 personalizzata inclusa).

- Workers Builds (collegato al repo): build command `npm run build`, deploy command `npx wrangler deploy`
- Da locale: `npm run deploy`
- Impostare `SITE_URL` nelle variabili di build quando il dominio è definitivo

## Struttura

- `src/i18n/config.ts` – lingue e slug localizzati (`/chi-siamo/` ↔ `/en/about/`…)
- `src/i18n/ui.ts` – tutti i testi IT/EN, meta title/description, alt delle immagini
- `src/data/` – palette, dati societari, menù (11 RIPIENI), store
- `src/components/pages/` – una vista per pagina, condivisa tra le lingue; `src/pages/` contiene solo le rotte
- `src/scripts/animations.ts` – reveal on scroll (GSAP), frecce tratteggiate che si disegnano, semicerchi che ruotano con lo scroll, “schiacciamento” delle lettere del logo al passaggio del mouse. Rispetta `prefers-reduced-motion`
- Ingressi above the fold (lettere del logo, payoff, titoli e testi degli hero) solo in CSS: partono subito e non dipendono da JS. I reveal sotto la piega sono nascosti solo con la classe `.js`; se `animations.ts` non si inizializza entro 3 s, uno script inline nel layout la toglie e il contenuto resta visibile
- `src/components/ui/BrandSprite.astro` – logo e payoff definiti una volta come `<symbol>` e richiamati con `<use>` (il logo animato dell'hero resta inline, una lettera per path)
- `src/scripts/storeMap.ts` – mappa Leaflet caricata solo quando entra nel viewport

## SEO già predisposto

Title e meta description per pagina e lingua, canonical, `hreflang` + `x-default`, Open Graph/Twitter con immagine 1200×630, JSON-LD (Organization, WebSite, BreadcrumbList, Menu; `FastFoodRestaurant` per gli store reali), sitemap con alternate `hreflang` generati dalla mappa delle rotte, `robots.txt`, alt localizzati, un solo H1 per pagina, skip-link, 404, pagine legali in `noindex`.

## Store: dati dimostrativi

Gli store in `src/data/stores.ts` hanno `placeholder: true`: compaiono con badge “Anteprima” e **non** finiscono nei dati strutturati. Per pubblicare uno store reale: inserire dati veri e `placeholder: false`.

## Da completare prima della messa online

- Dominio definitivo (`SITE_URL`)
- Testi legali: privacy e cookie policy (ora placeholder in `noindex`)
- Endpoint del form e destinatario delle candidature
- Dati store reali, foto e orari
- Revisione della traduzione italiana (la brochure è solo in inglese)
- Vedi anche la lista mancanze nel messaggio di consegna
