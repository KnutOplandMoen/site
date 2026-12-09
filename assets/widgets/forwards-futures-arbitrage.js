// Arbitrage table builder: compares a market forward quote with S0(1+r)^T (or S0 e^{rT}) and
// fills in the cash-and-carry / reverse cash-and-carry table, evaluated at a chosen S_T.
W.register('forwards-futures-arbitrage', (el, W) => {
  const c = W.controls(el);
  const compWrap = W.el('label', {}, '<span>Compounding</span>');
  const comp = W.el('select');
  [['annual', 'Effective per year: (1+r)^T'], ['cont', 'Continuous: e^(rT)']].forEach(([v, t]) => comp.appendChild(W.el('option', { value: v }, t)));
  compWrap.appendChild(comp);

  const out = W.readout(el);
  const note = W.el('p', { class: 'widget-out', style: 'margin:10px 0 6px;font-size:0.92rem' });
  el.appendChild(note);
  const wrap = W.el('div', { class: 'table-wrap' });
  el.appendChild(wrap);

  const m = (x) => W.money(x, 2);
  const draw = () => {
    const S0 = s0.get(), r = rate.get(), T = mat.get(), Fm = fm.get(), ST = st.get();
    const growth = comp.value === 'cont' ? Math.exp(r * T) : Math.pow(1 + r, T);
    const fair = S0 * growth;
    const gap = Fm - fair;
    const eps = 0.005;
    let rows, label;
    if (gap > eps) {
      label = 'Forward too expensive: <b>sell the forward, borrow and buy spot</b> (cash-and-carry).';
      rows = [
        ['Portfolio 1', 'Short forward at ' + m(Fm), '$0.00', `${m(Fm)} − S_T`, Fm - ST],
        ['Portfolio 2(a)', 'Buy underlying', m(-S0), 'S_T', ST],
        ['Portfolio 2(b)', 'Borrow ' + m(S0), '+' + m(S0), m(-fair), -fair],
        ['Portfolio 2', 'Combined (a)+(b)', '$0.00', `S_T − ${m(fair)}`, ST - fair],
      ];
    } else if (gap < -eps) {
      label = 'Forward too cheap: <b>buy the forward, short-sell spot and lend the proceeds</b> (reverse cash-and-carry).';
      rows = [
        ['Portfolio 1', 'Long forward at ' + m(Fm), '$0.00', `S_T − ${m(Fm)}`, ST - Fm],
        ['Portfolio 2(a)', 'Short-sell underlying', '+' + m(S0), '−S_T', -ST],
        ['Portfolio 2(b)', 'Lend ' + m(S0), m(-S0), m(fair), fair],
        ['Portfolio 2', 'Combined (a)+(b)', '$0.00', `${m(fair)} − S_T`, fair - ST],
      ];
    } else {
      label = 'Market quote equals the no-arbitrage price: <b>no arbitrage</b>. Any strategy that costs nothing today earns nothing for sure.';
      rows = [
        ['Portfolio 1', 'Long forward at ' + m(Fm), '$0.00', `S_T − ${m(Fm)}`, ST - Fm],
        ['Portfolio 2', 'Buy underlying with borrowed money', '$0.00', `S_T − ${m(fair)}`, ST - fair],
      ];
    }
    const total = Math.abs(gap) > eps ? Math.abs(gap) : 0;
    const body = rows.map((rw) => `<tr><td>${rw[0]}</td><td>${rw[1]}</td><td style="text-align:right">${rw[2]}</td><td style="text-align:right">${rw[3]}</td><td style="text-align:right">${m(rw[4])}</td></tr>`).join('');
    const tot = Math.abs(gap) > eps
      ? `<tr><td><b>1 + 2</b></td><td><b>All together</b></td><td style="text-align:right"><b>$0.00</b></td><td style="text-align:right"><b>${m(total)}</b></td><td style="text-align:right"><b>${m(total)}</b></td></tr>`
      : '';
    wrap.innerHTML = `<table><thead><tr><th>Strategy</th><th>Position</th><th style="text-align:right">CF today</th><th style="text-align:right">Value at T (formula)</th><th style="text-align:right">Value at T if S_T = ${m(ST)}</th></tr></thead><tbody>${body}${tot}</tbody></table>`;
    note.innerHTML = label;
    out.set([
      ['No-arbitrage forward S₀×growth', m(fair)],
      ['Market quote − fair', (gap >= 0 ? '+' : '') + m(gap)],
      ['Riskless profit at T (per unit)', m(total)],
      ['Same profit in PV today', m(total / growth)],
    ]);
  };

  const s0 = W.slider(c, { label: 'Spot price today S₀', min: 20, max: 150, step: 1, value: 50, fmt: (v) => '$' + v, onChange: draw });
  const rate = W.slider(c, { label: 'Risk-free rate r', min: 0, max: 0.1, step: 0.0025, value: 0.05, fmt: (v) => W.pct(v, 2), onChange: draw });
  const mat = W.slider(c, { label: 'Maturity T (years)', min: 0.25, max: 5, step: 0.25, value: 1, fmt: (v) => v.toFixed(2), onChange: draw });
  const fm = W.slider(c, { label: 'Market forward quote F', min: 10, max: 250, step: 0.5, value: 54, fmt: (v) => '$' + v.toFixed(2), onChange: draw });
  const st = W.slider(c, { label: 'Spot price at maturity S_T', min: 0, max: 250, step: 1, value: 60, fmt: (v) => '$' + v, onChange: draw });
  c.appendChild(compWrap);
  comp.addEventListener('change', draw);
  draw();
});
