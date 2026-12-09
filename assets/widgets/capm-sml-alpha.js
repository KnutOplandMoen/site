// SML with a draggable asset: alpha = vertical distance to the SML, plus the price implication.
W.register('capm-sml-alpha', (el, W) => {
  const c = W.controls(el);
  const X = [0, 2.2], Y = [0, 20];
  const ch = W.chart(el, { x: X, y: Y, xlabel: 'Beta β', ylabel: 'Expected return', xticks: [0, 0.5, 1, 1.5, 2], yticks: [0, 5, 10, 15, 20], yfmt: (v) => v + '%', xfmt: (v) => v.toFixed(1) });
  ch.svg.style.touchAction = 'none';
  ch.svg.style.cursor = 'crosshair';
  const g = ch.layer();
  const out = W.readout(el);
  const msg = W.el('p', { style: 'font-size:0.86rem;margin:8px 0 0' });
  el.appendChild(msg);

  const draw = () => {
    const rf = rfS.get(), mrp = mS.get(), b = bS.get(), E = eS.get();
    const req = rf + b * mrp, a = E - req;
    ch.clear(g);
    const xe = Math.min(X[1], (Y[1] - rf) / mrp);
    ch.path(g, [[0, rf], [xe, rf + xe * mrp]], 's1');
    ch.dot(g, 0, rf, 4, 'f2');
    ch.text(g, 0.04, rf - 1.0, 'rf');
    ch.dot(g, 1, rf + mrp, 5, 'f1');
    ch.text(g, 1.03, rf + mrp - 1.1, 'M');
    ch.path(g, [[b, req], [b, E]], Math.abs(a) < 0.05 ? 'muted' : a > 0 ? 's3' : 's4');
    ch.dot(g, b, req, 3, 'f1');
    ch.dot(g, b, E, 7, a >= 0 ? 'f3' : 'f4');
    ch.text(g, b + 0.05, E + (a >= 0 ? 0.9 : -0.6), 'α = ' + (a >= 0 ? '+' : '') + a.toFixed(2) + '%');
    ch.text(g, 0.25, rf + 0.25 * mrp + 1.4, 'SML');
    // price implication: expected payoff fixed; current price 100 implies E; fair price implies req
    const fair = (100 * (1 + E / 100)) / (1 + req / 100);
    out.set([
      ['Required (CAPM) return', req.toFixed(2) + '%'],
      ['Your expected return', E.toFixed(2) + '%'],
      ['Alpha', (a >= 0 ? '+' : '') + a.toFixed(2) + '%'],
      ['Fair price if it trades at $100', W.money(fair, 2)],
    ]);
    msg.textContent = Math.abs(a) < 0.05
      ? 'On the SML: the asset offers exactly the return its beta requires (α = 0, zero-NPV investment).'
      : a > 0
        ? 'Above the SML: too much return for its beta → underpriced. Buying pressure would raise the price until the expected return falls to ' + req.toFixed(2) + '%.'
        : 'Below the SML: too little return for its beta → overpriced. Selling pressure would lower the price until the expected return rises to ' + req.toFixed(2) + '%.';
  };
  const rfS = W.slider(c, { label: 'Risk-free rate r<sub>f</sub>', min: 0, max: 6, step: 0.25, value: 3, fmt: (v) => v.toFixed(2) + '%', onChange: draw });
  const mS = W.slider(c, { label: 'Market risk premium', min: 2, max: 9, step: 0.25, value: 6, fmt: (v) => v.toFixed(2) + '%', onChange: draw });
  const bS = W.slider(c, { label: 'Asset beta β', min: 0, max: 2.2, step: 0.01, value: 0.8, fmt: (v) => v.toFixed(2), onChange: draw });
  const eS = W.slider(c, { label: 'Asset expected return (your forecast)', min: 0, max: 20, step: 0.1, value: 10, fmt: (v) => v.toFixed(1) + '%', onChange: draw });
  el.appendChild(ch.svg); el.appendChild(out.el); el.appendChild(msg);

  // drag on the chart to move the asset
  const toData = (ev) => {
    const pt = ch.svg.createSVGPoint();
    pt.x = ev.clientX; pt.y = ev.clientY;
    const p = pt.matrixTransform(ch.svg.getScreenCTM().inverse());
    const bx = X[0] + ((p.x - ch.m.l) / (ch.w - ch.m.l - ch.m.r)) * (X[1] - X[0]);
    const ey = Y[0] + ((ch.h - ch.m.b - p.y) / (ch.h - ch.m.t - ch.m.b)) * (Y[1] - Y[0]);
    return [Math.max(X[0], Math.min(X[1], bx)), Math.max(Y[0], Math.min(Y[1], ey))];
  };
  let dragging = false;
  const move = (ev) => {
    const [bx, ey] = toData(ev);
    bS.set(Math.round(bx * 100) / 100);
    eS.set(Math.round(ey * 10) / 10);
    draw();
  };
  ch.svg.addEventListener('pointerdown', (ev) => { dragging = true; ch.svg.setPointerCapture(ev.pointerId); move(ev); });
  ch.svg.addEventListener('pointermove', (ev) => { if (dragging) move(ev); });
  ch.svg.addEventListener('pointerup', () => { dragging = false; });
  ch.svg.addEventListener('pointercancel', () => { dragging = false; });
  draw();
});
