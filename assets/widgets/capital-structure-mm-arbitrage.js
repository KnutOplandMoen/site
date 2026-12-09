// Chapter 7 (capital structure), section 2: the MM (1958) no-arbitrage proof (L9 s.21-23).
// Firm U: all equity, pays 150 / 50. Firm L: bonds pay 50 / 50 (risk-free), equity pays 100 / 0.
W.register('capital-structure-mm-arbitrage', (el, W) => {
  const c = W.controls(el);
  const out = W.readout(el);
  const box = W.el('div', { class: 'table-wrap' });
  el.appendChild(box);
  const note = W.el('p', { style: 'font-size:0.86rem;margin:8px 0 0' });
  el.appendChild(note);

  const f = (x) => (x > 0 ? '+' : x < 0 ? '−' : '') + Math.abs(x).toFixed(1).replace(/\.0$/, '');

  const draw = () => {
    const EU = eu.get(), EL = elq.get(), BL = bl.get();
    const VU = EU, VL = EL + BL, gap = VL - VU;
    let rows, verdict;
    if (Math.abs(gap) < 0.05) {
      rows = [];
      verdict = '<b>No arbitrage:</b> V(U) = V(L). Owning all of U and owning all of L’s equity and bonds cost the same and pay the same in every state, which is exactly what MM I says.';
    } else if (gap > 0) {
      rows = [
        ['Buy U’s equity', -EU, 150, 50],
        ['Short L’s equity', +EL, -100, 0],
        ['Short L’s bonds', +BL, -50, -50],
      ];
      verdict = '<b>L is overpriced</b> (V(L) = ' + VL.toFixed(1) + ' > V(U) = ' + VU.toFixed(1) + '): buy the cheap firm U, sell (short) the expensive claims on L. You pocket ' + W.money(gap, 1) + 'M today and owe nothing next year.';
    } else {
      rows = [
        ['Short U’s equity', +EU, -150, -50],
        ['Buy L’s equity', -EL, 100, 0],
        ['Buy L’s bonds', -BL, 50, 50],
      ];
      verdict = '<b>L is underpriced</b> (V(L) = ' + VL.toFixed(1) + ' < V(U) = ' + VU.toFixed(1) + '): short U, buy all of L’s claims. You pocket ' + W.money(-gap, 1) + 'M today and owe nothing next year.';
    }
    if (rows.length) {
      const net = rows.reduce((s, r) => [s[0] + r[1], s[1] + r[2], s[2] + r[3]], [0, 0, 0]);
      box.innerHTML = '<table><thead><tr><th>Action ($M)</th><th style="text-align:right">t = 0</th><th style="text-align:right">t = 1, High</th><th style="text-align:right">t = 1, Low</th></tr></thead><tbody>' +
        rows.map((r) => `<tr><td>${r[0]}</td><td style="text-align:right">${f(r[1])}</td><td style="text-align:right">${f(r[2])}</td><td style="text-align:right">${f(r[3])}</td></tr>`).join('') +
        `<tr><td><b>Net</b></td><td style="text-align:right"><b>${f(net[0])}</b></td><td style="text-align:right"><b>${f(net[1])}</b></td><td style="text-align:right"><b>${f(net[2])}</b></td></tr></tbody></table>`;
    } else box.innerHTML = '';
    note.innerHTML = verdict;
    out.set([
      ['V(U) = E(U)', W.money(VU, 1) + 'M'],
      ['V(L) = E(L) + B(L)', W.money(VL, 1) + 'M'],
      ['Riskless profit today', W.money(Math.abs(gap), 1) + 'M'],
    ]);
  };

  const eu = W.slider(c, { label: 'Market value of U’s equity E(U)', min: 70, max: 100, step: 0.5, value: 84, fmt: (v) => '$' + v.toFixed(1) + 'M', onChange: draw });
  const elq = W.slider(c, { label: 'Market value of L’s equity E(L)', min: 20, max: 55, step: 0.5, value: 37, fmt: (v) => '$' + v.toFixed(1) + 'M', onChange: draw });
  const bl = W.slider(c, { label: 'Market value of L’s bonds B(L)', min: 45, max: 50, step: 0.1, value: 49, fmt: (v) => '$' + v.toFixed(1) + 'M', onChange: draw });
  draw();
});
