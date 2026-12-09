// Normal vs fat-tailed (scaled Student-t) distribution with the same mean and standard deviation.
// Shows the 68/95/99.7 ranges in return units and how often each distribution lands within / beyond k sigma.
W.register('risk-statistics-tails', (el, W) => {
  const c = W.controls(el);
  const box = W.el('div');
  el.appendChild(box);
  const zoomBox = W.el('div');
  el.appendChild(zoomBox);
  const out = W.readout(el);
  const tbl = W.el('div', { class: 'table-wrap' });
  el.appendChild(tbl);

  // log-gamma (Lanczos)
  const G = [676.5203681218851, -1259.1392167224028, 771.3234287776531, -176.6150291621406, 12.507343278686905, -0.13857109526572012, 9.984369578019572e-6, 1.5056327351493116e-7];
  function lgamma(z) {
    if (z < 0.5) return Math.log(Math.PI / Math.sin(Math.PI * z)) - lgamma(1 - z);
    z -= 1;
    let x = 0.99999999999980993;
    for (let i = 0; i < 8; i++) x += G[i] / (z + i + 1);
    const t = z + 7.5;
    return 0.5 * Math.log(2 * Math.PI) + (z + 0.5) * Math.log(t) - t + Math.log(x);
  }
  const phi = (z) => Math.exp(-z * z / 2) / Math.sqrt(2 * Math.PI);
  // Student-t with nu dof rescaled to unit variance
  function tpdf(z, nu) {
    const s = Math.sqrt((nu - 2) / nu);
    const t = z / s;
    const lc = lgamma((nu + 1) / 2) - lgamma(nu / 2) - 0.5 * Math.log(nu * Math.PI);
    return Math.exp(lc - ((nu + 1) / 2) * Math.log(1 + (t * t) / nu)) / s;
  }
  function tWithin(k, nu) {
    const n = 800, h = (2 * k) / n;
    let s = tpdf(-k, nu) + tpdf(k, nu);
    for (let i = 1; i < n; i++) s += (i % 2 ? 4 : 2) * tpdf(-k + i * h, nu);
    return (s * h) / 3;
  }
  const nWithin = (k) => 2 * W.normCdf(k) - 1;

  function draw() {
    const mu = m.get(), sd = s.get(), nu = v.get();
    box.innerHTML = '';
    zoomBox.innerHTML = '';
    const ch = W.chart(box, { x: [-4.5, 4.5], y: [0, 0.7], h: 280, xlabel: 'Return', ylabel: 'Density',
      xticks: [-3, -2, -1, 0, 1, 2, 3], xfmt: (k) => W.pct(mu + k * sd, 1), yticks: [0, 0.2, 0.4, 0.6], yfmt: (y) => y.toFixed(1) });
    const g = ch.layer();
    // shaded +-1 sigma band
    ch.add('rect', { parent: g, x: ch.sx(-1), y: ch.sy(0.7), width: ch.sx(1) - ch.sx(-1), height: ch.sy(0) - ch.sy(0.7), style: 'fill: var(--accent-soft); opacity: 0.6' });
    for (const k of [-3, -2, -1, 1, 2, 3]) ch.add('line', { parent: g, x1: ch.sx(k), x2: ch.sx(k), y1: ch.sy(0), y2: ch.sy(0.66), class: 'muted' });
    const pn = [], pt = [];
    for (let z = -4.5; z <= 4.5001; z += 0.05) { pn.push([z, phi(z)]); pt.push([z, tpdf(z, nu)]); }
    ch.path(g, pn, 's3');
    ch.path(g, pt, 's1');
    ch.text(g, -4.3, 0.64, 'blue: normal', { style: 'fill: var(--blue)' });
    ch.text(g, -4.3, 0.58, `green: fat-tailed (ν = ${nu})`, { style: 'fill: var(--accent)' });
    ch.text(g, 1.05, 0.64, '±1σ band', {});

    // zoom on the left tail
    const z2 = W.chart(zoomBox, { x: [-5, -2], y: [0, 0.06], h: 170, m: { r: 48 }, xlabel: 'Zoom on the left tail (crash region)', ylabel: '',
      xticks: [-5, -4, -3, -2], xfmt: (k) => `${k}σ = ${W.pct(mu + k * sd, 0)}`, yticks: [0, 0.03, 0.06], yfmt: (y) => y.toFixed(2) });
    const g2 = z2.layer();
    const qn = [], qt = [];
    for (let z = -5; z <= -1.999; z += 0.02) { qn.push([z, phi(z)]); qt.push([z, tpdf(z, nu)]); }
    z2.path(g2, qn, 's3');
    z2.path(g2, qt, 's1');
    z2.add('line', { parent: g2, x1: z2.sx(-3), x2: z2.sx(-3), y1: z2.sy(0), y2: z2.sy(0.06), class: 'muted' });

    out.set([
      ['68% range (normal rule)', `${W.pct(mu - sd, 1)} to ${W.pct(mu + sd, 1)}`],
      ['95% range (normal rule)', `${W.pct(mu - 2 * sd, 1)} to ${W.pct(mu + 2 * sd, 1)}`],
      ['99.7% range (normal rule)', `${W.pct(mu - 3 * sd, 1)} to ${W.pct(mu + 3 * sd, 1)}`],
    ]);
    const rows = [1, 2, 3].map((k) => `<tr><td>within ±${k}σ</td><td style="text-align:right">${W.pct(nWithin(k), 1)}</td><td style="text-align:right">${W.pct(tWithin(k, nu), 1)}</td></tr>`);
    rows.push(`<tr><td><b>beyond ±3σ</b></td><td style="text-align:right"><b>${W.pct(1 - nWithin(3), 2)}</b></td><td style="text-align:right"><b>${W.pct(1 - tWithin(3, nu), 2)}</b></td></tr>`);
    tbl.innerHTML = `<table><thead><tr><th>Band</th><th style="text-align:right">Normal</th><th style="text-align:right">Fat-tailed (same mean, SD)</th></tr></thead><tbody>${rows.join('')}</tbody></table>` +
      '<p style="font-size:0.8rem;margin:6px 10px">Lecture (S&amp;P 500 monthly, 1988–2024): 72.3% within 1σ, 94.4% within 2σ, 99.3% within 3σ, 0.7% beyond 3σ.</p>';
  }
  const m = W.slider(c, { label: 'Mean return', min: -0.05, max: 0.2, step: 0.001, value: 0.117, fmt: (x) => W.pct(x, 1), onChange: draw });
  const s = W.slider(c, { label: 'Standard deviation', min: 0.02, max: 0.4, step: 0.001, value: 0.197, fmt: (x) => W.pct(x, 1), onChange: draw });
  const v = W.slider(c, { label: 'Tail heaviness: ν (lower = fatter)', min: 3, max: 30, step: 1, value: 5, fmt: (x) => String(x), onChange: draw });
  draw();
});
