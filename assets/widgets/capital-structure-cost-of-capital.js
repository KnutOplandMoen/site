// Chapter 7 (capital structure), sections 2 and 4: r_E, r_D, r_A and the after-tax WACC vs leverage D/V.
// Course conventions: MM II r_E = r_A + D/E (r_A - r_D) (no tax term), WACC = (1-t) r_D D/V + r_E E/V.
// Optional data attributes: data-ra, data-rd, data-tax, data-dv (defaults 0.12, 0.05, 0.25, 0.4).
W.register('capital-structure-cost-of-capital', (el, W) => {
  const d = el.dataset;
  const num = (v, def) => (v === undefined || v === '' || isNaN(+v) ? def : +v);
  const c = W.controls(el);
  const out = W.readout(el);
  const holder = W.el('div');
  el.appendChild(holder);
  const legend = W.el('p', { style: 'font-size:0.82rem;margin:6px 0 0;color:var(--muted)' });
  el.appendChild(legend);
  const XMAX = 0.8;

  const draw = () => {
    const ra = rA.get(), rd = Math.min(rD.get(), ra), t = tax.get(), w0 = dv.get();
    const rE = (w) => ra + (w / (1 - w)) * (ra - rd);
    const wacc = (w) => (1 - t) * rd * w + rE(w) * (1 - w);
    const top = Math.min(0.8, Math.max(0.2, Math.ceil((rE(XMAX) + 0.01) / 0.05) * 0.05));
    holder.innerHTML = '';
    const ch = W.chart(holder, {
      x: [0, XMAX], y: [0, top], h: 300,
      xlabel: 'Leverage D/V', ylabel: 'Expected return / cost of capital',
      xticks: [0, 0.2, 0.4, 0.6, 0.8],
      xfmt: (v) => Math.round(v * 100) + '%', yfmt: (v) => Math.round(v * 100) + '%',
    });
    const g = ch.layer();
    const pts = (fn) => { const p = []; for (let w = 0; w <= XMAX + 1e-9; w += 0.005) { const y = fn(w); if (y <= top) p.push([w, y]); } return p; };
    ch.path(g, pts(rE), 's1');
    ch.path(g, pts(() => rd), 's3');
    ch.path(g, pts(() => ra), 's2');
    if (t > 0) ch.path(g, pts(wacc), 's4');
    // marker
    ch.add('line', { parent: g, x1: ch.sx(w0), x2: ch.sx(w0), y1: ch.sy(0), y2: ch.sy(top), class: 'muted' });
    if (rE(w0) <= top) ch.dot(g, w0, rE(w0), 5, 'f1');
    ch.dot(g, w0, wacc(w0), 5, t > 0 ? 'f4' : 'f2');
    ch.dot(g, w0, rd, 4, 'f3');
    // labels at right edge
    const lab = (y, s) => { if (y <= top) ch.text(g, XMAX, y, s, { 'text-anchor': 'end', dy: -6 }); };
    lab(Math.min(rE(XMAX), top - 0.01), 'r_E');
    if (rd <= top) ch.text(g, XMAX, rd, 'r_D', { 'text-anchor': 'end', dy: wacc(XMAX) >= rd ? 14 : -6 });
    lab(ra, t > 0 ? 'r_A (pre-tax average)' : 'r_A = WACC');
    if (t > 0) ch.text(g, XMAX, wacc(XMAX), 'after-tax WACC', { 'text-anchor': 'end', dy: wacc(XMAX) >= rd ? -6 : 14, dx: -18 });

    out.set([
      ['D/E', W.num(w0 / (1 - w0), 2)],
      ['Cost of equity r_E', W.pct(rE(w0), 2)],
      ['After-tax cost of debt', W.pct((1 - t) * rd, 2)],
      ['WACC', W.pct(wacc(w0), 2)],
      ['Tax subsidy τ r_D D/V', W.pct(t * rd * w0, 2)],
    ]);
    legend.innerHTML = 'Green: cost of equity r_E (MM II; plotted against D/V it curves upward, against D/E it would be a straight line). Blue: cost of debt r_D (held fixed, as if debt stays safe). Gold: r_A, the pre-tax weighted average, flat in leverage.' +
      (t > 0 ? ' Red: after-tax WACC = r_A − τ r_D D/V, which falls with leverage because of the interest tax shield. Distress costs are not modelled.' : ' With no taxes the WACC equals r_A at every leverage: MM.');
  };

  const rA = W.slider(c, { label: 'Asset cost of capital r_A', min: 0.04, max: 0.2, step: 0.0005, value: num(d.ra, 0.12), fmt: (v) => W.pct(v, 2), onChange: draw });
  const rD = W.slider(c, { label: 'Cost of debt r_D', min: 0, max: 0.1, step: 0.0001, value: num(d.rd, 0.05), fmt: (v) => W.pct(v, 2), onChange: draw });
  const tax = W.slider(c, { label: 'Corporate tax rate τ', min: 0, max: 0.4, step: 0.01, value: num(d.tax, 0.25), fmt: (v) => W.pct(v, 0), onChange: draw });
  const dv = W.slider(c, { label: 'Leverage marker D/V', min: 0, max: XMAX, step: 0.05, value: num(d.dv, 0.4), fmt: (v) => W.pct(v, 0), onChange: draw });
  draw();
});
