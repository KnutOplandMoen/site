// Staging calculator: founders' final stake when raising a total T, with x raised now at pre-money P
// and T - x raised later at pre-money L.  Founders keep P/(P+x) * L/(L+T-x).
W.register('startups-staging', (el, W) => {
  const c = W.controls(el);
  const out = W.readout(el);
  const ch = W.chart(el, {
    x: [0, 1], y: [0, 1], h: 290, xticks: [0, 0.25, 0.5, 0.75, 1],
    xlabel: 'Share of the total raised NOW (0% = all later, 100% = all now)',
    ylabel: 'Founders keep',
    xfmt: (v) => Math.round(v * 100) + '%', yfmt: (v) => Math.round(v * 100) + '%',
  });
  const g = ch.layer();
  const keep = (P, x, L, T) => (P / (P + x)) * (L / (L + T - x));
  const fmtM = (v) => '$' + W.num(v, v % 1 ? 1 : 0) + 'M';

  const draw = () => {
    const T = tot.get(), P = pre.get(), L = later.get();
    nowS.input.max = T;
    if (nowS.get() > T) nowS.set(T);
    const x = Math.min(nowS.get(), T);
    ch.clear(g);
    const pts = [];
    for (let i = 0; i <= 100; i++) { const s = i / 100; pts.push([s, keep(P, s * T, L, T)]); }
    const allNow = P / (P + T), allLater = L / (L + T);
    // reference line: all-now level
    ch.path(g, [[0, allNow], [1, allNow]], 'muted');
    ch.text(g, 0.01, allNow + 0.03, 'all-now level ' + W.pct(allNow, 1), {});
    ch.path(g, pts, 's1');
    ch.dot(g, 0, allLater, 4, 'f3');
    ch.dot(g, 1, allNow, 4, 'f4');
    const k = keep(P, x, L, T);
    ch.dot(g, x / T, k, 6, 'f2');
    ch.text(g, Math.min(Math.max(x / T, 0.06), 0.8), Math.min(k + 0.07, 0.97), 'your plan: ' + W.pct(k, 1), { 'text-anchor': 'middle' });
    const stage1Post = P + x;
    const s1Final = x > 0 ? (x / (P + x)) * (L / (L + T - x)) : 0;
    const s2 = T - x > 0 ? (T - x) / (L + T - x) : 0;
    out.set([
      ['All now', W.pct(allNow, 1)],
      ['All later', W.pct(allLater, 1)],
      ['Your staged plan', W.pct(k, 1)],
      ['Total equity given up', W.pct(1 - k, 1)],
      ['Stage-1 investor ends with', W.pct(s1Final, 1)],
      ['Stage-2 investor gets', W.pct(s2, 1)],
      ['Staging beats "all now" if later pre-money >', fmtM(stage1Post)],
      ['Price per share now → later (10M founder shares)' + (L > stage1Post ? ': UP' : (L < stage1Post ? ': DOWN' : ': flat')),
        W.money(P / 10, 2) + ' → ' + W.money(L / (10 * (P + x) / P), 2)],
    ]);
  };
  const tot = W.slider(c, { label: 'Total capital needed', min: 1, max: 20, step: 1, value: 8, fmt: fmtM, onChange: draw });
  const pre = W.slider(c, { label: 'Pre-money value NOW', min: 2, max: 40, step: 1, value: 10, fmt: fmtM, onChange: draw });
  const later = W.slider(c, { label: 'Pre-money value LATER', min: 2, max: 60, step: 1, value: 20, fmt: fmtM, onChange: draw });
  const nowS = W.slider(c, { label: 'Amount raised NOW', min: 0, max: 8, step: 0.5, value: 2, fmt: fmtM, onChange: draw });
  draw();
});
