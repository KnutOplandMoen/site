// Fixed-rate mortgage: payment, amortization (interest vs principal), remaining balance,
// and the value of refinancing the remaining balance at a new rate over the remaining term.
W.register('npv-mortgage', (el, W) => {
  const c = W.controls(el);
  const h1 = W.el('div'), h2 = W.el('div');
  el.append(h1, h2);
  const out = W.readout(el);
  const pmt = (L, r, n) => (r === 0 ? L / n : (L * r) / (1 - Math.pow(1 + r, -n)));
  const kfmt = (v) => (Math.abs(v) >= 1000 ? '$' + (v / 1000).toFixed(Math.abs(v) < 10000 ? 1 : 0) + 'k' : '$' + Math.round(v));
  const draw = () => {
    const L = loan.get(), apr = rate.get(), N = years.get() * 12, k = Math.min(refi.get() * 12, N - 12), apr2 = rate2.get(), cost = fee.get();
    const r = apr / 12, A = pmt(L, r, N);
    let b = L, totI = 0;
    const bal = [[0, L]], ints = [], prins = [];
    for (let m = 1; m <= N; m++) { const i = b * r, p = A - i; b = Math.max(0, b - p); totI += i; bal.push([m, b]); ints.push([m, i]); prins.push([m, p]); }
    // refinancing at month k (k = 0 means no refinancing)
    let A2 = null, Bk = null, bal2 = null, pvSave = null;
    if (k > 0) {
      Bk = bal[k][1];
      const r2 = apr2 / 12, n2 = N - k;
      A2 = pmt(Bk, r2, n2);
      let bb = Bk; bal2 = [[k, Bk]];
      for (let m = k + 1; m <= N; m++) { bb = Math.max(0, bb - (A2 - bb * r2)); bal2.push([m, bb]); }
      const save = A - A2;
      pvSave = (r2 === 0 ? save * n2 : (save / r2) * (1 - Math.pow(1 + r2, -n2))) - cost;
    }
    h1.innerHTML = '';
    h2.innerHTML = '';
    const xt = []; for (let y = 0; y <= N / 12; y += 5) xt.push(y * 12);
    const ch = W.chart(h1, { x: [0, N], y: [0, L], h: 240, xlabel: 'Month', ylabel: 'Remaining balance', xticks: xt, yfmt: kfmt, m: { l: 62 } });
    const g = ch.layer();
    ch.path(g, bal, 's1');
    if (bal2) {
      const p2 = ch.path(g, bal2, 's3');
      p2.setAttribute('stroke-dasharray', '6 4');
      ch.add('line', { parent: g, x1: ch.sx(k), x2: ch.sx(k), y1: ch.sy(0), y2: ch.sy(L), class: 'muted' });
      ch.text(g, k, L * 0.95, ' refinance', {});
    }
    const raw = A * 1.05;
    const mag = Math.pow(10, Math.floor(Math.log10(raw / 4)));
    const ystep = [1, 2, 2.5, 5, 10].map((s) => s * mag).find((s) => raw / s <= 5);
    const ymax = Math.ceil(raw / ystep) * ystep;
    const yt = [];
    for (let v = 0; v <= ymax + 1e-9; v += ystep) yt.push(v);
    const ch2 = W.chart(h2, { x: [0, N], y: [0, ymax], h: 200, xlabel: 'Month', ylabel: 'Split of each payment', xticks: xt, yticks: yt, yfmt: kfmt, m: { l: 62 } });
    const g2 = ch2.layer();
    ch2.path(g2, ints, 's4');
    ch2.path(g2, prins, 's2');
    ch2.text(g2, N * 0.03, ints[0][1] + ymax * 0.05, 'interest', {});
    ch2.text(g2, N * 0.75, prins[Math.floor(N * 0.75)][1] - ymax * 0.12, 'principal', {});
    const items = [
      ['Monthly payment', W.money(A, 2)],
      ['Total interest over the loan', W.money(totI, 0)],
      ['Balance after 10 years', N > 120 ? W.money(bal[120][1], 0) : '—'],
    ];
    if (k > 0) items.push(
      [`Balance at refinancing (month ${k})`, W.money(Bk, 0)],
      ['New payment, same end date', W.money(A2, 2)],
      ['Monthly saving', W.money(A - A2, 2)],
      ['PV of savings at new rate − cost', W.money(pvSave, 0)],
    );
    out.set(items);
  };
  const loan = W.slider(c, { label: 'Loan amount', min: 50000, max: 1000000, step: 10000, value: 400000, fmt: (v) => W.money(v), onChange: draw });
  const rate = W.slider(c, { label: 'APR (monthly compounding)', min: 0.01, max: 0.1, step: 0.00001, value: 0.04129, fmt: (v) => W.pct(v, 3), onChange: draw });
  const years = W.slider(c, { label: 'Term (years)', min: 10, max: 30, step: 5, value: 30, fmt: (v) => v + ' yrs', onChange: draw });
  const refi = W.slider(c, { label: 'Refinance after (years; 0 = never)', min: 0, max: 25, step: 1, value: 0, fmt: (v) => (v ? v + ' yrs' : 'never'), onChange: draw });
  const rate2 = W.slider(c, { label: 'New APR if refinancing', min: 0.01, max: 0.1, step: 0.00025, value: 0.03, fmt: (v) => W.pct(v, 3), onChange: draw });
  const fee = W.slider(c, { label: 'Refinancing cost', min: 0, max: 20000, step: 500, value: 4000, fmt: (v) => W.money(v), onChange: draw });
  draw();
});
