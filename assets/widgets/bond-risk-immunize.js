// Immunizing a single future liability with two zero-coupon bonds (GM pension mini-case, L6 s.33–34).
// Plots the surplus (assets − PV of liability) after an instantaneous parallel shift in the flat rate,
// for three strategies that all start fully funded: all in the short ZCB, the duration-matched mix,
// and all in the long ZCB.
W.register('bond-risk-immunize', (el, W) => {
  const c = W.controls(el);
  const box = W.el('div');
  el.appendChild(box);
  const legend = W.el('div', { style: 'font-size:0.8rem;margin:4px 0 0 40px' });
  el.appendChild(legend);
  const out = W.readout(el);
  const note = W.el('p', { class: 'widget-out', style: 'font-size:0.85rem;margin:8px 0 0' });
  el.appendChild(note);
  const F = 100; // liability, $ millions

  const draw = () => {
    const L = liab.get(), y = rate.get(), s = shortM.get(), l = longM.get(), dy0 = shock.get();
    const PL = F / Math.pow(1 + y, L);
    const w = (L - s) / (l - s); // weight on the long ZCB
    const faceS = (1 - w) * PL * Math.pow(1 + y, s), faceL = w * PL * Math.pow(1 + y, l);
    const allS = PL * Math.pow(1 + y, s), allL = PL * Math.pow(1 + y, l); // face values if 100% in one bond
    const surplus = (strategy, dy) => {
      const yy = y + dy, liabV = F / Math.pow(1 + yy, L);
      let A;
      if (strategy === 0) A = allS / Math.pow(1 + yy, s);
      else if (strategy === 2) A = allL / Math.pow(1 + yy, l);
      else A = faceS / Math.pow(1 + yy, s) + faceL / Math.pow(1 + yy, l);
      return A - liabV;
    };
    const dmin = -0.03, dmax = 0.03;
    let lo = 0, hi = 0;
    for (let d = dmin; d <= dmax + 1e-9; d += 0.001) for (const k of [0, 1, 2]) { const v = surplus(k, d); lo = Math.min(lo, v); hi = Math.max(hi, v); }
    const span = Math.max(10, Math.ceil(Math.max(-lo, hi) / 10) * 10);
    box.innerHTML = '';
    const ch = W.chart(box, {
      x: [dmin, dmax], y: [-span, span], xlabel: 'Instant parallel change in the flat rate (Δy)', ylabel: 'Surplus A − L ($M)',
      xticks: [-0.03, -0.02, -0.01, 0, 0.01, 0.02, 0.03], xfmt: (v) => (v > 0 ? '+' : '') + W.pct(v, 0), yfmt: (v) => v.toFixed(0), h: 300, yticks: [-span, -span / 2, 0, span / 2, span],
    });
    const g = ch.layer();
    const cls = ['s3', 's1', 's4'];
    for (const k of [0, 1, 2]) {
      const pts = [];
      for (let d = dmin; d <= dmax + 1e-9; d += 0.001) pts.push([d, surplus(k, d)]);
      ch.path(g, pts, cls[k]);
    }
    ch.add('line', { parent: g, x1: ch.sx(dy0), x2: ch.sx(dy0), y1: ch.sy(-span), y2: ch.sy(span), class: 'muted' });
    for (const k of [0, 1, 2]) ch.dot(g, dy0, surplus(k, dy0), 4, ['f3', 'f1', 'f4'][k]);
    const labels = [`100% in ${s}-yr ZCB (D = ${s})`, `Duration-matched mix (D = ${L})`, `100% in ${l}-yr ZCB (D = ${l})`];
    legend.innerHTML = labels
      .map((t, k) => `<span style="display:inline-flex;align-items:center;gap:6px;margin-right:16px"><svg width="26" height="10" viewBox="0 0 26 10" style="width:26px"><line x1="0" x2="26" y1="5" y2="5" class="${cls[k]}"/></svg>${t}</span>`)
      .join('');
    const f = (v) => (v >= 0 ? '+' : '−') + '$' + Math.abs(v).toFixed(2) + 'M';
    out.set([
      ['PV of liability (= assets)', '$' + PL.toFixed(2) + 'M'],
      [`Weight in ${l}-yr ZCB`, W.pct(w, 2)],
      [`$ in ${l}-yr / ${s}-yr`, '$' + (w * PL).toFixed(2) + 'M / $' + ((1 - w) * PL).toFixed(2) + 'M'],
      [`Surplus after Δy = ${(dy0 > 0 ? '+' : '') + W.pct(dy0, 1)}: short / matched / long`, f(surplus(0, dy0)) + ' / ' + f(surplus(1, dy0)) + ' / ' + f(surplus(2, dy0))],
    ]);
    note.textContent =
      (w < 0 || w > 1
        ? 'The liability duration lies outside the two bonds’ maturities, so matching requires a short position (weight outside 0–100%). '
        : '') +
      'Matching D_A = D_L (with A = L) makes the surplus flat at Δy = 0: small rate moves leave you funded. ' +
      'Holding too-short assets (GM 2005, pension in T-bills) loses when rates fall; too-long assets (SVB) lose when rates rise. ' +
      'The match is local: after a rate move or simply as time passes, the durations drift and you must rebalance.';
  };

  const liab = W.slider(c, { label: 'Liability due in (years), $100M', min: 2, max: 28, step: 1, value: 15, fmt: (v) => v.toFixed(0), onChange: draw });
  const rate = W.slider(c, { label: 'Flat interest rate y', min: 0.01, max: 0.1, step: 0.0025, value: 0.06, fmt: (v) => W.pct(v, 2), onChange: draw });
  const shortM = W.slider(c, { label: 'Short ZCB maturity', min: 1, max: 10, step: 1, value: 1, fmt: (v) => v.toFixed(0) + ' yr', onChange: draw });
  const longM = W.slider(c, { label: 'Long ZCB maturity', min: 11, max: 30, step: 1, value: 30, fmt: (v) => v.toFixed(0) + ' yr', onChange: draw });
  const shock = W.slider(c, { label: 'Highlight a shift Δy', min: -0.03, max: 0.03, step: 0.0025, value: -0.01, fmt: (v) => (v > 0 ? '+' : '') + W.pct(v, 2), onChange: draw });
  draw();
});
