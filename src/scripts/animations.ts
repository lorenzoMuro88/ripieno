/**
 * Animazioni e micro-interazioni.
 * - Tutto viene (re)inizializzato su `astro:page-load` e ripulito su `astro:before-swap`,
 *   perché il sito usa le View Transitions di Astro (navigazione senza ricarica).
 * - Con `prefers-reduced-motion: reduce` le animazioni non partono e il contenuto resta visibile.
 */
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

let ctx: gsap.Context | undefined;
let cleanups: (() => void)[] = [];

const reduce = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine = () => matchMedia('(hover: hover) and (pointer: fine)').matches;

function reveals() {
  // elementi singoli
  gsap.utils.toArray<HTMLElement>('[data-reveal]:not([data-reveal="stagger-item"])').forEach((el) => {
    const type = el.dataset.reveal;
    const from: gsap.TweenVars = { opacity: 0, y: 30 };
    if (type === 'left') Object.assign(from, { x: -30, y: 0 });
    if (type === 'right') Object.assign(from, { x: 30, y: 0 });
    if (type === 'scale') Object.assign(from, { scale: 0.94, y: 0 });
    gsap.fromTo(el, from, {
      opacity: 1,
      x: 0,
      y: 0,
      scale: 1,
      rotate: 0,
      duration: 1,
      ease: 'power3.out',
      scrollTrigger: { trigger: el, start: 'top 88%', once: true },
    });
  });

  // gruppi con ingresso a cascata (card del menù, box, step)
  const groups = new Set<HTMLElement>();
  document.querySelectorAll<HTMLElement>('[data-reveal="stagger-item"]').forEach((el) => groups.add(el.parentElement!));
  groups.forEach((group) => {
    const items = group.querySelectorAll<HTMLElement>(':scope > [data-reveal="stagger-item"]');
    ScrollTrigger.batch(items, {
      start: 'top 90%',
      once: true,
      onEnter: (batch) =>
        gsap.fromTo(
          batch,
          { opacity: 0, y: 40 },
          { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out', stagger: 0.06 },
        ),
    });
  });
}

/** Logo dell'hero: l'ingresso delle lettere è in CSS (Logo.astro); qui solo lo "schiacciamento" al passaggio del mouse. */
function heroLogoHover() {
  if (!fine()) return;
  document.querySelectorAll<SVGElement>('[data-logo-animate] .logo-letter').forEach((l) => {
    const enter = () => gsap.fromTo(l, { scaleY: 0.82, scaleX: 1.12 }, { scaleY: 1, scaleX: 1, duration: 0.8, ease: 'elastic.out(1.2, 0.35)' });
    l.addEventListener('pointerenter', enter);
    cleanups.push(() => l.removeEventListener('pointerenter', enter));
  });
}

/** Frecce tratteggiate che si disegnano entrando nel viewport. */
function drawArrows() {
  document.querySelectorAll<SVGSVGElement>('[data-draw]').forEach((svg) => {
    const main = svg.querySelector<SVGPathElement>('.arrow-mask');
    const head = svg.querySelector<SVGPathElement>('.arrow-mask-head');
    if (!main || !head) return;
    const len = main.getTotalLength();
    const hlen = head.getTotalLength();
    gsap.set(main, { strokeDasharray: len, strokeDashoffset: len });
    gsap.set(head, { strokeDasharray: hlen, strokeDashoffset: hlen });
    gsap
      .timeline({ scrollTrigger: { trigger: svg, start: 'top 85%', once: true } })
      .to(main, { strokeDashoffset: 0, duration: 1.2, ease: 'power2.inOut' })
      .to(head, { strokeDashoffset: 0, duration: 0.3, ease: 'power1.out' });
  });
}

/** Semicerchi che ruotano con lo scroll e parallax leggero. */
function scrollShapes() {
  document.querySelectorAll<HTMLElement>('[data-spin]').forEach((el) => {
    const deg = Number(el.dataset.spin) || 45;
    gsap.to(el, {
      rotate: `+=${deg}`,
      ease: 'none',
      scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: 1 },
    });
  });
  document.querySelectorAll<HTMLElement>('[data-parallax]').forEach((el) => {
    const speed = Number(el.dataset.parallax) || 0.2;
    gsap.to(el, {
      yPercent: speed * 100,
      ease: 'none',
      scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true },
    });
  });
}


type AnimWindow = Window & { __ripienoAnimReady?: boolean; __ripienoRevealFallback?: boolean };
const w = window as AnimWindow;

function init() {
  const html = document.documentElement;
  // segnala allo script inline del layout che il modulo è attivo (disinnesca il fail-safe)
  w.__ripienoAnimReady = true;
  // se il fail-safe è già scattato (modulo arrivato tardi) non nascondo di nuovo contenuti già visibili
  const late = w.__ripienoRevealFallback === true;
  w.__ripienoRevealFallback = false;
  if (late || reduce()) {
    html.classList.remove('js');
    return;
  }
  html.classList.add('js');
  try {
    // contesto creato prima: se una funzione fallisce, destroy() può comunque annullare ciò che è stato fatto
    ctx = gsap.context(() => {});
    ctx.add(() => {
      heroLogoHover();
      reveals();
      drawArrows();
      scrollShapes();
    });
  } catch (err) {
    // un errore non deve lasciare contenuti nascosti
    destroy();
    html.classList.remove('js');
    console.error(err);
    return;
  }
  // ricalcola dopo il caricamento di font e immagini
  document.fonts?.ready.then(() => ScrollTrigger.refresh());
}

function destroy() {
  cleanups.forEach((fn) => fn());
  cleanups = [];
  ctx?.revert();
  ctx = undefined;
  ScrollTrigger.getAll().forEach((t) => t.kill());
}

document.addEventListener('astro:page-load', init);
document.addEventListener('astro:before-swap', destroy);
document.addEventListener('astro:after-swap', () => document.documentElement.classList.add('js'));
