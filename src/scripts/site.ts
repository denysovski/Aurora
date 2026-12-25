// Aurora · all interaction in one small module, no framework.
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';

const $ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => r.querySelector<T>(s);
const $$ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => Array.from(r.querySelectorAll<T>(s));
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = matchMedia('(hover: hover) and (pointer: fine)');

/* ---------- smooth scrolling (Lenis); native when reduced motion is asked for ---------- */
const lenis = reduce ? null : new Lenis({ autoRaf: true, lerp: 0.1, anchors: true });
const lockScroll = (on: boolean) => {
  document.documentElement.style.overflow = on ? 'hidden' : '';
  if (on) lenis?.stop(); else lenis?.start();
};

/* ---------- reveal once on scroll ---------- */
function reveal() {
  const els = $$('.rv');
  if (reduce || !('IntersectionObserver' in window)) { els.forEach((e) => e.classList.add('in')); return; }
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
  // siblings inside one block get a small stagger
  els.forEach((e) => {
    const sib = e.parentElement ? $$(':scope > .rv', e.parentElement) : [];
    const i = sib.indexOf(e);
    if (i > 0) e.style.setProperty('--d', `${Math.min(i, 4) * 0.08}s`);
    io.observe(e);
  });
}

/* ---------- hero: three stories with a progress bar ---------- */
function hero() {
  const root = $('[data-hero]'); if (!root) return;
  const imgs = $$<HTMLImageElement>('[data-hero-img]', root);
  const thumbs = $$<HTMLButtonElement>('[data-hero-go]', root);
  const bar = $('[data-hero-bar]', root)!;
  const n = imgs.length, DUR = 7000;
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
  document.addEventListener('visibilitychange', () => pause(document.hidden));
  new IntersectionObserver(([e]) => pause(!e.isIntersecting)).observe(root);
  raf = requestAnimationFrame(tick);
  void raf;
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
  open.addEventListener('click', show);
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
  matchMedia('(min-width: 901px)').addEventListener('change', (e) => { if (e.matches && !m.hidden) hide(false); });
}

/* ---------- expertise: category tabs + photo slider ---------- */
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

  // hero tags jump here with the category selected
  $$<HTMLAnchorElement>('[data-goto-cat]').forEach((a) => a.addEventListener('click', () => select(a.dataset.gotoCat!)));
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
  });
  window.addEventListener('pointerup', () => {
    if (!down) return; down = false;
    const keep = el.scrollLeft; el.style.scrollSnapType = ''; el.scrollLeft = keep;
    const slides = $$<HTMLElement>(':scope > *', el); if (!slides.length) return;
    let best = 0, d = Infinity;
    slides.forEach((s, i) => { const dd = Math.abs(s.offsetLeft - slides[0].offsetLeft - keep); if (dd < d) { d = dd; best = i; } });
    el.scrollTo({ left: slides[best].offsetLeft - slides[0].offsetLeft, behavior: reduce ? 'auto' : 'smooth' });
  });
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

  const dlg = $<HTMLDialogElement>('[data-lightbox]');
  if (!dlg) return;
  let opener: HTMLElement | null = null;
  $$<HTMLButtonElement>('[data-open-work]').forEach((b) => b.addEventListener('click', () => {
    const i = b.dataset.openWork;
    $$('[data-lb-item]', dlg).forEach((it) => { it.hidden = it.dataset.lbItem !== i; });
    const h = $(`[data-lb-item="${i}"] h3`, dlg); if (h) { $$('h3', dlg).forEach((x) => x.removeAttribute('id')); h.id = 'lb-title'; }
    opener = b; dlg.showModal(); lockScroll(true);
  }));
  const shut = () => dlg.close();
  $('[data-lightbox-close]', dlg)!.addEventListener('click', shut);
  dlg.addEventListener('click', (e) => { if (e.target === dlg) shut(); });
  dlg.addEventListener('close', () => { lockScroll(false); opener?.focus(); });
}

/* ---------- awards: choose a year, the photo follows ---------- */
function awards() {
  const root = $('[data-awards]'); if (!root) return;
  const json = $('[data-aw-json]'); const data: { title: string; text: string }[] = json ? JSON.parse(json.textContent || '[]') : [];
  const rows = $$<HTMLButtonElement>('[data-aw]', root);
  const imgs = $$('[data-aw-img]', root);
  const title = $('[data-aw-title]', root)!, text = $('[data-aw-text]', root)!;
  let cur = 0;
  const set = (i: number) => {
    if (i === cur) return; cur = i;
    rows.forEach((r, k) => { r.classList.toggle('is-on', k === i); r.setAttribute('aria-pressed', String(k === i)); });
    imgs.forEach((im, k) => im.classList.toggle('is-on', k === i));
    title.textContent = data[i]?.title ?? ''; text.textContent = data[i]?.text ?? '';
  };
  rows.forEach((r, i) => {
    r.addEventListener('click', () => set(i));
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
  addEventListener('scroll', () => { layout(); wake(); }, { passive: true });
  addEventListener('resize', layout);
  new ResizeObserver(layout).observe(document.body);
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
  addEventListener('mousemove', (e) => { if (innerWidth - e.clientX < 24) wake(); }, { passive: true });
  layout();
}

reveal(); hero(); menu(); expertise(); cards(); awards(); scrollbar();
