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
    const from: gsap.TweenVars = { opacity: 0, y: 40 };
    if (type === 'left') Object.assign(from, { x: -50, y: 0 });
    if (type === 'right') Object.assign(from, { x: 50, y: 0 });
    if (type === 'scale') Object.assign(from, { scale: 0.85, y: 0, rotate: -3 });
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
          { opacity: 0, y: 60, rotate: (i) => (i % 2 ? 3 : -3) },
          { opacity: 1, y: 0, rotate: 0, duration: 0.9, ease: 'back.out(1.6)', stagger: 0.08 },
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
    const letters = svg.querySelectorAll('.logo-letter');
    gsap.from(letters, {
      y: -160,
      rotate: () => gsap.utils.random(-35, 35),
      scaleY: 1.3,
      opacity: 0,
      duration: 1.2,
      ease: 'elastic.out(1, 0.5)',
      stagger: 0.07,
      delay: 0.2,
    });
    if (fine()) {
      letters.forEach((l) => {
        const enter = () => gsap.fromTo(l, { scaleY: 0.82, scaleX: 1.12 }, { scaleY: 1, scaleX: 1, duration: 0.8, ease: 'elastic.out(1.2, 0.35)' });
        l.addEventListener('pointerenter', enter);
        cleanups.push(() => l.removeEventListener('pointerenter', enter));
      });
    }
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

/** Card con leggero tilt 3D che segue il puntatore. */
function tilt() {
  if (!fine()) return;
  document.querySelectorAll<HTMLElement>('[data-tilt]').forEach((el) => {
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      el.style.setProperty('--ry', `${x * 10}deg`);
      el.style.setProperty('--rx', `${-y * 10}deg`);
    };
    const leave = () => {
      el.style.setProperty('--ry', '0deg');
      el.style.setProperty('--rx', '0deg');
    };
    el.addEventListener('pointermove', move);
    el.addEventListener('pointerleave', leave);
    cleanups.push(() => {
      el.removeEventListener('pointermove', move);
      el.removeEventListener('pointerleave', leave);
    });
  });
}

/** Bottoni "magnetici": si spostano leggermente verso il cursore. */
function magnetic() {
  if (!fine()) return;
  document.querySelectorAll<HTMLElement>('[data-magnetic]').forEach((el) => {
    const xTo = gsap.quickTo(el, 'x', { duration: 0.5, ease: 'power3.out' });
    const yTo = gsap.quickTo(el, 'y', { duration: 0.5, ease: 'power3.out' });
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      xTo((e.clientX - (r.left + r.width / 2)) * 0.25);
      yTo((e.clientY - (r.top + r.height / 2)) * 0.35);
    };
    const leave = () => {
      xTo(0);
      yTo(0);
    };
    el.addEventListener('pointermove', move);
    el.addEventListener('pointerleave', leave);
    cleanups.push(() => {
      el.removeEventListener('pointermove', move);
      el.removeEventListener('pointerleave', leave);
    });
  });
}

/** Il RIPIENO dell'hero segue il mouse e "galleggia". */
function heroFloat() {
  const el = document.querySelector<HTMLElement>('[data-hero-float]');
  if (!el) return;
  gsap.to(el, { y: -14, rotate: 1.5, duration: 2.6, ease: 'sine.inOut', yoyo: true, repeat: -1 });
  if (!fine()) return;
  const hero = el.closest('section')!;
  const xTo = gsap.quickTo(el, 'x', { duration: 1, ease: 'power3.out' });
  const rTo = gsap.quickTo(el, 'rotationY', { duration: 1, ease: 'power3.out' });
  const move = (e: PointerEvent) => {
    const nx = e.clientX / innerWidth - 0.5;
    xTo(nx * 30);
    rTo(nx * 10);
  };
  hero.addEventListener('pointermove', move);
  cleanups.push(() => hero.removeEventListener('pointermove', move));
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
    heroFloat();
    reveals();
    drawArrows();
    scrollShapes();
    tilt();
    magnetic();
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
