// The schema driver. One variable per diagram, `p` (0..1): how far the migrations have run.
// With N tables, table i is created between p*N = i and i+1 (it slides into place), and a
// relation is drawn once both of its tables exist. Every frame the tables drift a few pixels
// (idle) and the relations are re-routed to follow them, so the diagram is alive at rest.
//   hero, case, 404 (data-schema="intro"): migrate on page load
//   thumbs(data-schema="static"): finished, still
// Hovering a table lights its keys and relations in the key colour.
import { gsap } from 'gsap';
import { onPage, ease, isTouch, prefersReducedMotion } from '../engine';

type Tbl = { el: HTMLElement; name: string; x: number; y: number; w: number; rows: Map<string, number>; dx: number; dy: number; m: number };
type Rel = { g: SVGGElement; line: SVGPathElement; ends: SVGPathElement; a: Tbl; ac: string; b: Tbl; bc: string; at: number };
type Inst = {
  el: HTMLElement; plane: HTMLElement; W: number; W0: number; H0: number; tables: Tbl[]; rels: Rel[];
  mode: string; st: { intro: number }; visible: boolean; idle: number;
  log: HTMLElement[]; count: HTMLElement | null;
};

const clamp = (v: number) => Math.max(0, Math.min(1, v));
const out3 = (v: number) => 1 - Math.pow(1 - v, 3);

function measure(i: Inst) {
  const cw = i.el.clientWidth;
  if (!cw) return;
  reflow(i);
  // Phones: never smaller than a readable size (the hero crops to its left part).
  const s = i.mode === 'static' || i.el.hasAttribute('data-reflow') ? cw / i.W : Math.max(cw / i.W, innerWidth < 768 ? 0.62 : 0);
  i.plane.style.scale = String(s);
  i.el.style.height = `${i.plane.offsetHeight * s}px`;
  for (const t of i.tables) {
    t.x = t.el.offsetLeft; t.y = t.el.offsetTop; t.w = t.el.offsetWidth;
    t.el.querySelectorAll<HTMLElement>('[data-col]').forEach((li) => t.rows.set(li.dataset.col!, li.offsetTop + li.offsetHeight / 2));
  }
}

// Phones: wide case diagrams reflow into two columns so the text stays readable.
function reflow(i: Inst) {
  const two = innerWidth < 768 && i.el.hasAttribute('data-reflow') && i.tables.length > 2;
  const rowH = Math.max(...i.tables.map((t) => t.el.offsetHeight)) + 48;
  i.tables.forEach((t, k) => {
    t.el.style.left = two ? `${16 + (k % 2) * 240}px` : (t.el.dataset.x ?? t.el.style.left);
    t.el.style.top = two ? `${16 + Math.floor(k / 2) * rowH + (k % 2) * 30}px` : (t.el.dataset.y ?? t.el.style.top);
  });
  i.W = two ? 16 + 240 + 176 + 40 : i.W0;
  i.plane.style.width = `${i.W}px`;
  i.plane.style.height = two ? `${16 + Math.ceil(i.tables.length / 2) * rowH + 20}px` : `${i.H0}px`;
}

function route(r: Rel, W: number) {
  const { a, b } = r;
  const ax = a.x + a.dx, bx = b.x + b.dx;
  const ya = a.y + a.dy + (a.rows.get(r.ac) ?? 0), yb = b.y + b.dy + (b.rows.get(r.bc) ?? 0);
  let x1: number, x2: number, mid: number, sa: number, sb: number;
  if (ax + a.w < bx - 12) { x1 = ax + a.w; x2 = bx; mid = (x1 + x2) / 2; sa = 1; sb = -1; }
  else if (bx + b.w < ax - 12) { x1 = ax; x2 = bx + b.w; mid = (x1 + x2) / 2; sa = -1; sb = 1; }
  else if (Math.max(ax + a.w, bx + b.w) + 30 < W) { x1 = ax + a.w; x2 = bx + b.w; mid = Math.max(x1, x2) + 22; sa = 1; sb = 1; } // stacked: loop round the right
  else { x1 = ax; x2 = bx; mid = Math.min(x1, x2) - 22; sa = -1; sb = -1; } // ...or the left, near the edge
  r.line.setAttribute('d', `M${x1} ${ya}H${mid}V${yb}H${x2}`);
  // Crow's foot on the many side (the foreign key), a bar on the one side (the primary key).
  const f = x1 + sa * 11, bar = x2 + sb * 8;
  r.ends.setAttribute('d', `M${f} ${ya}L${x1} ${ya - 6}M${f} ${ya}L${x1} ${ya}M${f} ${ya}L${x1} ${ya + 6}M${bar} ${yb - 6}V${yb + 6}`);
}

