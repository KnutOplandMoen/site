// Fund evaluation on the SML: alpha = vertical distance between the fund and the SML.
W.register('capm-evidence-fund-alpha', (el, W) => {
  const presets = W.el('div', { style: 'display:flex;flex-wrap:wrap;gap:8px;margin-bottom:10px' });
  el.appendChild(presets);
  const c = W.controls(el);
  const out = W.readout(el);
  const X = [0, 2.2], Y = [0, 16];
  const ch = W.chart(el, {
    x: X, y: Y, xlabel: 'Beta', ylabel: 'Average return',
    xticks: [0, 0.5, 1, 1.5, 2], yticks: [0, 4, 8, 12, 16],
    xfmt: (v) => v.toFixed(1), yfmt: (v) => v + '%',
  });
  const g = ch.layer();
  const note = W.el('p', { style: 'font-size:0.85rem;margin:8px 0 0' });
  el.appendChild(note);

  const draw = () => {
    const rf = rfS.get(), rm = rmS.get(), b = bS.get(), r = rS.get(), fee = feeS.get();
    const mrp = rm - rf;
    const req = rf + b * mrp;
    const a = r - req;
    ch.clear(g);
    // SML (clip to chart)
    const pts = [];
    for (let x = X[0]; x <= X[1] + 1e-9; x += 0.02) {
      const y = rf + x * mrp;
      if (y >= Y[0] && y <= Y[1]) pts.push([x, y]);
    }
    if (pts.length > 1) ch.path(g, pts, 's1');
    const last = pts[pts.length - 1];
    if (last) ch.text(g, last[0] - 0.05, last[1] + 0.5, 'SML', { 'text-anchor': 'end' });
    // T-bill and market
    ch.dot(g, 0, rf, 4, 'f3');
    ch.text(g, 0.04, rf - 0.9, 'T-bill');
    ch.dot(g, 1, rm, 4, 'f1');
    ch.text(g, 1.04, rm - 0.8, 'M');
    // alpha segment and copycat point on the SML
    const yReqC = Math.max(Y[0], Math.min(Y[1], req));
    const yR = Math.max(Y[0], Math.min(Y[1], r));
    if (Math.abs(a) > 1e-9) ch.add('line', { parent: g, x1: ch.sx(b), x2: ch.sx(b), y1: ch.sy(yReqC), y2: ch.sy(yR), class: a >= 0 ? 's2' : 's4' });
    ch.add('circle', { parent: g, cx: ch.sx(b), cy: ch.sy(yReqC), r: 4, class: 'muted' });
    ch.dot(g, b, yR, 6, a >= 0 ? 'f2' : 'f4');
    ch.text(g, b + 0.05, (yR + yReqC) / 2, 'α = ' + (a >= 0 ? '+' : '') + a.toFixed(2) + '%');
    const wIdx = b, wTb = 1 - b;
    out.set([
      ['CAPM benchmark (rf + β × MRP)', req.toFixed(2) + '%'],
      ['Alpha (gross)', (a >= 0 ? '+' : '') + a.toFixed(2) + '%'],
      ['Alpha net of fees', (a - fee >= 0 ? '+' : '') + (a - fee).toFixed(2) + '%'],
      ['Copycat: index / T-bills', (wIdx * 100).toFixed(0) + '% / ' + (wTb * 100).toFixed(0) + '%'],
    ]);
    note.innerHTML = `The copycat puts ${(wIdx * 100).toFixed(0)}% in the index and ${wTb >= 0 ? (wTb * 100).toFixed(0) + '% in T-bills' : 'borrows ' + (-wTb * 100).toFixed(0) + '% at r<sub>f</sub>'}: same beta, expected return ${req.toFixed(2)}%. ` +
      (Math.abs(a) < 0.005 ? 'The fund adds nothing beyond its copycat (zero alpha).' : a > 0 ? `The fund beats its copycat by ${a.toFixed(2)}% a year before fees.` : `The copycat beats the fund by ${(-a).toFixed(2)}% a year before fees.`);
  };

  const rfS = W.slider(c, { label: 'Risk-free rate', min: 0, max: 6, step: 0.1, value: 2.4, fmt: (v) => v.toFixed(1) + '%', onChange: draw });
  const rmS = W.slider(c, { label: 'Market average return', min: 4, max: 14, step: 0.01, value: 7.64, fmt: (v) => v.toFixed(2) + '%', onChange: draw });
  const bS = W.slider(c, { label: 'Fund beta', min: 0, max: 2.2, step: 0.05, value: 0.6, fmt: (v) => v.toFixed(2), onChange: draw });
  const rS = W.slider(c, { label: 'Fund average return', min: 0, max: 16, step: 0.1, value: 10, fmt: (v) => v.toFixed(1) + '%', onChange: draw });
  const feeS = W.slider(c, { label: 'Fees (expense ratio)', min: 0, max: 3, step: 0.1, value: 0, fmt: (v) => v.toFixed(1) + '%', onChange: draw });

  const preset = (label, b) => {
    const btn = W.el('button', { class: 'btn', type: 'button' }, label);
    btn.addEventListener('click', () => { rfS.set(2.4); rmS.set(7.64); bS.set(b); rS.set(10); draw(); });
    presets.appendChild(btn);
  };
  preset('Lecture fund A (β 0.6)', 0.6);
  preset('Fund B (β 1.45)', 1.45);
  preset('Fund C (β 1.75)', 1.75);
  draw();
});
