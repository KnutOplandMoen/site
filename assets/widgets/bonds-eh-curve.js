// Expectations Hypothesis: build today's spot curve from today's 1-year rate and expected future 1-year rates,
// optionally adding a stylized term (risk) premium.
W.register('bonds-eh-curve', (el, W) => {
  const presets = W.el('div', { style: 'display:flex;flex-wrap:wrap;gap:8px;margin-bottom:10px' });
  el.appendChild(presets);
  const c = W.controls(el);
  const out = W.readout(el);
  const legend = W.el('div', { style: 'font-size:0.82rem;margin:8px 0 2px' });
  el.appendChild(legend);
  const ch = W.chart(el, {
    x: [0.5, 5.5], y: [0, 0.08], h: 260, xlabel: 'Maturity n (years) / year in which the 1-year rate applies', ylabel: 'Rate (per year)',
    xticks: [1, 2, 3, 4, 5], yticks: [0, 0.01, 0.02, 0.03, 0.04, 0.05, 0.06, 0.07, 0.08], yfmt: (v) => W.pct(v, 0),
  });
  const g = ch.layer();
  const note = W.el('p', { style: 'font-size:0.85rem;margin:8px 0 0' });
  el.appendChild(note);

  const draw = () => {
    const f = [s0.get(), s1.get(), s2.get(), s3.get(), s4.get()];
    const tp = prem.get();
    const eh = [];
    let prod = 1;
    for (let n = 1; n <= 5; n++) {
      prod *= 1 + f[n - 1];
      eh.push(Math.pow(prod, 1 / n) - 1);
    }
    const obs = eh.map((r, i) => r + tp * i);
    ch.clear(g);
    // expected short rates as steps
    for (let n = 1; n <= 5; n++) {
      ch.path(g, [[n - 0.4, f[n - 1]], [n + 0.4, f[n - 1]]], 's2');
    }
    ch.path(g, eh.map((r, i) => [i + 1, r]), 's1');
    eh.forEach((r, i) => ch.dot(g, i + 1, r, 4.5, 'f1'));
    if (tp > 0) {
      ch.path(g, obs.map((r, i) => [i + 1, r]), 's3');
      obs.forEach((r, i) => ch.dot(g, i + 1, r, 3.5, 'f3'));
    }
    legend.innerHTML = '<span style="color:var(--gold)">&#9644; expected 1-year rate in year n</span> &nbsp; <span style="color:var(--accent)">&#9679; EH spot rate r<sub>0,n</sub></span>' + (tp > 0 ? ' &nbsp; <span style="color:var(--blue)">&#9679; spot rate with risk premium</span>' : '');
    const arith5 = f.reduce((s, x) => s + x, 0) / 5;
    out.set([
      ['r₀,₂ under EH', W.pct(eh[1], 3)],
      ['r₀,₅ under EH (geometric)', W.pct(eh[4], 3)],
      ['Arithmetic approx. of r₀,₅', W.pct(arith5, 3)],
      ...(tp > 0 ? [['r₀,₅ with premium', W.pct(obs[4], 3)]] : []),
    ]);
    const slope = eh[4] - eh[0];
    note.innerHTML = slope > 0.0005
      ? 'Short rates are expected to <b>rise</b>, so under the EH the spot curve slopes <b>up</b>.'
      : slope < -0.0005
        ? 'Short rates are expected to <b>fall</b>, so under the EH the curve is <b>inverted</b> (slopes down).'
        : 'Short rates are expected to stay roughly constant, so under the EH the curve is roughly <b>flat</b>.';
    if (tp > 0) note.innerHTML += ' With a risk premium, long rates are higher than the EH implies, so the curve can slope up even when no rise in short rates is expected.';
  };

  const mk = (label, v) => W.slider(c, { label, min: 0, max: 0.08, step: 0.0025, value: v, fmt: (x) => W.pct(x, 2), onChange: draw });
  const s0 = mk('1-year rate today r₀,₁', 0.01);
  const s1 = mk('Expected 1-year rate in year 2', 0.03);
  const s2 = mk('Expected 1-year rate in year 3', 0.035);
  const s3 = mk('Expected 1-year rate in year 4', 0.04);
  const s4 = mk('Expected 1-year rate in year 5', 0.04);
  const prem = W.slider(c, { label: 'Risk premium per extra year of maturity', min: 0, max: 0.005, step: 0.0005, value: 0, fmt: (x) => (x * 10000).toFixed(0) + ' bp', onChange: draw });

  const sets = {
    'Hikes expected (Feb 2022-like)': [0.005, 0.02, 0.03, 0.035, 0.035, 0],
    'Cuts expected (inverted)': [0.05, 0.04, 0.03, 0.03, 0.03, 0],
    'Flat expectations + risk premium': [0.04, 0.04, 0.04, 0.04, 0.04, 0.0025],
    'Lecture example (1% → 3%)': [0.01, 0.03, 0.03, 0.03, 0.03, 0],
  };
  for (const [name, v] of Object.entries(sets)) {
    const b = W.el('button', { type: 'button', class: 'btn', style: 'font-size:0.8rem;padding:4px 10px' }, name);
    b.addEventListener('click', () => {
      [s0, s1, s2, s3, s4, prem].forEach((s, i) => s.set(v[i]));
      draw();
    });
    presets.appendChild(b);
  }
  draw();
});
