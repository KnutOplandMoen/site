// Duration calculator: the PV of each cash flow as a bar; duration is the balance point (fulcrum)
// of the bars. Below: the full duration table (t, CF, PV, weight, t × PV).
W.register('bond-risk-duration-table', (el, W) => {
  const c = W.controls(el);
  const box = W.el('div');
  el.appendChild(box);
  const out = W.readout(el);
  const tbl = W.el('div', { class: 'table-wrap', style: 'max-height:520px;overflow:auto;margin-top:12px' });
  el.appendChild(tbl);

  const draw = () => {
    const cr = cpn.get(), T = mat.get(), y = ytm.get();
    const rows = [];
    let P = 0, S = 0;
    for (let t = 1; t <= T; t++) {
      const cf = 100 * cr + (t === T ? 100 : 0);
      const pv = cf / Math.pow(1 + y, t);
      P += pv;
      S += t * pv;
      rows.push({ t, cf, pv });
    }
    const D = S / P, MD = D / (1 + y);
    const ymax = Math.max(10, Math.ceil(Math.max(...rows.map((r) => r.pv)) / 10) * 10);
    box.innerHTML = '';
    const ch = W.chart(box, {
      x: [0, T + 1], y: [0, ymax], xlabel: 'Year t', ylabel: 'PV of cash flow ($)', h: 280,
      xticks: [], yfmt: (v) => v.toFixed(0), m: { b: 60 },
    });
    const g = ch.layer();
    const bw = Math.max(4, Math.min(34, ((ch.w - ch.m.l - ch.m.r) / (T + 1)) * 0.6));
    for (const r of rows) {
      const x = ch.sx(r.t), y0 = ch.sy(0), y1 = ch.sy(r.pv);
      ch.add('rect', { parent: g, x: x - bw / 2, y: y1, width: bw, height: Math.max(0.5, y0 - y1), class: r.t === T ? 'f2' : 'f1', 'fill-opacity': 0.8 });
    }
    const step = T <= 12 ? 1 : T <= 24 ? 2 : 5;
    for (let t = step; t <= T; t += step) ch.add('text', { parent: g, x: ch.sx(t), y: ch.sy(0) + 30, 'text-anchor': 'middle' }, String(t));
    // fulcrum at D
    const fx = ch.sx(D), fy = ch.sy(0);
    ch.add('path', { parent: g, d: `M${fx} ${fy} L${fx - 9} ${fy + 14} L${fx + 9} ${fy + 14} Z`, class: 'f4' });
    const right = fx > ch.w - 190;
    ch.add('text', { parent: g, x: right ? fx - 6 : fx + 6, y: ch.sy(ymax) + 12, 'text-anchor': right ? 'end' : 'start', style: 'font-weight:700' }, 'balance point D = ' + D.toFixed(2) + ' yrs');
    ch.add('line', { parent: g, x1: fx, x2: fx, y1: ch.sy(0), y2: ch.sy(ymax), class: 'muted' });

    out.set([
      ['Price (face $100)', W.num(P, 2)],
      ['Duration D', W.num(D, 3) + ' yrs'],
      ['Maturity', T + ' yrs'],
      ['Modified duration', W.num(MD, 3)],
      ['%ΔP for +1% yield', W.pct(-MD * 0.01, 2)],
    ]);
    const body = rows
      .map((r) => `<tr><td>${r.t}</td><td>${r.cf.toFixed(2)}</td><td>${r.pv.toFixed(4)}</td><td>${((100 * r.pv) / P).toFixed(2)}%</td><td>${(r.t * r.pv).toFixed(4)}</td></tr>`)
      .join('');
    tbl.innerHTML =
      `<table><thead><tr><th>t</th><th>CF<sub>t</sub></th><th>PV(CF<sub>t</sub>) = CF/(1+y)<sup>t</sup></th><th>Weight PV/P</th><th>t × PV</th></tr></thead>` +
      `<tbody>${body}</tbody><tfoot><tr><th>Sum</th><th></th><th>${P.toFixed(4)} = P</th><th>100%</th><th>${S.toFixed(4)}</th></tr>` +
      `<tr><th colspan="5" style="text-align:left">D = ${S.toFixed(2)} / ${P.toFixed(2)} = ${D.toFixed(3)} years; MD = D / (1 + y) = ${D.toFixed(3)} / ${(1 + y).toFixed(3)} = ${MD.toFixed(3)}</th></tr></tfoot></table>`;
  };

  // Defaults deliberately differ from the lecture example (3.5%, 8 years, 3%) that follows the widget in the lesson,
  // so students compute that table by hand before checking it here.
  const cpn = W.slider(c, { label: 'Coupon rate', min: 0, max: 0.12, step: 0.005, value: 0.06, fmt: (v) => W.pct(v, 1), onChange: draw });
  const mat = W.slider(c, { label: 'Maturity (years)', min: 1, max: 20, step: 1, value: 5, fmt: (v) => v.toFixed(0), onChange: draw });
  const ytm = W.slider(c, { label: 'Yield to maturity', min: 0.005, max: 0.12, step: 0.005, value: 0.04, fmt: (v) => W.pct(v, 1), onChange: draw });
  draw();
});
