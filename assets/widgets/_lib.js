// Tiny helper library for interactive widgets.
// A widget file calls:  W.register('name', (el, W) => { ... })
// and the lesson contains: <div class="widget" data-widget="name" data-title="..." data-foo="..."></div>
(function () {
  'use strict';
  const regs = {};
  const W = (window.W = {
    register(name, fn) { regs[name] = fn; },
    // ---- formatting
    money(x, d = 0) { const s = Math.abs(x).toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d }); return (x < 0 ? '−$' : '$') + s; },
    pct(x, d = 2) { return (x * 100).toFixed(d) + '%'; },
    num(x, d = 2) { return Number(x).toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d }); },
    // ---- DOM helpers
    el(tag, attrs = {}, html = '') {
      const e = document.createElement(tag);
      for (const [k, v] of Object.entries(attrs)) k === 'class' ? (e.className = v) : e.setAttribute(k, v);
      if (html) e.innerHTML = html;
      return e;
    },
    // slider: returns {wrap, input, get()}; onChange called on input
    slider(parent, { label, min, max, step, value, fmt = (v) => v, onChange }) {
      const wrap = W.el('label');
      const out = W.el('output');
      const inp = W.el('input', { type: 'range', min, max, step, value });
      const paint = () => (out.textContent = fmt(+inp.value));
      wrap.append(W.el('span', {}, label + ': '), out, inp);
      wrap.firstChild.appendChild(out);
      inp.addEventListener('input', () => { paint(); onChange && onChange(+inp.value); });
      paint();
      parent.appendChild(wrap);
      return { wrap, input: inp, get: () => +inp.value, set: (v) => { inp.value = v; paint(); } };
    },
    controls(el) { const c = W.el('div', { class: 'widget-controls' }); el.appendChild(c); return c; },
    readout(el) { const r = W.el('div', { class: 'widget-readout' }); el.appendChild(r); return { el: r, set(items) { r.innerHTML = items.map(([k, v]) => `<div>${k}<b>${v}</b></div>`).join(''); } }; },
    // ---- SVG chart scaffold
    // chart(el, {w,h,x:[min,max],y:[min,max], xlabel, ylabel, xticks, yticks, xfmt, yfmt})
    chart(parent, o) {
      // On phones the chart is drawn on a narrower canvas, so its labels stay readable instead of shrinking.
      const phone = window.innerWidth <= 720 && (o.w || 640) > 420;
      const w = phone ? 420 : o.w || 640, h = o.h || 300, m = { l: 56, r: 16, t: 14, b: 40, ...(o.m || {}) };
      if (phone) { m.r = Math.min(m.r, 24); if (o.ylabel) m.t += 18; }
      const NS = 'http://www.w3.org/2000/svg';
      const svg = document.createElementNS(NS, 'svg');
      svg.setAttribute('viewBox', `0 0 ${w} ${h}`);
      svg.style.width = '100%';
      parent.appendChild(svg);
      const c = {
        svg, w, h, m,
        sx: (x) => m.l + ((x - o.x[0]) / (o.x[1] - o.x[0])) * (w - m.l - m.r),
        sy: (y) => h - m.b - ((y - o.y[0]) / (o.y[1] - o.y[0])) * (h - m.t - m.b),
        add(tag, attrs, text) {
          const e = document.createElementNS(NS, tag);
          for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v);
          if (text !== undefined) e.textContent = text;
          (attrs.parent || svg).appendChild(e);
          return e;
        },
        layer() { return c.add('g', {}); },
        clear(g) { while (g.firstChild) g.removeChild(g.firstChild); },
        path(g, pts, cls) { return c.add('path', { parent: g, class: cls, d: pts.map((p, i) => (i ? 'L' : 'M') + c.sx(p[0]).toFixed(1) + ' ' + c.sy(p[1]).toFixed(1)).join(' ') }); },
        dot(g, x, y, r = 4, cls = 'f1') { return c.add('circle', { parent: g, cx: c.sx(x), cy: c.sy(y), r, class: cls }); },
        text(g, x, y, t, attrs = {}) { return c.add('text', { parent: g, x: c.sx(x), y: c.sy(y), ...attrs }, t); },
      };
      const xf = o.xfmt || ((v) => v), yf = o.yfmt || ((v) => v);
      const ticks = (a, n) => { const out = []; for (let i = 0; i <= n; i++) out.push(a[0] + ((a[1] - a[0]) * i) / n); return out; };
      for (const t of o.yticks || ticks(o.y, 5)) {
        c.add('line', { x1: m.l, x2: w - m.r, y1: c.sy(t), y2: c.sy(t), class: 'grid' });
        c.add('text', { x: m.l - 6, y: c.sy(t) + 4, 'text-anchor': 'end' }, yf(t));
      }
      const xt = o.xticks || ticks(o.x, 6);
      const need = Math.max(...xt.map((t) => String(xf(t)).length)) * 8 + 12;
      const every = phone ? Math.max(1, Math.ceil((need * (xt.length - 1)) / (w - m.l - m.r))) : 1;
      for (const t of xt.filter((_, i) => i % every === 0)) c.add('text', { x: c.sx(t), y: h - m.b + 16, 'text-anchor': 'middle' }, xf(t));
      c.add('line', { x1: m.l, x2: w - m.r, y1: c.sy(Math.max(o.y[0], Math.min(o.y[1], 0))), y2: c.sy(Math.max(o.y[0], Math.min(o.y[1], 0))), class: 'axis' });
      c.add('line', { x1: m.l, x2: m.l, y1: m.t, y2: h - m.b, class: 'axis' });
      if (o.xlabel) c.add('text', { x: (m.l + w - m.r) / 2, y: h - 6, 'text-anchor': 'middle' }, o.xlabel);
      if (o.ylabel && phone) c.add('text', { x: 2, y: 13, 'text-anchor': 'start' }, o.ylabel);
      else if (o.ylabel) c.add('text', { x: 12, y: (m.t + h - m.b) / 2, 'text-anchor': 'middle', transform: `rotate(-90 12 ${(m.t + h - m.b) / 2})` }, o.ylabel);
      return c;
    },
    // ---- finance helpers
    pv(cf, r, t) { return cf / Math.pow(1 + r, t); },
    npv(r, cfs) { return cfs.reduce((s, c, t) => s + c / Math.pow(1 + r, t), 0); },
    irr(cfs) { let lo = -0.99, hi = 10; const f = (r) => W.npv(r, cfs); if (f(lo) * f(hi) > 0) return NaN; for (let i = 0; i < 200; i++) { const mid = (lo + hi) / 2; f(lo) * f(mid) <= 0 ? (hi = mid) : (lo = mid); } return (lo + hi) / 2; },
    annuity(c, r, n) { return r === 0 ? c * n : (c / r) * (1 - Math.pow(1 + r, -n)); },
    normCdf(x) { const t = 1 / (1 + 0.2316419 * Math.abs(x)); const d = 0.3989423 * Math.exp((-x * x) / 2); const p = d * t * (0.3193815 + t * (-0.3565638 + t * (1.781478 + t * (-1.821256 + t * 1.330274)))); return x > 0 ? 1 - p : p; },
  });
  function boot() {
    document.querySelectorAll('[data-widget]').forEach((el) => {
      const fn = regs[el.dataset.widget];
      if (!fn) return;
      el.classList.add('widget');
      if (el.dataset.title) el.prepend(W.el('div', { class: 'widget-title' }, el.dataset.title));
      try { fn(el, W); } catch (e) { el.insertAdjacentHTML('beforeend', `<p class="bad">Widget error: ${e.message}</p>`); console.error(e); }
    });
  }
  // widget scripts are loaded with defer after _lib.js; boot once everything is parsed
  if (document.readyState === 'complete') setTimeout(boot, 0);
  else window.addEventListener('load', boot);
})();
