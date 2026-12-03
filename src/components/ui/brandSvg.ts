/**
 * Path del logotipo e del payoff letti una volta dagli SVG della brochure,
 * condivisi tra BrandSprite (simboli riutilizzati con <use>) e il logo animato dell'hero.
 */
import logoRaw from '../../assets/brand/logo.svg?raw';
import payoffRaw from '../../assets/brand/payoff.svg?raw';

const viewBoxOf = (raw: string) => raw.match(/viewBox="([^"]+)"/)?.[1] ?? '0 0 100 100';
// viewBox con origine 0 0 per gli <svg> che contengono solo <use>: il simbolo viene disegnato
// nel viewport del <use> che parte da (0, 0), non dall'origine del viewBox originale.
const useViewBoxOf = (viewBox: string) => `0 0 ${viewBox.split(/\s+/).slice(2).join(' ')}`;
const innerOf = (raw: string) => raw.replace(/^[\s\S]*?<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '');
// I path esportati hanno 6 decimali: 2 bastano (viewBox di ~700 unità) e dimezzano il peso inline.
const trim = (d: string) => d.replace(/-?\d+\.\d+/g, (n) => String(Math.round(Number(n) * 100) / 100));

export const logoViewBox = viewBoxOf(logoRaw);
// Nel file i path sono in ordine I,P,I,E,N,O,R: riordino per avere R per prima (utile allo stagger).
const paths = [...logoRaw.matchAll(/<path d="([^"]+)"\/>/g)].map((m) => trim(m[1]));
export const logoPaths = [paths[6], ...paths.slice(0, 6)];

export const logoUseViewBox = useViewBoxOf(logoViewBox);

export const payoffViewBox = viewBoxOf(payoffRaw);
export const payoffUseViewBox = useViewBoxOf(payoffViewBox);
export const payoffInner = trim(innerOf(payoffRaw));
