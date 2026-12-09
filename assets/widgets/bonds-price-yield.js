// Price–yield relation for an annual-coupon bond: price vs YTM, par line, premium / par / discount.
W.register('bonds-price-yield', (el, W) => {
  const c = W.controls(el);
  const out = W.readout(el);
  const box = W.el('div');
  el.appendChild(box);
  const F = 100;
  const price = (cr, T, y) => {
    let p = 0;
    for (let t = 1; t <= T; t++) p += (cr * F) / Math.pow(1 + y, t);
    return p + F / Math.pow(1 + y, T);
  };

  const draw = () => {
    const cr = cpn.get(), T = mat.get(), y = yld.get();
    const pMax = price(cr, T, 0);
    const step = pMax * 1.05 <= 200 ? 20 : pMax * 1.05 <= 400 ? 50 : 100;
    const top = Math.max(120, Math.ceil((pMax * 1.05) / step) * step);
    const yticks = []; for (let v = 0; v <= top + 1e-9; v += step) yticks.push(v);
    box.innerHTML = '';
    const ch = W.chart(box, {
      x: [0, 0.12], y: [0, top], h: 280, xlabel: 'Yield to maturity y', ylabel: 'Price per $100 face',
      xticks: [0, 0.02, 0.04, 0.06, 0.08, 0.1, 0.12], yticks, xfmt: (v) => W.pct(v, 0), yfmt: (v) => v.toFixed(0),
    });
    const g = ch.layer();
    // par line
    ch.path(g, [[0, F], [0.12, F]], 'muted');
    ch.text(g, 0.1195, F + top * 0.025, 'par = 100', { 'text-anchor': 'end' });
    // coupon = yield marker
    if (cr <= 0.12) {
      ch.path(g, [[cr, 0], [cr, F]], 'muted');
      ch.text(g, cr, top * 0.04, 'y = coupon', { 'text-anchor': cr > 0.1 ? 'end' : 'start', dx: 4 });
    }
    const pts = [];
    for (let v = 0; v <= 0.12 + 1e-9; v += 0.002) pts.push([v, price(cr, T, v)]);
    ch.path(g, pts, 's1');
    const P = price(cr, T, y);
    ch.path(g, [[y, 0], [y, P]], 's2');
    ch.dot(g, y, P, 5.5, 'f2');
    ch.text(g, y, P + top * 0.05, '$' + P.toFixed(2), { 'text-anchor': y > 0.09 ? 'end' : 'middle' });

    const pvC = P - F / Math.pow(1 + y, T);
    const diff = cr - y;
    const status = Math.abs(diff) < 1e-9 ? 'PAR (coupon = YTM)' : diff > 0 ? 'PREMIUM (coupon > YTM)' : 'DISCOUNT (coupon < YTM)';
    out.set([
      ['Price', '$' + W.num(P, 2)],
      ['PV of coupons', '$' + W.num(pvC, 2)],
      ['PV of face value', '$' + W.num(P - pvC, 2)],
      ['Bond trades at', status],
    ]);
  };

  const cpn = W.slider(c, { label: 'Coupon rate', min: 0, max: 0.12, step: 0.0025, value: 0.04, fmt: (v) => W.pct(v, 2), onChange: draw });
  const mat = W.slider(c, { label: 'Maturity T (years)', min: 1, max: 30, step: 1, value: 10, fmt: (v) => v.toFixed(0), onChange: draw });
  const yld = W.slider(c, { label: 'Yield to maturity y', min: 0, max: 0.12, step: 0.0025, value: 0.05, fmt: (v) => W.pct(v, 2), onChange: draw });
  draw();
});
