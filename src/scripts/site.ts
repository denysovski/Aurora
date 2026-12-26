// Aurora · all interaction in one small module, no framework.
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import { motion, stopMotion } from './motion';

const $ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => r.querySelector<T>(s);
const $$ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => Array.from(r.querySelectorAll<T>(s));
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = matchMedia('(hover: hover) and (pointer: fine)');

/* ---------- smooth scrolling (Lenis); native when reduced motion is asked for ---------- */
let lenis: Lenis | null = null;
/** Aborted when the router leaves the page, so nothing keeps listening on window or document. */
let life = new AbortController();
const lockScroll = (on: boolean) => {
  document.documentElement.style.overflow = on ? 'hidden' : '';
  if (on) lenis?.stop(); else lenis?.start();
};

/* ---------- hero: three stories with a progress bar ---------- */
function hero() {
  const root = $('[data-hero]'); if (!root) return;
  const imgs = $$<HTMLImageElement>('[data-hero-img]', root);
  const thumbs = $$<HTMLButtonElement>('[data-hero-go]', root);
  const bar = $('[data-hero-bar]', root)!;
  const n = imgs.length, DUR = 7000;
  imgs[0].decode().catch(() => {}).finally(() => setTimeout(() => {
    root.classList.add('is-ready');
    // the other photos are decoded ahead, so a change never has to wait for one
    imgs.slice(1).forEach((im) => { im.loading = 'eager'; im.decode().catch(() => {}); });
  }, 3200));
  const deck = $('[data-hero-thumbs]', root)!;
  let cur = 0, start = performance.now(), raf = 0, hiddenAt = 0, shown = 0, from = 0;

  /** The cards are a queue: the first one becomes the photo, the next moves up and the story that just ended joins the end. */
  const go = (i: number) => {
    const prev = cur; cur = (i + n) % n; start = performance.now(); if (cur === prev) return;
    from = shown;
    imgs.forEach((im, k) => { im.classList.toggle('is-on', k === cur); im.alt = k === cur ? im.dataset.alt || '' : ''; });
    const focused = document.activeElement === thumbs[cur], slot = (k: number) => (k - cur - 1 + n) % n;
    deck.classList.add('is-live');
    // the coming card is put next to its place first, then everything moves in one go
    const fresh = thumbs[prev]; fresh.classList.add('is-new'); fresh.dataset.slot = String(slot(prev)); void fresh.offsetWidth;
    fresh.classList.remove('is-new');
    thumbs.forEach((t, k) => { t.dataset.slot = k === cur ? 'off' : String(slot(k)); t.inert = k === cur; });
    if (focused) thumbs[(cur + 1) % n].focus({ preventScroll: true });
  };

  const tick = (t: number) => {
    // the first story gets its full time once the loader is gone
    if (document.documentElement.classList.contains('load')) start = t;
    const p = Math.max(0, Math.min(1, (t - start) / DUR));
    // the bar counts across all stories: 01 at the left, 03 at the right; any jump, the way back to 01 too, is a glide
    const to = reduce ? (cur + 1) / n : (cur + p) / n, g = Math.min(1, Math.max(0, t - start) / 900), e = reduce ? 1 : 1 - (1 - g) ** 3;
    shown = from + (to - from) * e;
    bar.style.transform = `scaleX(${shown})`;
    if (p >= 1 && !reduce) go(cur + 1);
    raf = requestAnimationFrame(tick);
  };
  thumbs.forEach((t) => t.addEventListener('click', () => go(Number(t.dataset.heroGo))));
  // always running; only a browser tab in the background stops it, because nothing is drawn there
  document.addEventListener('visibilitychange', () => { if (document.hidden) hiddenAt = performance.now(); else start += performance.now() - hiddenAt; }, { signal: life.signal });
  raf = requestAnimationFrame(tick);
  life.signal.addEventListener('abort', () => cancelAnimationFrame(raf));
}

