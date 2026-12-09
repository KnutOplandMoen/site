// Capital budgeting: payback, discounted payback, NPV and PI on a timeline of cumulative cash flows.
W.register('capital-budgeting-payback', (el, W) => {
  const presets = {
    p1: { label: 'Project 1 (L3 s.39)', cfs: '-100, 20, 40, 30, 10, 40, 60' },
    p2: { label: 'Project 2 (L3 s.39)', cfs: '-100, 10, 10, 80, 5, 10, 10' },
    late: { label: 'Slow starter: -200, 0, 0, 0, 500', cfs: '-200, 0, 0, 0, 500' },
    quick: { label: 'Quick but small: -200, 120, 90', cfs: '-200, 120, 90' },
    ann: { label: 'Annuity: -500, then 150 for 5 years', cfs: '-500, 150, 150, 150, 150, 150' },
  };
  const top = W.el('div', { class: 'widget-controls' });
  const selWrap = W.el('label', {}, '<span>Example</span>');
  const sel = W.el('select');
  for (const [k, p] of Object.entries(presets)) sel.appendChild(W.el('option', { value: k }, p.label));
  selWrap.appendChild(sel);
  const txtWrap = W.el('label', {}, '<span>Cash flows CF0, CF1, … (edit me)</span>');
  const txt = W.el('input', { type: 'text', value: presets.p1.cfs, style: 'font:inherit;font-size:0.9rem;padding:5px 8px;border-radius:6px;border:1px solid var(--rule-strong);background:var(--surface);color:var(--ink)' });
  txtWrap.appendChild(txt);
  top.append(selWrap, txtWrap);
  el.appendChild(top);
  const c = W.controls(el);
  const chartBox = W.el('div');
  el.appendChild(chartBox);
  const legend = W.el('p', { class: 'widget-out', style: 'font-size:0.82rem;margin:4px 0 0' }, 'Bars: <b>cumulative cash flow</b> (gold) and <b>cumulative discounted cash flow</b> (green), starting from CF0. Payback is the first year a bar reaches zero.');
  el.appendChild(legend);
  const out = W.readout(el);

  const parse = () => txt.value.split(/[,;\s]+/).map((s) => parseFloat(s.replace(/[−–]/g, '-'))).filter((x) => !isNaN(x));
  const rate = W.slider(c, { label: 'Discount rate r', min: 0, max: 0.3, step: 0.005, value: 0.1, fmt: (v) => W.pct(v, 1), onChange: draw });

  function draw() {
    const cfs = parse();
    if (cfs.length < 2) { out.set([['Input', 'enter at least two cash flows']]); return; }
    const r = rate.get(), i0 = -cfs[0], T = cfs.length - 1;
    const cum = [], cumd = [];
    let a = 0, d = 0, pb = null, dpb = null;
    cfs.forEach((x, t) => {
      a += x; d += x / Math.pow(1 + r, t);
      cum.push(a); cumd.push(d);
      if (t >= 1 && pb === null && a >= -1e-9) pb = t;
      if (t >= 1 && dpb === null && d >= -1e-9) dpb = t;
    });
    const npv = d, pv = npv - cfs[0];
    const lo = Math.min(0, ...cum, ...cumd), hi = Math.max(0, ...cum, ...cumd);
    const raw = (hi - lo) / 5 || 1, mag = Math.pow(10, Math.floor(Math.log10(raw)));
    const ys = [1, 2, 2.5, 5, 10].map((k) => k * mag).find((s) => s >= raw);
    const y0 = Math.floor(lo / ys) * ys, y1 = Math.ceil(hi / ys) * ys;
    const yt = []; for (let y = y0; y <= y1 + ys / 2; y += ys) yt.push(y);
    const xt = []; for (let t = 0; t <= T; t++) xt.push(t);
    chartBox.innerHTML = '';
    const ch = W.chart(chartBox, { h: 260, x: [-0.6, T + 0.6], y: [y0, y1], yticks: yt, xticks: xt, xlabel: 'End of year', ylabel: 'Cumulative', yfmt: (v) => Math.round(v).toLocaleString('en-US') });
    const g = ch.layer();
    const bw = Math.max(4, ((ch.w - ch.m.l - ch.m.r) / (T + 1.2)) * 0.32);
    const bar = (t, v, off, cls) => { const yA = ch.sy(0), yB = ch.sy(v); ch.add('rect', { parent: g, x: ch.sx(t) + off, y: Math.min(yA, yB), width: bw, height: Math.max(1, Math.abs(yB - yA)), class: cls }); };
    cum.forEach((v, t) => bar(t, v, -bw, 'f2'));
    cumd.forEach((v, t) => bar(t, v, 0, 'f1'));
    if (pb !== null) ch.add('text', { parent: g, x: ch.sx(pb), y: ch.m.t + 12, 'text-anchor': 'middle' }, 'payback');
    if (dpb !== null) ch.add('text', { parent: g, x: ch.sx(dpb), y: ch.m.t + 26, 'text-anchor': 'middle' }, 'disc. payback');
    out.set([
      ['Payback period', pb === null ? 'never' : pb + ' yr' + (pb > 1 ? 's' : '')],
      ['Discounted payback', dpb === null ? 'never' : dpb + ' yr' + (dpb > 1 ? 's' : '')],
      ['NPV at r', W.num(npv, 2)],
      ['PI = PV(future CFs)/I₀', i0 > 0 ? W.num(pv / i0, 3) : 'n/a'],
    ]);
  }
  sel.addEventListener('change', () => { txt.value = presets[sel.value].cfs; draw(); });
  txt.addEventListener('input', draw);
  draw();
});
