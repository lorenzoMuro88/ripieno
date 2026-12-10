/** Palette ufficiale dalla brochure (pag. 6 – Visual identity). */
export const colors = {
  purple: '#62005f', // Pantone 255 C
  yellow: '#ffb71b', // Pantone 1235 C
  orange: '#f15a24', // Pantone 165 C
  brown: '#5b2c35',
  pink: '#ffb7b7',
  olive: '#9a963f',
  blue: '#5184c2',
  red: '#cc1200',
} as const;
export type BrandColor = keyof typeof colors;

export const company = {
  legalName: 'RIVIT S.r.l.',
  vat: '02989690306',
  office: 'Via dell’Abbazia 11/1, 33048 San Giovanni al Natisone (UD)',
  // TODO: email/telefono ufficiali RIPIENO non presenti in brochure.
  email: null as string | null,
};

export type SocialNetwork = 'instagram' | 'tiktok' | 'facebook' | 'linkedin';

/**
 * Canali social. PLACEHOLDER: account non ancora forniti dal cliente.
 * Inserire url e handle reali e mettere placeholder: false.
 * Finché placeholder è true i link puntano alla home del social e
 * non finiscono nel JSON-LD (sameAs).
 */
export const socialLinks: { network: SocialNetwork; label: string; handle: string | null; url: string; placeholder: boolean }[] = [
  { network: 'instagram', label: 'Instagram', handle: null, url: 'https://www.instagram.com/', placeholder: true },
  { network: 'tiktok', label: 'TikTok', handle: null, url: 'https://www.tiktok.com/', placeholder: true },
  { network: 'facebook', label: 'Facebook', handle: null, url: 'https://www.facebook.com/', placeholder: true },
  { network: 'linkedin', label: 'LinkedIn', handle: null, url: 'https://www.linkedin.com/', placeholder: true },
];

export const fretail = {
  name: 'FRetail Srl',
  role: 'Retail and Franchise Business Development',
  street: 'Via Lucio Lando, 103',
  city: '47921 Rimini (RN)',
  phone: '+39 0541 52977',
  phoneHref: 'tel:+39054152977',
  email: 'info@efferetail.it',
  web: 'https://www.efferetail.it',
};
