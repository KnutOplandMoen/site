// Annuity / growing annuity explorer: timeline of payments and their present values,
// with ordinary, due (first payment at t = 0) and deferred timing.
W.register('npv-annuity', (el, W) => {
  const c = W.controls(el);
  const holder = W.el('div');
  el.appendChild(holder);
  const out = W.readout(el);
  const short = (v) => {
    const a = Math.abs(v);
    if (a >= 1e6) return '$' + (v / 1e6).toFixed(a >= 1e7 ? 0 : 1) + 'M';
    if (a >= 1e4) return '$' + (v / 1e3).toFixed(0) + 'k';
    return '$' + v.toFixed(0);
  };
  const draw = () => {
    const A = pay.get(), r = rate.get(), g = grow.get(), n = num.get(), first = tFirst.get();
    const last = first + n - 1;
    let pv = 0, sum = 0;
    const cfs = [];
    for (let i = 0; i < n; i++) {
      const t = first + i, cf = A * Math.pow(1 + g, i), p = cf / Math.pow(1 + r, t);
      cfs.push([t, cf, p]);
      pv += p;
      sum += cf;
    }
    const vFormula = pv * Math.pow(1 + r, first - 1);
    const fvLast = pv * Math.pow(1 + r, last);
    holder.innerHTML = '';
    const ymax = Math.max(...cfs.map((x) => x[1])) * 1.12;
    const xmin = -0.6, xmax = last + 0.6;
    const step = Math.max(1, Math.ceil((xmax + 1) / 12));
    const xt = [];
    for (let t = 0; t <= last; t += step) xt.push(t);
    const ch = W.chart(holder, {
      x: [Math.min(xmin, first - 1.6), xmax], y: [0, ymax], h: 280, xlabel: 'Date t (periods)', ylabel: 'Cash flow',
      xticks: xt, yticks: [0, ymax / 4, ymax / 2, (3 * ymax) / 4, ymax], yfmt: short, m: { l: 64 },
    });
    const g1 = ch.layer();
    const bw = Math.max(2, (ch.sx(1) - ch.sx(0)) * 0.7);
    for (const [t, cf, p] of cfs) {
      ch.add('rect', { parent: g1, x: ch.sx(t) - bw / 2, y: ch.sy(cf), width: bw, height: ch.sy(0) - ch.sy(cf), class: 'f2', opacity: 0.45 });
      ch.add('rect', { parent: g1, x: ch.sx(t) - bw / 4, y: ch.sy(p), width: bw / 2, height: ch.sy(0) - ch.sy(p), class: 'f1' });
    }
    if (first >= 1) {
      const xf = ch.sx(first - 1);
      ch.add('line', { parent: g1, x1: xf, x2: xf, y1: ch.sy(0), y2: ch.sy(ymax * 0.95), class: 'muted' });
      ch.add('text', { parent: g1, x: xf + 4, y: ch.sy(ymax * 0.9) }, 'formula value at t = ' + (first - 1));
    }
    const kind = first === 0 ? 'annuity due' : first === 1 ? 'ordinary annuity' : `deferred (first payment at t = ${first})`;
    out.set([
      ['Timing', kind],
      ['PV today (t = 0)', W.money(pv, 0)],
      [first >= 1 ? `Value at t = ${first - 1} (formula)` : 'Ordinary-annuity PV × (1+r)', W.money(first >= 1 ? vFormula : pv, 0)],
      [`Value at last payment (t = ${last})`, W.money(fvLast, 0)],
      ['Sum of payments (undiscounted)', W.money(sum, 0)],
    ]);
  };
  const pay = W.slider(c, { label: 'First payment A', min: 100, max: 20000, step: 100, value: 1000, fmt: (v) => W.money(v), onChange: draw });
  const rate = W.slider(c, { label: 'Discount rate r (per period)', min: 0, max: 0.15, step: 0.0025, value: 0.06, fmt: (v) => W.pct(v, 2), onChange: draw });
  const grow = W.slider(c, { label: 'Growth rate g', min: -0.05, max: 0.1, step: 0.0025, value: 0, fmt: (v) => W.pct(v, 2), onChange: draw });
  const num = W.slider(c, { label: 'Number of payments T', min: 1, max: 60, step: 1, value: 10, fmt: (v) => String(v), onChange: draw });
  const tFirst = W.slider(c, { label: 'Date of first payment', min: 0, max: 20, step: 1, value: 1, fmt: (v) => 't = ' + v, onChange: draw });
  draw();
});
