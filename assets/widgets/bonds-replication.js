// Coupon bond = bundle of zero-coupon bonds. Price each cash flow with its own spot rate,
// show the replicating table and compare the YTM with the spot curve.
// Two curve modes: a smooth curve set by r1/r10 sliders, or the lecture's 09/29/26 Treasury ZCB prices (L5 s.11, s.20).
W.register('bonds-replication', (el, W) => {
  const presets = W.el('div', { style: 'display:flex;flex-wrap:wrap;gap:8px;margin-bottom:10px' });
  el.appendChild(presets);
  const c = W.controls(el);
  const out = W.readout(el);
  const chartBox = W.el('div');
  el.appendChild(chartBox);
  const tblWrap = W.el('div', { class: 'table-wrap' });
  el.appendChild(tblWrap);
  const note = W.el('p', { class: 'widget-out', style: 'font-size:0.85rem;margin:8px 0 0' });
  el.appendChild(note);

  const F = 100;
  // Lecture data: Treasury ZCB prices per $1 face on 09/29/26 (L5 s.11). Missing years: spot rate interpolated linearly.
  const LECT = { 1: 0.956, 2: 0.908, 3: 0.864, 5: 0.781, 7: 0.704, 10: 0.600 };
  const lectSpot = {};
  for (const [t, p] of Object.entries(LECT)) lectSpot[t] = Math.pow(1 / p, 1 / t) - 1;
  const knots = Object.keys(lectSpot).map(Number).sort((a, b) => a - b);
  const lectureRate = (t) => {
    if (t <= knots[0]) return lectSpot[knots[0]];
    for (let i = 1; i < knots.length; i++) {
      const a = knots[i - 1], b = knots[i];
      if (t <= b) return lectSpot[a] + (lectSpot[b] - lectSpot[a]) * (t - a) / (b - a);
    }
    return lectSpot[knots[knots.length - 1]];
  };
  let mode = 'smooth';
  const smoothRate = (t, a, b) => {
    const k = 3;
    return a + (b - a) * (1 - Math.exp(-(t - 1) / k)) / (1 - Math.exp(-9 / k));
  };
  const spot = (t) => (mode === 'lecture' ? lectureRate(t) : smoothRate(t, r1.get(), r10.get()));
  // Discount factor: in lecture mode use the quoted price itself where one exists (so the 6% bond is exactly $1,027.68 per $1,000).
  const discount = (t) => (mode === 'lecture' && LECT[t] ? LECT[t] : 1 / Math.pow(1 + spot(t), t));

  // Chart: a narrower viewBox on phones so the labels stay legible when the SVG is scaled down.
  let ch = null, g = null, narrow = null;
  const buildChart = () => {
    const isNarrow = (el.clientWidth || 640) < 520;
    if (ch && isNarrow === narrow) return false;
    narrow = isNarrow;
    chartBox.innerHTML = '';
    ch = W.chart(chartBox, {
      w: narrow ? 380 : 640, h: narrow ? 280 : 240, m: narrow ? { l: 46, r: 10, t: 14, b: 40 } : undefined,
      x: [0, 10], y: [0, 0.1], xlabel: 'Maturity t (years)', ylabel: narrow ? 'Rate' : 'Rate (per year)',
      xticks: narrow ? [0, 2, 4, 6, 8, 10] : [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10], yfmt: (v) => W.pct(v, 0),
    });
    g = ch.layer();
    return true;
  };

  const draw = () => {
    buildChart();
    const cr = cpn.get(), T = mat.get();
    const C = cr * F;
    const rows = [];
    let price = 0;
    for (let t = 1; t <= T; t++) {
      const P = discount(t);
      const r = Math.pow(1 / P, 1 / t) - 1;
      const cf = t === T ? C + F : C;
      price += cf * P;
      rows.push({ t, r, P, cf, pv: cf * P });
    }
    const cfs = [-price, ...rows.map((x) => x.cf)];
    const y = W.irr(cfs);

    // chart
    ch.clear(g);
    const curve = [];
    for (let t = 1; t <= 10.001; t += 0.1) curve.push([t, spot(t)]);
    ch.path(g, curve, 's3');
    for (const x of rows) ch.dot(g, x.t, x.r, 4.5, 'f1');
    if (isFinite(y)) {
      ch.path(g, [[0, y], [T, y]], 'muted');
      ch.text(g, 0.15, y + 0.005, 'YTM ' + W.pct(y, narrow ? 2 : 3), { 'font-size': 12 });
    }
    const r10v = spot(10), r1v = spot(1);
    ch.text(g, narrow ? 5.6 : 7.2, r10v + (r10v >= r1v ? -0.009 : 0.007), 'spot curve rₜ', {});

    // table (on narrow screens drop the "zeros held" column: it always equals the cash flow)
    const fmt = (v, d = 4) => v.toFixed(d);
    const R = 'style="text-align:right"';
    const NR = narrow ? 'style="text-align:right;padding-left:4px;padding-right:4px"' : R;
    let h = `<table${narrow ? ' style="font-size:0.78rem"' : ''}><thead><tr><th>t</th>` +
      (narrow
        ? `<th ${NR}>CF</th><th ${NR}>r<sub>t</sub></th><th ${NR}>P<sub>t</sub></th><th ${NR}>PV</th>`
        : `<th ${R}>Cash flow</th><th ${R}>Spot r<sub>t</sub></th><th ${R}>ZCB price P<sub>t</sub></th>` +
          `<th ${R}>Zeros held ($1 face)</th><th ${R}>PV = CF × P<sub>t</sub></th>`) +
      `</tr></thead><tbody>`;
    for (const x of rows) {
      h += `<tr><td>${x.t}</td><td ${NR}>${W.num(x.cf, 2)}</td><td ${NR}>${W.pct(x.r, narrow ? 2 : 3)}</td>` +
        `<td ${NR}>${fmt(x.P)}</td>` + (narrow ? '' : `<td ${R}>${W.num(x.cf, 2)}</td>`) + `<td ${NR}>${W.num(x.pv, narrow ? 2 : 3)}</td></tr>`;
    }
    h += `<tr><td colspan="${narrow ? 4 : 5}"><b>${narrow ? 'Price = cost of zeros' : 'Price of the bond = cost of the replicating zeros'}</b></td><td ${NR}><b>${W.num(price, narrow ? 2 : 3)}</b></td></tr></tbody></table>`;
    if (narrow) h += `<p style="font-size:0.78rem;margin:6px 8px">CF = cash flow = number of $1-face zeros held; r<sub>t</sub> = spot rate; P<sub>t</sub> = zero price; PV = CF × P<sub>t</sub>.</p>`;
    tblWrap.innerHTML = h;

    const status = Math.abs(price - F) < 0.005 ? 'at par' : price > F ? 'premium (above par)' : 'discount (below par)';
    out.set([
      ['Price per $100 face', '$' + W.num(price, 2)],
      ['Yield to maturity', isFinite(y) ? W.pct(y, 3) : '–'],
      [`Spot rates r₁ … r${T <= 9 ? String.fromCharCode(0x2080 + T) : '₁₀'}`, W.pct(rows[0].r, 2) + ' … ' + W.pct(rows[rows.length - 1].r, 2)],
      ['Bond trades at', status],
    ]);
    const lastShare = rows[rows.length - 1].pv / price;
    let txt = `The final payment (coupon + face) accounts for <b>${W.pct(lastShare, 1)}</b> of the price. The YTM is a kind of average of the spot rates, pulled toward the rates of the dates where most of the value is paid (here r<sub>${T}</sub>).`;
    if (mode === 'lecture') {
      txt = `<b>Lecture curve (09/29/26 Treasury zero prices, L5 s.11).</b> Years without a quoted price use an interpolated spot rate. ` +
        (T === 3 && Math.abs(cr - 0.06) < 1e-9 ? `For $1,000 face, multiply by 10: <b>$${W.num(price * 10, 2)}</b>, the L5 s.20 answer. ` : '') + txt;
    }
    note.innerHTML = txt;
    r1.wrap.style.opacity = r10.wrap.style.opacity = mode === 'lecture' ? '0.55' : '1';
  };

  const cpn = W.slider(c, { label: 'Coupon rate', min: 0, max: 0.12, step: 0.0025, value: 0.06, fmt: (v) => W.pct(v, 2), onChange: draw });
  const mat = W.slider(c, { label: 'Maturity T (years)', min: 1, max: 10, step: 1, value: 3, fmt: (v) => v.toFixed(0), onChange: draw });
  // moving a curve slider switches back to the smooth curve
  const curveMove = () => { mode = 'smooth'; draw(); };
  const r1 = W.slider(c, { label: '1-year spot rate r₁', min: 0, max: 0.09, step: 0.0025, value: 0.045, fmt: (v) => W.pct(v, 2), onChange: curveMove });
  const r10 = W.slider(c, { label: '10-year spot rate r₁₀', min: 0, max: 0.09, step: 0.0025, value: 0.0525, fmt: (v) => W.pct(v, 2), onChange: curveMove });

  const sets = [
    ['Lecture curve 09/29/26 (6% bond, L5 s.20)', () => { mode = 'lecture'; cpn.set(0.06); mat.set(3); }],
    ['Smooth upward curve', () => { mode = 'smooth'; r1.set(0.045); r10.set(0.0525); }],
    ['Inverted curve', () => { mode = 'smooth'; r1.set(0.06); r10.set(0.04); }],
  ];
  for (const [name, fn] of sets) {
    const b = W.el('button', { type: 'button', class: 'btn', style: 'font-size:0.8rem;padding:4px 10px' }, name);
    b.addEventListener('click', () => { fn(); draw(); });
    presets.appendChild(b);
  }
  if (window.ResizeObserver) new ResizeObserver(() => { if (buildChart()) draw(); }).observe(el);
  draw();
});
