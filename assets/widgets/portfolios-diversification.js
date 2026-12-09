// Equally weighted portfolio risk vs number of stocks (chapter: portfolios, section limits-of-diversification)
W.register('portfolios-diversification', (el, W) => {
  const c = W.controls(el);
  const ch = W.chart(el, { x: [0, 50], y: [0, 0.6], xticks: [1, 10, 20, 30, 40, 50], yticks: [0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6],
    xlabel: 'Number of stocks n (equal weights 1/n)', ylabel: 'Portfolio SD', yfmt: (v) => W.pct(v, 0) });
  const g = ch.layer();
  const out = W.readout(el);
  const sd = (s, r, n) => Math.sqrt(s * s * (1 / n + (1 - 1 / n) * r));
  const draw = () => {
    const s = sS.get(), r = rS.get(), n = Math.round(nS.get());
    ch.clear(g);
    const floor = s * Math.sqrt(r);
    ch.path(g, [[1, s], [50, s]], 'muted');
    ch.path(g, [[1, floor], [50, floor]], 's4');
    const pts = [];
    for (let k = 1; k <= 50; k++) pts.push([k, sd(s, r, k)]);
    ch.path(g, pts, 's1');
    ch.dot(g, n, sd(s, r, n), 6, 'f2');
    ch.text(g, 49, s, 'single stock', { dy: -6, 'text-anchor': 'end' });
    ch.text(g, 49, floor, 'systematic floor σ√ρ', { dy: -6, 'text-anchor': 'end' });
    const vp = sd(s, r, n) ** 2;
    out.set([
      [`Portfolio SD with n = ${n}`, W.pct(Math.sqrt(vp), 2)],
      ['Floor (n → ∞) = √(avg cov)', W.pct(floor, 2)],
      ['Single-stock variance that is diversifiable', W.pct(1 - r, 0)],
      [`Share of diversifiable variance removed at n = ${n}`, r < 1 ? W.pct((s * s - vp) / (s * s - s * s * r), 0) : '—'],
    ]);
  };
  const sS = W.slider(c, { label: 'SD of each stock σ', min: 0.1, max: 0.6, step: 0.01, value: 0.4, fmt: (v) => W.pct(v, 0), onChange: draw });
  const rS = W.slider(c, { label: 'Correlation between stocks ρ', min: 0, max: 1, step: 0.01, value: 0.3, fmt: (v) => v.toFixed(2), onChange: draw });
  const nS = W.slider(c, { label: 'Number of stocks n', min: 1, max: 50, step: 1, value: 10, fmt: (v) => String(Math.round(v)), onChange: draw });
  draw();
});