/* ---------- mobile menu (own dialog, focus kept inside) ---------- */
function menu() {
  const m = $('[data-menu]'); const open = $('[data-menu-open]'); if (!m || !open) return;
  const close = $('[data-menu-close]', m)!;
  const focusables = () => $$<HTMLElement>('a, button', m);
  const show = () => {
    m.hidden = false; requestAnimationFrame(() => m.classList.add('open'));
    open.setAttribute('aria-expanded', 'true'); lockScroll(true);
    close.focus();
  };
  const hide = (back = true) => {
    m.classList.remove('open'); open.setAttribute('aria-expanded', 'false'); lockScroll(false);
    setTimeout(() => { m.hidden = true; }, reduce ? 0 : 320);
    if (back) open.focus();
  };
  open.addEventListener('click', show, { signal: life.signal });
  close.addEventListener('click', () => hide());
  $$('[data-menu-link]', m).forEach((a) => a.addEventListener('click', () => hide(false)));
  m.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') hide();
    if (e.key === 'Tab') {
      const f = focusables(); const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
  matchMedia('(min-width: 901px)').addEventListener('change', (e) => { if (e.matches && !m.hidden) hide(false); }, { signal: life.signal });
}

/* ---------- expertise: category tabs + photo slider ---------- */
/** Hidden photos would start downloading only once they are shown. This fetches and decodes them ahead of time. */
const warm = (imgs: HTMLImageElement[]) => imgs.forEach((im) => { if (im.loading === 'eager') return; im.loading = 'eager'; im.decode().catch(() => {}); });

function expertise() {
  const root = $('[data-exp]'); if (!root) return;
  const tabs = $$<HTMLButtonElement>('[role="tab"]', root);
  const steps = [1, 0.42, 0.3, 0.2, 0.12];

  const panels = $$('[data-panel]', root);
  let shownId = tabs[0].dataset.cat!, turn = 0, top = 1;
  /** Fades from whatever is on screen right now, so quick switching never flashes. */
  const fade = (el: HTMLElement, to: number, duration: number, delay = 0) => {
    const now = Number(getComputedStyle(el).opacity);
    el.getAnimations().forEach((a) => a.cancel());
    return el.animate([{ opacity: now }, { opacity: to }], { duration, delay, easing: 'cubic-bezier(.4, 0, .3, 1)', fill: 'both' }).finished;
  };
  const parts = (p: HTMLElement) => ({ track: $('[data-track]', p)!, cap: $('.exp__caption', p)!, ctrl: $('.exp__ctrl', p)! });

  const select = async (id: string, focus = false) => {
    const idx = tabs.findIndex((t) => t.dataset.cat === id); if (idx < 0) return;
    tabs.forEach((t, i) => {
      const on = i === idx;
      t.setAttribute('aria-selected', String(on)); t.tabIndex = on ? 0 : -1;
      t.style.setProperty('--o', String(steps[Math.min(Math.abs(i - idx), steps.length - 1)]));
    });
    if (focus) tabs[idx].focus({ preventScroll: true });
    if (matchMedia('(max-width: 900px)').matches) { const row = tabs[0].parentElement!; row.scrollTo({ left: tabs[idx].offsetLeft - (row.clientWidth - tabs[idx].offsetWidth) / 2, behavior: reduce ? 'auto' : 'smooth' }); }
    const mine = ++turn;
    // the photo is decoded first, so it dissolves in complete
    await Promise.race([Promise.all(photos(id).slice(0, 2).map((im) => { im.loading = 'eager'; return im.decode().catch(() => {}); })), new Promise((r) => setTimeout(r, 700))]);
    if (mine !== turn || id === shownId) return;
    const next = $(`[data-panel="${id}"]`, root)!, last = $(`[data-panel="${shownId}"]`, root)!; shownId = id;
    const a = parts(next), b = parts(last), fresh = getComputedStyle(next).visibility === 'hidden';
    if (fresh) { a.track.scrollTo({ left: 0, behavior: 'instant' as ScrollBehavior }); update(next); }
    panels.forEach((p) => { p.inert = p !== next; });
    next.style.zIndex = String(++top); next.classList.add('is-on');
    if (reduce) { last.classList.remove('is-on'); return; }
    if (fresh) Object.values(a).forEach((el) => { el.getAnimations().forEach((x) => x.cancel()); el.style.opacity = '0'; });
    // the new photo dissolves over the old one, which leaves only when it is covered: no dip to the background
    const show = [fade(a.track, 1, 800), fade(a.ctrl, 1, 800), fade(a.cap, 1, 450, 220)];
    Object.values(a).forEach((el) => { el.style.opacity = ''; });
    const hide = [fade(b.track, 0, 260, 700), fade(b.ctrl, 0, 260, 700), fade(b.cap, 0, 220)];
    Promise.all(show).then(() => Object.values(a).forEach((el) => el.getAnimations().forEach((x) => x.cancel()))).catch(() => {});
    Promise.all(hide).then(() => { last.classList.remove('is-on'); Object.values(b).forEach((el) => el.getAnimations().forEach((x) => x.cancel())); }).catch(() => {});
  };
  const photos = (id: string) => $$<HTMLImageElement>(`[data-panel="${id}"] .exp__slide img`, root);
  // the first two photos of every category as the section comes near, the rest of one as soon as it is likely to be opened
  const near = new IntersectionObserver(([e]) => {
    if (!e.isIntersecting) return; near.disconnect();
    tabs.forEach((t) => warm(photos(t.dataset.cat!).slice(0, 2)));
  }, { rootMargin: '1200px 0px' });
  near.observe(root); life.signal.addEventListener('abort', () => near.disconnect());
  tabs.forEach((t) => ['pointerenter', 'focus', 'click'].forEach((n) => t.addEventListener(n, () => warm(photos(t.dataset.cat!)))));
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => select(t.dataset.cat!));
    t.addEventListener('keydown', (e) => {
      const k = e.key; let j = -1;
      if (k === 'ArrowDown' || k === 'ArrowRight') j = (i + 1) % tabs.length;
      if (k === 'ArrowUp' || k === 'ArrowLeft') j = (i - 1 + tabs.length) % tabs.length;
      if (k === 'Home') j = 0; if (k === 'End') j = tabs.length - 1;
      if (j >= 0) { e.preventDefault(); select(tabs[j].dataset.cat!, true); }
    });
  });

  const index = (track: HTMLElement) => {
    const slides = $$<HTMLElement>('.exp__slide', track);
    const x = track.scrollLeft; let best = 0, d = Infinity;
    slides.forEach((s, i) => { const dd = Math.abs(s.offsetLeft - slides[0].offsetLeft - x); if (dd < d) { d = dd; best = i; } });
    return best;
  };
  const update = (panel: HTMLElement) => {
    const track = $('[data-track]', panel)!, i = index(track);
    $$('[data-cap]', panel).forEach((c, k) => c.classList.toggle('is-on', k === i));
    const max = track.scrollWidth - track.clientWidth - 2;
    ($('[data-prev]', panel) as HTMLButtonElement).disabled = track.scrollLeft <= 2;
    ($('[data-next]', panel) as HTMLButtonElement).disabled = track.scrollLeft >= max;
  };
  panels.forEach((panel) => {
    panel.inert = !panel.classList.contains('is-on');
    const track = $('[data-track]', panel)!;
    const step = (dir: number) => {
      const slides = $$<HTMLElement>('.exp__slide', track);
      const i = Math.max(0, Math.min(slides.length - 1, index(track) + dir));
      track.scrollTo({ left: slides[i].offsetLeft - slides[0].offsetLeft, behavior: reduce ? 'auto' : 'smooth' });
    };
    $('[data-prev]', panel)!.addEventListener('click', () => step(-1));
    $('[data-next]', panel)!.addEventListener('click', () => step(1));
    track.addEventListener('keydown', (e) => { if (e.key === 'ArrowRight') { e.preventDefault(); step(1); } if (e.key === 'ArrowLeft') { e.preventDefault(); step(-1); } });
    let t = 0; track.addEventListener('scroll', () => { cancelAnimationFrame(t); t = requestAnimationFrame(() => update(panel)); }, { passive: true });
    dragScroll(track);
    update(panel);
  });

}

