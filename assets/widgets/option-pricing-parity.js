// Put-call parity arbitrage checker: C + K/(1+r)^T  vs  P + S
W.register('option-pricing-parity', (el, W) => {
  const d = el.dataset;
  const c = W.controls(el);
  const inputs = {};
  const num = (key, label, value, step) => {
    const wrap = W.el('label');
    wrap.append(W.el('span', {}, label));
    const inp = W.el('input', { type: 'number', step, value });
    inp.addEventListener('input', draw);
    wrap.append(inp);
    c.appendChild(wrap);
    inputs[key] = inp;
  };
  const v = (k) => parseFloat(inputs[k].value);
  num('S', 'Stock price S ($)', d.s || 50, 0.01);
  num('K', 'Strike K ($)', d.k || 50, 0.01);
  num('r', 'Risk-free rate r (% per year, annual comp.)', d.r || 10, 0.01);
  num('T', 'Maturity T (years)', d.t || 1, 0.01);
  num('C', 'Market call price C ($)', d.c || 13.64, 0.01);
  num('P', 'Market put price P ($)', d.p || 7, 0.01);

  const out = W.readout(el);
  const box = W.el("div", { class: "widget-out", style: "margin-top:12px" });
  el.appendChild(box);
  const m = (x) => W.money(x, 2);

  function draw() {
    const S = v('S'), K = v('K'), r = v('r') / 100, T = v('T'), C = v('C'), P = v('P');
    if ([S, K, r, T, C, P].some((x) => !isFinite(x)) || K <= 0 || T < 0 || r <= -1) {
      out.set([['Status', 'enter valid numbers']]);
      box.innerHTML = '';
      return;
    }
    const pvK = K / Math.pow(1 + r, T);
    const A = C + pvK, B = P + S, gap = A - B;
    out.set([
      ['Call + bond: C + K/(1+r)^T', m(A)],
      ['Put + stock: P + S', m(B)],
      ['Parity put price', m(C + pvK - S)],
      ['Parity call price', m(P + S - pvK)],
      ['Gap (A − B)', m(gap)],
    ]);
    if (Math.abs(gap) < 0.005) {
      box.innerHTML = '<p><b>Parity holds</b> (to the cent): no arbitrage. Both portfolios cost the same because both pay max(S<sub>T</sub>, K) at maturity.</p>';
      return;
    }
    // positions: sign +1 = long. Payoff functions at T.
    const longA = gap < 0; // A cheap -> buy A, sell B
    const s = longA ? 1 : -1;
    const legs = [
      [s > 0 ? 'Buy call' : 'Write call', -s * C, (x) => s * Math.max(x - K, 0)],
      [s > 0 ? `Lend ${m(pvK)} (buy bond)` : `Borrow ${m(pvK)} (sell bond)`, -s * pvK, () => s * K],
      [s > 0 ? 'Write put' : 'Buy put', s * P, (x) => -s * Math.max(K - x, 0)],
      [s > 0 ? 'Short-sell stock' : 'Buy stock', s * S, (x) => -s * x],
    ];
    const xs = [0.5 * K, K, 1.5 * K];
    let h = `<p><b>${longA ? 'Call + bond is cheap' : 'Put + stock is cheap'}</b>: buy the cheap side, sell the expensive side. Profit today = ${m(Math.abs(gap))}; net payoff at T is zero in every state.</p>`;
    h += '<div class="table-wrap"><table><thead><tr><th>Position</th><th style="text-align:right">Cash today</th>' +
      xs.map((x) => `<th style="text-align:right">Payoff if S<sub>T</sub> = ${W.num(x, 2)}</th>`).join('') + '</tr></thead><tbody>';
    let tot0 = 0; const totT = xs.map(() => 0);
    for (const [name, cf, pay] of legs) {
      tot0 += cf;
      h += `<tr><td>${name}</td><td style="text-align:right">${m(cf)}</td>` + xs.map((x, i) => { const p = pay(x); totT[i] += p; return `<td style="text-align:right">${m(p)}</td>`; }).join('') + '</tr>';
    }
    h += `<tr><td><b>Total</b></td><td style="text-align:right"><b>${m(tot0)}</b></td>` + totT.map((t) => `<td style="text-align:right"><b>${m(Math.abs(t) < 1e-9 ? 0 : t)}</b></td>`).join('') + '</tr></tbody></table></div>';
    box.innerHTML = h;
  }
  draw();
});
