// Hedged vs unhedged distribution of next year's cash with a friction threshold K.
// If cash < K the firm suffers a deadweight cost D (missed investment / distress).
// A hedge of ratio h (fairly priced, plus an optional fee) shrinks the spread: SD = (1 - h) * sigma.
W.register('risk-management-threshold', (el, W) => {
  const c = W.controls(el);
  const holder = W.el('div');
  el.appendChild(holder);
  const out = W.readout(el);
  const note = W.el('p', { class: 'widget-out', style: 'font-size:0.86rem;margin:8px 0 0' });
  el.appendChild(note);
  let narrow = false;
  const f1 = (v) => (v < 0 ? '−$' : '$') + W.num(Math.abs(v), 2) + 'M';
  const pdf = (x, m, s) => Math.exp(-0.5 * ((x - m) / s) ** 2) / (s * Math.sqrt(2 * Math.PI));
  const probBelow = (K, m, s) => (s < 1e-9 ? (m < K ? 1 : 0) : W.normCdf((K - m) / s));

  const draw = () => {
    const mu = mean.get(), sg = sd.get(), K = thr.get(), D = dwc.get(), h = hr.get(), fee = cost.get();
    const sh = (1 - h) * sg;
    const pU = probBelow(K, mu, sg), pH = probBelow(K, mu, sh);
    const dwU = pU * D, dwH = pH * D, hedgeCost = h * fee;
    const value = dwU - dwH - hedgeCost;

    holder.innerHTML = '';
    narrow = el.clientWidth > 0 && el.clientWidth < 560;
    const shDraw = Math.max(sh, 3); // keep the spike drawable when h is close to 1
    const peak = Math.max(pdf(mu, mu, sg), pdf(mu, mu, shDraw));
    const ch = W.chart(holder, { x: [0, 200], y: [0, peak * 1.08], w: narrow ? 360 : 640, h: narrow ? 300 : 280, xlabel: 'Cash available next year ($M)',
      ylabel: 'Likelihood', yticks: [0], yfmt: () => '', xticks: narrow ? [0, 50, 100, 150, 200] : [0, 25, 50, 75, 100, 125, 150, 175, 200], xfmt: (v) => '$' + v });
    const g = ch.layer();
    const curve = (s) => { const pts = []; for (let x = 0; x <= 200; x += 1) pts.push([x, pdf(x, mu, s)]); return pts; };
    const shade = (s, cls) => {
      if (K <= 0) return;
      const pts = [[0, 0]]; for (let x = 0; x <= K; x += 0.5) pts.push([x, pdf(x, mu, s)]); pts.push([K, 0]);
      ch.add('path', { parent: g, class: cls, 'fill-opacity': 0.28, d: pts.map((p, i) => (i ? 'L' : 'M') + ch.sx(p[0]).toFixed(1) + ' ' + ch.sy(p[1]).toFixed(1)).join(' ') + ' Z' });
    };
    shade(sg, 'f3');
    if (h > 0) shade(shDraw, 'f1');
    ch.path(g, curve(sg), 's3');
    if (h > 0) ch.path(g, curve(shDraw), 's1');
    // threshold
    ch.add('line', { parent: g, x1: ch.sx(K), x2: ch.sx(K), y1: ch.sy(0), y2: ch.m.t, class: 's4', 'stroke-dasharray': '5 4' });
    const left = K >= 30; // label on the left of the line (the tail side) unless K is near the axis
    const lxK = ch.sx(K) + (left ? -6 : 6), anc = left ? 'end' : 'start';
    ch.add('text', { parent: g, x: lxK, y: ch.m.t + 12, 'text-anchor': anc }, 'Threshold K = $' + K + 'M');
    ch.add('text', { parent: g, x: lxK, y: ch.m.t + 26, 'text-anchor': anc }, 'below K: lose ' + f1(D));
    // legend
    const lx = ch.w - ch.m.r - (narrow ? 130 : 150);
    ch.add('line', { parent: g, x1: lx, x2: lx + 22, y1: ch.m.t + 8, y2: ch.m.t + 8, class: 's3' });
    ch.add('text', { parent: g, x: lx + 27, y: ch.m.t + 12 }, 'Unhedged');
    ch.add('line', { parent: g, x1: lx, x2: lx + 22, y1: ch.m.t + 24, y2: ch.m.t + 24, class: 's1' });
    ch.add('text', { parent: g, x: lx + 27, y: ch.m.t + 28 }, 'Hedged (h = ' + W.pct(h, 0) + ')');

    out.set([
      ['P(cash < K) unhedged', W.pct(pU, 1)],
      ['P(cash < K) hedged', W.pct(pH, 1)],
      ['E[deadweight cost] unhedged', f1(dwU)],
      ['E[deadweight cost] hedged', f1(dwH)],
      ['Hedge fees', f1(hedgeCost)],
      ['Value created by hedging', f1(value)],
    ]);
    let msg;
    if (D === 0) msg = 'No friction (D = 0): this is the MM world. Hedging only reshuffles cash across outcomes, so its value is minus the fees.';
    else if (mu < K && h > 0) msg = 'The expected cash is already below the threshold K: pulling the distribution toward its mean cannot keep the firm above K, so hedging cannot help here. Hedging pays when it keeps the firm out of the bad states.';
    else if (value > 0) msg = 'Hedging pulls the distribution toward its mean ($' + mu + 'M) and away from the threshold, avoiding ' + f1(dwU - dwH) + ' of expected deadweight cost, more than its fees.';
    else msg = 'The expected deadweight cost avoided (' + f1(dwU - dwH) + ') does not cover the fees: hedging does not pay here.';
    note.textContent = msg;
  };
  const mean = W.slider(c, { label: 'Expected cash μ', min: 40, max: 160, step: 1, value: 100, fmt: (v) => '$' + v + 'M', onChange: draw });
  const sd = W.slider(c, { label: 'Unhedged volatility σ', min: 5, max: 50, step: 1, value: 30, fmt: (v) => '$' + v + 'M', onChange: draw });
  const thr = W.slider(c, { label: 'Friction threshold K', min: 0, max: 150, step: 1, value: 70, fmt: (v) => '$' + v + 'M', onChange: draw });
  const dwc = W.slider(c, { label: 'Deadweight cost D if cash < K', min: 0, max: 40, step: 0.5, value: 20, fmt: (v) => '$' + v + 'M', onChange: draw });
  const hr = W.slider(c, { label: 'Hedge ratio h', min: 0, max: 1, step: 0.05, value: 0.5, fmt: (v) => W.pct(v, 0), onChange: draw });
  const cost = W.slider(c, { label: 'Fee for a full hedge (above fair)', min: 0, max: 5, step: 0.1, value: 1, fmt: (v) => '$' + W.num(v, 1) + 'M', onChange: draw });
  draw();
  // Redraw with a narrower viewBox on small screens so that the SVG labels stay legible.
  window.addEventListener('resize', () => { const n = el.clientWidth > 0 && el.clientWidth < 560; if (n !== narrow) draw(); });
});