/* drag to scroll with a mouse (touch already scrolls natively) */
function dragScroll(el: HTMLElement) {
  let down = false, sx = 0, sl = 0, moved = false;
  el.addEventListener('pointerdown', (e) => {
    if (e.pointerType !== 'mouse' || e.button !== 0) return;
    down = true; moved = false; sx = e.clientX; sl = el.scrollLeft; el.style.scrollSnapType = 'none';
  });
  window.addEventListener('pointermove', (e) => {
    if (!down) return; const dx = e.clientX - sx; if (Math.abs(dx) > 4) moved = true; el.scrollLeft = sl - dx;
  }, { signal: life.signal });
  window.addEventListener('pointerup', () => {
    if (!down) return; down = false;
    const keep = el.scrollLeft; el.style.scrollSnapType = ''; el.scrollLeft = keep;
    const slides = $$<HTMLElement>(':scope > *', el); if (!slides.length) return;
    let best = 0, d = Infinity;
    slides.forEach((s, i) => { const dd = Math.abs(s.offsetLeft - slides[0].offsetLeft - keep); if (dd < d) { d = dd; best = i; } });
    el.scrollTo({ left: slides[best].offsetLeft - slides[0].offsetLeft, behavior: reduce ? 'auto' : 'smooth' });
  }, { signal: life.signal });
  el.addEventListener('click', (e) => { if (moved) { e.preventDefault(); e.stopPropagation(); } }, true);
}

/* ---------- work cards: the active card opens wide ---------- */
function cards() {
  const root = $('[data-cards]'); if (!root) return;
  const cs = $$('[data-card]', root);
  const on = (c: HTMLElement) => cs.forEach((x) => x.classList.toggle('is-on', x === c));
  cs.forEach((c) => {
    c.addEventListener('pointerenter', () => { if (finePointer.matches) on(c); });
    c.addEventListener('focusin', () => on(c));
  });

}

/* ---------- awards: choose a year, the photo follows ---------- */
function awards() {
  const root = $('[data-awards]'); if (!root) return;
  const rows = $$<HTMLAnchorElement>('[data-aw]', root);
  const imgs = $$('[data-aw-img]', root);
  const open = $<HTMLAnchorElement>('[data-aw-open]', root)!;
  const caps = $$('[data-aw-cap]', root);
  let cur = 0, picked = 0;
  const set = (i: number) => {
    if (i === cur) return; cur = i;
    rows.forEach((r, k) => { r.classList.toggle('is-on', k === i); });
    open.href = rows[i].href;
    imgs.forEach((im, k) => im.classList.toggle('is-on', k === i));
    caps.forEach((c, k) => c.classList.toggle('is-on', k === i));
  };
  rows.forEach((r, i) => {
    // touch: the first tap shows the photo, the second opens the award
    r.addEventListener('click', (e) => { if (!finePointer.matches && e.detail > 0 && picked !== i) { e.preventDefault(); picked = i; set(i); } });
    r.addEventListener('pointerenter', () => { if (finePointer.matches) set(i); });
    r.addEventListener('focus', () => set(i));
  });
}

