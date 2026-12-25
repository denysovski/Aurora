// Aurora · motion: one load sequence, then each section reveals once on scroll (GSAP).
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import type Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger, SplitText);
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

function load() {
  const hero = one('.hero'); if (!hero) return;
  const tl = gsap.timeline({ defaults: { duration: 1.2 } });
  tl.fromTo(hero, { clipPath: 'inset(7% 5% 7% 5% round 28px)' }, { clipPath: 'inset(0% 0% 0% 0% round 16px)', duration: 1.5, ease: 'expo.inOut', clearProps: 'clipPath' }, 0)
    .fromTo('.hero__media', { scale: 1.18 }, { scale: 1, duration: 2.1, ease: 'expo.out' }, 0.1)
    .fromTo('.hdr > *', { y: -28, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.08, clearProps: 'transform,opacity' }, 0.75)
    .add(() => lines(one('.hero__title')!, { duration: 1.35, stagger: 0.11 }), 0.65)
    .fromTo('.hero__tags li', { y: 26, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.06, clearProps: 'transform,opacity' }, 1.05)
    .fromTo('.hero__progress', { opacity: 0 }, { opacity: 1, clearProps: 'opacity' }, 1.15)
    .fromTo('.hero__thumbs', { x: 90, opacity: 0 }, { x: 0, opacity: 1, clearProps: 'transform,opacity' }, 1.1);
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
  gsap.set('.cards', { opacity: 1 });
  gsap.set(cards, { clipPath: 'inset(100% 0% 0% 0% round 16px)', y: 60 });
  ScrollTrigger.batch(cards, {
    start: 'top 92%', once: true,
    onEnter: (b) => gsap.to(b, { clipPath: 'inset(0% 0% 0% 0% round 16px)', y: 0, duration: 1.4, stagger: 0.14, clearProps: 'clipPath,transform' }),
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
  if (one('.hero')) gsap.to('.hero__media', { yPercent: 14, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
  all('.exp, .contact').forEach((p) => gsap.from(p, {
    scale: 0.94, y: 50, transformOrigin: '50% 0%', ease: 'none',
    scrollTrigger: { trigger: p.parentElement, start: 'top bottom', end: 'top 45%', scrub: true },
  }));
}

export function motion(lenis: Lenis) {
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((t) => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);

  // take over the hidden start state from the stylesheet, then play once the font is in
  gsap.set('.rv, .hdr > *, .hero__title, .hero__tags li, .hero__progress, .hero__thumbs', { opacity: 0 });
  if (one('.hero')) gsap.set('.hero', { clipPath: 'inset(7% 5% 7% 5% round 28px)' });
  document.documentElement.classList.remove('anim');
  const font = Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 1200))]);
  font.then(() => { load(); scroll(); ScrollTrigger.refresh(); });
}
