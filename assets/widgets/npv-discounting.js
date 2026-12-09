// PV of $1 received in year t, for several discount rates (reproduces L1 s.36 and lets the student vary r and T).
W.register('npv-discounting', (el, W) => {
  const c = W.controls(el);
  const ch = W.chart(el, {
    x: [0, 30], y: [0, 1], xlabel: 'Year t in which $1 is received', ylabel: 'PV of $1',
    xticks: [0, 5, 10, 15, 20, 25, 30], yfmt: (v) => '$' + v.toFixed(1), h: 300,
  });
  const ref = ch.layer();
  const g = ch.layer();
  const out = W.readout(el);
  const fixed = [[0.04, 's3'], [0.08, 's2'], [0.12, 's4']];
  // static reference curves from the slide
  for (const [r, cls] of fixed) {
    const pts = [];
    for (let t = 0; t <= 30; t += 0.25) pts.push([t, Math.pow(1 + r, -t)]);
    const p = ch.path(ref, pts, cls);
    p.setAttribute('stroke-dasharray', '5 4');
    p.setAttribute('opacity', '0.75');
    ch.text(ref, 30, Math.pow(1 + r, -30) + 0.03, (r * 100).toFixed(0) + '%', { 'text-anchor': 'end' });
  }
  const draw = () => {
    const r = rate.get(), T = horizon.get();
    ch.clear(g);
    const pts = [];
    for (let t = 0; t <= 30; t += 0.25) pts.push([t, Math.min(1.2, Math.pow(1 + r, -t))]);
    ch.path(g, pts, 's1');
    const pvT = Math.pow(1 + r, -T);
    ch.add('line', { parent: g, x1: ch.sx(T), x2: ch.sx(T), y1: ch.sy(0), y2: ch.sy(Math.min(1, pvT)), class: 'muted' });
    ch.dot(g, T, Math.min(1, pvT), 5, 'f1');
    const pvUp = Math.pow(1 + r + 0.01, -T);
    out.set([
      ['Your rate r', W.pct(r, 1)],
      [`PV of $1 in year ${T}`, '$' + pvT.toFixed(3)],
      [`PV of $1,000,000 in year ${T}`, W.money(1e6 * pvT)],
      [`Value lost if r rises by 1 pt`, W.pct(1 - pvUp / pvT, 1)],
    ]);
  };
  const rate = W.slider(c, { label: 'Discount rate r (solid curve)', min: 0, max: 0.2, step: 0.005, value: 0.06, fmt: (v) => W.pct(v, 1), onChange: draw });
  const horizon = W.slider(c, { label: 'Horizon T (years)', min: 1, max: 30, step: 1, value: 20, fmt: (v) => v + ' yrs', onChange: draw });
  const note = W.el('p', { class: 'widget-out' }, 'Dashed curves: r = 4%, 8%, 12% as on L1 s.36. At 30 years they give about $0.31, $0.10 and $0.03.');
  note.style.fontSize = '0.82rem';
  note.style.margin = '6px 0 0';
  el.appendChild(note);
  draw();
});
