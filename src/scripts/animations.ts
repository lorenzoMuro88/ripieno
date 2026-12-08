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

/** Titoli H1: le parole salgono una alla volta. */
function splitHeadings() {
  document.querySelectorAll<HTMLElement>('[data-split]').forEach((el) => {
    if (!el.dataset.splitDone) {
      const words = el.textContent!.trim().split(/\s+/);
      el.setAttribute('aria-label', el.textContent!.trim());
      el.innerHTML = words
        .map((w) => `<span class="w" aria-hidden="true" style="display:inline-block;overflow:hidden;vertical-align:top;padding-bottom:.08em"><span style="display:inline-block">${w}</span></span>`)
        .join(' ');
      el.dataset.splitDone = 'true';
    }
    gsap.from(el.querySelectorAll('.w > span'), {
      yPercent: 110,
      rotate: 6,
      duration: 1,
      ease: 'power4.out',
      stagger: 0.07,
      delay: 0.1,
    });
  });
}

/** Logo dell'hero: le lettere "cadono" e rimbalzano come pasta morbida. */
function heroLogo() {
  document.querySelectorAll<SVGElement>('[data-logo-animate]').forEach((svg) => {
    const letters = svg.querySelectorAll<SVGPathElement>('.logo-letter');
    const intro = gsap.from(letters, {
      y: -160,
      rotate: () => gsap.utils.random(-10, 10),
      scaleY: 1.3,
      opacity: 0,
      duration: 1.2,
      ease: 'elastic.out(1, 0.5)',
      stagger: 0.07,
      delay: 0.2,
    });
    if (!fine()) return;

    // Il bersaglio dell'hover NON è la lettera che si deforma: se lo fosse, lo schiacciamento
    // la farebbe uscire da sotto il cursore (pointerleave), poi rientrare (pointerenter) e
    // ripartire da capo in loop. Inoltre R, P, O hanno "buchi" che riattivano l'evento.
    // Uso quindi un rettangolo trasparente e fermo, grande quanto la lettera a riposo.
    const SVG_NS = 'http://www.w3.org/2000/svg';
    letters.forEach((l) => {
      const b = l.getBBox();
      const hit = document.createElementNS(SVG_NS, 'rect');
      hit.setAttribute('x', String(b.x));
      hit.setAttribute('y', String(b.y));
      hit.setAttribute('width', String(b.width));
      hit.setAttribute('height', String(b.height));
      hit.setAttribute('fill', 'transparent');
      hit.setAttribute('class', 'logo-hit');
      svg.appendChild(hit);

      let squish: gsap.core.Tween | undefined;
      const enter = () => {
        // niente hover finché le lettere stanno ancora cadendo (stesse proprietà animate),
        // e non si riparte mentre il rimbalzo precedente è ancora in corso
        if (intro.isActive() || squish?.isActive()) return;
        squish = gsap.fromTo(
          l,
          { scaleY: 0.82, scaleX: 1.12 },
          { scaleY: 1, scaleX: 1, duration: 0.8, ease: 'elastic.out(1.2, 0.35)', overwrite: 'auto' },
        );
      };
      hit.addEventListener('pointerenter', enter);
      cleanups.push(() => {
        hit.removeEventListener('pointerenter', enter);
        hit.remove();
      });
    });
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




function init() {
  document.documentElement.classList.add('js');
  if (reduce()) {
    document.querySelectorAll<HTMLElement>('[data-reveal]').forEach((el) => (el.style.opacity = '1'));
    return;
  }
  ctx = gsap.context(() => {
    splitHeadings();
    heroLogo();
    reveals();
    drawArrows();
    scrollShapes();
  });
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
