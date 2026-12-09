// CML vs SML side by side: a stock's total risk vs its systematic risk.
// Raising idiosyncratic volatility moves the stock right on the CML graph but leaves it fixed on the SML.
W.register('capm-cml-sml', (el, W) => {
  const c = W.controls(el);
  const grid = W.el('div', { style: 'display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:12px' });
  el.appendChild(grid);
  const left = W.el('div'), right = W.el('div');
  grid.append(left, right);
  const yr = [-6, 22];
  const yfmt = (v) => v.toFixed(0) + '%';
  const cml = W.chart(left, { w: 340, h: 280, x: [0, 60], y: yr, xlabel: 'Standard deviation σ (%)', ylabel: 'Expected return', xticks: [0, 10, 20, 30, 40, 50, 60], yticks: [-6, 0, 6, 12, 18], yfmt, m: { l: 44, r: 10 } });
  const sml = W.chart(right, { w: 340, h: 280, x: [-0.5, 2], y: yr, xlabel: 'Beta β', ylabel: 'Expected return', xticks: [-0.5, 0, 0.5, 1, 1.5, 2], yticks: [-6, 0, 6, 12, 18], yfmt, xfmt: (v) => v.toFixed(1), m: { l: 44, r: 10 } });
  const g1 = cml.layer(), g2 = sml.layer();
  const out = W.readout(el);
  const note = W.el('p', { class: 'widget-out', style: 'font-size:0.86rem;margin:8px 0 0' });
  el.appendChild(note);

  // straight line y = a + s*x drawn over [x0,x1], clipped to the y-range
  const seg = (ch, g, a, s, x0, x1) => {
    const lo = yr[0], hi = yr[1];
    let xa = x0, xb = x1;
    if (s !== 0) {
      const xl = (lo - a) / s, xh = (hi - a) / s;
      xa = Math.max(x0, Math.min(xl, xh)); xb = Math.min(x1, Math.max(xl, xh));
    }
    if (xb > xa) ch.path(g, [[xa, a + s * xa], [xb, a + s * xb]], 's1');
  };
  const draw = () => {
    const rf = rfS.get(), Em = emS.get(), sm = smS.get(), b = bS.get(), se = seS.get();
    const mrp = Em - rf;
    const si = Math.sqrt(b * b * sm * sm + se * se);
    const Ei = rf + b * mrp;
    const rho = si > 0 ? (b * sm) / si : 0;
    const sharpeM = mrp / sm;
    // CML panel
    cml.clear(g1);
    seg(cml, g1, rf, sharpeM, 0, 60);
    cml.dot(g1, 0, rf, 4, 'f2');
    cml.dot(g1, sm, Em, 6, 'f1');
    cml.text(g1, sm - 1.5, Em + 1.8, 'M', { 'text-anchor': 'end' });
    if (b >= 0) {
      // the efficient portfolio with the same beta (scaled market): same E[r], sigma = beta*sigma_m
      cml.dot(g1, b * sm, Ei, 4, 'f3');
      cml.path(g1, [[b * sm, Ei], [Math.min(si, 60), Ei]], 'muted');
    }
    if (si <= 60) {
      cml.dot(g1, si, Ei, 6, 'f4');
      cml.text(g1, si + 1.2, Ei - 2.2, 'stock');
    }
    cml.text(g1, 2, 20, 'CML slope = Sharpe(M) = ' + sharpeM.toFixed(2));
    // SML panel
    sml.clear(g2);
    seg(sml, g2, rf, mrp, -0.5, 2);
    sml.dot(g2, 0, rf, 4, 'f2');
    sml.dot(g2, 1, Em, 6, 'f1');
    sml.text(g2, 0.96, Em + 1.6, 'M', { 'text-anchor': 'end' });
    sml.dot(g2, b, Ei, 6, 'f4');
    sml.text(g2, b + 0.06, Ei - 2.2, 'stock');
    sml.text(g2, -0.45, 20, 'SML slope = MRP = ' + mrp.toFixed(1) + '%');
    out.set([
      ['Beta β', b.toFixed(2)],
      ['Total volatility σ', si.toFixed(1) + '%'],
      ['Correlation ρ with M', rho.toFixed(2)],
      ['Systematic share R² = ρ²', (rho * rho * 100).toFixed(0) + '%'],
      ['CAPM E[r]', Ei.toFixed(2) + '%'],
      ['Sharpe: stock vs M', (si > 0 ? ((Ei - rf) / si).toFixed(2) : '—') + ' vs ' + sharpeM.toFixed(2)],
    ]);
    note.innerHTML = si > 60
      ? 'The stock is off the left chart (σ > 60%), but it is still on the SML.'
      : se > 0.05
        ? 'Red dot = the stock. The blue dot on the CML is an efficient portfolio (market + T-bills) with the <b>same beta</b> and the same expected return. The dashed gap is pure idiosyncratic risk: it moves the stock right on the CML graph, but the SML position is unchanged.'
        : 'With no idiosyncratic risk the stock is just a scaled market portfolio: it sits on the CML <i>and</i> on the SML.';
  };
  const rfS = W.slider(c, { label: 'Risk-free rate r<sub>f</sub>', min: 0, max: 6, step: 0.25, value: 2, fmt: (v) => v.toFixed(2) + '%', onChange: draw });
  const emS = W.slider(c, { label: 'Market expected return E[r<sub>m</sub>]', min: 4, max: 14, step: 0.25, value: 10, fmt: (v) => v.toFixed(2) + '%', onChange: draw });
  const smS = W.slider(c, { label: 'Market volatility σ<sub>m</sub>', min: 10, max: 25, step: 0.5, value: 20, fmt: (v) => v.toFixed(1) + '%', onChange: draw });
  const bS = W.slider(c, { label: 'Stock beta β', min: -0.5, max: 2, step: 0.05, value: 0.8, fmt: (v) => v.toFixed(2), onChange: draw });
  const seS = W.slider(c, { label: 'Idiosyncratic volatility σ<sub>ε</sub>', min: 0, max: 50, step: 0.5, value: 15, fmt: (v) => v.toFixed(1) + '%', onChange: draw });
  // move charts and notes below the controls
  el.appendChild(grid); el.appendChild(out.el); el.appendChild(note);
  draw();
});