function apply(i: Inst, p: number, t: number) {
  const N = i.tables.length;
  i.tables.forEach((tb, k) => {
    const m = out3(clamp(p * N - k));
    tb.m = m;
    tb.dx = Math.sin(t * 0.5 + k * 1.7) * 2.4 * i.idle;
    tb.dy = Math.cos(t * 0.42 + k * 1.1) * 2 * i.idle + (1 - m) * 28;
    // Created top-down, like rows appearing; no opacity, so contrast never dips mid-migration.
    tb.el.style.clipPath = m >= 1 ? '' : `inset(0 0 ${(1 - m) * 100}% 0)`;
    tb.el.style.visibility = m <= 0 ? 'hidden' : '';
    tb.el.style.translate = `${tb.dx}px ${tb.dy}px`;
  });
  for (const r of i.rels) {
    const l = clamp((p * N - r.at) / 0.6);
    route(r, i.W);
    r.line.style.strokeDashoffset = String(1 - l);
    r.ends.style.opacity = l > 0.96 ? '1' : '0';
  }
  let done = 0;
  i.log.forEach((li, k) => { const d = (i.tables[k]?.m ?? 0) >= 0.999; li.classList.toggle('is-done', d); if (d) done++; });
  if (i.count) { const s = `${done} di ${N}`; if (i.count.textContent !== s) i.count.textContent = s; }
}

/** Registered once from setupMotion. */
export function startSchema() {
  onPage(({ intro }) => {
    const els = [...document.querySelectorAll<HTMLElement>('[data-schema]')];
    if (!els.length) return;
    const reduced = prefersReducedMotion();
    const off: (() => void)[] = [];

    const insts: Inst[] = els.map((el) => {
      const plane = el.querySelector<HTMLElement>('.schema__plane')!;
      const tables: Tbl[] = [...el.querySelectorAll<HTMLElement>('.tbl')].map((t) => ({
        el: t, name: t.dataset.tbl!, x: 0, y: 0, w: 0, rows: new Map(), dx: 0, dy: 0, m: 0,
      }));
      const byName = new Map(tables.map((t) => [t.name, t]));
      const rels: Rel[] = [...el.querySelectorAll<SVGGElement>('.rel')].flatMap((g) => {
        const [an, ac] = g.dataset.from!.split('.'), [bn, bc] = g.dataset.to!.split('.');
        const a = byName.get(an), b = byName.get(bn);
        if (!a || !b) return [];
        return [{ g, line: g.querySelector<SVGPathElement>('.rel__line')!, ends: g.querySelector<SVGPathElement>('.rel__ends')!, a, ac, b, bc,
          at: Math.max(tables.indexOf(a), tables.indexOf(b)) + 0.45 }];
      });
      const mode = el.dataset.schema!;
      const scope = el.closest('section, header, main') ?? document;
      const inst: Inst = {
        el, plane, W: plane.offsetWidth, W0: plane.offsetWidth, H0: plane.offsetHeight, tables, rels, mode,
        st: { intro: mode === 'static' || reduced ? 1 : 0 }, visible: true,
        idle: reduced || mode === 'static' ? 0 : 1,
        log: [...scope.querySelectorAll<HTMLElement>('[data-migration]')],
        count: scope.querySelector<HTMLElement>('[data-migrated]'),
      };
      if (!reduced && mode !== 'static') intro.add(gsap.to(inst.st, { intro: 1, duration: innerWidth < 768 ? 1.3 : 1.9, ease: ease.out }), 0.1);
      // Hover: light a table, its keys and its relations.
      if (!isTouch()) {
        const on = (name: string | null) => {
          el.classList.toggle('has-focus', !!name);
          for (const r of rels) {
            const hit = !!name && (r.a.name === name || r.b.name === name);
            r.g.classList.toggle('is-on', hit);
            if (hit) { r.a.el.classList.add('is-on'); r.b.el.classList.add('is-on'); }
          }
          if (!name) tables.forEach((t) => t.el.classList.remove('is-on'));
          else byName.get(name)?.el.classList.add('is-on');
        };
        for (const t of tables) {
          const enter = () => { on(null); on(t.name); };
          const leave = () => on(null);
          t.el.addEventListener('pointerenter', enter); t.el.addEventListener('pointerleave', leave);
          off.push(() => { t.el.removeEventListener('pointerenter', enter); t.el.removeEventListener('pointerleave', leave); });
        }
      }
      return inst;
    });

    const tick = (time: number) => { for (const i of insts) if (i.visible) apply(i, i.st.intro, time); };

    const io = new IntersectionObserver((es) => es.forEach((e) => {
      const i = insts.find((x) => x.el === e.target); if (i) i.visible = e.isIntersecting;
    }));
    const ro = new ResizeObserver(() => { insts.forEach(measure); tick(gsap.ticker.time); });
    insts.forEach((i) => { io.observe(i.el); ro.observe(i.el); });

    // Static and reduced-motion diagrams are drawn on resize only; the rest run on the ticker.
    if (!reduced && insts.some((i) => i.mode !== 'static')) gsap.ticker.add(tick);
    return () => { gsap.ticker.remove(tick); io.disconnect(); ro.disconnect(); off.forEach((f) => f()); };
  });
}
