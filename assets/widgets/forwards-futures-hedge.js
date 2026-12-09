// Hedged vs unhedged: natural exposure + forward = hedged position, for a producer (long) or an airline (short).
W.register('forwards-futures-hedge', (el, W) => {
  const c = W.controls(el);
  const who = W.el('label', {}, '<span>Firm</span>');
  const pick = W.el('select');
  [['producer', 'Oil producer (naturally long): short forward'], ['airline', 'Airline (naturally short): long forward']].forEach(([v, t]) => pick.appendChild(W.el('option', { value: v }, t)));
  who.appendChild(pick);

  const ch = W.chart(el, {
    x: [20, 100], y: [-100, 100], xlabel: 'Oil price at maturity, S_T ($ per barrel)', ylabel: '$ per barrel',
    xticks: [20, 30, 40, 50, 60, 70, 80, 90, 100], yticks: [-100, -50, 0, 50, 100],
    xfmt: (v) => '$' + v, yfmt: (v) => (v < 0 ? '−$' + -v : '$' + v),
  });
  const g = ch.layer();
  const out = W.readout(el);
  const legend = W.el('p', { style: 'margin:8px 0 0;font-size:0.85rem' });
  el.appendChild(legend);

  const draw = () => {
    const F = fwd.get(), h = hedge.get(), S = spot.get();
    const prod = pick.value === 'producer';
    // per barrel: exposure, forward payoff (on fraction h), total
    const expo = (s) => (prod ? s : -s);
    const fwdPay = (s) => (prod ? h * (F - s) : h * (s - F));
    const tot = (s) => expo(s) + fwdPay(s);
    ch.clear(g);
    const line = (f, cls) => { const p = []; for (let s = 20; s <= 100; s += 1) p.push([s, Math.max(-100, Math.min(100, f(s)))]); ch.path(g, p, cls); };
    ch.add('line', { parent: g, x1: ch.sx(S), x2: ch.sx(S), y1: ch.sy(100), y2: ch.sy(-100), class: 'muted' });
    line(expo, 's3');
    line(fwdPay, 's2');
    line(tot, 's1');
    ch.dot(g, S, expo(S), 4, 'f3');
    ch.dot(g, S, fwdPay(S), 4, 'f2');
    ch.dot(g, S, tot(S), 5, 'f1');
    legend.innerHTML = `<span style="color:var(--blue)">■</span> natural exposure (${prod ? 'revenue +S_T' : 'fuel cost −S_T'}) &nbsp; ` +
      `<span style="color:var(--gold)">■</span> ${prod ? 'short' : 'long'} forward on ${Math.round(h * 100)}% of volume &nbsp; ` +
      `<span style="color:var(--accent)">■</span> hedged total`;
    const Q = 1e6; // barrels
    const M = (x) => W.money(x / 1e6, 2) + 'M';
    out.set([
      [prod ? 'Unhedged revenue (1M bbl)' : 'Unhedged fuel cost (1M bbl)', M(Q * expo(S))],
      ['Forward payoff', M(Q * fwdPay(S))],
      [prod ? 'Hedged revenue' : 'Hedged fuel cost', M(Q * tot(S))],
      ['Locked-in part', M(Q * h * (prod ? F : -F))],
    ]);
  };

  const fwd = W.slider(c, { label: 'Forward price F₀,T', min: 30, max: 90, step: 1, value: 50, fmt: (v) => '$' + v, onChange: draw });
  const hedge = W.slider(c, { label: 'Fraction hedged', min: 0, max: 1, step: 0.05, value: 1, fmt: (v) => W.pct(v, 0), onChange: draw });
  const spot = W.slider(c, { label: 'Oil price at maturity S_T', min: 20, max: 100, step: 1, value: 65, fmt: (v) => '$' + v, onChange: draw });
  c.appendChild(who);
  pick.addEventListener('change', draw);
  draw();
});
