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

/** Sede legale: unica fonte per il testo in pagina (company.office) e per il JSON-LD. */
const officeAddress = {
  street: 'Via dell’Abbazia 11/1',
  postalCode: '33048',
  locality: 'San Giovanni al Natisone',
  region: 'UD',
  country: 'IT',
} as const;

export const company = {
  legalName: 'RIVIT S.r.l.',
  vat: '02989690306',
  address: officeAddress,
  office: `${officeAddress.street}, ${officeAddress.postalCode} ${officeAddress.locality} (${officeAddress.region})`,
  // TODO: email/telefono/social ufficiali RIPIENO non presenti in brochure.
  email: null as string | null,
  social: [] as { label: string; url: string }[],
};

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