/* ---------- own scrollbar (IX-33) ---------- */
function scrollbar() {
  const bar = $('.scrollbar'); const thumb = $('.scrollbar__thumb'); if (!bar || !thumb) return;
  if (!finePointer.matches) return;
  const html = document.documentElement;
  let hideT = 0, dragging = false, startY = 0, startScroll = 0;
  const layout = () => {
    const vh = innerHeight, sh = html.scrollHeight, track = bar.clientHeight;
    if (sh <= vh + 1) { thumb.style.display = 'none'; return; }
    thumb.style.display = '';
    const h = Math.max(40, (vh / sh) * track);
    const y = (scrollY / (sh - vh)) * (track - h);
    thumb.style.height = `${h}px`; thumb.style.transform = `translateY(${y}px)`;
  };
  const wake = () => { bar.classList.add('on'); clearTimeout(hideT); hideT = window.setTimeout(() => { if (!dragging) bar.classList.remove('on'); }, 1100); };
  addEventListener('scroll', () => { layout(); wake(); }, { passive: true, signal: life.signal });
  addEventListener('resize', layout, { signal: life.signal });
  const ro = new ResizeObserver(layout); ro.observe(document.body);
  life.signal.addEventListener('abort', () => ro.disconnect());
  thumb.addEventListener('pointerdown', (e) => {
    dragging = true; startY = e.clientY; startScroll = scrollY; bar.classList.add('drag'); thumb.setPointerCapture(e.pointerId); e.preventDefault();
  });
  thumb.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    const vh = innerHeight, sh = html.scrollHeight, track = bar.clientHeight, h = thumb.offsetHeight;
    scrollTo(0, startScroll + ((e.clientY - startY) / (track - h)) * (sh - vh));
  });
  const end = () => { dragging = false; bar.classList.remove('drag'); wake(); };
  thumb.addEventListener('pointerup', end); thumb.addEventListener('pointercancel', end);
  addEventListener('mousemove', (e) => { if (innerWidth - e.clientX < 24) wake(); }, { passive: true, signal: life.signal });
  layout();
}

/* ---------- projects: filter without leaving the page ---------- */
function filter() {
  const root = $('[data-filter]'); if (!root) return;
  const btns = $$<HTMLButtonElement>('[data-f]', root), items = $$('[data-cat]', root), status = $('[data-f-status]', root)!;
  const photos = (f: string) => items.filter((it) => it.dataset.cat === f).map((it) => $<HTMLImageElement>('img', it)!);
  const idle = setTimeout(() => btns.forEach((b) => warm(photos(b.dataset.f!).slice(0, 3))), 1800);
  life.signal.addEventListener('abort', () => clearTimeout(idle));
  btns.forEach((b) => ['pointerenter', 'focus'].forEach((n) => b.addEventListener(n, () => warm(photos(b.dataset.f!)))));
  const grid = $('[data-loose]', root)!, says = $$('[data-say]', root);
  let turn = 0, now = 'all';
  btns.forEach((b) => b.addEventListener('click', async () => {
    const f = b.dataset.f!; if (f === now) return;
    now = f; const mine = ++turn;
    btns.forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    const next = items.filter((it) => f === 'all' || it.dataset.cat === f);
    status.textContent = `${next.length} projects shown`;
    const ready = Promise.race([Promise.all(next.slice(0, 3).map((it) => { const im = $<HTMLImageElement>('img', it)!; im.loading = 'eager'; return im.decode().catch(() => {}); })), new Promise((r) => setTimeout(r, 900))]);
    // the old selection dissolves as a whole, the page changes while nothing is visible
    if (!reduce) {
      const o = Number(getComputedStyle(grid).opacity); grid.getAnimations().forEach((a) => a.cancel());
      await grid.animate([{ opacity: o }, { opacity: 0 }], { duration: 380 * o + 1, easing: 'cubic-bezier(.4, 0, .6, 1)', fill: 'forwards' }).finished.catch(() => {});
    }
    await ready; if (mine !== turn) return;
    items.forEach((it) => { it.hidden = !next.includes(it); });
    next.forEach((it, i) => { it.dataset.l = String((i % 6) + 1); it.getAnimations({ subtree: true }).forEach((a) => a.cancel()); });
    says.forEach((x) => { x.hidden = f !== 'all'; });
    grid.dataset.g = f;
    document.dispatchEvent(new CustomEvent('aurora:list', { detail: next }));
    grid.getAnimations().forEach((a) => a.cancel());
    if (reduce) return;
    // and the new one develops in place, photo by photo; nothing travels
    next.slice(0, 8).forEach((it, i) => {
      it.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 900, delay: i * 110, easing: 'cubic-bezier(.4, 0, .3, 1)', fill: 'backwards' });
      $('img', it)?.animate([{ transform: 'scale(1.06)' }, { transform: 'none' }], { duration: 1500, delay: i * 110, easing: 'cubic-bezier(.2, .6, .2, 1)', fill: 'backwards' });
    });
  }));
}

