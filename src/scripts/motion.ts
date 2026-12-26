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
  const open = [false, false, false, false];
  gates.forEach((g, i) => g.then(() => { open[i] = true; }));
  await wait(60);
  for (let i = 0; i < gates.length; i++) {
    if (!open[i]) { move(i, 35, 6000, 'cubic-bezier(.1, .7, .3, 1)'); await Promise.race([gates[i], limit]); }
    move(i, 0, 460, 'cubic-bezier(.45, 0, .4, 1)');
    // the next shape starts while this one is still rising, so the four read as one movement
    await wait(i < 3 ? 170 : 420);
  }
}

/** Plays in the browser's own animation engine, which does not wait for scripts. */
let running: Animation[] = [];
const play = (el: Element | null, frames: Keyframe[], duration: number, easing: string, delay = 0) => {
  if (!el) return;
  const a = el.animate(frames, { duration, easing, delay, fill: 'backwards' }); running.push(a); return a;
};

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
    hero.style.clipPath = '';
    play(hero, [{ clipPath: from }, { clipPath: 'inset(0px 0px 0px 0px round 16px)' }], first ? 1300 : 1200, first ? 'cubic-bezier(.6, .02, .1, 1)' : 'cubic-bezier(.77, 0, .1, 1)');
    // `scale`, not `transform`: the scroll moves the same photo with a transform, so both add up and scrolling early never makes it jump
    play(one('.hero__media'), [{ scale: 1.12 }, { scale: 1 }], 1600, 'cubic-bezier(.2, .7, .2, 1)');
  }
  if (first) {
    all('.ld i').forEach((el, i) => play(el, [{ transform: 'none', opacity: 1 }, { transform: `translate(${i % 2 ? 40 : -40}px, ${i > 1 ? 40 : -40}px)`, opacity: 0 }], 520, 'cubic-bezier(.5, 0, .6, 1)')
      ?.finished.then(() => { el.style.opacity = '0'; if (i === 3) one('.ld')?.remove(); }).catch(() => {}));
  }
  // Glass only fades, each piece by itself. Moving blurred glass makes the browser blur a new area every frame, which shimmers,
  // and a half-transparent parent would switch the blur off until the end.
  const glass = { opacity: 1, duration: 1.3, ease: 'sine.inOut', clearProps: 'opacity' };
  // the photo lands bright and then darkens behind the words
  if (morph) gsap.to('.ph__shade', { opacity: 1, duration: 0.9, ease: 'sine.out', clearProps: 'opacity' });
  tl.add(() => { if (title) lines(title, { duration: 1.35, stagger: 0.11 }); }, t)
    .fromTo('.rise', { y: 26, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.08, clearProps: 'transform,opacity' }, t + 0.3)
    .fromTo('.hero__tags a', { opacity: 0 }, { ...glass, duration: 1, stagger: 0.06 }, t + 0.35)
    .fromTo('.hero__progress', { opacity: 0 }, { opacity: 1, clearProps: 'opacity' }, t + 0.5)
    .fromTo('.hero__thumbs .thumb:not([data-slot="off"])', { opacity: 0 }, { ...glass, stagger: 0.18 }, t + 0.6);
}

function scroll() {
  all('.duo.rv, .exp__title.rv').forEach((h) => lines(h, { scrollTrigger: enter(h) }));

  // labels, paragraphs, buttons, contact lines
  const soft = all('.rv').filter((e) => !e.matches('.duo, .exp__title, .cards, .awards__list, .awards__fig'));
  ScrollTrigger.batch(soft, {
    start: 'top 88%', once: true,
    onEnter: (b) => gsap.fromTo(b, { y: 34, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.09, clearProps: 'transform,opacity' }),
  });

  const track = one('.exp__panel.is-on .exp__track');
  if (track) {
    // only a fade: moving photos inside a row that snaps makes it jump and cuts their edges
    gsap.from(all('.exp__slide', track), { opacity: 0, duration: 1.2, ease: 'sine.inOut', stagger: 0.15, clearProps: 'opacity', scrollTrigger: enter(track) });
    gsap.from('.exp__panel.is-on :is(.exp__caption, .exp__ctrl)', { y: 30, opacity: 0, delay: 0.35, stagger: 0.1, clearProps: 'transform,opacity', scrollTrigger: enter(track) });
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

  // tied to the scroll: the hero photo drifts, the two panels rise into place
  if (one('.hero__media')) gsap.to('.hero__media', { yPercent: 14, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
  all('.exp, .contact').forEach((p) => gsap.from(p, {
    y: 50, ease: 'none',
    scrollTrigger: { trigger: p.parentElement, start: 'top bottom', end: 'top 45%', scrub: true },
  }));
}

let ctx: gsap.Context | null = null;
let tick: ((t: number) => void) | null = null;

/** `flight` is the photo on its way from the page before. Everything else waits for it to land, because it covers the page. */
export function motion(lenis: Lenis, flight: Promise<unknown> | null = null) {
  const morph = !!flight;
  lenis.on('scroll', ScrollTrigger.update);
  tick = (t) => lenis.raf(t * 1000);
  gsap.ticker.add(tick);

  // take over the hidden start state from the stylesheet, then play once the font is in
  const c = (ctx = gsap.context(() => {
    gsap.set('.rv, .rise, .pic, .hero__title, .hero__tags a, .hero__progress, .hero__thumbs .thumb:not([data-slot="off"])', { opacity: 0 });
    if (one('.hero') && !morph) gsap.set('.hero', { clipPath: 'inset(7% 5% 7% 5% round 28px)' });
    if (morph) gsap.set('.ph__shade', { opacity: 0 });
  }));
  document.documentElement.classList.remove('anim');
  const first = document.documentElement.classList.contains('load');
  if (first) lenis.stop();
  const root = document.documentElement;
  // everything heavy (splitting, measuring, scroll triggers) happens while the logo is still filling
  const prepare = () => { if (ctx === c) c.add(() => { scroll(); ScrollTrigger.refresh(); }); };
  // between pages the same work is done while the new page is still invisible, so nothing competes with the opening photo
  if (!first) prepare();
  const ready = first ? preload(prepare) : Promise.race([Promise.all([document.fonts.ready, photo()]), wait(1200)]).then(() => flight).then(() => {});
  ready.then(() => requestAnimationFrame(() => {
    if (ctx !== c) return;
    if (first) { window.scrollTo(0, 0); one('.ld')?.classList.add('is-out'); root.classList.replace('load', 'intro');
      // the fade of the bar plays once and is then gone, so nothing can ever replay it and hide the links
      setTimeout(() => root.classList.remove('intro'), 1900); }
    c.add(() => { load(morph, first); });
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
  running.forEach((a) => a.cancel()); running = [];
  ctx?.revert(); ctx = null; tick = null;
}
