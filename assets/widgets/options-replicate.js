// "Replicate this payoff" trainer (chapter 14: options).
// Shows a target payoff diagram at expiry; the student picks positions at each strike until the payoffs match.
// <div data-widget="options-replicate" data-title="..."></div>   optional data-targets="straddle,butterfly,..."
W.register('options-replicate', (el, W) => {
  // legs: [type, qty(+buy/-sell), strikeIndex]  (stock: idx ignored; bond: face = strike[idx])
  const T = {
    'long-call': { name: 'Long call', ks: [50], legs: [['call', 1, 0]] },
    'short-put': { name: 'Short (written) put', ks: [50], legs: [['put', -1, 0]] },
    'protective-put': { name: 'Protective put: asset + put (floor)', ks: [50], legs: [['stock', 1], ['put', 1, 0]] },
    'cap': { name: 'Cap: short asset exposure + call', ks: [50], legs: [['stock', -1], ['call', 1, 0]] },
    'collar': { name: 'Collar: asset + put at K₁ − call at K₂', ks: [40, 60], legs: [['stock', 1], ['put', 1, 0], ['call', -1, 1]] },
    'bull-spread': { name: 'Bull spread: call K₁ − call K₂', ks: [40, 60], legs: [['call', 1, 0], ['call', -1, 1]] },
    'mirror-bull': { name: 'Short bull spread (mirror image): − call K₁ + call K₂', ks: [40, 60], legs: [['call', -1, 0], ['call', 1, 1]] },
    'long-straddle': { name: 'Long straddle: call + put at the same K', ks: [50], legs: [['call', 1, 0], ['put', 1, 0]] },
    'short-straddle': { name: 'Short straddle (Leeson): − call − put at the same K', ks: [50], legs: [['call', -1, 0], ['put', -1, 0]] },
    'long-strangle': { name: 'Long put K₁ + long call K₂ (two-strike volatility bet)', ks: [40, 60], legs: [['put', 1, 0], ['call', 1, 1]] },
    'butterfly': { name: 'Long butterfly: call K₁ − 2 calls K₂ + call K₃', ks: [30, 50, 70], legs: [['call', 1, 0], ['call', -2, 1], ['call', 1, 2]] },
    'short-butterfly': { name: 'Short butterfly: − call K₁ + 2 calls K₂ − call K₃', ks: [30, 50, 70], legs: [['call', -1, 0], ['call', 2, 1], ['call', -1, 2]] },
    'risky-debt': { name: 'Risky debt: safe bond (face K) − put at K', ks: [50], legs: [['bond', 1, 0], ['put', -1, 0]] },
  };
  const keys = (el.dataset.targets || Object.keys(T).join(',')).split(',').map((s) => s.trim()).filter((k) => T[k]);
  let cur = null, pick = null, idx = -1, solved = 0, tries = 0;
  const X = [0, 100];

  const ctr = W.el('div', { style: 'display:flex;gap:8px;flex-wrap:wrap;margin-bottom:10px' });
  const bNew = W.el('button', { type: 'button', class: 'btn btn-small btn-primary' }, 'New diagram');
  const bCheck = W.el('button', { type: 'button', class: 'btn btn-small' }, 'Check my positions');
  const bShow = W.el('button', { type: 'button', class: 'btn btn-small btn-ghost' }, 'Reveal a solution');
  ctr.append(bNew, bCheck, bShow);
  el.appendChild(ctr);
  const chartHost = W.el('div');
  el.appendChild(chartHost);
  const form = W.el('div', { class: 'widget-controls', style: 'margin-top:10px' });
  el.appendChild(form);
  const fb = W.el('div', { class: 'feedback', style: 'margin-top:8px;padding:8px 12px;border-radius:8px;font-size:0.9rem;display:none' });
  el.appendChild(fb);
  const score = W.el('p', { style: 'font-size:0.8rem;margin:6px 0 0;color:var(--muted)' });
  el.appendChild(score);

  const val = (legs, ks, S) => legs.reduce((a, [t, q, i]) => {
    if (t === 'call') return a + q * Math.max(S - ks[i], 0);
    if (t === 'put') return a + q * Math.max(ks[i] - S, 0);
    if (t === 'stock') return a + q * S;
    return a + q * ks[i];
  }, 0);
  const userLegs = () => {
    const L = [];
    pick.calls.forEach((s, i) => +s.value && L.push(['call', +s.value, i]));
    pick.puts.forEach((s, i) => +s.value && L.push(['put', +s.value, i]));
    if (+pick.stock.value) L.push(['stock', +pick.stock.value]);
    if (pick.bond.value !== '') { const [q, i] = pick.bond.value.split(':').map(Number); L.push(['bond', q, i]); }
    return L;
  };
  const sel = (label, opts) => {
    const l = W.el('label', {}, `<span>${label}</span>`);
    const s = W.el('select');
    for (const [v, t] of opts) s.appendChild(W.el('option', { value: v }, t));
    s.value = '0';
    if (![...s.options].some((o) => o.value === '0')) s.value = s.options[0].value;
    s.onchange = draw;
    l.appendChild(s);
    form.appendChild(l);
    return s;
  };
  const qty = [['-2', 'sell 2'], ['-1', 'sell 1'], ['0', '—'], ['1', 'buy 1'], ['2', 'buy 2']];
  const sub = ['₁', '₂', '₃'];

  function next() {
    let k;
    do { k = keys[Math.floor(Math.random() * keys.length)]; } while (keys.length > 1 && keys.indexOf(k) === idx);
    idx = keys.indexOf(k);
    cur = T[k];
    tries = 0;
    form.innerHTML = '';
    const nm = (i) => (cur.ks.length > 1 ? `K${sub[i]} = ${cur.ks[i]}` : `K = ${cur.ks[i]}`);
    pick = { calls: [], puts: [] };
    cur.ks.forEach((K, i) => { pick.calls.push(sel(`Calls at ${nm(i)}`, qty)); pick.puts.push(sel(`Puts at ${nm(i)}`, qty)); });
    pick.stock = sel('Underlying asset', [['-1', 'short 1 (or natural short)'], ['0', '—'], ['1', 'hold 1']]);
    const bo = [['', '—']];
    cur.ks.forEach((K, i) => bo.push([`1:${i}`, `buy bond, face ${K}`]));
    pick.bond = sel('Zero-coupon bond', bo);
    pick.bond.value = '';
    fb.style.display = 'none';
    draw();
  }
  function draw() {
    chartHost.innerHTML = '';
    const xs = [X[0], ...cur.ks, X[1]];
    const tv = xs.map((x) => val(cur.legs, cur.ks, x));
    const uL = userLegs();
    const uv = xs.map((x) => val(uL, cur.ks, x));
    let lo = Math.min(0, ...tv, ...uv), hi = Math.max(0, ...tv, ...uv);
    lo = Math.floor(lo / 10 - 0.5) * 10; hi = Math.ceil(hi / 10 + 0.5) * 10;
    const st = hi - lo > 120 ? 40 : hi - lo > 60 ? 20 : 10;
    const yt = []; for (let v = Math.ceil(lo / st) * st; v <= hi; v += st) yt.push(v);
    const ch = W.chart(chartHost, { x: X, y: [lo, hi], h: 280, xticks: [0, ...cur.ks, 100], yticks: yt, xlabel: 'Price of the underlying at expiry', ylabel: 'Payoff at expiry' });
    const g = ch.layer();
    for (const K of cur.ks) ch.add('line', { parent: g, x1: ch.sx(K), x2: ch.sx(K), y1: ch.sy(lo), y2: ch.sy(hi), class: 'grid', 'stroke-dasharray': '3 3' });
    const tp = ch.path(g, xs.map((x, i) => [x, tv[i]]), 's2');
    tp.setAttribute('stroke-width', '7'); tp.setAttribute('opacity', '0.45');
    if (uL.length) ch.path(g, xs.map((x, i) => [x, uv[i]]), 's1');
    const lg = ch.layer();
    const a = ch.add('line', { parent: lg, x1: 70, x2: 92, y1: 24, y2: 24, class: 's2', 'stroke-width': 7, opacity: 0.45 });
    ch.add('text', { parent: lg, x: 97, y: 28 }, 'target payoff');
    ch.add('line', { parent: lg, x1: 70, x2: 92, y1: 40, y2: 40, class: 's1' });
    ch.add('text', { parent: lg, x: 97, y: 44 }, 'your positions');
    score.textContent = `Solved this session: ${solved}. Tip: read the target from left to right — the slope change at each strike tells you how many options to buy (+) or sell (−) there.`;
  }
  const same = () => {
    const uL = userLegs();
    for (let S = 0; S <= 100; S += 0.5) if (Math.abs(val(uL, cur.ks, S) - val(cur.legs, cur.ks, S)) > 1e-9) return false;
    return true;
  };
  bCheck.onclick = () => {
    tries++;
    fb.style.display = '';
    if (same()) {
      solved++;
      fb.className = 'feedback ok';
      fb.innerHTML = `Match! This is a <b>${cur.name}</b>. (Other combinations can give the same payoff — e.g. puts instead of calls plus the asset and a bond — and are equally correct.)`;
    } else {
      fb.className = 'feedback bad';
      const uL = userLegs();
      const sl = (S) => val(uL, cur.ks, S + 0.5) - val(uL, cur.ks, S);
      const tsl = (S) => val(cur.legs, cur.ks, S + 0.5) - val(cur.legs, cur.ks, S);
      let hint = 'Compare the slopes segment by segment.';
      if (Math.abs(sl(1) - tsl(1)) > 1e-9) hint = 'Start on the far left: your slope below the lowest strike is wrong. Only puts (and the asset) have slope there.';
      else if (Math.abs(val(uL, cur.ks, 0) - val(cur.legs, cur.ks, 0)) > 1e-9) hint = 'The slopes on the left agree but the level does not: check puts/bonds — the payoff at S = 0 must match.';
      fb.innerHTML = `Not yet (attempt ${tries}). ${hint}`;
    }
    draw();
  };
  bShow.onclick = () => {
    fb.style.display = '';
    fb.className = 'feedback';
    const d = cur.legs.map(([t, q, i]) => {
      const K = cur.ks[i];
      if (t === 'stock') return q > 0 ? 'hold the asset' : 'short the asset';
      if (t === 'bond') return `buy a zero-coupon bond with face ${K}`;
      return `${q > 0 ? 'buy' : 'sell'} ${Math.abs(q)} ${t}${Math.abs(q) > 1 ? 's' : ''} at ${K}`;
    });
    fb.innerHTML = `<b>${cur.name}</b>: ${d.join(' + ')}.`;
  };
  bNew.onclick = next;
  next();
});
