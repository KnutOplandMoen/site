// Interactive payoff-diagram builder (chapter 14: options).
// <div data-widget="options-payoff-builder" data-preset="bull-spread" data-title="..."></div>
// Optional: data-presets="long-call,long-put,..." (restricts the preset menu), data-lock="1" (hide leg editor).
W.register('options-payoff-builder', (el, W) => {
  const PRESETS = {
    'long-call': { name: 'Long call (Apple, L17)', x: [0, 200], legs: [['buy', 1, 'call', 100, 10]] },
    'short-call': { name: 'Short (written) call', x: [0, 200], legs: [['sell', 1, 'call', 100, 10]] },
    'long-put': { name: 'Long put', x: [0, 200], legs: [['buy', 1, 'put', 100, 10]] },
    'short-put': { name: 'Short (written) put', x: [0, 200], legs: [['sell', 1, 'put', 100, 10]] },
    'protective-put': { name: 'Protective put (floor)', x: [0, 200], legs: [['buy', 1, 'stock', 0, 0], ['buy', 1, 'put', 100, 10]] },
    'cap': { name: 'Cap: short exposure + call', x: [0, 200], legs: [['sell', 1, 'stock', 0, 0], ['buy', 1, 'call', 100, 10]] },
    'collar': { name: 'Collar 50 / 60', x: [20, 80], legs: [['buy', 1, 'stock', 0, 0], ['buy', 1, 'put', 50, 10], ['sell', 1, 'call', 60, 5]] },
    'bull-spread': { name: 'Bull spread 50 / 60', x: [30, 80], legs: [['buy', 1, 'call', 50, 10], ['sell', 1, 'call', 60, 3]] },
    'long-straddle': { name: 'Long straddle', x: [0, 200], legs: [['buy', 1, 'call', 100, 10], ['buy', 1, 'put', 100, 10]] },
    'short-straddle': { name: 'Short straddle (Leeson)', x: [0, 200], legs: [['sell', 1, 'call', 100, 10], ['sell', 1, 'put', 100, 10]] },
    'long-strangle': { name: 'Long put 90 + long call 110 (beyond the course: strangle)', x: [40, 160], legs: [['buy', 1, 'put', 90, 5.5], ['buy', 1, 'call', 110, 6.5]] },
    'butterfly': { name: 'Call butterfly (LQ 9.2)', x: [0, 60], legs: [['buy', 1, 'call', 20, 5], ['sell', 2, 'call', 30, 2], ['buy', 1, 'call', 40, 1]] },
    'risky-debt': { name: 'Risky debt = bond − put', x: [0, 200], legs: [['buy', 1, 'bond', 100, 0], ['sell', 1, 'put', 100, 0]] },
    'empty': { name: 'Start from scratch', x: [0, 200], legs: [] },
  };
  const allow = (el.dataset.presets || Object.keys(PRESETS).join(',')).split(',').map((s) => s.trim()).filter((k) => PRESETS[k]);
  let preset = PRESETS[el.dataset.preset] ? el.dataset.preset : allow[0];
  let legs = [];
  let xr = [0, 200];

  // ---------- layout
  const top = W.el('div', { class: 'widget-controls' });
  el.appendChild(top);
  const pl = W.el('label', {}, '<span>Strategy preset</span>');
  const psel = W.el('select');
  for (const k of allow) psel.appendChild(W.el('option', { value: k }, PRESETS[k].name));
  pl.appendChild(psel);
  top.appendChild(pl);
  const togWrap = W.el('label', {}, '<span>Show</span>');
  const togs = W.el('div', { style: 'display:flex;gap:6px;flex-wrap:wrap' });
  const mk = (t, on) => { const b = W.el('button', { type: 'button', class: 'chip' + (on ? ' is-on' : '') }, t); b.onclick = () => { b.classList.toggle('is-on'); draw(); }; togs.appendChild(b); return b; };
  const tPay = mk('payoff', true), tProf = mk('profit', true), tLegs = mk('each leg', false);
  togWrap.appendChild(togs);
  top.appendChild(togWrap);

  const table = W.el('div', { style: 'display:grid;gap:6px;margin:4px 0 10px' });
  el.appendChild(table);
  const addBtn = W.el('button', { type: 'button', class: 'btn btn-small' }, '+ Add position');
  const addWrap = W.el('div', { style: 'margin-bottom:10px' });
  addWrap.appendChild(addBtn);
  el.appendChild(addWrap);
  if (el.dataset.lock) { table.style.display = 'none'; addWrap.style.display = 'none'; }

  const chartHost = W.el('div');
  el.appendChild(chartHost);
  const sc = W.el('div', { class: 'widget-controls', style: 'margin-top:8px' });
  el.appendChild(sc);
  let sT;
  const out = W.readout(el);
  const note = W.el('p', { style: 'font-size:0.8rem;margin:8px 0 0;color:var(--muted)' },
    'Profit (net payoff) = payoff at expiry − prices of positions bought + prices of positions sold (time value of the premium ignored, as in the lecture). ' +
    'A stock or bond with price 0 is a position you already hold (natural exposure), as on the hedging slides.');
  el.appendChild(note);

  // ---------- model
  const sign = (l) => (l.dir === 'buy' ? 1 : -1) * l.q;
  const legPay = (l, S) => {
    const s = sign(l);
    if (l.type === 'call') return s * Math.max(S - l.K, 0);
    if (l.type === 'put') return s * Math.max(l.K - S, 0);
    if (l.type === 'stock') return s * S;
    return s * l.K; // bond: face value
  };
  const payoff = (S) => legs.reduce((a, l) => a + legPay(l, S), 0);
  const cost = () => legs.reduce((a, l) => a + sign(l) * l.p, 0); // >0: you pay
  const profit = (S) => payoff(S) - cost();
  const kinks = () => [...new Set(legs.filter((l) => l.type === 'call' || l.type === 'put').map((l) => l.K))].filter((k) => k > 0).sort((a, b) => a - b);
  const slopeRight = () => legs.reduce((a, l) => a + (l.type === 'call' || l.type === 'stock' ? sign(l) : 0), 0);

  function analyse(fn) {
    const ks = kinks();
    const pts = [0, ...ks.filter((k) => k > 0)];
    const vals = pts.map(fn);
    const last = pts[pts.length - 1];
    const sr = slopeRight();
    const be = [];
    const flat = [];
    for (let i = 0; i < pts.length - 1; i++) {
      const a = vals[i], b = vals[i + 1];
      if (Math.abs(a) < 1e-9 && Math.abs(b) < 1e-9) { flat.push([pts[i], pts[i + 1]]); continue; }
      if (Math.abs(a) < 1e-9) { if (i === 0 || !be.includes(pts[i])) be.push(pts[i]); continue; }
      if (a * b < 0) be.push(pts[i] + (-a / (b - a)) * (pts[i + 1] - pts[i]));
    }
    const vl = vals[vals.length - 1];
    if (Math.abs(vl) < 1e-9 && pts.length > 1 && !be.includes(last)) be.push(last);
    if (sr !== 0 && Math.abs(vl) > 1e-9 && vl * sr < 0) be.push(last - vl / sr);
    if (sr === 0 && Math.abs(vl) < 1e-9) flat.push([last, Infinity]);
    let max = Math.max(...vals), min = Math.min(...vals);
    const maxS = sr > 0 ? 'unlimited' : null, minS = sr < 0 ? 'unlimited' : null;
    return { be: be.sort((a, b) => a - b), flat, max: maxS || max, min: minS || min, maxAt: pts[vals.indexOf(max)], minAt: pts[vals.indexOf(min)] };
  }

  // ---------- leg editor
  function legRow(l) {
    const row = W.el('div', { style: 'display:flex;flex-wrap:wrap;gap:6px;align-items:center' });
    const dir = W.el('select', { 'aria-label': 'buy or sell' });
    dir.innerHTML = '<option value="buy">Buy / hold</option><option value="sell">Sell / write / short</option>';
    dir.value = l.dir;
    const q = W.el('input', { type: 'number', min: 1, max: 9, step: 1, value: l.q, style: 'width:4em', 'aria-label': 'quantity' });
    const type = W.el('select', { 'aria-label': 'instrument' });
    type.innerHTML = '<option value="call">call(s)</option><option value="put">put(s)</option><option value="stock">underlying asset</option><option value="bond">zero-coupon bond</option>';
    type.value = l.type;
    const kl = W.el('span', { style: 'font-size:0.82rem' });
    const K = W.el('input', { type: 'number', min: 0, step: 1, value: l.K, style: 'width:5.5em', 'aria-label': 'strike or face' });
    const pl2 = W.el('span', { style: 'font-size:0.82rem' }, 'price $');
    const p = W.el('input', { type: 'number', min: 0, step: 0.5, value: l.p, style: 'width:5em', 'aria-label': 'price' });
    const del = W.el('button', { type: 'button', class: 'btn btn-small btn-ghost', 'aria-label': 'remove' }, '✕');
    const sync = () => {
      l.dir = dir.value; l.q = Math.max(1, Math.round(+q.value || 1)); l.type = type.value;
      l.K = Math.max(0, +K.value || 0); l.p = Math.max(0, +p.value || 0);
      kl.textContent = l.type === 'bond' ? 'face $' : l.type === 'stock' ? '' : 'strike K $';
      K.style.display = l.type === 'stock' ? 'none' : '';
      draw();
    };
    for (const i of [dir, q, type, K, p]) i.addEventListener('input', sync);
    del.onclick = () => { legs.splice(legs.indexOf(l), 1); row.remove(); draw(); };
    row.append(dir, q, type, kl, K, pl2, p, del);
    kl.textContent = l.type === 'bond' ? 'face $' : l.type === 'stock' ? '' : 'strike K $';
    K.style.display = l.type === 'stock' ? 'none' : '';
    return row;
  }
  function load(key) {
    preset = key;
    const pr = PRESETS[key];
    xr = pr.x.slice();
    legs = pr.legs.map(([dir, q, type, K, p]) => ({ dir, q, type, K, p }));
    table.innerHTML = '';
    for (const l of legs) table.appendChild(legRow(l));
    sc.innerHTML = '';
    sT = W.slider(sc, { label: 'Price at expiry S<sub>T</sub>', min: xr[0], max: xr[1], step: (xr[1] - xr[0]) / 200, value: (xr[0] + xr[1]) / 2, fmt: (v) => W.money(v, xr[1] - xr[0] < 100 ? 1 : 0), onChange: draw });
    draw();
  }
  addBtn.onclick = () => { const k = kinks(); const l = { dir: 'buy', q: 1, type: 'call', K: k.length ? k[k.length - 1] : Math.round((xr[0] + xr[1]) / 2), p: 0 }; legs.push(l); table.appendChild(legRow(l)); draw(); };
  psel.onchange = () => load(psel.value);

  // ---------- chart
  const niceStep = (span) => { const raw = span / 6; const p = 10 ** Math.floor(Math.log10(raw)); for (const m of [1, 2, 2.5, 5, 10]) if (m * p >= raw) return m * p; return 10 * p; };
  const fmtN = (v) => (Math.abs(v) >= 1000 ? W.num(v, 0) : +v.toFixed(2) + '');
  const fmtM = (v) => (typeof v === 'string' ? v : (v < 0 ? '−$' : '$') + fmtN(Math.abs(v)));
  function draw() {
    if (!sT) return;
    chartHost.innerHTML = '';
    const xs = [xr[0], ...kinks().filter((k) => k > xr[0] && k < xr[1]), xr[1]];
    const curves = [];
    if (tLegs.classList.contains('is-on')) for (const l of legs) curves.push({ f: (S) => legPay(l, S), cls: 'muted' });
    if (tPay.classList.contains('is-on')) curves.push({ f: payoff, cls: 's1' });
    if (tProf.classList.contains('is-on')) curves.push({ f: profit, cls: 's2', dash: true });
    let lo = 0, hi = 0;
    for (const c of curves) for (const x of xs) { const v = c.f(x); lo = Math.min(lo, v); hi = Math.max(hi, v); }
    if (hi - lo < 1e-9) { hi += 1; lo -= 1; }
    const st = niceStep(hi - lo);
    lo = Math.floor(lo / st - 0.3) * st; hi = Math.ceil(hi / st + 0.3) * st;
    const yt = []; for (let v = lo; v <= hi + 1e-9; v += st) yt.push(+v.toFixed(6));
    const xst = niceStep(xr[1] - xr[0]);
    const xt = []; for (let v = Math.ceil(xr[0] / xst) * xst; v <= xr[1] + 1e-9; v += xst) xt.push(+v.toFixed(6));
    const ch = W.chart(chartHost, { x: xr, y: [lo, hi], h: 300, xticks: xt, yticks: yt, xlabel: 'Price of the underlying at expiry', ylabel: 'Payoff / profit at T', yfmt: fmtN, xfmt: fmtN });
    const g = ch.layer();
    for (const k of kinks()) if (k > xr[0] && k < xr[1]) ch.add('line', { parent: g, x1: ch.sx(k), x2: ch.sx(k), y1: ch.sy(lo), y2: ch.sy(hi), class: 'grid', 'stroke-dasharray': '3 3' });
    for (const c of curves) { const p = ch.path(g, xs.map((x) => [x, c.f(x)]), c.cls); if (c.dash) p.setAttribute('stroke-dasharray', '7 5'); }
    const S = sT.get();
    ch.add('line', { parent: g, x1: ch.sx(S), x2: ch.sx(S), y1: ch.sy(lo), y2: ch.sy(hi), class: 'axis', 'stroke-dasharray': '2 3' });
    if (tPay.classList.contains('is-on')) ch.dot(g, S, payoff(S), 4.5, 'f1');
    if (tProf.classList.contains('is-on')) ch.dot(g, S, profit(S), 4.5, 'f2');
    const A = analyse(profit);
    if (tProf.classList.contains('is-on')) for (const b of A.be) if (b >= xr[0] && b <= xr[1]) ch.dot(g, b, 0, 4, 'f4');
    // legend
    const lg = ch.layer();
    let ly = 24;
    const leg = (cls, dash, t) => { const l = ch.add('line', { parent: lg, x1: 70, x2: 92, y1: ly, y2: ly, class: cls }); if (dash) l.setAttribute('stroke-dasharray', '7 5'); ch.add('text', { parent: lg, x: 97, y: ly + 4 }, t); ly += 15; };
    if (tPay.classList.contains('is-on')) leg('s1', false, 'payoff');
    if (tProf.classList.contains('is-on')) leg('s2', true, 'profit (net payoff)');
    // readout
    const c = cost();
    const mny = legs.filter((l) => l.type === 'call' || l.type === 'put').map((l) => {
      const itm = l.type === 'call' ? S > l.K : S < l.K;
      const atm = Math.abs(S - l.K) < 1e-9;
      return `${l.type} ${fmtN(l.K)}: ${atm ? 'ATM' : itm ? 'ITM' : 'OTM'}`;
    });
    const beTxt = A.flat.length ? 'profit = 0 on a range' : A.be.length ? A.be.map((b) => '$' + fmtN(+b.toFixed(2))).join(' and ') : 'none';
    out.set([
      [c >= 0 ? 'Net cost today (you pay)' : 'Net premium received', W.money(Math.abs(c), Math.abs(c) % 1 ? 2 : 0)],
      ['Payoff at S<sub>T</sub> = ' + fmtN(S), fmtM(+payoff(S).toFixed(2))],
      ['Profit at S<sub>T</sub> = ' + fmtN(S), fmtM(+profit(S).toFixed(2))],
      ['Break-even S<sub>T</sub>', beTxt],
      ['Max profit', fmtM(A.max)],
      ['Max loss', typeof A.min === 'string' ? A.min : A.min >= 0 ? 'none (profit ≥ ' + fmtM(A.min) + ')' : fmtM(-A.min)],
      ...(mny.length ? [['Moneyness at this S<sub>T</sub>', mny.join(' · ')]] : []),
    ]);
  }
  psel.value = preset;
  load(preset);
});
