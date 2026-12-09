// Forward payoff explorer: long vs short forward payoff at maturity as a function of S_T.
W.register('forwards-futures-payoff', (el, W) => {
  const c = W.controls(el);
  const sel = W.el('label', {}, '<span>Show</span>');
  const pick = W.el('select');
  [['both', 'Long and short'], ['long', 'Long only'], ['short', 'Short only']].forEach(([v, t]) => pick.appendChild(W.el('option', { value: v }, t)));
  sel.appendChild(pick);

  const ch = W.chart(el, {
    x: [0, 120], y: [-80, 80], xlabel: 'Underlying price at maturity, S_T ($)', ylabel: 'Payoff per unit ($)',
    xticks: [0, 20, 40, 60, 80, 100, 120], yticks: [-80, -40, 0, 40, 80],
    xfmt: (v) => '$' + v, yfmt: (v) => (v < 0 ? '−$' + -v : '$' + v),
  });
  const g = ch.layer();
  const out = W.readout(el);

  const draw = () => {
    const F = fwd.get(), S = spot.get(), N = units.get(), mode = pick.value;
    ch.clear(g);
    const clip = (y) => Math.max(-80, Math.min(80, y));
    // vertical marker at S_T
    ch.add('line', { parent: g, x1: ch.sx(S), x2: ch.sx(S), y1: ch.sy(80), y2: ch.sy(-80), class: 'muted' });
    // forward price marker
    ch.dot(g, F, 0, 4, 'f2');
    ch.text(g, F, 6, 'F = $' + F, { 'text-anchor': 'middle' });
    const pts = (sign) => {
      const p = [];
      for (let x = 0; x <= 120; x += 1) p.push([x, clip(sign * (x - F))]);
      return p;
    };
    if (mode !== 'short') {
      ch.path(g, pts(1), 's1');
      ch.dot(g, S, clip(S - F), 5, 'f1');
      ch.text(g, 112, clip(112 - F) + (112 - F > 70 ? -10 : 6), 'Long', { 'text-anchor': 'end' });
    }
    if (mode !== 'long') {
      ch.path(g, pts(-1), 's4');
      ch.dot(g, S, clip(F - S), 5, 'f4');
      ch.text(g, 112, clip(F - 112) - 6, 'Short', { 'text-anchor': 'end' });
    }
    const lp = S - F;
    out.set([
      ['Long payoff per unit (S_T − F)', W.money(lp, 2)],
      ['Short payoff per unit (F − S_T)', W.money(-lp, 2)],
      [`Long on ${N.toLocaleString('en-US')} units`, W.money(N * lp, 0)],
      [`Short on ${N.toLocaleString('en-US')} units`, W.money(-N * lp, 0)],
      ['Long + short', '$0 (zero-sum)'],
    ]);
  };

  const fwd = W.slider(c, { label: 'Forward price F₀,T', min: 20, max: 100, step: 1, value: 50, fmt: (v) => '$' + v, onChange: draw });
  const spot = W.slider(c, { label: 'Spot price at maturity S_T', min: 0, max: 120, step: 1, value: 60, fmt: (v) => '$' + v, onChange: draw });
  const units = W.slider(c, { label: 'Number of units (e.g. barrels)', min: 100, max: 10000, step: 100, value: 1000, fmt: (v) => v.toLocaleString('en-US'), onChange: draw });
  c.appendChild(sel);
  pick.addEventListener('change', draw);
  draw();
});
