// Capital budgeting: NPV profiles of two projects, IRRs where the curves cross zero,
// and the NPV vs IRR decision at a chosen discount rate. Presets reproduce the lecture's IRR examples (L3 s.30-37).
W.register('capital-budgeting-npv-profile', (el, W) => {
  const P = (name, cfs, perp) => ({ name, cfs, perp });
  const presets = {
    s30: { label: 'Projects 1 & 2 (L3 s.30): IRR agrees with NPV', x: [0, 0.4], r: 0.1, a: P('Project 1', [-100, 20, 40, 30, 10, 40, 60]), b: P('Project 2', [-100, 10, 10, 80, 5, 10, 10]) },
    scale: { label: 'Scale (L3 s.34): small project, higher IRR', x: [0, 1.2], r: 0.1, a: P('Project 1', [-10000, 20000]), b: P('Project 2', [-20000, 36000]) },
    horizon: { label: 'Horizon (L3 s.35): 3 years vs perpetuity', x: [0.04, 0.4], r: 0.1, a: P('Project 1', [-90, 60, 50, 40]), b: P('Project 2 (perpetuity of 18)', [-90], 18) },
    multi: { label: 'Multiple IRRs (L3 s.33)', x: [0, 0.4], r: 0.1, a: P('Project 1', [-1100, 1000, 1000, 1000, -2000]), b: P('Project 2', [-1200, 1400, 400, 300, -800]) },
    none: { label: 'No IRR (L3 s.32)', x: [0, 0.6], r: 0.1, a: P('Project 1', [-105, 250, -150]), b: P('Project 2', [105, -250, 150]) },
    ai: { label: 'Strategies A & B (L1 s.25–30; L3 s.37)', x: [0, 0.3], r: 0.05, a: P('Strategy A', [-1000, 500, 400, 300]), b: P('Strategy B', [-200, -200, 300, 300]) },
  };
  const npvOf = (p, r) => W.npv(r, p.cfs) + (p.perp ? p.perp / r : 0);
  const roots = (p, lo, hi) => {
    const out = [], n = 600, f = (r) => npvOf(p, r);
    for (let i = 0; i < n; i++) {
      let a = lo + ((hi - lo) * i) / n, b = lo + ((hi - lo) * (i + 1)) / n;
      let fa = f(a), fb = f(b);
      if (fa === 0) { out.push(a); continue; }
      if (fa * fb < 0) { for (let k = 0; k < 60; k++) { const m = (a + b) / 2; if (f(a) * f(m) <= 0) b = m; else a = m; } out.push((a + b) / 2); }
    }
    return out;
  };

  const top = W.el('div', { class: 'widget-controls' });
  const selWrap = W.el('label', {}, '<span>Example</span>');
  const sel = W.el('select');
  for (const [k, p] of Object.entries(presets)) sel.appendChild(W.el('option', { value: k }, p.label));
  selWrap.appendChild(sel);
  top.appendChild(selWrap);
  el.appendChild(top);
  const c = W.controls(el);
  const cfLine = W.el('div', { class: 'widget-out', style: 'font-size:0.85rem;margin-bottom:6px' });
  el.appendChild(cfLine);
  const chartBox = W.el('div');
  el.appendChild(chartBox);
  const out = W.readout(el);
  let rate, cur;

  const fmt = (x) => (Math.abs(x) >= 1000 ? Math.round(x).toLocaleString('en-US') : x.toFixed(1));
  function build() {
    cur = presets[sel.value];
    c.innerHTML = '';
    rate = W.slider(c, { label: 'Discount rate r', min: cur.x[0], max: cur.x[1], step: 0.0025, value: cur.r, fmt: (v) => W.pct(v, 2), onChange: draw });
    const show = (p) => `<b>${p.name}</b>: ${p.cfs.map(fmt).join(', ')}${p.perp ? `, then ${p.perp} every year forever` : ''}`;
    cfLine.innerHTML = `${show(cur.a)}<br>${show(cur.b)}`;
    draw();
  }
  function draw() {
    const r = rate.get();
    const [x0, x1] = cur.x;
    const pts = (p) => { const a = []; for (let i = 0; i <= 200; i++) { const x = x0 + ((x1 - x0) * i) / 200; a.push([x, npvOf(p, Math.max(x, 1e-6))]); } return a; };
    const A = pts(cur.a), B = pts(cur.b);
    let lo = Math.min(0, ...A.map((p) => p[1]), ...B.map((p) => p[1])), hi = Math.max(0, ...A.map((p) => p[1]), ...B.map((p) => p[1]));
    const raw = (hi - lo) / 5 || 1, mag = Math.pow(10, Math.floor(Math.log10(raw)));
    const ys = [1, 2, 2.5, 5, 10].map((k) => k * mag).find((s) => s >= raw);
    lo = Math.floor(lo / ys) * ys; hi = Math.ceil(hi / ys) * ys;
    const yt = []; for (let y = lo; y <= hi + ys / 2; y += ys) yt.push(y);
    chartBox.innerHTML = '';
    const xs = x1 - x0 <= 0.4 ? 0.05 : x1 - x0 <= 0.6 ? 0.1 : 0.2;
    const xt = []; for (let x = Math.ceil(x0 / xs - 1e-9) * xs; x <= x1 + 1e-9; x += xs) xt.push(x);
    const ch = W.chart(chartBox, { h: 300, x: [x0, x1], y: [lo, hi], yticks: yt, xticks: xt, xlabel: 'Discount rate r', ylabel: 'NPV', xfmt: (v) => Math.round(v * 100) + '%', yfmt: (v) => Math.round(v).toLocaleString('en-US') });
    const g = ch.layer();
    ch.add('line', { parent: g, x1: ch.sx(r), x2: ch.sx(r), y1: ch.sy(hi), y2: ch.sy(lo), class: 'muted' });
    ch.path(g, A, 's1');
    ch.path(g, B, 's3');
    const ra = roots(cur.a, Math.max(x0, 1e-4), x1), rb = roots(cur.b, Math.max(x0, 1e-4), x1);
    ra.forEach((x) => ch.dot(g, x, 0, 5, 'f1'));
    rb.forEach((x) => ch.dot(g, x, 0, 5, 'f3'));
    const na = npvOf(cur.a, r), nb = npvOf(cur.b, r);
    ch.dot(g, r, na, 4, 'f1');
    ch.dot(g, r, nb, 4, 'f3');
    // legend
    ch.add('line', { parent: g, x1: ch.w - 220, x2: ch.w - 196, y1: 24, y2: 24, class: 's1' });
    ch.add('text', { parent: g, x: ch.w - 190, y: 28 }, cur.a.name);
    ch.add('line', { parent: g, x1: ch.w - 220, x2: ch.w - 196, y1: 42, y2: 42, class: 's3' });
    ch.add('text', { parent: g, x: ch.w - 190, y: 46 }, cur.b.name);
    const irrTxt = (rs) => (rs.length ? rs.map((x) => W.pct(x, 1)).join(' and ') : 'none in range');
    const best = na >= nb ? cur.a.name : cur.b.name;
    let irrPick = '—';
    if (ra.length === 1 && rb.length === 1) irrPick = ra[0] >= rb[0] ? cur.a.name : cur.b.name;
    out.set([
      [`NPV ${cur.a.name} at r`, fmt(na)],
      [`NPV ${cur.b.name} at r`, fmt(nb)],
      [`IRR ${cur.a.name}`, irrTxt(ra)],
      [`IRR ${cur.b.name}`, irrTxt(rb)],
      ['NPV rule picks (mutually exclusive)', Math.max(na, nb) > 0 ? best : 'neither'],
      ['Highest-IRR rule picks', irrPick],
    ]);
  }
  sel.addEventListener('change', build);
  build();
});
