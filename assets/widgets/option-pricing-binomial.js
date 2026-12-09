// Interactive binomial tree (1–3 periods): replication (a, b) at every node, European/American, call/put.
W.register('option-pricing-binomial', (el, W) => {
  const d = el.dataset;
  const c = W.controls(el);
  const sel = (label, opts, value) => {
    const wrap = W.el('label');
    wrap.append(W.el('span', {}, label));
    const s = W.el('select');
    for (const [v, t] of opts) s.append(W.el('option', { value: v }, t));
    s.value = value;
    s.addEventListener('change', draw);
    wrap.append(s);
    c.appendChild(wrap);
    return s;
  };
  const nSel = sel('Periods', [['1', '1 period'], ['2', '2 periods'], ['3', '3 periods']], d.periods || '1');
  const tSel = sel('Option', [['call', 'Call'], ['put', 'Put']], d.type || 'call');
  const aSel = sel('Exercise style', [['eu', 'European'], ['am', 'American']], d.style || 'eu');
  const s0 = W.slider(c, { label: 'S₀ (stock today)', min: 10, max: 200, step: 1, value: +(d.s0 || 50), fmt: (v) => '$' + v, onChange: draw });
  const kk = W.slider(c, { label: 'K (strike)', min: 10, max: 200, step: 1, value: +(d.k || 50), fmt: (v) => '$' + v, onChange: draw });
  const uu = W.slider(c, { label: 'u (up factor)', min: 1.05, max: 2, step: 0.05, value: +(d.u || 1.5), fmt: (v) => v.toFixed(2), onChange: draw });
  const dd = W.slider(c, { label: 'd (down factor)', min: 0.3, max: 0.95, step: 0.05, value: +(d.d || 0.5), fmt: (v) => v.toFixed(2), onChange: draw });
  const rr = W.slider(c, { label: 'r (per period)', min: 0, max: 0.2, step: 0.005, value: +(d.r || 0.1), fmt: (v) => W.pct(v, 1), onChange: draw });

  const out = W.readout(el);
  const note = W.el('p', { class: 'widget-out', style: 'margin:8px 0 0;font-size:0.88rem' });
  el.appendChild(note);
  const holder = W.el('div', { style: 'overflow-x:auto' });
  el.appendChild(holder);
  const NS = 'http://www.w3.org/2000/svg';
  const f2 = (x) => (Math.abs(x) < 0.005 ? '0.00' : x.toFixed(2));

  function compute(S0, u, dn, r, K, n, type, am) {
    const pay = (S) => (type === 'call' ? Math.max(S - K, 0) : Math.max(K - S, 0));
    const levels = [];
    let V = [];
    for (let j = 0; j <= n; j++) {
      const S = S0 * u ** (n - j) * dn ** j;
      V.push(pay(S));
    }
    levels[n] = V.map((v, j) => ({ S: S0 * u ** (n - j) * dn ** j, V: v }));
    for (let t = n - 1; t >= 0; t--) {
      const nv = [];
      for (let j = 0; j <= t; j++) {
        const S = S0 * u ** (t - j) * dn ** j;
        const Su = S * u, Sd = S * dn;
        const a = (V[j] - V[j + 1]) / (Su - Sd);
        const b = (V[j] - a * Su) / (1 + r);
        const cont = a * S + b;
        const ex = pay(S);
        const early = am && ex > cont + 1e-9;
        nv.push({ S, a, b, cont, ex, early, V: early ? ex : cont });
      }
      levels[t] = nv;
      V = nv.map((x) => x.V);
    }
    return levels;
  }

  function draw() {
    const n = +nSel.value, type = tSel.value, am = aSel.value === 'am';
    const S0 = s0.get(), K = kk.get(), u = uu.get(), dn = dd.get(), r = rr.get();
    const lv = compute(S0, u, dn, r, K, n, type, am);
    const root = lv[0][0];
    const nm = type === 'call' ? 'C' : 'P';
    out.set([
      [`${nm}₀ (${am ? 'American' : 'European'})`, W.money(root.V, 2)],
      ['Δ = a at t = 0', root.early ? '— (exercise now)' : f2(root.a)],
      ['b at t = 0', root.early ? '— (exercise now)' : (root.b < 0 ? 'borrow ' : 'lend ') + W.money(Math.abs(root.b), 2)],
      ['No-arbitrage: d < 1 + r < u', `${dn.toFixed(2)} < ${(1 + r).toFixed(3)} < ${u.toFixed(2)} ${dn < 1 + r && 1 + r < u ? '✓' : '✗'}`],
    ]);
    const msgs = [];
    if (!(dn < 1 + r && 1 + r < u)) msgs.push('<b class="bad">Arbitrage in the model:</b> the risk-free return 1 + r must lie strictly between d and u. Prices below are meaningless.');
    const earlyNodes = [];
    lv.forEach((L, t) => L.forEach((x, j) => { if (x.early) earlyNodes.push(`t=${t}, S=${W.num(x.S, 2)}`); }));
    if (am) msgs.push(earlyNodes.length ? `Early exercise is optimal at: ${earlyNodes.join('; ')} (red nodes: exercise value beats the replicating-portfolio value; the node shows the exercise value and, for comparison, the value if held).` : 'No node where early exercise beats holding on: American value = European value.');
    msgs.push(`Each node shows the stock price S, the option value, and (before maturity) the replicating portfolio: a shares and b dollars of bonds (b < 0 = borrow). Recombining tree: an up-then-down move gives the same price as down-then-up.`);
    note.innerHTML = msgs.join('<br>');

    // ---- SVG tree
    const BW = 142, BH = 74, TB = 42, W0 = 680;
    const colX = (t) => 14 + (n === 0 ? 0 : (t * (W0 - 28 - BW)) / n);
    const gapY = n === 1 ? 120 : n === 2 ? 100 : 86;
    const H = n * gapY + BH + 30;
    const rowY = (t, j) => 14 + (H - 30 - BH) / 2 + (j - t / 2) * gapY;
    const svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('viewBox', `0 0 ${W0} ${H}`);
    svg.style.width = '100%';
    svg.style.minWidth = '560px';
    const add = (tag, attrs, text) => { const e = document.createElementNS(NS, tag); for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v); if (text !== undefined) e.textContent = text; svg.appendChild(e); return e; };
    // edges
    for (let t = 0; t < n; t++) for (let j = 0; j <= t; j++) {
      const x1 = colX(t) + BW, y1 = rowY(t, j) + BH / 2;
      for (const jj of [j, j + 1]) {
        const tBH = t + 1 === n ? TB : BH;
        add('line', { x1, y1, x2: colX(t + 1), y2: rowY(t + 1, jj) + tBH / 2, class: 'axis' });
      }
    }
    // nodes
    lv.forEach((L, t) => L.forEach((x, j) => {
      const terminal = t === n;
      const h = terminal ? TB : BH;
      const X = colX(t), Y = rowY(t, j);
      add('rect', { x: X, y: Y, width: BW, height: h, rx: 6, style: `fill:var(--surface-2);stroke:${x.early ? 'var(--red)' : 'var(--rule-strong)'};stroke-width:${x.early ? 2 : 1}` });
      add('text', { x: X + 8, y: Y + 17, style: 'font-size:13px' }, `S = ${W.num(x.S, 2)}`);
      add('text', { x: X + 8, y: Y + 34, style: `font-size:13px;font-weight:700;fill:${x.early ? 'var(--red)' : 'var(--accent-ink, var(--ink))'}` }, `${nm} = ${f2(x.V)}${x.early ? ' (exercise)' : ''}`);
      if (!terminal && x.early) {
        // exercised: the option is gone, so no replicating portfolio is held here
        add('text', { x: X + 8, y: Y + 51, style: 'font-size:12.5px' }, `if held: ${f2(x.cont)}`);
        add('text', { x: X + 8, y: Y + 67, style: 'font-size:12.5px' }, '(no a, b: exercised)');
      } else if (!terminal) {
        add('text', { x: X + 8, y: Y + 51, style: 'font-size:12.5px' }, `a = ${x.a.toFixed(4)}`);
        add('text', { x: X + 8, y: Y + 67, style: 'font-size:12.5px' }, `b = ${f2(x.b)}`);
      }
    }));
    for (let t = 0; t <= n; t++) add('text', { x: colX(t) + BW / 2, y: H - 6, 'text-anchor': 'middle', style: 'font-size:12px' }, `t = ${t}`);
    holder.innerHTML = '';
    holder.appendChild(svg);
  }
  draw();
});
