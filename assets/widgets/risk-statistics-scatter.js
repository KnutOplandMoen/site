// Scatter plot of r_i (vertical) against r_j (horizontal) for simulated returns with chosen correlation and volatilities.
// Shows covariance, correlation and beta (model values and sample estimates with T-1), plus the best-fit line (slope = beta).
W.register('risk-statistics-scatter', (el, W) => {
  const c = W.controls(el);
  const box = W.el('div');
  el.appendChild(box);
  const out = W.readout(el);
  const N = 200;
  let seed = 7;
  const rand = () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
  let Z = [];
  const resample = () => {
    Z = [];
    for (let k = 0; k < N; k++) {
      const u1 = Math.max(rand(), 1e-12), u2 = rand();
      const R = Math.sqrt(-2 * Math.log(u1));
      Z.push([R * Math.cos(2 * Math.PI * u2), R * Math.sin(2 * Math.PI * u2)]);
    }
    // standardize the draws (sample mean 0, variance 1, zero cross-correlation) so the sample statistics (T-1) equal the slider values exactly
    for (const d of [0, 1]) {
      const m = Z.reduce((s, z) => s + z[d], 0) / N;
      Z.forEach((z) => (z[d] -= m));
      const sd = Math.sqrt(Z.reduce((s, z) => s + z[d] * z[d], 0) / (N - 1));
      Z.forEach((z) => (z[d] /= sd));
    }
    const c01 = Z.reduce((s, z) => s + z[0] * z[1], 0) / (N - 1);
    Z.forEach((z) => (z[1] = z[1] - c01 * z[0]));
    const sd1 = Math.sqrt(Z.reduce((s, z) => s + z[1] * z[1], 0) / (N - 1));
    Z.forEach((z) => (z[1] /= sd1));
  };
  resample();

  function draw() {
    const rho = r.get(), si = a.get(), sj = b.get();
    const mi = 0.1, mj = 0.08; // means of r_i and r_j
    const pts = Z.map(([z1, z2]) => [mj + sj * z1, mi + si * (rho * z1 + Math.sqrt(1 - rho * rho) * z2)]);
    const T = pts.length;
    const mx = pts.reduce((s, p) => s + p[0], 0) / T, my = pts.reduce((s, p) => s + p[1], 0) / T;
    let sxx = 0, syy = 0, sxy = 0;
    for (const [x, y] of pts) { sxx += (x - mx) ** 2; syy += (y - my) ** 2; sxy += (x - mx) * (y - my); }
    const cov = sxy / (T - 1), vx = sxx / (T - 1), vy = syy / (T - 1);
    const beta = cov / vx, corr = cov / Math.sqrt(vx * vy);
    box.innerHTML = '';
    const ch = W.chart(box, { x: [-1, 1], y: [-1, 1.2], h: 360, xlabel: 'Return on j (e.g. the market)', ylabel: 'Return on i',
      xticks: [-1, -0.5, 0, 0.5, 1], yticks: [-1, -0.5, 0, 0.5, 1], xfmt: (v) => W.pct(v, 0), yfmt: (v) => W.pct(v, 0) });
    const g = ch.layer();
    ch.add('line', { parent: g, x1: ch.sx(0), x2: ch.sx(0), y1: ch.sy(-1), y2: ch.sy(1.2), class: 'axis' });
    for (const [x, y] of pts) if (Math.abs(x) <= 1 && y >= -1 && y <= 1.2) ch.dot(g, x, y, 2.6, 'f3');
    // best-fit line through the means with slope beta
    const x0 = -1, x1 = 1;
    const line = [[x0, my + beta * (x0 - mx)], [x1, my + beta * (x1 - mx)]].map(([x, y]) => [x, Math.max(-1, Math.min(1.2, y))]);
    ch.path(g, line, 's4');
    ch.text(g, 0.3, -0.85, `slope = β = ${beta.toFixed(2)}`, { style: 'fill: var(--red)' });
    out.set([
      ['Cov(rᵢ, rⱼ) = ρσᵢσⱼ', cov.toFixed(4)],
      ['Correlation ρ', corr.toFixed(2)],
      ['β of i on j = Cov/σⱼ²', beta.toFixed(2)],
      ['β of j on i = Cov/σᵢ²', (cov / vy).toFixed(2)],
      ['Check: ρ·σᵢ/σⱼ', (rho * si / sj).toFixed(2)],
    ]);
  }
  const r = W.slider(c, { label: 'Correlation ρ', min: -1, max: 1, step: 0.05, value: 0.5, fmt: (v) => v.toFixed(2), onChange: draw });
  const a = W.slider(c, { label: 'Volatility of i (σᵢ)', min: 0.05, max: 0.5, step: 0.01, value: 0.3, fmt: (v) => W.pct(v, 0), onChange: draw });
  const b = W.slider(c, { label: 'Volatility of j (σⱼ)', min: 0.05, max: 0.3, step: 0.01, value: 0.2, fmt: (v) => W.pct(v, 0), onChange: draw });
  const btn = W.el('button', { type: 'button', class: 'btn' }, 'New random sample');
  btn.addEventListener('click', () => { resample(); draw(); });
  const bw = W.el('label', {}, `<span>${N} simulated periods</span>`);
  bw.appendChild(btn);
  c.appendChild(bw);
  draw();
});
