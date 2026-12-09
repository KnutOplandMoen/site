// Flat SML: CAPM-predicted vs realized excess returns of 10 beta-sorted portfolios (approximate readings of L13-14 s.67).
W.register('capm-evidence-flat-sml', (el, W) => {
  const B = [0.6, 0.72, 0.85, 0.97, 1.02, 1.09, 1.16, 1.26, 1.41, 1.6];
  const R = [7.1, 6.6, 8.0, 9.2, 8.1, 8.9, 8.1, 10.1, 10.7, 9.4];
  const n = B.length;
  const mb = B.reduce((a, c) => a + c) / n, my = R.reduce((a, c) => a + c) / n;
  let sxy = 0, sxx = 0;
  for (let i = 0; i < n; i++) { sxy += (B[i] - mb) * (R[i] - my); sxx += (B[i] - mb) ** 2; }
  const slope = sxy / sxx, icpt = my - slope * mb;

  const c = W.controls(el);
  const opts = W.el('div', { style: 'display:flex;flex-wrap:wrap;gap:14px;margin:0 0 10px;font-size:0.85rem' });
  el.appendChild(opts);
  const box = (label, checked) => {
    const l = W.el('span', { style: 'display:inline-flex;align-items:center;gap:6px' });
    const i = W.el('input', { type: 'checkbox' });
    i.checked = checked;
    l.append(i, document.createTextNode(label));
    opts.appendChild(l);
    i.addEventListener('change', () => draw());
    return i;
  };
  const out = W.readout(el);
  const X = [0, 1.8], Y = [0, 14];
  const ch = W.chart(el, {
    x: X, y: Y, xlabel: 'Portfolio beta', ylabel: 'Excess return (annual)',
    xticks: [0, 0.25, 0.5, 0.75, 1, 1.25, 1.5, 1.75], yticks: [0, 2, 4, 6, 8, 10, 12, 14],
    xfmt: (v) => v.toFixed(2), yfmt: (v) => v + '%',
  });
  const g = ch.layer();
  const cap = W.el('p', { style: 'font-size:0.8rem;margin:6px 0 0' }, 'Dots: realized average excess returns of 10 portfolios of U.S. stocks sorted on past beta, July 1963 – Dec 2024 (approximate readings of L13–14 s.67). Line: CAPM prediction β × MRP. Dashed: line fitted to the dots.');
  el.appendChild(cap);

  const draw = () => {
    const mrp = mS.get();
    ch.clear(g);
    // CAPM SML in excess-return form (through the origin)
    const xEnd = Math.min(X[1], Y[1] / mrp);
    ch.path(g, [[0, 0], [xEnd, mrp * xEnd]], 's1');
    ch.text(g, 0.42, Math.max(0.4, 0.42 * mrp - 1.4), 'CAPM: β × MRP');
    // fitted line
    if (fitBox.checked) {
      const p = ch.path(g, [[0, icpt], [X[1], icpt + slope * X[1]]], 's3');
      p.setAttribute('stroke-dasharray', '6 4');
      ch.text(g, 0.03, icpt + 0.8, 'fitted to data');
    }
    // alpha markers
    for (let i = 0; i < n; i++) {
      const pred = B[i] * mrp, a = R[i] - pred;
      if (alphaBox.checked) ch.add('line', { parent: g, x1: ch.sx(B[i]), x2: ch.sx(B[i]), y1: ch.sy(pred), y2: ch.sy(R[i]), class: a >= 0 ? 's2' : 's4' });
      ch.dot(g, B[i], R[i], 5, a >= 0 ? 'f2' : 'f4');
    }
    // levered low-beta portfolio
    const lev = R[0] / B[0];
    if (levBox.checked) {
      ch.dot(g, 1, Math.min(Y[1], lev), 6, 'f3');
      ch.text(g, 1.03, Math.min(Y[1], lev) + 0.3, 'low-β levered to β = 1');
      ch.add('line', { parent: g, x1: ch.sx(B[0]), y1: ch.sy(R[0]), x2: ch.sx(1), y2: ch.sy(Math.min(Y[1], lev)), class: 'muted' });
    }
    const aLow = R[0] - B[0] * mrp, aHigh = R[n - 1] - B[n - 1] * mrp;
    out.set([
      ['Slope: CAPM vs fitted', W.num(mrp, 1) + '% vs ' + W.num(slope, 1) + '%'],
      ['α lowest-β (β 0.60)', (aLow >= 0 ? '+' : '') + aLow.toFixed(1) + '%'],
      ['α highest-β (β 1.60)', (aHigh >= 0 ? '+' : '') + aHigh.toFixed(1) + '%'],
      ['Low-β levered to β 1 vs market', lev.toFixed(1) + '% vs ' + mrp.toFixed(1) + '%'],
    ]);
  };
  const mS = W.slider(c, { label: 'Market risk premium (SML slope)', min: 3, max: 10, step: 0.1, value: 7, fmt: (v) => v.toFixed(1) + '%', onChange: draw });
  const alphaBox = box('Show CAPM alphas', true);
  const fitBox = box('Show fitted line', true);
  const levBox = box('Lever the lowest-β portfolio to β = 1', false);
  draw();
});
