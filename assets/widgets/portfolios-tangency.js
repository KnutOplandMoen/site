// Tangency portfolio, Sharpe ratio and the capital market line (chapter: portfolios, section tangency)
W.register('portfolios-tangency', (el, W) => {
  const A = { E: 0.08, s: 0.15 }, B = { E: 0.14, s: 0.3 };
  const c = W.controls(el);
  const ch = W.chart(el, { x: [0, 0.4], y: [0, 0.2], xticks: [0, 0.1, 0.2, 0.3, 0.4], yticks: [0, 0.05, 0.1, 0.15, 0.2],
    xlabel: 'Standard deviation', ylabel: 'Expected return', xfmt: (v) => W.pct(v, 0), yfmt: (v) => W.pct(v, 0) });
  const g = ch.layer();
  const out = W.readout(el);
  const msg = W.el('p', { class: 'widget-out', style: 'font-size:0.82rem;margin:8px 0 0' });
  el.appendChild(msg);
  const stats = (w, rho) => {
    const v = w * w * A.s * A.s + (1 - w) ** 2 * B.s * B.s + 2 * w * (1 - w) * rho * A.s * B.s;
    return [Math.sqrt(Math.max(v, 0)), w * A.E + (1 - w) * B.E];
  };
  const inside = (p) => p[0] >= 0 && p[0] <= 0.4 && p[1] >= 0 && p[1] <= 0.2;
  const clipLine = (rf, sr) => { let x1 = 0.4, y1 = rf + sr * 0.4; if (y1 > 0.2) { x1 = (0.2 - rf) / sr; y1 = 0.2; } return [[0, rf], [x1, y1]]; };
  const draw = () => {
    const rho = rhoS.get(), rf = rfS.get(), y = yS.get(), wc = candS.get();
    ch.clear(g);
    const pts = [];
    for (let i = 0; i <= 160; i++) { const p = stats(-0.4 + (1.9 * i) / 160, rho); if (inside(p)) pts.push(p); }
    ch.path(g, pts, 's3');
    // candidate CAL through an arbitrary frontier portfolio
    const cp = stats(wc, rho);
    const srC = (cp[1] - rf) / cp[0];
    if (srC > 0) ch.path(g, clipLine(rf, srC), 'muted');
    ch.dot(g, cp[0], cp[1], 4.5, 'f3');
    ch.dot(g, A.s, A.E, 3.5, 'f3');
    ch.dot(g, B.s, B.E, 3.5, 'f3');
    ch.text(g, A.s, A.E, 'Asset 1', { dx: 8, dy: 12 });
    ch.text(g, B.s, B.E, 'Asset 2', { dx: 8, dy: 12 });
    ch.dot(g, 0, rf, 4, 'f3');
    // tangency
    const e1 = A.E - rf, e2 = B.E - rf, c12 = rho * A.s * B.s;
    const z1 = B.s * B.s * e1 - c12 * e2, z2 = A.s * A.s * e2 - c12 * e1;
    const rows = [];
    if (z1 + z2 > 1e-9) {
      const wt = z1 / (z1 + z2), T = stats(wt, rho), sr = (T[1] - rf) / T[0];
      ch.path(g, clipLine(rf, sr), 's1');
      ch.dot(g, T[0], T[1], 6, 'f1');
      ch.text(g, T[0], T[1], 'T', { dx: -14, dy: -8 });
      const P = [y * T[0], rf + y * (T[1] - rf)];
      if (inside(P)) ch.dot(g, P[0], P[1], 6, 'f2');
      rows.push(['Tangency weights (asset 1 / 2)', `${W.pct(wt, 1)} / ${W.pct(1 - wt, 1)}`],
        ['T: E[r] / SD', `${W.pct(T[1], 2)} / ${W.pct(T[0], 2)}`],
        ['Max Sharpe ratio (CML slope)', W.num(sr, 3)],
        ['Grey line Sharpe ratio', srC > 0 ? W.num(srC, 3) : 'n/a'],
        ['Your portfolio (gold): E[r] / SD', `${W.pct(P[1], 2)} / ${W.pct(P[0], 2)}`],
        ['Weight in T / in risk-free', `${W.pct(y, 0)} / ${W.pct(1 - y, 0)}`]);
      msg.textContent = (y > 1 ? 'You are borrowing at rf to hold more than 100% in T. ' : y < 1 ? 'You are lending: part of your money is in T-bills. ' : 'All your money is in T. ') +
        'The gold point slides along the CML. Its Sharpe ratio is the same as T\'s for every weight. The grey line is the line from rf through another frontier portfolio: it is always flatter.';
    } else {
      rows.push(['Tangency portfolio', 'not defined']);
      msg.textContent = 'With this risk-free rate (at or above the minimum-variance portfolio\'s expected return) no line from rf touches the upper frontier. Lower rf to see the tangency portfolio.';
    }
    out.set(rows);
  };
  const rfS = W.slider(c, { label: 'Risk-free rate rf', min: 0, max: 0.08, step: 0.0025, value: 0.03, fmt: (v) => W.pct(v, 2), onChange: draw });
  const rhoS = W.slider(c, { label: 'Correlation ρ', min: -0.9, max: 0.9, step: 0.05, value: 0.1, fmt: (v) => v.toFixed(2), onChange: draw });
  const yS = W.slider(c, { label: 'Your weight in T', min: 0, max: 2, step: 0.05, value: 0.5, fmt: (v) => W.pct(v, 0), onChange: draw });
  const candS = W.slider(c, { label: 'Grey line: weight in asset 1', min: -0.3, max: 1.3, step: 0.05, value: 1, fmt: (v) => W.pct(v, 0), onChange: draw });
  draw();
});
