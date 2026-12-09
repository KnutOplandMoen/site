// Two-stage growth plan valued year by year (World Granary style):
// BV0 per share, constant ROE, growth g1 for N years then g2 forever; b = g/ROE in each stage.
W.register('stocks-two-stage', (el, W) => {
  const c = W.controls(el);
  const box = W.el('div');
  el.appendChild(box);
  const out = W.readout(el);
  const note = W.el('p', { class: 'widget-out' });
  el.appendChild(note);
  const BV0 = +(el.dataset.bv || 150);
  const draw = () => {
    const roe = ROE.get(), r = R.get(), g1 = G1.get(), N = Math.round(NN.get()), g2 = G2.get();
    box.innerHTML = '';
    const b1 = g1 / roe, b2 = g2 / roe;
    if (b1 > 1 || b2 > 1) {
      note.textContent = 'Growth above ROE would need a plowback ratio above 100%, which is impossible without issuing new shares. Lower g or raise ROE.';
      out.set([['Plowback, stage 1', W.pct(b1, 1)], ['Plowback, stage 2', W.pct(b2, 1)]]);
      return;
    }
    if (g2 >= r) {
      note.textContent = 'Stage-2 growth must be below r for the terminal value to be finite.';
      out.set([['Terminal value', 'undefined: g₂ ≥ r']]);
      return;
    }
    // year-by-year dividends
    const T = N + 4;
    let bv = BV0, pv1 = 0;
    const divs = [];
    let PN = 0;
    for (let t = 1; t <= T; t++) {
      const b = t <= N ? b1 : b2;
      const eps = roe * bv;
      const d = (1 - b) * eps;
      divs.push(d);
      if (t <= N) pv1 += d / (1 + r) ** t;
      if (t === N + 1) PN = d / (r - g2);
      bv += b * eps;
    }
    const pvPN = PN / (1 + r) ** N;
    const P0 = pv1 + pvPN;
    const noGrowth = (roe * BV0) / r;
    const ymax = Math.max(...divs) * 1.2;
    const ch = W.chart(box, {
      x: [0.3, T + 0.7], y: [0, ymax], xlabel: 'Year t', ylabel: 'Dividend per share ($)',
      xticks: Array.from({ length: T }, (_, i) => i + 1), xfmt: (v) => String(v), yfmt: (v) => '$' + v.toFixed(0),
    });
    const g = ch.layer();
    const w = (ch.sx(1) - ch.sx(0)) * 0.6;
    divs.forEach((d, i) => {
      const t = i + 1;
      ch.add('rect', { parent: g, x: ch.sx(t) - w / 2, y: ch.sy(d), width: w, height: Math.max(0, ch.sy(0) - ch.sy(d)), class: t <= N ? 'f2' : 'f1', opacity: 0.85 });
    });
    // transition marker
    const xm = ch.sx(N + 0.5);
    ch.add('line', { parent: g, x1: xm, x2: xm, y1: ch.sy(0), y2: ch.sy(ymax), class: 'muted' });
    ch.add('text', { parent: g, x: xm - 6, y: ch.sy(ymax) + 14, 'text-anchor': 'end' }, 'stage 1: g = ' + W.pct(g1, 1));
    ch.add('text', { parent: g, x: xm + 6, y: ch.sy(ymax) + 14 }, 'stage 2: g = ' + W.pct(g2, 1) + ' forever');
    out.set([
      ['Plowback b: stage 1 → 2', W.pct(b1, 1) + ' → ' + W.pct(b2, 1)],
      ['D₁ → Dₙ → Dₙ₊₁', W.money(divs[0], 2) + ' → ' + W.money(divs[N - 1], 2) + ' → ' + W.money(divs[N], 2)],
      ['PV of stage-1 dividends', W.money(pv1, 2)],
      ['Pₙ = Dₙ₊₁/(r − g₂)', W.money(PN, 2)],
      ['PV of Pₙ', W.money(pvPN, 2)],
      ['Price today P₀', W.money(P0, 2)],
      ['No-growth value EPS₁/r', W.money(noGrowth, 2)],
    ]);
    note.textContent = Math.abs(roe - r) < 1e-9
      ? 'ROE = r: whatever the plan, P₀ = BV₀ = ' + W.money(BV0, 2) + '. Growth adds nothing (World Granary).'
      : roe > r
        ? 'ROE > r: more or longer growth raises the price above the no-growth value.'
        : 'ROE < r: growth lowers the price below the no-growth value.';
  };
  const ROE = W.slider(c, { label: 'ROE', min: 0.08, max: 0.3, step: 0.005, value: 0.18, fmt: (v) => W.pct(v, 1), onChange: draw });
  const R = W.slider(c, { label: 'Cost of capital r', min: 0.06, max: 0.25, step: 0.005, value: 0.18, fmt: (v) => W.pct(v, 1), onChange: draw });
  const G1 = W.slider(c, { label: 'Stage-1 growth g₁', min: 0, max: 0.25, step: 0.005, value: 0.12, fmt: (v) => W.pct(v, 1), onChange: draw });
  const NN = W.slider(c, { label: 'Stage-1 length N (years)', min: 1, max: 10, step: 1, value: 5, fmt: (v) => v + ' yrs', onChange: draw });
  const G2 = W.slider(c, { label: 'Stage-2 growth g₂', min: 0, max: 0.15, step: 0.005, value: 0.06, fmt: (v) => W.pct(v, 1), onChange: draw });
  draw();
});
