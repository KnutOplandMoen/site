// Price–yield curve of an annual-coupon bond (face $100) with the modified-duration tangent line.
// Shows exact vs. MD-approximated price after a parallel yield shift.
W.register('bond-risk-price-yield', (el, W) => {
  const c = W.controls(el);
  const box = W.el('div');
  el.appendChild(box);
  const out = W.readout(el);
  const note = W.el('p', { class: 'widget-out', style: 'font-size:0.85rem;margin:8px 0 0' });
  el.appendChild(note);

  const cfs = (cr, T) => Array.from({ length: T }, (_, i) => 100 * cr + (i === T - 1 ? 100 : 0));
  const price = (cf, y) => cf.reduce((s, x, i) => s + x / Math.pow(1 + y, i + 1), 0);
  const duration = (cf, y) => cf.reduce((s, x, i) => s + ((i + 1) * x) / Math.pow(1 + y, i + 1), 0) / price(cf, y);

  const draw = () => {
    const cr = cpn.get(), T = mat.get(), y0 = ytm.get(), dy = shock.get();
    const cf = cfs(cr, T);
    // MD is rounded to 2 decimals (as in the lesson's table, e.g. 6.92 for the L6 s.18–21 bond) so that the
    // widget's MD estimates match the hand calculation.
    const P0 = price(cf, y0), D = duration(cf, y0), MD = Math.round((D / (1 + y0)) * 100) / 100;
    const y1 = y0 + dy, P1 = price(cf, y1), Pa = P0 * (1 - MD * dy);
    const xmax = 0.14;
    const ymax = Math.max(120, Math.ceil(price(cf, 0) / 20) * 20);
    box.innerHTML = '';
    const ch = W.chart(box, {
      x: [0, xmax], y: [0, ymax], xlabel: 'Yield to maturity', ylabel: 'Price (face $100)',
      xticks: [0, 0.02, 0.04, 0.06, 0.08, 0.1, 0.12, 0.14], xfmt: (v) => W.pct(v, 0), yfmt: (v) => v.toFixed(0), h: 320,
    });
    const g = ch.layer();
    // exact curve
    const pts = [];
    for (let y = 0; y <= xmax + 1e-9; y += 0.0025) pts.push([y, price(cf, y)]);
    ch.path(g, pts, 's1');
    // tangent (MD approximation), clipped to the plot area
    const tan = [];
    for (let y = 0; y <= xmax + 1e-9; y += 0.0025) {
      const v = P0 * (1 - MD * (y - y0));
      if (v >= 0 && v <= ymax) tan.push([y, v]);
    }
    if (tan.length > 1) ch.path(g, tan, 's2');
    // vertical guide at the new yield
    if (y1 >= 0 && y1 <= xmax) ch.add('line', { parent: g, x1: ch.sx(y1), x2: ch.sx(y1), y1: ch.sy(0), y2: ch.sy(ymax), class: 'muted' });
    ch.dot(g, y0, P0, 5, 'f1');
    if (y1 >= 0 && y1 <= xmax) {
      ch.dot(g, y1, P1, 7, 'f3');
      if (Pa >= 0 && Pa <= ymax) ch.dot(g, y1, Pa, 4, 'f2');
    }
    // legend
    const lx = ch.w - 230;
    ch.add('line', { parent: g, x1: lx, x2: lx + 22, y1: 24, y2: 24, class: 's1' });
    ch.add('text', { parent: g, x: lx + 28, y: 28 }, 'Exact price (PV of cash flows)');
    ch.add('line', { parent: g, x1: lx, x2: lx + 22, y1: 42, y2: 42, class: 's2' });
    ch.add('text', { parent: g, x: lx + 28, y: 46 }, 'MD tangent: P(1 − MD·Δy)');

    out.set([
      ['Price at ' + W.pct(y0, 1), W.num(P0, 2)],
      ['Duration D', W.num(D, 2) + ' yrs'],
      ['Modified duration', W.num(MD, 2)],
      ['%ΔP via MD', (dy > 0 ? '' : '+') + W.pct(-MD * dy, 2)],
      ['%ΔP exact', (P1 >= P0 ? '+' : '') + W.pct(P1 / P0 - 1, 2)],
      ['New price: exact / MD', W.num(P1, 2) + ' / ' + W.num(Pa, 2)],
    ]);
    note.textContent =
      'Green dot = today. Large blue dot = exact price after the shift; small gold dot = the MD (straight-line) estimate. ' +
      'The exact curve bends above the tangent, so the MD estimate is always a bit too low; the gap (' +
      W.num(P1 - Pa, 2) + ') grows with the size of the shift. The MD estimate uses MD rounded to two decimals, as in the lesson table.';
  };

  const cpn = W.slider(c, { label: 'Coupon rate', min: 0, max: 0.1, step: 0.005, value: 0.035, fmt: (v) => W.pct(v, 1), onChange: draw });
  const mat = W.slider(c, { label: 'Maturity (years)', min: 1, max: 30, step: 1, value: 8, fmt: (v) => v.toFixed(0), onChange: draw });
  const ytm = W.slider(c, { label: 'Current YTM', min: 0.01, max: 0.1, step: 0.001, value: 0.03, fmt: (v) => W.pct(v, 1), onChange: draw });
  const shock = W.slider(c, { label: 'Yield change Δy', min: -0.03, max: 0.04, step: 0.001, value: 0.01, fmt: (v) => (v > 0 ? '+' : '') + W.pct(v, 1), onChange: draw });
  draw();
});
