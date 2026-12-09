// Capital budgeting: free-cash-flow table builder.
// CF = (1-t)EBITDA + t*Dep - CapEx - dWC (+ after-tax salvage), with straight-line depreciation,
// working capital set aside at t=0 and recovered at the end, and an after-tax salvage value S - t(S - BV).
W.register('capital-budgeting-fcf-builder', (el, W) => {
  const presets = {
    sunvale: { label: 'SunVale solar farm (Section 2.4 example)', capex: 60, depYears: 5, depTo: 0, life: 5, sale: 5, rev: 22, opex: 6, wc: 3, tax: 20, r: 10 },
    lq22: { label: 'LQ 2.2: delivery vans pilot', capex: 160, depYears: 3, depTo: 40, life: 3, sale: 40, rev: 400, opex: 350, wc: 0, tax: 21, r: 9 },
    turbo: { label: 'Turbo-Widgets (L3 s.19–25), $ thousands', capex: 2000, depYears: 10, depTo: 0, life: 15, sale: 50, rev: 360, opex: 55, wc: 250, tax: 21, r: 10 },
    machine: { label: '$1M machine (L2 s.31), $ thousands', capex: 1000, depYears: 10, depTo: 0, life: 10, sale: 0, rev: 300, opex: 100, wc: 0, tax: 20, r: 10 },
  };
  const fields = [
    ['capex', 'CapEx at t = 0', 1],
    ['depYears', 'Tax depreciation life (yrs)', 1],
    ['depTo', 'Depreciate down to (book value)', 1],
    ['life', 'Economic life (yrs, max 15)', 1],
    ['sale', 'Sale price at end of life (pre-tax)', 1],
    ['rev', 'Revenue per year', 1],
    ['opex', 'Operating costs per year (excl. dep.)', 1],
    ['wc', 'Working capital at t = 0 (recovered at end)', 1],
    ['tax', 'Tax rate τ (%)', 0.5],
    ['r', 'Discount rate r (%)', 0.25],
  ];

  const top = W.el('div', { class: 'widget-controls' });
  const selWrap = W.el('label', {}, '<span>Start from</span>');
  const sel = W.el('select');
  for (const [k, p] of Object.entries(presets)) sel.appendChild(W.el('option', { value: k }, p.label));
  selWrap.appendChild(sel);
  top.appendChild(selWrap);
  el.appendChild(top);

  const c = W.controls(el);
  const inputs = {};
  for (const [k, label, step] of fields) {
    const lab = W.el('label', {}, `<span>${label}</span>`);
    const inp = W.el('input', { type: 'number', step, value: 0 });
    inp.addEventListener('input', draw);
    lab.appendChild(inp);
    c.appendChild(lab);
    inputs[k] = inp;
  }
  const tableWrap = W.el('div', { style: 'overflow-x:auto;margin-top:6px' });
  el.appendChild(tableWrap);
  const out = W.readout(el);
  const chartBox = W.el('div');
  el.appendChild(chartBox);
  const note = W.el('p', { class: 'widget-out', style: 'font-size:0.85rem;margin:8px 0 0' });
  el.appendChild(note);

  function load(k) {
    const p = presets[k];
    for (const [f] of fields) inputs[f].value = p[f];
    draw();
  }
  sel.addEventListener('change', () => load(sel.value));

  const f1 = (x) => (Math.abs(x) < 1e-9 ? '' : (Math.round(x * 100) / 100).toLocaleString('en-US', { maximumFractionDigits: 2 }));

  function draw() {
    const v = {};
    for (const [f] of fields) v[f] = parseFloat(inputs[f].value) || 0;
    const N = Math.max(1, Math.min(15, Math.round(v.life)));
    const nd = Math.max(1, Math.round(v.depYears));
    const tau = v.tax / 100, r = v.r / 100;
    const dep = (v.capex - v.depTo) / nd;
    const rows = { rev: [], opex: [], ebitda: [], dep: [], taxes: [], at: [], shield: [], capex: [], dwc: [], salv: [], cf: [], pv: [] };
    let bvEnd = v.capex - dep * Math.min(N, nd);
    const salvAT = v.sale - tau * (v.sale - bvEnd);
    for (let t = 0; t <= N; t++) {
      const op = t >= 1;
      const R = op ? v.rev : 0, O = op ? v.opex : 0, E = R - O;
      const D = t >= 1 && t <= nd ? dep : 0;
      const capex = t === 0 ? v.capex : 0;
      const dwc = t === 0 ? v.wc : t === N ? -v.wc : 0;
      const salv = t === N ? salvAT : 0;
      const cf = (1 - tau) * E + tau * D - capex - dwc + salv;
      rows.rev.push(R); rows.opex.push(-O); rows.ebitda.push(E); rows.dep.push(D); rows.taxes.push(-tau * (E - D));
      rows.at.push((1 - tau) * E); rows.shield.push(tau * D); rows.capex.push(-capex); rows.dwc.push(-dwc); rows.salv.push(salv);
      rows.cf.push(cf); rows.pv.push(cf / Math.pow(1 + r, t));
    }
    const labels = [
      ['rev', 'Revenue'], ['opex', '− Operating costs'], ['ebitda', 'EBITDA'], ['dep', 'Depreciation (memo)'],
      ['taxes', 'Taxes paid (memo) = τ(EBITDA − Dep)'], ['at', '(1 − τ) × EBITDA'], ['shield', '+ τ × Depreciation'],
      ['capex', '− CapEx'], ['dwc', '− ΔWC'], ['salv', '+ After-tax salvage'], ['cf', 'Free cash flow'], ['pv', 'PV at r'],
    ];
    let h = '<table style="font-size:0.8rem;min-width:100%"><thead><tr><th style="text-align:left">Year</th>';
    for (let t = 0; t <= N; t++) h += `<th style="text-align:right">${t}</th>`;
    h += '</tr></thead><tbody>';
    for (const [k, lab] of labels) {
      const strong = k === 'cf' || k === 'ebitda';
      h += `<tr><td style="white-space:nowrap">${strong ? '<b>' + lab + '</b>' : lab}</td>`;
      for (let t = 0; t <= N; t++) h += `<td style="text-align:right">${strong ? '<b>' + f1(rows[k][t]) + '</b>' : f1(rows[k][t])}</td>`;
      h += '</tr>';
    }
    h += '</tbody></table>';
    tableWrap.innerHTML = h;

    const npv = rows.pv.reduce((a, b) => a + b, 0);
    const irr = W.irr(rows.cf);
    const pvFuture = npv - rows.cf[0];
    const i0 = -rows.cf[0];
    let cum = 0, pb = null;
    for (let t = 1; t <= N; t++) { cum += rows.cf[t]; if (pb === null && cum >= i0 - 1e-9) pb = t; }
    out.set([
      ['NPV', f1(npv) || '0'],
      ['IRR', isNaN(irr) ? 'n/a' : W.pct(irr, 2)],
      ['PI = PV(future CFs)/I₀', i0 > 0 ? W.num(pvFuture / i0, 3) : 'n/a'],
      ['Payback', pb === null ? 'never' : pb + ' yrs'],
      ['Decision (NPV rule)', npv > 0 ? 'Accept' : 'Reject'],
    ]);
    note.textContent = `Annual depreciation = (${f1(v.capex) || 0} − ${f1(v.depTo) || 0}) / ${nd} = ${f1(dep) || 0}. Book value at end of year ${N}: ${f1(bvEnd) || 0}. After-tax salvage = S − τ(S − BV) = ${f1(salvAT) || 0}.`;

    chartBox.innerHTML = '';
    const lo = Math.min(0, ...rows.cf), hi = Math.max(0, ...rows.cf);
    const raw = (hi - lo) / 5 || 1, mag = Math.pow(10, Math.floor(Math.log10(raw)));
    const ys = [1, 2, 2.5, 5, 10].map((k) => k * mag).find((s) => s >= raw);
    const y0 = Math.floor(lo / ys) * ys, y1 = Math.ceil(hi / ys) * ys;
    const yt = []; for (let y = y0; y <= y1 + ys / 2; y += ys) yt.push(y);
    const step = N <= 10 ? 1 : 3;
    const xt = []; for (let t = 0; t <= N; t += step) xt.push(t);
    const ch = W.chart(chartBox, { h: 220, x: [-0.6, N + 0.6], y: [y0, y1], yticks: yt, xticks: xt, xlabel: 'Year', ylabel: 'Free cash flow', yfmt: (y) => Math.round(y).toLocaleString('en-US') });
    const g = ch.layer();
    const bw = Math.max(4, ((ch.w - ch.m.l - ch.m.r) / (N + 1.2)) * 0.6);
    rows.cf.forEach((cf, t) => {
      const y0 = ch.sy(0), y1 = ch.sy(cf);
      ch.add('rect', { parent: g, x: ch.sx(t) - bw / 2, y: Math.min(y0, y1), width: bw, height: Math.max(1, Math.abs(y1 - y0)), class: cf >= 0 ? 'f1' : 'f4' });
    });
  }
  load('sunvale');
});
