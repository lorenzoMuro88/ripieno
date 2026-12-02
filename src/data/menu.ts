import type { BrandColor } from './brand';
import type { Locale } from '../i18n/config';

export interface MenuItem {
  id: string;
  name: string; // nome di prodotto, invariato tra le lingue
  subtitle?: Record<Locale, string>;
  color: BrandColor;
  /** colore della pasta, usato per disegnare il raviolo illustrato */
  shell: string;
  kind: 'savory' | 'sweet';
  description: Record<Locale, string>;
  tags?: ('pdo' | 'vegetarian')[];
}

export const menu: MenuItem[] = [
  {
    id: 'carbonara', name: 'Carbonara', color: 'yellow', shell: '#f2c94c', kind: 'savory', tags: ['pdo'],
    description: {
      it: 'Con guanciale e Pecorino Romano DOP: un ripieno cremoso dal gusto ricco e iconico.',
      en: 'With guanciale (cured pork cheek) and Pecorino Romano PDO: a creamy filling with a rich, iconic taste.',
    },
  },
  {
    id: 'norma', name: 'Norma', color: 'purple', shell: '#7d3f7a', kind: 'savory', tags: ['vegetarian'],
    description: {
      it: 'Con melanzane, pomodoro italiano e ricotta salata grattugiata. Un omaggio ai sapori autentici della Sicilia.',
      en: 'With traditional aubergines, Italian tomatoes and grated ricotta salata. A tribute to the authentic flavours of Sicily.',
    },
  },
  {
    id: 'pomodoro', name: 'Pomodoro', color: 'red', shell: '#e0656b', kind: 'savory', tags: ['vegetarian'],
    description: {
      it: 'Con polpa di pomodoro 100% italiano e basilico fresco: l’essenza della semplicità.',
      en: 'With 100% Italian tomato pulp and fresh basil: the essence of simplicity.',
    },
  },
  {
    id: 'pesto', name: 'Pesto', color: 'olive', shell: '#7ea04a', kind: 'savory', tags: ['pdo', 'vegetarian'],
    description: {
      it: 'Con Basilico Genovese DOP: la freschezza aromatica dell’autentica ricetta ligure.',
      en: 'With Basilico Genovese PDO: the aromatic freshness of the authentic Ligurian recipe.',
    },
  },
  {
    id: 'tonno', name: 'Tonno', color: 'blue', shell: '#e9dcc0', kind: 'savory',
    description: {
      it: 'Con pregiati filetti di tonno e sapori mediterranei.',
      en: 'With premium tuna fillets and Mediterranean flavours.',
    },
  },
  {
    id: 'ragu', name: 'Ragù', color: 'brown', shell: '#8e2a2f', kind: 'savory',
    description: {
      it: 'Con carni selezionate e pomodoro cotto a lungo, secondo la più classica tradizione italiana.',
      en: 'With selected meats and slow-cooked tomatoes, following the most classic Italian tradition.',
    },
  },
  {
    id: 'amatriciana', name: 'Amatriciana', color: 'red', shell: '#ef8f8f', kind: 'savory',
    description: {
      it: 'Con guanciale croccante e pomodoro italiano, fedele alla tradizione romana.',
      en: 'With crispy guanciale (cured pork cheek) and Italian tomatoes, true to Roman tradition.',
    },
  },
  {
    id: 'cacio-e-pepe', name: 'Cacio e Pepe', color: 'yellow', shell: '#eccb7a', kind: 'savory', tags: ['pdo', 'vegetarian'],
    description: {
      it: 'Con Pecorino Romano DOP e pepe nero macinato: cremoso e pieno di carattere.',
      en: 'With Pecorino Romano PDO and ground black pepper: creamy and full of character.',
    },
  },
  {
    id: 'pane-burro-marmellata', name: 'Pane, Burro e Marmellata', color: 'orange', shell: '#f3c23a', kind: 'sweet',
    subtitle: { it: 'Merenda della tradizione', en: 'Bread, Butter & Jam' },
    description: {
      it: 'Con burro e confettura di frutta selezionata: il gusto autentico della merenda italiana di una volta.',
      en: 'With butter and selected fruit jam: the authentic taste of tradition, inspired by the classic Italian snack.',
    },
  },
  {
    // ATTENZIONE: "Nutella" è un marchio registrato Ferrero. Verificare autorizzazione all'uso del nome.
    id: 'pane-e-nutella', name: 'Pane e Nutella', color: 'brown', shell: '#6b3a22', kind: 'sweet',
    subtitle: { it: 'Il classico goloso', en: 'Bread & Nutella' },
    description: {
      it: 'Con un cuore cremoso di Nutella: il classico goloso in formato da passeggio.',
      en: 'With a creamy Nutella centre: the indulgent classic in a handheld format.',
    },
  },
  {
    id: 'strudel', name: 'Strudel', color: 'red', shell: '#8a4b26', kind: 'sweet',
    subtitle: { it: 'Dolce alpino', en: 'Alpine dessert' },
    description: {
      it: 'Con mele del Trentino, uvetta e cannella profumata, ispirato al celebre dolce alpino.',
      en: 'With Trentino apples, raisins and fragrant cinnamon, inspired by the famous Alpine dessert.',
    },
  },
];
