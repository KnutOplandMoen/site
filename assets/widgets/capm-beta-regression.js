// Beta regression: simulate monthly excess returns, fit the OLS line, see how noisy beta-hat and alpha-hat are.
W.register('capm-beta-regression', (el, W) => {
  const c = W.controls(el);
  const btnRow = W.el('div', { style: 'display:flex;gap:8px;flex-wrap:wrap;margin:-2px 0 10px' });
  const btn = W.el('button', { class: 'chip', type: 'button' }, 'New sample (resample data)');
  const btnAvg = W.el('button', { class: 'chip', type: 'button' }, 'Run 200 samples: spread of estimated β');
  btnRow.append(btn, btnAvg);
  el.appendChild(btnRow);
  const ch = W.chart(el, { x: [-15, 15], y: [-40, 40], xlabel: 'Market excess return (monthly, %)', ylabel: 'Stock excess return (monthly, %)', xticks: [-15, -10, -5, 0, 5, 10, 15], yticks: [-40, -20, 0, 20, 40], yfmt: (v) => v + '%', xfmt: (v) => v + '%' });
  const zero = ch.layer();
  ch.add('line', { parent: zero, x1: ch.sx(0), x2: ch.sx(0), y1: ch.sy(-40), y2: ch.sy(40), class: 'grid' });
  const g = ch.layer();
  const out = W.readout(el);
  const msg = W.el('p', { style: 'font-size:0.86rem;margin:8px 0 0' });
  el.appendChild(msg);

  // seeded RNG so the first picture is reproducible
  let seed = 11;
  const rnd = () => { seed |= 0; seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const norm = () => { let u = 0; while (u === 0) u = rnd(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * rnd()); };
  const simulate = (n, b, a, se) => {
    const x = [], y = [];
    for (let i = 0; i < n; i++) { const m = 0.7 + 4.5 * norm(); x.push(m); y.push(a + b * m + se * norm()); }
    return { x, y };
  };
  const ols = ({ x, y }) => {
    const n = x.length, mx = x.reduce((s, v) => s + v, 0) / n, my = y.reduce((s, v) => s + v, 0) / n;
    let sxy = 0, sxx = 0, syy = 0;
    for (let i = 0; i < n; i++) { sxy += (x[i] - mx) * (y[i] - my); sxx += (x[i] - mx) ** 2; syy += (y[i] - my) ** 2; }
    const b = sxy / sxx, a = my - b * mx;
    let sse = 0; for (let i = 0; i < n; i++) sse += (y[i] - a - b * x[i]) ** 2;
    const seB = Math.sqrt(sse / (n - 2) / sxx);
    return { b, a, r2: 1 - sse / syy, sse, seB };
  };
  let data = null;
  const draw = () => {
    const b = bS.get(), a = aS.get(), se = eS.get();
    const f = ols(data);
    ch.clear(g);
    for (let i = 0; i < data.x.length; i++) {
      const xi = data.x[i], yi = data.y[i];
      if (xi >= -15 && xi <= 15 && yi >= -40 && yi <= 40) ch.dot(g, xi, yi, 3, 'f3');
    }
    const line = (aa, bb, cls) => {
      const pts = [];
      for (const xx of [-15, 15]) pts.push([xx, aa + bb * xx]);
      // clip to y-range
      const cl = pts.map(([xx, yy]) => (yy > 40 ? [(40 - aa) / bb, 40] : yy < -40 ? [(-40 - aa) / bb, -40] : [xx, yy]));
      ch.path(g, cl, cls);
    };
    line(a, b, 'muted');
    line(f.a, f.b, 's1');
    out.set([
      ['Estimated β (slope)', f.b.toFixed(2)],
      ['≈95% interval for β', '[' + (f.b - 2 * f.seB).toFixed(2) + ', ' + (f.b + 2 * f.seB).toFixed(2) + ']'],
      ['Estimated α (intercept, %/month)', (f.a >= 0 ? '+' : '') + f.a.toFixed(2) + '%'],
      ['R²', f.r2.toFixed(2)],
    ]);
    msg.innerHTML = 'Green line = OLS fit (the line that minimises the sum of squared errors). Dashed line = true relation, with β = ' + b.toFixed(2) + ' and α = ' + a.toFixed(2) + '%. ' +
      'With few observations or a lot of idiosyncratic noise, the estimated β and α wander far from the truth. That is why one regression (or one Yahoo number) should be checked against other windows and against industry betas.';
  };
  const regen = () => { data = simulate(nS.get(), bS.get(), aS.get(), eS.get()); draw(); };
  const bS = W.slider(c, { label: 'True beta', min: -0.5, max: 2.5, step: 0.05, value: 1.2, fmt: (v) => v.toFixed(2), onChange: regen });
  const aS = W.slider(c, { label: 'True alpha (monthly)', min: -1, max: 1, step: 0.05, value: 0, fmt: (v) => v.toFixed(2) + '%', onChange: regen });
  const eS = W.slider(c, { label: 'Idiosyncratic volatility (monthly)', min: 0, max: 15, step: 0.5, value: 6, fmt: (v) => v.toFixed(1) + '%', onChange: regen });
  const nS = W.slider(c, { label: 'Number of months N', min: 6, max: 120, step: 1, value: 60, fmt: (v) => v.toFixed(0), onChange: regen });
  btn.addEventListener('click', regen);
  btnAvg.addEventListener('click', () => {
    const bs = [];
    for (let k = 0; k < 200; k++) bs.push(ols(simulate(nS.get(), bS.get(), aS.get(), eS.get())).b);
    bs.sort((p, q) => p - q);
    const lo = bs[5], hi = bs[194];
    msg.innerHTML = '200 independent samples of ' + nS.get() + ' months: the estimated β ranged from <b>' + bs[0].toFixed(2) + '</b> to <b>' + bs[199].toFixed(2) + '</b>. The middle 95% lies in [' + lo.toFixed(2) + ', ' + hi.toFixed(2) + ']. The true β is ' + bS.get().toFixed(2) + '.';
  });
  // put buttons and chart below the sliders
  el.appendChild(btnRow); el.appendChild(ch.svg); el.appendChild(out.el); el.appendChild(msg);
  regen();
});