/* ---------- questions: the answer unrolls and rolls up again, one open at a time ---------- */
function questions() {
  const root = $('[data-faq]'); if (!root || reduce) return;
  const all = $$<HTMLDetailsElement>('details', root);
  const runs = new Map<HTMLElement, Animation[]>();
  const set = (d: HTMLDetailsElement, on: boolean) => {
    if (on === (d.open && !d.classList.contains('is-closing'))) return;
    const box = $('.fq__a', d)!, text = box.firstElementChild as HTMLElement;
    // starts from what is on screen, so a quick second click turns the movement round
    const h0 = d.open ? box.getBoundingClientRect().height : 0, o0 = d.open ? Number(getComputedStyle(text).opacity) : 0;
    runs.get(box)?.forEach((a) => a.cancel());
    d.classList.toggle('is-closing', !on); if (on) d.open = true;
    const h1 = on ? box.offsetHeight : 0, t = { duration: 600, easing: 'cubic-bezier(.5, 0, .15, 1)', fill: 'forwards' as const };
    const a = box.animate([{ height: `${h0}px` }, { height: `${h1}px` }], t);
    const b = text.animate([{ opacity: o0 }, { opacity: on ? 1 : 0 }], { ...t, duration: on ? 520 : 300, delay: on ? 120 : 0, easing: 'ease-out', fill: 'both' });
    runs.set(box, [a, b]);
    a.finished.then(() => { if (!on) { d.open = false; d.classList.remove('is-closing'); } a.cancel(); b.finished.then(() => b.cancel()).catch(() => {}); }).catch(() => {});
  };
  all.forEach((d) => {
    d.removeAttribute('name');
    $('summary', d)!.addEventListener('click', (e) => {
      e.preventDefault(); const on = !d.open || d.classList.contains('is-closing');
      all.forEach((x) => { if (x !== d) set(x, false); }); set(d, on);
    });
  });
}

