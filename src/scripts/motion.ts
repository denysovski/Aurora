// Aurora · motion: one load sequence, then each section reveals once on scroll (GSAP).
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CustomEase } from 'gsap/CustomEase';
import { SplitText } from 'gsap/SplitText';
import type Lenis from 'lenis';

gsap.registerPlugin(CustomEase, ScrollTrigger, SplitText);
// leaves at once and settles softly: no pause between the finished logo and the opening photo
CustomEase.create('open', '0.5,0.12,0.08,1');
gsap.config({ nullTargetWarn: false });
gsap.defaults({ ease: 'expo.out', duration: 1.1 });

const all = (s: string, r: ParentNode = document) => Array.from(r.querySelectorAll<HTMLElement>(s));
const one = (s: string, r: ParentNode = document) => r.querySelector<HTMLElement>(s);

/** Lines rise out of a mask. Splits again on resize until it has played, then restores the plain text. */
function lines(el: HTMLElement, vars: gsap.TweenVars = {}) {
  let done = false;
  SplitText.create(el, {
    type: 'lines', mask: 'lines', linesClass: 'ln', autoSplit: true,
    onSplit(self) {
      gsap.set(el, { opacity: 1 });
      if (done) return;
      return gsap.from(self.lines, {
        yPercent: 115, duration: 1.25, stagger: 0.09, ...vars,
        onComplete() { done = true; self.revert(); gsap.set(el, { clearProps: 'opacity' }); },
      });
    },
  });
}

const enter = (trigger: Element, start = 'top 84%') => ({ trigger, start, once: true });

/** Resolves when the photo at the top of the page can be painted without a hitch. */
const photo = () => {
  const img = document.querySelector<HTMLImageElement>('.hero__media img');
  // the small pictures on the story cards too, so none of them pops in during the fade
  return Promise.all([img, ...document.querySelectorAll<HTMLImageElement>('.thumb__img')].map((i) => i?.decode().catch(() => {})));
};
const wait = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));

/**
 * The four shapes fill one after another: scripts, font, photo, page ready. The fills are CSS transitions, so they run
 * outside the main thread and keep flowing while the page is being prepared. A shape that has to wait creeps upwards.
 */
async function preload(prepare: () => void) {
  const fills = all('.ld b');
  const move = (i: number, y: number, ms: number, ease: string) => {
    if (fills[i]) { fills[i].style.transition = `transform ${ms}ms ${ease}`; fills[i].style.transform = `translateY(${y}%)`; }
  };
  const limit = wait(8000);
  const gates = [Promise.resolve(), document.fonts.ready, photo(), wait(0).then(prepare)];
  for (let i = 0; i < gates.length; i++) {
    move(i, 35, 6000, 'cubic-bezier(.1, .7, .3, 1)');
    await Promise.race([gates[i], limit]);
    move(i, 0, 420, 'cubic-bezier(.4, 0, .3, 1)');
    await wait(i < 3 ? 190 : 330);
  }
}

function load(morph: boolean, first: boolean) {
  const hero = one('.hero'), title = one('.hero__title');
  const tl = gsap.timeline({ defaults: { duration: 1.2 } });
  // on a photo page the opening card grows first; after a photo has flown in, or on a text page, the words come at once
  const t = hero && !morph ? (first ? 0.7 : 0.6) : first ? 0.4 : 0.12;
  if (hero && !morph) {
    // after the loader the photo opens out of the logo, otherwise from a slightly smaller card
    let from = 'inset(7% 5% 7% 5% round 28px)';
    const ld = one('.ld');
    if (first && ld) {
      const h = hero.getBoundingClientRect(), l = ld.getBoundingClientRect();
      from = `inset(${l.top - h.top}px ${h.right - l.right}px ${h.bottom - l.bottom}px ${l.left - h.left}px round 10px)`;
    }
    tl.fromTo(hero, { clipPath: from }, { clipPath: 'inset(0px 0px 0px 0px round 16px)', duration: first ? 1.35 : 1.2, ease: first ? 'open' : 'expo.inOut', clearProps: 'clipPath' }, 0)
      .fromTo('.hero__media', { scale: 1.14 }, { scale: 1, duration: 1.6, ease: 'power3.out', force3D: true }, 0);
  }
  if (first) tl.to('.ld i', { x: (i) => (i % 2 ? 46 : -46), y: (i) => (i > 1 ? 46 : -46), opacity: 0, duration: 0.6, ease: 'power1.inOut' }, 0)
    .add(() => one('.ld')?.remove(), 0.65);
  // Glass only fades, each piece by itself. Moving it makes the browser blur a new area every frame, which shimmers,
  // and a half-transparent parent would switch the blur off until the end.
  const glass = { opacity: 1, duration: 1.3, ease: 'sine.inOut', clearProps: 'opacity' };
  tl.add(() => { if (title) lines(title, { duration: 1.35, stagger: 0.11 }); }, t)
    .fromTo('.rise', { y: 26, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.08, clearProps: 'transform,opacity' }, t + 0.3)
    .fromTo('.hero__tags a', { opacity: 0 }, { ...glass, duration: 1, stagger: 0.06 }, t + 0.35)
    .fromTo('.hero__progress', { opacity: 0 }, { opacity: 1, clearProps: 'opacity' }, t + 0.5)
    .fromTo('.hero__thumbs .thumb:not([hidden])', { opacity: 0 }, { ...glass, stagger: 0.18 }, t + 0.6);
}

