// Gordon growth model: price as a function of g for a given r and D1; sensitivity near g -> r.
W.register('stocks-gordon', (el, W) => {
  const c = W.controls(el);
  const out = W.readout(el);
  const YMAX = 200, GMIN = -0.02, GMAX = 0.12;
  const xt = []; for (let v = GMIN; v <= GMAX + 1e-9; v += 0.02) xt.push(+v.toFixed(2));
  const ch = W.chart(el, {
    x: [GMIN, GMAX], y: [0, YMAX], xlabel: 'Dividend growth rate g', ylabel: 'Price P0 ($)',
    xticks: xt, xfmt: (v) => (v * 100).toFixed(0) + '%', yfmt: (v) => '$' + v.toFixed(0),
  });
  const g0 = ch.layer();
  const price = (d1, r, g) => d1 / (r - g);
  const draw = () => {
    const d1 = D.get(), r = R.get(), g = G.get();
    ch.clear(g0);
    // price curve, clipped at YMAX and stopped before g = r
    const pts = [];
    const gStop = Math.min(GMAX, r - d1 / YMAX);
    for (let x = GMIN; x <= gStop + 1e-9; x += 0.0005) pts.push([x, price(d1, r, x)]);
    if (gStop < GMAX && gStop > GMIN) pts.push([gStop, YMAX]);
    if (pts.length > 1) ch.path(g0, pts, 's1');
    // vertical line at g = r : the model breaks down
    if (r <= GMAX) {
      ch.add('line', { parent: g0, x1: ch.sx(r), x2: ch.sx(r), y1: ch.sy(0), y2: ch.sy(YMAX), class: 'muted' });
      ch.text(g0, r, YMAX * 0.93, 'g = r', { dx: 4 });
    }
    const items = [];
    if (g < r) {
      const p = price(d1, r, g);
      if (p <= YMAX) ch.dot(g0, g, p, 5, 'f2');
      else ch.text(g0, g, YMAX * 0.82, '↑ off chart', { 'text-anchor': 'middle' });
      const pUp = g + 0.01 < r ? price(d1, r, g + 0.01) : NaN;
      items.push(['Price P₀ = D₁/(r−g)', W.money(p, 2)]);
      items.push(['Dividend yield D₁/P₀', W.pct(d1 / p, 2)]);
      items.push(['Expected return = yield + g', W.pct(d1 / p + g, 2)]);
      items.push(['Expected P₁ = P₀(1+g)', W.money(p * (1 + g), 2)]);
      items.push(['If g were 1 pp higher', isFinite(pUp) ? W.money(pUp, 2) + ' (' + (pUp / p - 1 >= 0 ? '+' : '') + W.pct(pUp / p - 1, 1) + ')' : 'g ≥ r: undefined']);
    } else {
      items.push(['Price P₀', 'undefined: g ≥ r']);
      items.push(['Why', 'growth cannot exceed r forever']);
    }
    out.set(items);
  };
  const D = W.slider(c, { label: 'Next dividend D₁', min: 0.5, max: 5, step: 0.1, value: 2, fmt: (v) => W.money(v, 2), onChange: draw });
  const R = W.slider(c, { label: 'Discount rate r', min: 0.04, max: 0.15, step: 0.0025, value: 0.08, fmt: (v) => W.pct(v, 2), onChange: draw });
  const G = W.slider(c, { label: 'Growth rate g', min: -0.02, max: 0.12, step: 0.0025, value: 0.03, fmt: (v) => W.pct(v, 2), onChange: draw });
  draw();
});