/* ---------- contact: one question, then a short form for the answer; the text goes to the visitor's e-mail app ---------- */
function onboarding() {
  const root = $('[data-ob]'); if (!root) return;
  const start = $('[data-ob-start]', root)!, forms = $$<HTMLFormElement>('[data-ob-form]', root);
  let now: HTMLElement = start, busy: Animation[] = [];
  let step = 0;
  /** Any change inside the card: it stretches to its new height, and the rest of the page moves along with it. */
  const stretch = (change: () => void) => {
    const h0 = root.getBoundingClientRect().height;
    busy.forEach((a) => a.cancel()); busy = [];
    change();
    const h1 = root.offsetHeight; if (reduce || Math.abs(h1 - h0) < 1) { root.style.overflow = ''; return; }
    root.style.overflow = 'clip';
    const box = root.animate([{ height: `${h0}px` }, { height: `${h1}px` }], { duration: Math.min(800, 420 + Math.abs(h1 - h0) * 0.6), easing: 'cubic-bezier(.5, 0, .15, 1)' });
    box.finished.then(() => { root.style.overflow = ''; }).catch(() => {});
    busy = [box];
  };
  const rise = (els: Element[], from = 0) => { if (!reduce) els.forEach((el, i) => busy.push(el.animate([{ opacity: 0, transform: 'translateY(14px)' }, { opacity: 1, transform: 'none' }], { duration: 560, delay: from + i * 45, easing: 'cubic-bezier(.2, .7, .2, 1)', fill: 'backwards' }))); };
  /** The step on screen fades first, then the card stretches while the next one rises in. */
  const show = async (next: HTMLElement, instant = false, focus = $<HTMLElement>('[data-ob-focus]', next)) => {
    if (next === now) return;
    const last = now, mine = ++step; now = next; closeMenus();
    if (!instant && !reduce) {
      const out = last.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 180, easing: 'ease-in', fill: 'forwards' });
      await out.finished.catch(() => {}); out.cancel();
      if (mine !== step) { last.hidden = true; return; }
    }
    const change = () => { [start, ...forms].forEach((x) => { x.hidden = x !== next; }); };
    if (instant) { change(); return; }
    stretch(change); rise(Array.from(next.children), 60);
    focus?.focus({ preventScroll: true });
  };
  const open = (id: string, instant = false) => { const f = forms.find((x) => x.dataset.obForm === id); if (f) show(f, instant); };
  $$<HTMLButtonElement>('[data-ob-go]', root).forEach((b) => b.addEventListener('click', () => open(b.dataset.obGo!)));
  $$('[data-ob-back]', root).forEach((b) => b.addEventListener('click', () => {
    show(start, false, $<HTMLElement>(`[data-ob-go="${now.dataset.obForm}"]`, start));
  }));

  /* the list of country codes, one copy shared by every phone field */
  const list = $<HTMLTemplateElement>('[data-dial-list]', root)!;
  const region = (() => { try { return new Intl.Locale(navigator.language).maximize().region ?? 'US'; } catch { return 'US'; } })();
  const closers: ((focus?: boolean) => void)[] = [];
  const closeMenus = () => closers.forEach((c) => c());
  $$('[data-dial]', root).forEach((box, n) => {
    const btn = $<HTMLButtonElement>('[data-dial-btn]', box)!, code = $('[data-dial-code]', box)!, input = $<HTMLInputElement>('[data-dial-value]', box)!, pop = $('[data-dial-pop]', box)!;
    const search = $<HTMLInputElement>('input[type="search"]', pop)!, ul = $('[role="listbox"]', pop)!, none = $('[data-dial-none]', pop)!;
    let items: HTMLElement[] = [], at = -1, isOpen = false, anim: Animation | null = null;
    const pick = (li: HTMLElement) => {
      items.forEach((x) => x.setAttribute('aria-selected', String(x === li)));
      code.textContent = `+${li.dataset.d}`; input.value = `+${li.dataset.d}`; btn.setAttribute('aria-label', `Country code, ${li.firstElementChild!.textContent} +${li.dataset.d}`);
    };
    const build = () => {
      if (items.length) return;
      ul.append(list.content.cloneNode(true)); items = Array.from(ul.children) as HTMLElement[];
      items.forEach((li, i) => { li.id = `dial-${n}-${i}`; });
      pick(items.find((x) => x.dataset.i === region) ?? items.find((x) => x.dataset.i === 'US')!);
    };
    build();
    const visible = () => items.filter((x) => !x.hidden);
    const mark = (i: number) => {
      const v = visible(); at = v.length ? (i + v.length) % v.length : -1;
      items.forEach((x) => x.classList.remove('is-at')); const li = v[at];
      if (!li) { search.removeAttribute('aria-activedescendant'); return; }
      li.classList.add('is-at'); search.setAttribute('aria-activedescendant', li.id);
      const top = li.offsetTop, end = top + li.offsetHeight;
      if (top < ul.scrollTop) ul.scrollTop = top; else if (end > ul.scrollTop + ul.clientHeight) ul.scrollTop = end - ul.clientHeight;
    };
    const filterList = () => {
      const q = search.value.trim().toLowerCase().replace(/^\+|^00/, '').normalize('NFD').replace(/[\u0300-\u036f]/g, '');
      items.forEach((x) => { x.hidden = !!q && !x.dataset.s!.includes(q) && !x.dataset.d!.replace(' ', '').startsWith(q.replace(' ', '')); });
      none.hidden = visible().length > 0; ul.scrollTop = 0; mark(0);
    };
    const toggle = (on: boolean, focus = false) => {
      if (on === isOpen) return; isOpen = on; btn.setAttribute('aria-expanded', String(on));
      if (on) {
        closers.forEach((c, i) => { if (i !== n) c(); });
        pop.hidden = false; search.value = ''; filterList();
        // opens downwards, or upwards when the window has more room there; with room for neither the page glides a little
        if (!anim || anim.playState === 'finished') {
          const r = btn.getBoundingClientRect(), h = pop.offsetHeight + 16, up = innerHeight - r.bottom < h && r.top - 90 > h;
          pop.classList.toggle('is-up', up); anim?.cancel(); anim = null;
          if (!up && innerHeight - r.bottom < h) { const y = scrollY + r.bottom + h - innerHeight; if (lenis) lenis.scrollTo(y); else scrollTo(0, y); }
        }
        const v = visible(), i = v.findIndex((x) => x.getAttribute('aria-selected') === 'true'); ul.scrollTop = Math.max(0, v[i].offsetTop - 60); mark(i);
        search.focus({ preventScroll: true });
      } else if (focus) btn.focus({ preventScroll: true });
      if (reduce) { pop.hidden = !on; return; }
      // the same movement both ways; a click in the middle turns it round where it is
      const up = pop.classList.contains('is-up');
      const frames = [{ opacity: 0, clipPath: up ? 'inset(100% 0 0 0 round 12px)' : 'inset(0 0 100% 0 round 12px)', transform: `translateY(${up ? 6 : -6}px)` }, { opacity: 1, clipPath: 'inset(0% 0 0% 0 round 12px)', transform: 'none' }];
      if (!anim) { anim = pop.animate(frames, { duration: 380, easing: 'cubic-bezier(.4, 0, .1, 1)', fill: 'both' }); anim.addEventListener('finish', () => { if (!isOpen) pop.hidden = true; }); if (!on) anim.reverse(); }
      else { anim.playbackRate = on ? 1 : -1; anim.play(); }
    };
    closers.push(() => toggle(false));
    btn.addEventListener('click', () => toggle(!isOpen));
    search.addEventListener('input', filterList);
    pop.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowDown') { e.preventDefault(); mark(at + 1); }
      if (e.key === 'ArrowUp') { e.preventDefault(); mark(at - 1); }
      if (e.key === 'Enter') { e.preventDefault(); const li = visible()[at]; if (li) { pick(li); toggle(false, true); } }
      if (e.key === 'Escape') { e.preventDefault(); toggle(false, true); }
      if (e.key === 'Tab') toggle(false);
    });
    ul.addEventListener('click', (e) => { const li = (e.target as Element).closest<HTMLElement>('[role="option"]'); if (li) { pick(li); toggle(false, true); } });
    document.addEventListener('pointerdown', (e) => { if (isOpen && !box.contains(e.target as Node)) toggle(false); }, { signal: life.signal });
  });

  /* properties: answer by e-mail or by phone */
  $$('[data-way]', root).forEach((box) => {
    const parts = $$('[data-way-part]', box);
    const set = (v: string) => parts.forEach((p) => {
      const on = p.dataset.wayPart === v; p.hidden = !on;
      $$<HTMLInputElement>('input, textarea, button', p).forEach((x) => { x.disabled = !on; });
    });
    $$<HTMLInputElement>('[name="way"]', box).forEach((r) => r.addEventListener('change', () => { closeMenus(); stretch(() => set(r.dataset.v!)); rise(Array.from(parts.find((p) => !p.hidden)!.children), 40); }));
    set('email');
  });

  const check = (el: HTMLInputElement) => {
    const v = el.value.trim(), bad = !v || !el.validity.valid || (el.type === 'tel' && v.replace(/\D/g, '').length < 5);
    const err = document.getElementById(`${el.id}-e`)!;
    err.hidden = !bad; err.textContent = bad ? el.dataset.msg! : '';
    if (bad) { el.setAttribute('aria-invalid', 'true'); el.setAttribute('aria-describedby', err.id); } else { el.removeAttribute('aria-invalid'); el.removeAttribute('aria-describedby'); }
    return !bad;
  };
  forms.forEach((f) => {
    f.addEventListener('input', (e) => { const el = e.target as HTMLInputElement; if (el.getAttribute('aria-invalid') && el.value.trim() && el.validity.valid) stretch(() => { check(el); }); });
    f.addEventListener('submit', (e) => {
      e.preventDefault();
      let bad: HTMLInputElement[] = [];
      stretch(() => { bad = $$<HTMLInputElement>('[required]:not(:disabled)', f).filter((el) => !check(el)); });
      if (bad.length) { bad[0].focus(); return; }
      const d = new FormData(f), rows: string[] = [];
      let dial = '';
      d.forEach((_, k) => {
        if (k === 'dial') { dial = String(d.get(k)); return; }
        if (k === 'way') return;
        const v = d.getAll(k).map(String).map((x) => x.trim()).filter(Boolean).join(', '), line = `${k}: ${k === 'Phone' ? `${dial} ${v}` : v}`;
        if (v && !rows.includes(line)) rows.push(line);
      });
      location.href = `mailto:${root.dataset.to}?subject=${encodeURIComponent(f.dataset.subject!)}&body=${encodeURIComponent(rows.join('\n'))}`;
      $('[data-ob-note]', f)!.textContent = `Your e-mail app should be open now, press send there. If nothing happened, write to ${root.dataset.to}.`;
    });
  });

  // links such as "Book a call" open their answer straight away
  const type = new URLSearchParams(location.search).get('type');
  if (type) open(['land', 'nature', 'houses', 'off-grid'].includes(type) ? 'properties' : type, true);
}

