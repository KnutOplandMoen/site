// Black-Scholes-Merton calculator with sensitivity chart and implied-volatility solver.
// data-preset="msft" loads the L18 s.45 Microsoft example. data-iv="1" opens with the implied-vol solver highlighted.
W.register('option-pricing-bs', (el, W) => {
  const d = el.dataset;
  const N = (x) => W.normCdf(x);
  const bs = (S, K, T, r, s) => {
    const sT = s * Math.sqrt(T);
    const x = (Math.log(S / K) + (r + 0.5 * s * s) * T) / sT;
    const x2 = x - sT;
    const df = Math.exp(-r * T);
    const C = S * N(x) - K * df * N(x2);
    return { x, x2, Nx: N(x), Nx2: N(x2), C, P: C + K * df - S, df, sT };
  };
  const msft = { S: 424.82, K: 440, T: 32 / 365, s: 0.3995, r: 0.0367 };
  const init = d.preset === 'msft' ? msft : { S: 100, K: 100, T: 1, s: 0.3, r: 0.04 };

  const c = W.controls(el);
  const draw = () => render();
  const S = W.slider(c, { label: 'S (stock price)', min: 1, max: 600, step: 0.01, value: init.S, fmt: (v) => '$' + v.toFixed(2), onChange: draw });
  const K = W.slider(c, { label: 'K (strike)', min: 1, max: 600, step: 0.01, value: init.K, fmt: (v) => '$' + v.toFixed(2), onChange: draw });
  const Td = W.slider(c, { label: 'T (days to maturity)', min: 1, max: 1095, step: 1, value: Math.round(init.T * 365), fmt: (v) => v + ' days = ' + (v / 365).toFixed(4) + ' yr', onChange: draw });
  const T = { get: () => Td.get() / 365, set: (y) => Td.set(Math.round(y * 365)) };
  const sg = W.slider(c, { label: 'σ (annual volatility)', min: 0.05, max: 1, step: 0.0005, value: init.s, fmt: (v) => W.pct(v, 2), onChange: draw });
  const rr = W.slider(c, { label: 'r (cont. comp., per year)', min: 0, max: 0.1, step: 0.0001, value: init.r, fmt: (v) => W.pct(v, 2), onChange: draw });

  const c2 = W.controls(el);
  const wrapSel = W.el('label');
  wrapSel.append(W.el('span', {}, 'Chart: option value against'));
  const sel = W.el('select');
  for (const [v, t] of [['S', 'stock price S'], ['s', 'volatility σ'], ['T', 'maturity T'], ['K', 'strike K']]) sel.append(W.el('option', { value: v }, t));
  sel.addEventListener('change', draw);
  wrapSel.append(sel);
  c2.appendChild(wrapSel);
  const wrapIv = W.el('label');
  wrapIv.append(W.el('span', {}, 'Market call price → implied σ'));
  const iv = W.el('input', { type: 'number', step: 0.01, placeholder: 'e.g. 14.00', value: d.iv || '' });
  iv.addEventListener('input', draw);
  wrapIv.append(iv);
  c2.appendChild(wrapIv);
  const wrapBtn = W.el('label');
  wrapBtn.append(W.el('span', {}, 'Presets'));
  const btns = W.el('div', { style: 'display:flex;gap:6px;flex-wrap:wrap' });
  const mk = (txt, p) => { const b = W.el('button', { type: 'button', class: 'btn', style: 'font-size:0.8rem;padding:4px 8px' }, txt); b.addEventListener('click', () => { S.set(p.S); K.set(p.K); T.set(p.T); sg.set(p.s); rr.set(p.r); render(); }); btns.append(b); };
  mk('Microsoft (L18 s.45)', msft);
  mk('At the money', { S: 100, K: 100, T: 1, s: 0.3, r: 0.04 });
  wrapBtn.append(btns);
  c2.appendChild(wrapBtn);

  const out = W.readout(el);
  const out2 = W.readout(el);
  const chartBox = W.el('div');
  el.appendChild(chartBox);
  const legend = W.el('p', { style: 'margin:4px 0 0;font-size:0.82rem' });
  el.appendChild(legend);

  function impliedVol(price, s, k, t, r) {
    const lo0 = bs(s, k, t, r, 0.0005).C, hi0 = bs(s, k, t, r, 5).C;
    if (!(price > lo0 && price < hi0)) return NaN;
    let lo = 0.0005, hi = 5;
    for (let i = 0; i < 100; i++) { const m = (lo + hi) / 2; bs(s, k, t, r, m).C < price ? (lo = m) : (hi = m); }
    return (lo + hi) / 2;
  }

  function render() {
    const s = S.get(), k = K.get(), t = T.get(), v = sg.get(), r = rr.get();
    const o = bs(s, k, t, r, v);
    out.set([
      ['x', o.x.toFixed(4)],
      ['x − σ√T', o.x2.toFixed(4)],
      ['N(x) = delta', o.Nx.toFixed(4)],
      ['N(x − σ√T)', o.Nx2.toFixed(4)],
      ['Call C', W.money(o.C, 2)],
      ['Put P (parity)', W.money(o.P, 2)],
    ]);
    const mp = parseFloat(iv.value);
    const ivv = isFinite(mp) ? impliedVol(mp, s, k, t, r) : NaN;
    out2.set([
      ['Replicating: shares', o.Nx.toFixed(4)],
      ['$ in stock S·N(x)', W.money(s * o.Nx, 2)],
      ['$ borrowed K e^(−rT) N(x−σ√T)', W.money(k * o.df * o.Nx2, 2)],
      ['Call intrinsic max(S−K,0)', W.money(Math.max(s - k, 0), 2)],
      ['Implied σ for market price', isFinite(mp) ? (isFinite(ivv) ? W.pct(ivv, 2) : 'no solution') : '—'],
    ]);

    // chart
    const mode = sel.value;
    let xr, f, xl, xfmt, cur;
    if (mode === 'S') { xr = [Math.max(0.01, k * 0.3), k * 1.7]; f = (z) => bs(z, k, t, r, v); xl = 'Stock price S'; xfmt = (z) => z.toFixed(0); cur = s; }
    else if (mode === 'K') { xr = [Math.max(0.01, s * 0.3), s * 1.7]; f = (z) => bs(s, z, t, r, v); xl = 'Strike K'; xfmt = (z) => z.toFixed(0); cur = k; }
    else if (mode === 's') { xr = [0.01, 1]; f = (z) => bs(s, k, t, r, z); xl = 'Volatility σ'; xfmt = (z) => (z * 100).toFixed(0) + '%'; cur = v; }
    else { xr = [0.005, 3]; f = (z) => bs(s, k, z, r, v); xl = 'Maturity T (years)'; xfmt = (z) => z.toFixed(1); cur = t; }
    const pts = [];
    for (let i = 0; i <= 120; i++) { const z = xr[0] + ((xr[1] - xr[0]) * i) / 120; const q = f(z); pts.push([z, q.C, q.P]); }
    const raw = Math.max(1, ...pts.map((p) => Math.max(p[1], p[2]))) * 1.05;
    const mag = Math.pow(10, Math.floor(Math.log10(raw / 5)));
    const step = [1, 2, 2.5, 5, 10].map((m) => m * mag).find((st) => raw / st <= 6);
    const ymax = Math.ceil(raw / step) * step;
    const yticks = []; for (let yv = 0; yv <= ymax + 1e-9; yv += step) yticks.push(yv);
    chartBox.innerHTML = '';
    let xticks;
    if (mode === 'S' || mode === 'K') {
      const xm = Math.pow(10, Math.floor(Math.log10((xr[1] - xr[0]) / 6)));
      const xs = [1, 2, 2.5, 5, 10].map((m) => m * xm).find((st) => (xr[1] - xr[0]) / st <= 7);
      xticks = []; for (let xv = Math.ceil(xr[0] / xs) * xs; xv <= xr[1] + 1e-9; xv += xs) xticks.push(xv);
    }
    const ch = W.chart(chartBox, { x: xr, y: [0, ymax], xlabel: xl, ylabel: 'Option value ($)', xfmt, xticks, yfmt: (z) => (step < 1 ? z.toFixed(1) : z.toFixed(0)), yticks, h: 280 });
    const g = ch.layer();
    if (mode === 'S') {
      ch.path(g, pts.map((p) => [p[0], Math.max(p[0] - k, 0)]), 'muted');
    }
    ch.path(g, pts.map((p) => [p[0], p[1]]), 's1');
    ch.path(g, pts.map((p) => [p[0], p[2]]), 's3');
    const q = f(cur);
    if (cur >= xr[0] && cur <= xr[1]) { ch.dot(g, cur, q.C, 5, 'f1'); ch.dot(g, cur, q.P, 5, 'f3'); }
    const sw = (col, dash) => `<span style="display:inline-block;width:20px;height:0;border-top:3px ${dash ? 'dashed' : 'solid'} ${col};vertical-align:middle;margin-right:4px"></span>`;
    legend.innerHTML = sw('var(--accent)') + 'European call (Black-Scholes) &nbsp; ' + sw('var(--blue)') + 'European put (via parity, continuous compounding)' + (mode === 'S' ? ' &nbsp; ' + sw('var(--muted)', 1) + 'call payoff at expiry, max(S − K, 0)' : '') + '. Dots: current inputs.';
  }
  render();
});
