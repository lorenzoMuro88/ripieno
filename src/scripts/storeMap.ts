// Leaflet caricato solo quando la mappa entra nel viewport.
type StoreData = {
  id: string;
  name: string;
  city: string;
  address: string;
  lat: number;
  lng: number;
  status: 'open' | 'coming-soon';
  statusLabel: string;
  channel: string;
  color: string;
  description: string;
  hours: string | null;
  img: string;
  imgAlt: string;
  placeholder: boolean;
  directions: string;
};

// TODO: in produzione un provider con SLA (MapTiler, Stadia...), vedi README.
const TILE_URL = 'https://tile.openstreetmap.org/{z}/{x}/{y}.png';
const TILE_ATTRIBUTION = '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>';

const pinSvg = (color: string) =>
  `<svg viewBox="0 0 44 52" width="44" height="52" aria-hidden="true">
     <path d="M22 50 L12 34 A18 18 0 1 1 32 34 Z" fill="${color}" stroke="#fff" stroke-width="3"/>
     <path d="M11 24 A11 11 0 0 1 33 24 Z" fill="#ffb71b"/>
   </svg>`;

export function initStoreMaps() {
  document.querySelectorAll<HTMLElement>('[data-store-map]').forEach((root) => {
    if (root.dataset.ready) return;
    root.dataset.ready = 'true';
    const mapEl = root.querySelector<HTMLElement>('[data-map]')!;
    const stores: StoreData[] = JSON.parse(root.querySelector('[data-stores]')!.textContent || '[]');
    const detail = root.querySelector<HTMLElement>('[data-detail]')!;
    const listButtons = [...root.querySelectorAll<HTMLButtonElement>('[data-store-id]')];
    const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

    let map: import('leaflet').Map | undefined;
    const markers = new Map<string, import('leaflet').Marker>();
    let lastTrigger: HTMLElement | null = null;

    const q = <T extends HTMLElement>(k: string) => detail.querySelector<T>(`[data-d="${k}"]`)!;

    function select(id: string | null, trigger?: HTMLElement | null) {
      listButtons.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.storeId === id)));
      markers.forEach((m, mid) => m.getElement()?.classList.toggle('is-active', mid === id));

      if (!id) {
        detail.hidden = true;
        lastTrigger?.focus?.();
        return;
      }
      const s = stores.find((x) => x.id === id);
      if (!s) return;
      lastTrigger = trigger ?? null;

      const img = q<HTMLImageElement>('img');
      img.src = s.img;
      img.alt = s.imgAlt;
      q('badge').hidden = !s.placeholder;
      q('channel').textContent = s.channel;
      q('status').textContent = s.statusLabel;
      q('name').textContent = s.name;
      q('description').textContent = s.description;
      q('address').textContent = s.address;
      q('hours-wrap').hidden = !s.hours;
      q('hours').textContent = s.hours ?? '';
      q<HTMLAnchorElement>('directions').href = s.directions;

      // riavvia l'animazione d'ingresso della scheda
      detail.hidden = true;
      void detail.offsetWidth;
      detail.hidden = false;
      detail.querySelector<HTMLButtonElement>('[data-detail-close]')?.focus({ preventScroll: true });

      map?.flyTo([s.lat, s.lng], Math.max(map.getZoom(), 9), { duration: reduceMotion ? 0 : 0.9 });
    }

    listButtons.forEach((b) => b.addEventListener('click', () => select(b.dataset.storeId!, b)));
    detail.querySelector('[data-detail-close]')?.addEventListener('click', () => select(null));
    root.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !detail.hidden) select(null);
    });

    async function boot() {
      const L = (await import('leaflet')).default;
      await import('leaflet/dist/leaflet.css');
      mapEl.innerHTML = '';
      map = L.map(mapEl, {
        scrollWheelZoom: false,
        zoomControl: true,
        attributionControl: true,
      });
      L.tileLayer(TILE_URL, { attribution: TILE_ATTRIBUTION, maxZoom: 18 }).addTo(map);

      // prima dei marker: senza una vista impostata Leaflet non crea ancora i loro elementi
      const bounds = L.latLngBounds(stores.map((s) => [s.lat, s.lng] as [number, number]));
      map.fitBounds(bounds, { padding: [48, 48] });

      stores.forEach((s, i) => {
        const icon = L.divIcon({
          className: `r-pin${s.status === 'coming-soon' ? ' is-soon' : ''}`,
          html: `<span class="r-pin-inner" style="--d:${i * 0.08}s">${pinSvg(s.color)}</span>`,
          iconSize: [44, 52],
          iconAnchor: [22, 50],
        });
        const marker = L.marker([s.lat, s.lng], { icon, title: `${s.name}, ${s.statusLabel}`, keyboard: true, riseOnHover: true })
          .addTo(map!)
          .on('click', () => select(s.id, marker.getElement() ?? null));
        markers.set(s.id, marker);
        // Invio e Spazio aprono la scheda come il clic
        marker.getElement()?.addEventListener('keydown', (e) => {
          if (e.key !== 'Enter' && e.key !== ' ') return;
          e.preventDefault();
          select(s.id, marker.getElement() ?? null);
        });
      });

      // zoom con la rotella solo dopo un clic, per non bloccare lo scroll
      map.on('click', () => map!.scrollWheelZoom.enable());
      mapEl.addEventListener('mouseleave', () => map!.scrollWheelZoom.disable());
    }

    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          io.disconnect();
          boot().catch((err) => {
            console.error(err);
            mapEl.innerHTML = '';
          });
        }
      },
      { rootMargin: '300px' },
    );
    io.observe(mapEl);

    document.addEventListener(
      'astro:before-swap',
      () => {
        io.disconnect();
        map?.remove();
      },
      { once: true },
    );
  });
}