/* ---------- header: one element for the whole visit, so this runs once ---------- */
let openBar = () => {};
let markPage: (path?: string) => void = () => {};
function header() {
  const h = $('[data-hdr]'); if (!h || h.dataset.on) { markPage(); return; }
  h.dataset.on = '1';
  const ul = $('[data-hdr-nav]', h)!, ind = $('[data-hdr-ind]', h)!, links = $$<HTMLAnchorElement>('a', ul);
  const place = (smooth = true) => {
    const a = links.find((x) => x.hasAttribute('aria-current'));
    ind.style.opacity = a ? '1' : '0'; if (!a) return;
    // first appearance and resizing follow at once, everything else glides
    ind.style.transitionProperty = smooth && ind.offsetWidth ? '' : 'opacity';
    const li = a.parentElement!;
    ind.style.width = `${li.offsetWidth}px`; ind.style.transform = `translateX(${li.offsetLeft}px)`;
  };
  new ResizeObserver(() => place(false)).observe(ul);
  // two thresholds, so the bar never flickers between its sizes
  let hold = false;
  const size = () => { if (hold) return; const y = window.scrollY; if (y > 90) h.classList.add('is-compact'); else if (y < 30) h.classList.remove('is-compact'); };
  addEventListener('scroll', size, { passive: true });
  markPage = (path = location.pathname) => {
    const at = path.replace(/\/?$/, '/'), home = links[0].pathname;
    links.forEach((a) => { if (a.pathname === home ? at === home : at.startsWith(a.pathname)) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
    size(); place();
  };
  // The router puts the bar into the new page, and that would cut its movement short: the wide bar would just be there.
  // So the state is kept over the change, and the bar opens (and the bubble glides on) as soon as the new page is drawn.
  let mid: { transform: string; width: string } | null = null;
  document.addEventListener('astro:before-swap', () => { hold = true; const c = getComputedStyle(ind); mid = { transform: c.transform, width: c.width }; });
  document.addEventListener('astro:after-swap', () => {
    if (mid) { ind.style.transition = 'none'; ind.style.transform = mid.transform; ind.style.width = mid.width; void ind.offsetWidth; ind.style.transition = ''; mid = null; }
    markPage();
  });
  openBar = () => requestAnimationFrame(() => requestAnimationFrame(() => { hold = false; size(); }));
  markPage();
}

/* ---------- links within the page glide instead of jumping (runs before the router) ---------- */
document.addEventListener('click', (e) => {
  if (e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || !lenis) return;
  const a = (e.target as Element).closest?.<HTMLAnchorElement>('a[href]'); if (!a || a.target) return;
  const u = new URL(a.href); if (u.origin !== location.origin || u.pathname !== location.pathname || u.search !== location.search) return;
  const to = u.hash ? document.getElementById(u.hash.slice(1)) : document.body; if (!to) return;
  e.preventDefault(); const menuOpen = !!a.closest('[data-menu]');
  requestAnimationFrame(() => lenis?.scrollTo(u.hash ? to : 0, { force: menuOpen }));
  if (u.hash) { to.tabIndex = -1; to.focus({ preventScroll: true }); }
}, true);

/* ---------- pages: the router swaps the document, these start and stop everything on it ---------- */
const MORPH = 'photo';
let morphing = false;
let flight: Promise<unknown> | null = null;

type Prepare = Event & { sourceElement?: Element; to: URL; newDocument: Document; loader: () => Promise<void> };
/** Downloads the photo at the top of the next page, so it is there when the clicked one starts to grow. */
const fetchPhoto = (next: Document) => {
  const s = Array.from(next.querySelectorAll<HTMLSourceElement>('.hero__media picture:first-of-type source')).find((x) => !x.media || matchMedia(x.media).matches); if (!s) return;
  const im = new Image(); im.sizes = s.sizes; im.srcset = s.srcset;
  return Promise.race([im.decode().catch(() => {}), new Promise((r) => setTimeout(r, 900))]);
};
document.addEventListener('astro:before-preparation', (ev) => {
  const e = ev as unknown as Prepare;
  // the bubble in the bar goes to the new page at once and stays there while it loads
  markPage(e.to.pathname);
  // a clicked photo becomes the photo at the top of the next page
  const box = e.sourceElement?.closest('.pc, .pt, .exp__slide, .card, .srv li, .pair .pic');
  const img = box?.querySelector<HTMLElement>('img');
  if (reduce) return;
  if (img && 'startViewTransition' in document) {
    document.documentElement.classList.add('moving'); img.style.viewTransitionName = MORPH;
    const load = e.loader; e.loader = async () => { await load(); await fetchPhoto(e.newDocument); };
    return;
  }
  // every other link: only the content leaves, the bar above it stays live and untouched
  const load = e.loader;
  const out = $$('#main, .contact-wrap').map((el) => el.animate({ opacity: [1, 0] }, { duration: 240, easing: 'ease-in', fill: 'forwards' }).finished.catch(() => {}));
  e.loader = async () => { await Promise.all([load().then(() => fetchPhoto(e.newDocument)), ...out]); };
});
document.addEventListener('astro:before-swap', (e) => {
  const next = e.newDocument;
  const from = $$<HTMLImageElement>('img').find((i) => i.style.viewTransitionName === MORPH);
  const to = next.querySelector<HTMLElement>('[data-morph]');
  morphing = !!from && !!to;
  if (morphing) to!.style.viewTransitionName = MORPH; else if (e.viewTransition) { e.viewTransition.ready?.catch(() => {}); e.viewTransition.skipTransition(); }
  next.documentElement.className = ['js', !reduce && 'anim', morphing ? 'moving' : !reduce && 'enter'].filter(Boolean).join(' ');
  life.abort(); stopMotion(); lenis?.destroy(); lenis = null; lockScroll(false);
  const settle = () => {
    document.documentElement.classList.remove('moving', 'enter');
    $('[data-morph]')?.style.removeProperty('view-transition-name');
    // Chrome can keep the bar's layer empty after a page change, so it is laid out afresh
    const h = $('[data-hdr]'); if (h && morphed) { h.style.display = 'none'; void h.offsetHeight; h.style.display = ''; }
    openBar();
  };
  const morphed = morphing;
  flight = morphed ? e.viewTransition.finished.catch(() => {}) : null;
  if (morphed) e.viewTransition.finished.then(settle, settle); else { setTimeout(settle, 700); document.addEventListener('astro:page-load', () => openBar(), { once: true }); }
});
document.addEventListener('astro:page-load', () => {
  (window as unknown as { __aurora: boolean }).__aurora = true;
  life = new AbortController();
  if (!reduce) lenis = new Lenis({ lerp: 0.1 });
  header(); hero(); menu(); expertise(); cards(); awards(); filter(); onboarding(); questions(); scrollbar();
  if (lenis) motion(lenis, flight);
  morphing = false; flight = null;
});
