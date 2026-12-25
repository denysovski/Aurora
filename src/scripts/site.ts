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
  imgs[0].decode().catch(() => {}).finally(() => setTimeout(() => root.classList.add('is-ready'), 1500));
  let cur = 0, start = performance.now(), raf = 0, paused = false, pausedAt = 0;

  const go = (i: number) => {
    cur = (i + n) % n;
    imgs.forEach((im, k) => { im.classList.toggle('is-on', k === cur); im.alt = k === cur ? im.dataset.alt || '' : ''; });
    // the deck shows the stories that are not on screen, next one first
    const order = Array.from({ length: n - 1 }, (_, k) => (cur + 1 + k) % n);
    thumbs.forEach((t) => { t.hidden = Number(t.dataset.heroGo) === cur; });
    order.forEach((k, pos) => { const t = thumbs[k]; t.style.order = String(pos); });
    start = performance.now();
  };

  const tick = (t: number) => {
    if (!paused) {
      const p = Math.min(1, (t - start) / DUR);
      // the bar counts across all stories: 01 at the left, 03 at the right
      const total = (cur + p) / n;
      bar.style.transform = `scaleX(${reduce ? (cur + 1) / n : total})`;
      if (p >= 1 && !reduce) go(cur + 1);
    }
    raf = requestAnimationFrame(tick);
  };
  thumbs.forEach((t) => t.addEventListener('click', () => go(Number(t.dataset.heroGo))));
  const pause = (v: boolean) => { if (v && !paused) pausedAt = performance.now(); if (!v && paused) start += performance.now() - pausedAt; paused = v; };
  root.addEventListener('pointerenter', () => finePointer.matches && pause(true));
  root.addEventListener('pointerleave', () => pause(false));
  root.addEventListener('focusin', () => pause(true));
  root.addEventListener('focusout', () => pause(false));
  document.addEventListener('visibilitychange', () => pause(document.hidden), { signal: life.signal });
  new IntersectionObserver(([e]) => pause(!e.isIntersecting)).observe(root);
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

  const select = (id: string, focus = false) => {
    const idx = tabs.findIndex((t) => t.dataset.cat === id); if (idx < 0) return;
    tabs.forEach((t, i) => {
      const on = i === idx;
      t.setAttribute('aria-selected', String(on)); t.tabIndex = on ? 0 : -1;
      t.style.setProperty('--o', String(steps[Math.min(Math.abs(i - idx), steps.length - 1)]));
    });
    $$('[data-panel]', root).forEach((p) => { p.hidden = p.dataset.panel !== id; });
    if (focus) tabs[idx].focus();
    const panel = $(`[data-panel="${id}"]`, root)!;
    const track = $('[data-track]', panel)!; track.scrollTo({ left: 0, behavior: 'instant' as ScrollBehavior });
    update(panel);
    if (matchMedia('(max-width: 900px)').matches) tabs[idx].scrollIntoView({ block: 'nearest', inline: 'center', behavior: reduce ? 'auto' : 'smooth' });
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
    const track = $('[data-track]', panel)!; const slides = $$<HTMLElement>('.exp__slide', track);
    const i = index(track); const s = slides[i];
    const title = $('[data-cap-title]', panel)!, place = $('[data-cap-place]', panel)!;
    if (title.textContent !== s.dataset.title) { title.textContent = s.dataset.title!; place.textContent = s.dataset.place!; }
    const max = track.scrollWidth - track.clientWidth - 2;
    ($('[data-prev]', panel) as HTMLButtonElement).disabled = track.scrollLeft <= 2;
    ($('[data-next]', panel) as HTMLButtonElement).disabled = track.scrollLeft >= max;
  };
  $$('[data-panel]', root).forEach((panel) => {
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
  const json = $('[data-aw-json]'); const data: { title: string; text: string }[] = json ? JSON.parse(json.textContent || '[]') : [];
  const rows = $$<HTMLAnchorElement>('[data-aw]', root);
  const imgs = $$('[data-aw-img]', root);
  const open = $<HTMLAnchorElement>('[data-aw-open]', root)!;
  const title = $('[data-aw-title]', root)!, text = $('[data-aw-text]', root)!;
  let cur = 0, picked = 0;
  const set = (i: number) => {
    if (i === cur) return; cur = i;
    rows.forEach((r, k) => { r.classList.toggle('is-on', k === i); });
    open.href = rows[i].href;
    imgs.forEach((im, k) => im.classList.toggle('is-on', k === i));
    title.textContent = data[i]?.title ?? ''; text.textContent = data[i]?.text ?? '';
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
  const html = document.documentElement; html.classList.add('has-own-scroll');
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
  btns.forEach((b) => b.addEventListener('click', () => {
    const f = b.dataset.f!;
    btns.forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    items.forEach((it) => { it.hidden = f !== 'all' && it.dataset.cat !== f; });
    const shown = items.filter((it) => !it.hidden);
    status.textContent = `${shown.length} projects shown`;
    document.dispatchEvent(new CustomEvent('aurora:list', { detail: shown }));
  }));
}

/* ---------- contact: checks the fields, then hands the text to the visitor's e-mail app ---------- */
function form() {
  const f = $<HTMLFormElement>('[data-form]'); if (!f) return;
  const type = new URLSearchParams(location.search).get('type');
  if (type) { const r = $$<HTMLInputElement>('[name="type"]', f).find((x) => x.dataset.id === type); if (r) r.checked = true; }
  const fields = $$<HTMLInputElement>('[required]', f);
  const check = (el: HTMLInputElement) => {
    const bad = !el.value.trim() || !el.validity.valid;
    const err = $(`#e-${el.name}`, f)!;
    err.hidden = !bad; err.textContent = bad ? el.dataset.msg! : '';
    if (bad) { el.setAttribute('aria-invalid', 'true'); el.setAttribute('aria-describedby', err.id); } else { el.removeAttribute('aria-invalid'); el.removeAttribute('aria-describedby'); }
    return !bad;
  };
  fields.forEach((el) => el.addEventListener('input', () => { if (el.getAttribute('aria-invalid')) check(el); }));
  f.addEventListener('submit', (e) => {
    e.preventDefault();
    const bad = fields.filter((el) => !check(el));
    if (bad.length) { bad[0].focus(); return; }
    const d = new FormData(f); const v = (k: string) => String(d.get(k) ?? '').trim();
    const body = [v('message'), '', v('name'), v('email'), v('phone')].filter((l, i) => l || i === 1).join('\n');
    location.href = `mailto:${f.dataset.to}?subject=${encodeURIComponent(`${v('type')}: ${v('name')}`)}&body=${encodeURIComponent(body)}`;
    $('[data-form-note]', f)!.textContent = `Your e-mail app should be open now. If nothing happened, write to ${f.dataset.to}.`;
  });
}

/* ---------- header: one element for the whole visit, so this runs once ---------- */
let markPage = () => {};
function header() {
  const h = $('[data-hdr]'); if (!h || h.dataset.on) { markPage(); return; }
  h.dataset.on = '1';
  const ul = $('[data-hdr-nav]', h)!, ind = $('[data-hdr-ind]', h)!, links = $$<HTMLAnchorElement>('a', ul);
  let over: HTMLElement | null = null;
  const place = (smooth = true) => {
    const a = over ?? links.find((x) => x.hasAttribute('aria-current'));
    ind.style.opacity = a ? '1' : '0'; if (!a) return;
    // first appearance and resizing follow at once, everything else glides
    ind.style.transitionProperty = smooth && ind.offsetWidth ? '' : 'opacity';
    const li = a.parentElement!;
    ind.style.width = `${li.offsetWidth}px`; ind.style.transform = `translateX(${li.offsetLeft}px)`;
  };
  links.forEach((a) => {
    a.addEventListener('pointerenter', () => { if (finePointer.matches) { over = a; place(); } });
    a.addEventListener('focus', () => { if (a.matches(':focus-visible')) { over = a; place(); } });
    a.addEventListener('blur', () => { over = null; place(); });
  });
  ul.addEventListener('pointerleave', () => { over = null; place(); });
  new ResizeObserver(() => place(false)).observe(ul);
  // two thresholds, so the bar never flickers between its sizes
  const size = () => { const y = window.scrollY; if (y > 90) h.classList.add('is-compact'); else if (y < 30) h.classList.remove('is-compact'); };
  addEventListener('scroll', size, { passive: true });
  markPage = () => {
    const at = location.pathname.replace(/\/?$/, '/'), home = links[0].pathname;
    links.forEach((a) => { if (a.pathname === home ? at === home : at.startsWith(a.pathname)) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
    over = null; size(); place();
  };
  markPage();
}
document.addEventListener('astro:after-swap', () => markPage());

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

type Prepare = Event & { sourceElement?: Element; loader: () => Promise<void> };
document.addEventListener('astro:before-preparation', (ev) => {
  const e = ev as unknown as Prepare;
  // a clicked photo becomes the photo at the top of the next page
  const box = e.sourceElement?.closest('.pc, .exp__slide, .card, .srv li, .pair .pic');
  const img = box?.querySelector<HTMLElement>('img');
  if (reduce) return;
  if (img && 'startViewTransition' in document) { document.documentElement.classList.add('moving'); img.style.viewTransitionName = MORPH; return; }
  // every other link: only the content leaves, the bar above it stays live and untouched
  const load = e.loader;
  const out = $$('#main, .contact-wrap').map((el) => el.animate({ opacity: [1, 0] }, { duration: 240, easing: 'ease-in', fill: 'forwards' }).finished.catch(() => {}));
  e.loader = async () => { await Promise.all([load(), ...out]); };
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
  };
  const morphed = morphing;
  if (morphed) e.viewTransition.finished.then(settle, settle); else setTimeout(settle, 700);
});
document.addEventListener('astro:page-load', () => {
  (window as unknown as { __aurora: boolean }).__aurora = true;
  life = new AbortController();
  if (!reduce) lenis = new Lenis({ lerp: 0.1 });
  header(); hero(); menu(); expertise(); cards(); awards(); filter(); form(); scrollbar();
  if (lenis) motion(lenis, morphing);
  morphing = false;
});
