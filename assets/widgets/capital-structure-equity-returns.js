// Chapter 7 (capital structure), section 1: leverage amplifies equity returns.
// Equity return as a function of the asset return for a chosen leverage ratio, with limited liability.
W.register('capital-structure-equity-returns', (el, W) => {
  const c = W.controls(el);
  const out = W.readout(el);
  const X = [-0.5, 0.5], Y = [-1, 2];
  const ch = W.chart(el, {
    x: X, y: Y, h: 320,
    xlabel: 'Return on the firm’s assets, r_A',
    ylabel: 'Return on equity, r_E',
    xticks: [-0.5, -0.25, 0, 0.25, 0.5],
    yticks: [-1, -0.5, 0, 0.5, 1, 1.5, 2],
    xfmt: (v) => Math.round(v * 100) + '%',
    yfmt: (v) => Math.round(v * 100) + '%',
  });
  const g = ch.layer();
  const legend = W.el('p', { class: 'widget-out', style: 'font-size:0.82rem;margin:6px 0 0;color:var(--muted)' });
  el.appendChild(legend);

  const rE = (ra, w, rd) => {
    if (w <= 0) return ra;
    const A = 100, D = w * A, E = A - D;
    return Math.max(A * (1 + ra) - D * (1 + rd), 0) / E - 1;
  };

  const draw = () => {
    const w = lev.get(), rd = rD.get(), ra = rA.get();
    ch.clear(g);
    // unlevered line
    ch.path(g, [[X[0], X[0]], [X[1], X[1]]], 's3');
    // levered line (clip to chart)
    const pts = [];
    for (let x = X[0]; x <= X[1] + 1e-9; x += 0.002) {
      const y = rE(x, w, rd);
      if (y <= Y[1]) pts.push([x, y]);
    }
    if (pts.length > 1) ch.path(g, pts, 's1');
    // wipe-out point
    const wipe = w * (1 + rd) - 1;
    if (w > 0 && wipe > X[0]) {
      ch.add('line', { parent: g, x1: ch.sx(wipe), x2: ch.sx(wipe), y1: ch.sy(Y[0]), y2: ch.sy(Y[1]), class: 'muted' });
      ch.text(g, wipe, 1.85, 'equity wiped out', { 'text-anchor': wipe > 0.2 ? 'end' : 'start', dx: wipe > 0.2 ? -4 : 4 });
    }
    // markers at chosen asset return
    const yL = rE(ra, w, rd);
    ch.dot(g, ra, ra, 4.5, 'f3');
    if (yL <= Y[1]) ch.dot(g, ra, yL, 5.5, 'f1');
    ch.text(g, 0.48, 0.48, 'all-equity', { 'text-anchor': 'end', dy: -8 });

    const DE = w / (1 - w);
    out.set([
      ['D/E', W.num(DE, 2)],
      ['A/E (amplifier)', W.num(1 + DE, 2) + '×'],
      ['Equity return (levered)', W.pct(yL, 1)],
      ['Equity return (all-equity)', W.pct(ra, 1)],
      ['Asset return that wipes out equity', w > 0 ? W.pct(wipe, 1) : '—'],
    ]);
    legend.innerHTML = 'Blue: all-equity firm (r_E = r_A). Green: levered equity, slope A/E = ' + W.num(1 + DE, 2) +
      ', flat at −100% once the assets no longer cover the promised debt payment (limited liability).';
  };

  const lev = W.slider(c, { label: 'Leverage D/V', min: 0, max: 0.9, step: 0.05, value: 0.6, fmt: (v) => W.pct(v, 0), onChange: draw });
  const rD = W.slider(c, { label: 'Interest rate on debt r_D', min: 0, max: 0.1, step: 0.005, value: 0.05, fmt: (v) => W.pct(v, 1), onChange: draw });
  const rA = W.slider(c, { label: 'Asset return this year', min: -0.5, max: 0.5, step: 0.01, value: 0.2, fmt: (v) => W.pct(v, 0), onChange: draw });
  draw();
});
