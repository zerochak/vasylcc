// Global motion, registered once before the first page.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { setTransition, onPage, onScroll, ease, isTouch, prefersReducedMotion } from '../engine';
import { startSchema } from './schema';

// Transition: rows are inserted one by one from the left until the screen is a full table,
// then deleted to the right onto the next page.
function rowsTransition() {
  const strips = (c: HTMLElement) => [...c.querySelectorAll<HTMLElement>('.warp')];
  setTransition({
    leave: (c) => gsap.timeline()
      .set(c, { autoAlpha: 1 })
      .set(strips(c), { scaleX: 0, transformOrigin: '0% 50%' })
      .to(strips(c), { scaleX: 1, duration: 0.55, ease: ease.inOut, stagger: 0.045 }),
    enter: (c) => gsap.timeline()
      .set(strips(c), { transformOrigin: '100% 50%' })
      .to(strips(c), { scaleX: 0, duration: 0.6, ease: ease.inOut, stagger: 0.045 })
      .set(c, { autoAlpha: 0 }),
  });
}

// Header steps aside while reading down, comes back on the way up.
function header() {
  let last = 0;
  onScroll(({ y }) => {
    if (Math.abs(y - last) < 4) return;
    document.documentElement.classList.toggle('frame-away', y > 200 && y > last);
    document.documentElement.classList.toggle('scrolled', y > 80);
    last = y;
  });
}

// Home: mark the nav item of the section in view.
function navCurrent() {
  onPage(() => {
    const links = [...document.querySelectorAll<HTMLAnchorElement>('[data-nav-key]')];
    const sections = links.map((a) => document.getElementById(a.dataset.navKey!)).filter(Boolean) as HTMLElement[];
    if (!sections.length || location.pathname !== '/') return;
    sections.forEach((sec) => ScrollTrigger.create({
      trigger: sec, start: 'top 55%', end: 'bottom 55%',
      onToggle: (self) => {
        const a = links.find((l) => l.dataset.navKey === sec.id);
        if (self.isActive) a?.setAttribute('aria-current', 'location');
        else a?.removeAttribute('aria-current');
      },
    }));
    return () => links.forEach((a) => a.removeAttribute('aria-current'));
  });
}

// Project rows are selected like rows in a table (CSS). On fine pointers a preview of the work,
// or of its schema, sits in the gap left of the description column and follows the pointer's height.
function preview() {
  onPage(() => {
    const list = document.querySelector<HTMLElement>('[data-index]');
    const box = document.querySelector<HTMLElement>('[data-preview-box]');
    if (!list || !box || isTouch() || prefersReducedMotion()) return;
    const img = box.querySelector('img')!;
    const schemas = [...box.querySelectorAll<HTMLElement>('[data-preview-schema]')];
    gsap.set(box, { xPercent: -100, yPercent: -50 }); // GSAP owns the transform
    const x = gsap.quickTo(box, 'x', { duration: 0.6, ease: ease.soft });
    const y = gsap.quickTo(box, 'y', { duration: 0.6, ease: ease.soft });
    const anchor = () => { const w = list.querySelector<HTMLElement>('.row__what'); return w ? w.getBoundingClientRect().left - 24 : innerWidth / 2; };
    let px = 0, py = 0;
    const move = (e: PointerEvent) => { px = e.clientX; py = e.clientY; x(anchor()); y(py); };
    const show = (e: Event) => {
      const a = e.currentTarget as HTMLElement;
      const src = a.dataset.preview;
      box.dataset.kind = src ? 'img' : 'schema';
      if (src) img.src = src;
      schemas.forEach((s) => (s.hidden = s.dataset.previewSchema !== a.dataset.slug));
      const r = a.getBoundingClientRect();
      const cy = e.type === 'focus' ? r.top + r.height / 2 : py || r.top + r.height / 2;
      if (Number(gsap.getProperty(box, 'opacity')) < 0.05) gsap.set(box, { x: anchor(), y: cy }); // appear in place
      x(anchor()); y(cy);
      gsap.to(box, { autoAlpha: 1, scale: 1, duration: 0.45, ease: ease.out });
    };
    const hide = () => gsap.to(box, { autoAlpha: 0, scale: 0.94, duration: 0.25, ease: ease.out });
    const anchors = [...list.querySelectorAll<HTMLElement>('[data-row]')];
    anchors.forEach((a) => { a.addEventListener('pointerenter', show); a.addEventListener('focus', show); a.addEventListener('blur', hide); });
    list.addEventListener('pointerleave', hide);
    addEventListener('pointermove', move, { passive: true });
    const offScroll = onScroll(() => { if (!list.contains(document.elementFromPoint(px, py))) hide(); });
    return () => {
      anchors.forEach((a) => { a.removeEventListener('pointerenter', show); a.removeEventListener('focus', show); a.removeEventListener('blur', hide); });
      list.removeEventListener('pointerleave', hide);
      removeEventListener('pointermove', move);
      offScroll();
      gsap.set(box, { autoAlpha: 0 });
    };
  });
}

export function setupMotion() {
  rowsTransition();
  header();
  navCurrent();
  preview();
  startSchema();
}
