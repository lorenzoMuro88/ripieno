import type { ImageMetadata } from 'astro';
import type { Locale } from '../i18n/config';
import storeRender from '../assets/img/store-render.jpg';
import designWood from '../assets/img/design-wood-boards.jpg';
import friends from '../assets/img/friends-eating-ripieno.jpg';
import traveler from '../assets/img/target-traveler.jpg';

export type StoreChannel = 'mall' | 'department' | 'travel' | 'event';

export interface Store {
  id: string;
  name: string;
  city: string;
  address: string;
  lat: number;
  lng: number;
  channel: StoreChannel;
  status: 'open' | 'coming-soon';
  image: ImageMetadata;
  imageAlt: Record<Locale, string>;
  description: Record<Locale, string>;
  hours?: Record<Locale, string>;
  /**
   * true = dato dimostrativo per mostrare il funzionamento al cliente.
   * Gli store placeholder NON vengono inseriti nei dati strutturati (JSON-LD).
   * Rimuoverli prima della messa online.
   */
  placeholder: boolean;
}

const renderAlt = {
  it: 'Rendering di un corner RIPIENO con insegna luminosa e banco in marmo',
  en: 'Render of a RIPIENO corner with illuminated sign and marble counter',
};

export const stores: Store[] = [
  {
    id: 'milano-centrale', name: 'RIPIENO Milano Centrale', city: 'Milano', address: 'Piazza Duca d’Aosta, 1 – 20124 Milano',
    lat: 45.4859, lng: 9.2041, channel: 'travel', status: 'coming-soon', image: storeRender, imageAlt: renderAlt, placeholder: true,
    description: {
      it: 'Corner nella galleria della stazione: un RIPIENO caldo in 3 minuti, prima di salire sul treno.',
      en: 'A corner in the station concourse: a hot RIPIENO in 3 minutes before you catch your train.',
    },
  },
  {
    id: 'roma-centro', name: 'RIPIENO Roma', city: 'Roma', address: 'Via del Corso – 00186 Roma',
    lat: 41.9009, lng: 12.4801, channel: 'department', status: 'coming-soon', image: friends,
    imageAlt: { it: 'Due ragazzi mangiano RIPIENI in una piazza', en: 'Two young people eating RIPIENI in a square' }, placeholder: true,
    description: {
      it: 'Nel cuore dello shopping romano, Amatriciana e Cacio e Pepe da gustare passeggiando.',
      en: 'In the heart of Rome’s shopping district: Amatriciana and Cacio e Pepe to enjoy on the go.',
    },
  },
  {
    id: 'rimini', name: 'RIPIENO Rimini', city: 'Rimini', address: 'Centro commerciale – 47921 Rimini (RN)',
    lat: 44.0594, lng: 12.5683, channel: 'mall', status: 'open', image: storeRender, imageAlt: renderAlt, placeholder: true,
    hours: { it: 'Lun–Dom 10:00–21:00', en: 'Mon–Sun 10am–9pm' },
    description: {
      it: 'Il corner pilota: tutti gli 11 RIPIENI, banco in marmo di Carrara e sgabelli per una pausa veloce.',
      en: 'The pilot corner: all 11 RIPIENI, a Carrara marble counter and stools for a quick break.',
    },
  },
  {
    id: 'bologna-aeroporto', name: 'RIPIENO Bologna Airport', city: 'Bologna', address: 'Via del Triumvirato, 84 – 40132 Bologna',
    lat: 44.5354, lng: 11.2887, channel: 'travel', status: 'coming-soon', image: traveler,
    imageAlt: { it: 'Una viaggiatrice con un RIPIENO e la carta d’imbarco', en: 'A traveller holding a RIPIENO and a boarding pass' }, placeholder: true,
    description: {
      it: 'Area partenze: il pranzo italiano da portare a bordo, senza gocce e senza disordine.',
      en: 'Departures area: an Italian lunch to take on board, no drips and no mess.',
    },
  },
  {
    id: 'udine', name: 'RIPIENO Udine', city: 'Udine', address: 'Centro commerciale – 33100 Udine',
    lat: 46.0637, lng: 13.2350, channel: 'mall', status: 'open', image: designWood,
    imageAlt: { it: 'Vetrina con pasta colorata su taglieri in legno', en: 'Display of colourful pasta on wooden boards' }, placeholder: true,
    hours: { it: 'Lun–Sab 9:30–20:30', en: 'Mon–Sat 9:30am–8:30pm' },
    description: {
      it: 'A due passi dalla sede RIPIENO: vetrina refrigerata con l’intera gamma, dolci compresi.',
      en: 'Close to RIPIENO’s home: a refrigerated display with the full range, sweets included.',
    },
  },
  {
    id: 'napoli', name: 'RIPIENO Napoli', city: 'Napoli', address: 'Stazione Centrale – 80142 Napoli',
    lat: 40.8530, lng: 14.2725, channel: 'travel', status: 'coming-soon', image: storeRender, imageAlt: renderAlt, placeholder: true,
    description: {
      it: 'Prossima apertura in stazione: street food italiano per chi parte e chi arriva.',
      en: 'Opening soon in the station: Italian street food for those leaving and arriving.',
    },
  },
];

export const hasPlaceholderStores = stores.some((s) => s.placeholder);