function scroll() {
  all('.duo.rv, .exp__title.rv').forEach((h) => lines(h, { scrollTrigger: enter(h) }));

  // labels, paragraphs, buttons, contact lines
  const soft = all('.rv').filter((e) => !e.matches('.duo, .exp__title, .cards, .awards__list, .awards__fig'));
  ScrollTrigger.batch(soft, {
    start: 'top 88%', once: true,
    onEnter: (b) => gsap.fromTo(b, { y: 34, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.09, clearProps: 'transform,opacity' }),
  });

  const track = one('.exp__panel:not([hidden]) .exp__track');
  if (track) {
    gsap.from(all('.exp__slide', track), { x: 160, opacity: 0, duration: 1.4, stagger: 0.12, clearProps: 'transform,opacity', scrollTrigger: enter(track) });
    gsap.from('.exp__panel:not([hidden]) :is(.exp__caption, .exp__ctrl)', { y: 30, opacity: 0, delay: 0.35, stagger: 0.1, clearProps: 'transform,opacity', scrollTrigger: enter(track) });
  }

  // portfolio cards open from the bottom edge
  const cards = all('.card');
  if (cards.length) gsap.set('.cards', { opacity: 1 });
  gsap.set(cards, { clipPath: 'inset(100% 0% 0% 0% round 16px)', y: 60 });
  ScrollTrigger.batch(cards, {
    start: 'top 92%', once: true,
    onEnter: (b) => gsap.to(b, { clipPath: 'inset(0% 0% 0% 0% round 16px)', y: 0, duration: 1.4, stagger: 0.14, clearProps: 'clipPath,transform' }),
  });

  // photos on the subpages open the same way
  const pics = all('.pic');
  gsap.set(pics, { opacity: 1, clipPath: 'inset(100% 0% 0% 0% round 12px)' });
  ScrollTrigger.batch(pics, {
    start: 'top 94%', once: true,
    onEnter: (b) => gsap.to(b, { clipPath: 'inset(0% 0% 0% 0% round 12px)', duration: 1.3, stagger: 0.1, clearProps: 'clipPath,opacity' }),
  });

  const list = one('.awards__list');
  if (list) {
    gsap.set(list, { opacity: 1 });
    gsap.from(list.children, { y: 48, opacity: 0, stagger: 0.1, clearProps: 'transform,opacity', scrollTrigger: enter(list) });
  }
  const fig = one('.awards__fig');
  if (fig) {
    gsap.set(fig, { opacity: 1 });
    gsap.from('.awards__media', { clipPath: 'inset(0% 0% 100% 0% round 12px)', duration: 1.4, ease: 'expo.inOut', clearProps: 'clipPath', scrollTrigger: enter(fig) });
    gsap.from('.awards__fig figcaption', { y: 24, opacity: 0, delay: 0.7, clearProps: 'transform,opacity', scrollTrigger: enter(fig) });
  }

  // tied to the scroll: the hero photo drifts, the two panels settle into place
  if (one('.hero__media')) gsap.to('.hero__media', { yPercent: 14, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
  all('.exp, .contact').forEach((p) => gsap.from(p, {
    scale: 0.94, y: 50, transformOrigin: '50% 0%', ease: 'none',
    scrollTrigger: { trigger: p.parentElement, start: 'top bottom', end: 'top 45%', scrub: true },
  }));
}

let ctx: gsap.Context | null = null;
let tick: ((t: number) => void) | null = null;

export function motion(lenis: Lenis, morph = false) {
  lenis.on('scroll', ScrollTrigger.update);
  tick = (t) => lenis.raf(t * 1000);
  gsap.ticker.add(tick);

  // take over the hidden start state from the stylesheet, then play once the font is in
  const c = (ctx = gsap.context(() => {
    gsap.set('.rv, .rise, .pic, .hero__title, .hero__tags a, .hero__progress, .hero__thumbs .thumb:not([hidden])', { opacity: 0 });
    if (one('.hero') && !morph) gsap.set('.hero', { clipPath: 'inset(7% 5% 7% 5% round 28px)' });
  }));
  document.documentElement.classList.remove('anim');
  const first = document.documentElement.classList.contains('load');
  if (first) lenis.stop();
  const root = document.documentElement;
  // everything heavy (splitting, measuring, scroll triggers) happens while the logo is still filling
  const prepare = () => { if (ctx === c) c.add(() => { scroll(); ScrollTrigger.refresh(); }); };
  const ready = first ? preload(prepare) : Promise.race([Promise.all([document.fonts.ready, photo()]), wait(1200)]).then(() => {});
  ready.then(() => requestAnimationFrame(() => {
    if (ctx !== c) return;
    if (first) { one('.ld')?.classList.add('is-out'); root.classList.replace('load', 'intro'); }
    c.add(() => { load(morph, first); });
    if (!first) prepare();
    lenis.start();
  }));

  // the project filter shows a new set of photos
  c.add(() => {
    const onList = (e: Event) => {
      const items = (e as CustomEvent<HTMLElement[]>).detail;
      gsap.set(items.flatMap((i) => all('.pic', i)), { clipPath: 'none', opacity: 1 });
      gsap.fromTo(items, { y: 28, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, stagger: 0.05, overwrite: true, clearProps: 'transform,opacity' });
      ScrollTrigger.refresh();
    };
    document.addEventListener('aurora:list', onList);
    return () => document.removeEventListener('aurora:list', onList);
  });
}

export function stopMotion() {
  if (tick) gsap.ticker.remove(tick);
  ctx?.revert(); ctx = null; tick = null;
}
