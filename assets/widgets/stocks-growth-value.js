// Value of growth: P0 = (ROE - g)/(r - g) * BV0 with g = b * ROE, as a function of the plowback ratio b.
W.register('stocks-growth-value', (el, W) => {
  const c = W.controls(el);
  const out = W.readout(el);
  const BV = 100, YMAX = 300;
  const ch = W.chart(el, {
    x: [0, 0.95], y: [0, YMAX], xlabel: 'Plowback ratio b (share of earnings reinvested)', ylabel: 'Price P0 ($, BV0 = $100)',
    xticks: [0, 0.2, 0.4, 0.6, 0.8], xfmt: (v) => (v * 100).toFixed(0) + '%', yfmt: (v) => '$' + v.toFixed(0),
  });
  const g0 = ch.layer();
  const price = (roe, r, b) => ((roe - b * roe) / (r - b * roe)) * BV;
  const note = W.el('p', { class: 'widget-out' });
  el.appendChild(note);
  const draw = () => {
    const roe = ROE.get(), r = R.get(), b = B.get();
    ch.clear(g0);
    // reference: P0 = BV0 (what you get when ROE = r, for any b)
    ch.add('line', { parent: g0, x1: ch.sx(0), x2: ch.sx(0.95), y1: ch.sy(BV), y2: ch.sy(BV), class: 'muted' });
    ch.text(g0, 0.95, BV + 6, 'P₀ = BV₀ (ROE = r)', { 'text-anchor': 'end' });
    // curve for the current ROE and r, clipped
    const pts = [];
    for (let x = 0; x <= 0.95 + 1e-9; x += 0.005) {
      if (x * roe >= r - 1e-6) break;
      const p = price(roe, r, x);
      if (p > YMAX) { pts.push([x, YMAX]); break; }
      pts.push([x, Math.max(0, p)]);
    }
    if (pts.length > 1) ch.path(g0, pts, roe > r + 1e-9 ? 's1' : roe < r - 1e-9 ? 's4' : 's2');
    const g = b * roe;
    const eps1 = roe * BV;
    const items = [];
    if (g < r) {
      const p = price(roe, r, b);
      if (p <= YMAX) ch.dot(g0, b, p, 5, 'f2');
      const noGrowth = eps1 / r;
      items.push(['Growth g = b × ROE', W.pct(g, 2)]);
      items.push(['EPS₁ = ROE × BV₀', W.money(eps1, 2)]);
      items.push(['D₁ = (1 − b) EPS₁', W.money((1 - b) * eps1, 2)]);
      items.push(['P₀ = (ROE − g)/(r − g) × BV₀', W.money(p, 2)]);
      items.push(['No-growth value EPS₁/r', W.money(noGrowth, 2)]);
      items.push(['Value added by reinvesting', (p - noGrowth >= 0 ? '+' : '') + W.money(p - noGrowth, 2)]);
    } else {
      items.push(['Growth g = b × ROE', W.pct(g, 2)]);
      items.push(['P₀', 'undefined: g ≥ r']);
    }
    out.set(items);
    note.textContent = roe > r + 1e-9
      ? 'ROE > r: every dollar reinvested earns more than investors require, so more plowback raises the price.'
      : roe < r - 1e-9
        ? 'ROE < r: every dollar reinvested earns less than investors require, so more plowback lowers the price. Pay it out instead.'
        : 'ROE = r: reinvesting earns exactly the cost of capital, so the price equals book value whatever the payout policy (World Granary).';
  };
  const ROE = W.slider(c, { label: 'Return on equity ROE', min: 0.04, max: 0.25, step: 0.005, value: 0.15, fmt: (v) => W.pct(v, 1), onChange: draw });
  const R = W.slider(c, { label: 'Cost of capital r', min: 0.05, max: 0.2, step: 0.005, value: 0.1, fmt: (v) => W.pct(v, 1), onChange: draw });
  const B = W.slider(c, { label: 'Plowback ratio b', min: 0, max: 0.95, step: 0.01, value: 0.4, fmt: (v) => W.pct(v, 0), onChange: draw });
  draw();
});
