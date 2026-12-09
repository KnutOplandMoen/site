// Coupon bond = bundle of zero-coupon bonds. Price each cash flow with its own spot rate,
// show the replicating table and compare the YTM with the spot curve.
W.register('bonds-replication', (el, W) => {
  const c = W.controls(el);
  const out = W.readout(el);
  const ch = W.chart(el, {
    x: [0, 10], y: [0, 0.1], h: 240, xlabel: 'Maturity t (years)', ylabel: 'Rate (per year)',
    xticks: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10], yfmt: (v) => W.pct(v, 0),
  });
  const g = ch.layer();
  const tblWrap = W.el('div', { class: 'table-wrap' });
  el.appendChild(tblWrap);
  const note = W.el('p', { class: 'widget-out', style: 'font-size:0.85rem;margin:8px 0 0' });
  el.appendChild(note);

  const F = 100;
  const spot = (t, a, b) => {
    const k = 3;
    return a + (b - a) * (1 - Math.exp(-(t - 1) / k)) / (1 - Math.exp(-9 / k));
  };

  const draw = () => {
    const cr = cpn.get(), T = mat.get(), a = r1.get(), b = r10.get();
    const C = cr * F;
    const rows = [];
    let price = 0;
    for (let t = 1; t <= T; t++) {
      const r = spot(t, a, b);
      const P = 1 / Math.pow(1 + r, t);
      const cf = t === T ? C + F : C;
      price += cf * P;
      rows.push({ t, r, P, cf, pv: cf * P });
    }
    const cfs = [-price, ...rows.map((x) => x.cf)];
    const y = W.irr(cfs);

    // chart
    ch.clear(g);
    const curve = [];
    for (let t = 1; t <= 10.001; t += 0.1) curve.push([t, spot(t, a, b)]);
    ch.path(g, curve, 's3');
    for (const x of rows) ch.dot(g, x.t, x.r, 4.5, 'f1');
    if (isFinite(y)) {
      ch.path(g, [[0, y], [T, y]], 'muted');
      ch.text(g, 0.15, y + 0.004, 'YTM ' + W.pct(y, 3), { 'font-size': 12 });
    }
    ch.text(g, 7.2, spot(10, a, b) + (b >= a ? -0.008 : 0.006), 'spot curve rₜ', {});

    // table
    const fmt = (v, d = 4) => v.toFixed(d);
    let h = '<table><thead><tr><th>t</th><th style="text-align:right">Cash flow</th><th style="text-align:right">Spot r<sub>t</sub></th>' +
      '<th style="text-align:right">ZCB price P<sub>t</sub></th><th style="text-align:right">Zeros held ($1 face)</th><th style="text-align:right">PV = CF × P<sub>t</sub></th></tr></thead><tbody>';
    for (const x of rows) {
      h += `<tr><td>${x.t}</td><td style="text-align:right">${W.num(x.cf, 2)}</td><td style="text-align:right">${W.pct(x.r, 3)}</td>` +
        `<td style="text-align:right">${fmt(x.P)}</td><td style="text-align:right">${W.num(x.cf, 2)}</td><td style="text-align:right">${W.num(x.pv, 3)}</td></tr>`;
    }
    h += `<tr><td colspan="5"><b>Price of the bond = cost of the replicating zeros</b></td><td style="text-align:right"><b>${W.num(price, 3)}</b></td></tr></tbody></table>`;
    tblWrap.innerHTML = h;

    const status = Math.abs(price - F) < 0.005 ? 'at par' : price > F ? 'premium (above par)' : 'discount (below par)';
    out.set([
      ['Price per $100 face', '$' + W.num(price, 2)],
      ['Yield to maturity', isFinite(y) ? W.pct(y, 3) : '–'],
      [`Spot rates r₁ … r${T <= 9 ? String.fromCharCode(0x2080 + T) : '₁₀'}`, W.pct(rows[0].r, 2) + ' … ' + W.pct(rows[rows.length - 1].r, 2)],
      ['Bond trades at', status],
    ]);
    const lastShare = rows[rows.length - 1].pv / price;
    note.innerHTML = `The final payment (coupon + face) accounts for <b>${W.pct(lastShare, 1)}</b> of the price. The YTM is a kind of average of the spot rates, pulled toward the rates of the dates where most of the value is paid (here r<sub>${T}</sub>).`;
  };

  const cpn = W.slider(c, { label: 'Coupon rate', min: 0, max: 0.12, step: 0.0025, value: 0.06, fmt: (v) => W.pct(v, 2), onChange: draw });
  const mat = W.slider(c, { label: 'Maturity T (years)', min: 1, max: 10, step: 1, value: 3, fmt: (v) => v.toFixed(0), onChange: draw });
  const r1 = W.slider(c, { label: '1-year spot rate r₁', min: 0, max: 0.09, step: 0.0025, value: 0.045, fmt: (v) => W.pct(v, 2), onChange: draw });
  const r10 = W.slider(c, { label: '10-year spot rate r₁₀', min: 0, max: 0.09, step: 0.0025, value: 0.0525, fmt: (v) => W.pct(v, 2), onChange: draw });
  draw();
});
