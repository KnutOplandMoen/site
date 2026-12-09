// Fire-insurance example (L16 s.8–12): shareholders' value by state with and without insurance,
// with an optional financing friction after a fire (costly or impossible outside finance).
W.register('risk-management-fire', (el, W) => {
  const c = W.controls(el);
  const holder = W.el('div');
  el.appendChild(holder);
  const out = W.readout(el);
  const note = W.el('p', { class: 'widget-out', style: 'font-size:0.86rem;margin:8px 0 0' });
  el.appendChild(note);
  const IMPOSSIBLE = 21; // slider value meaning "cannot raise funds at all"
  const f1 = (v) => '$' + W.num(v, 1) + 'M';
  let narrow = false;

  const draw = () => {
    const V = plant.get(), R = rebuild.get(), p = prob.get(), P = prem.get(), cRaw = fric.get();
    const cost = cRaw >= IMPOSSIBLE ? Infinity : cRaw;
    const fair = p * R;
    // Without insurance, perfect markets: rebuild if V > R (raise R at fair price)
    const firePerfect = Math.max(V - R, 0);
    // Without insurance, friction: new investors take a stake worth R + cost for R of cash
    const fireFric = Math.max(V - R - cost, 0);
    // With insurance: payout R; rebuild if worthwhile, else keep the cash
    const fireIns = Math.max(V, R) - P, noFireIns = V - P;
    const ePerf = (1 - p) * V + p * firePerfect;
    const eFric = (1 - p) * V + p * fireFric;
    const eIns = (1 - p) * noFireIns + p * fireIns;
    const dw = firePerfect - fireFric; // deadweight cost in the fire state

    holder.innerHTML = '';
    narrow = el.clientWidth > 0 && el.clientWidth < 560;
    const top = Math.max(5, Math.ceil((Math.max(V, R) * 1.12) / 5) * 5);
    const ch = W.chart(holder, { x: [0, 3], y: [0, top], w: narrow ? 400 : 640, h: narrow ? 340 : 310, xticks: [], ylabel: narrow ? '' : 'Shareholders’ value ($M)',
      yfmt: (v) => '$' + v.toFixed(0) + 'M', m: { b: narrow ? 86 : 72 } });
    const g = ch.layer();
    const groups = [
      [narrow ? 'Uninsured,' : 'No insurance,', narrow ? 'perfect mkts' : 'perfect markets', V, firePerfect, ePerf],
      [narrow ? 'Uninsured,' : 'No insurance,', cost === Infinity ? (narrow ? 'no funding' : 'can’t raise funds') : (narrow ? 'costly funds' : 'costly new money'), V, fireFric, eFric],
      [narrow ? 'Insured' : 'With insurance', (narrow ? '(prem. ' : '(premium ') + f1(P) + ')', noFireIns, fireIns, eIns],
    ];
    const bw = (ch.sx(1) - ch.sx(0)) * 0.26;
    groups.forEach(([l1, l2, a, b, e], i) => {
      const xc = ch.sx(i + 0.5);
      [[a, 'f3', -1], [b, 'f4', 1]].forEach(([v, cls, side]) => {
        const x = side < 0 ? xc - bw - 3 : xc + 3;
        const y0 = ch.sy(0), y1 = ch.sy(Math.max(v, 0));
        ch.add('rect', { parent: g, x, y: y1, width: bw, height: Math.max(y0 - y1, 1.5), class: cls });
        ch.add('text', { parent: g, x: x + bw / 2, y: y1 - 4, 'text-anchor': 'middle' }, W.num(v, narrow ? 1 : 2));
      });
      ch.add('line', { parent: g, x1: xc - bw - 12, x2: xc + bw + 12, y1: ch.sy(e), y2: ch.sy(e), class: 's1', 'stroke-dasharray': '6 4' });
      if (narrow) {
        ch.add('text', { parent: g, x: xc, y: ch.h - 64, 'text-anchor': 'middle' }, l1);
        ch.add('text', { parent: g, x: xc, y: ch.h - 50, 'text-anchor': 'middle' }, l2);
        ch.add('text', { parent: g, x: xc, y: ch.h - 36, 'text-anchor': 'middle' }, 'E = ' + f1(e));
      } else {
        ch.add('text', { parent: g, x: xc, y: ch.h - 50, 'text-anchor': 'middle' }, l1);
        ch.add('text', { parent: g, x: xc, y: ch.h - 36, 'text-anchor': 'middle' }, l2 + ': E = ' + f1(e));
      }
    });
    // legend
    const ly = ch.h - 6;
    ch.add('rect', { parent: g, x: ch.sx(narrow ? 0.05 : 0.35), y: ly - 9, width: 10, height: 10, class: 'f3' });
    ch.add('text', { parent: g, x: ch.sx(narrow ? 0.05 : 0.35) + 14, y: ly }, 'No fire (' + W.pct(1 - p, 0) + ')');
    ch.add('rect', { parent: g, x: ch.sx(narrow ? 1.07 : 1.25), y: ly - 9, width: 10, height: 10, class: 'f4' });
    ch.add('text', { parent: g, x: ch.sx(narrow ? 1.07 : 1.25) + 14, y: ly }, 'Fire (' + W.pct(p, 0) + ')');
    ch.add('line', { parent: g, x1: ch.sx(narrow ? 1.9 : 2.05), x2: ch.sx(narrow ? 1.9 : 2.05) + 22, y1: ly - 4, y2: ly - 4, class: 's1', 'stroke-dasharray': '6 4' });
    ch.add('text', { parent: g, x: ch.sx(narrow ? 1.9 : 2.05) + 26, y: ly }, 'Expected value');

    out.set([
      ['Fair premium p×R', f1(fair)],
      ['Loading (premium − fair)', f1(P - fair)],
      ['Deadweight cost in fire state', f1(dw)],
      ['Value of insurance, perfect mkts', f1(eIns - ePerf)],
      ['Value of insurance, with friction', f1(eIns - eFric)],
      ['Max premium worth paying', f1((1 - p) * V + p * Math.max(V, R) - eFric)],
    ]);
    const rebuildNPV = Math.max(V - R, 0);
    note.innerHTML = cost === 0
      ? 'No friction: the firm raises $' + W.num(R, 1) + 'M at a fair price after a fire, so fair insurance changes nothing (MM). Any loading is pure value destroyed.'
      : (V <= R
        ? 'The plant is worth no more than the rebuild cost, so the firm would not rebuild anyway: there is no rebuild NPV to lose and the friction costs nothing. Fair insurance is zero-NPV here.'
        : V - R - cost > 0
        ? 'Costly new money: the firm still rebuilds but loses the $' + W.num(cost, 1) + 'M financing cost in the fire state. Value of fair insurance = p × ' + f1(dw) + '.'
        : (cost === Infinity
          ? 'No funding at all (the lecture case, L16 s.12): the firm abandons the rebuild and loses its NPV of $' + W.num(rebuildNPV, 1) + 'M. Value of fair insurance = p × ' + f1(dw) + '.'
          : 'A friction of $' + W.num(cost, 1) + 'M is at least the rebuild NPV ($' + W.num(rebuildNPV, 1) + 'M): new investors would claim the whole rebuilt plant or more, so in effect funding is unavailable and the rebuild is abandoned. Deadweight cost = min(friction, rebuild NPV) = ' + f1(dw) + '.'));
  };
  const plant = W.slider(c, { label: 'Plant value V', min: 5, max: 40, step: 0.5, value: 15, fmt: f1, onChange: draw });
  const rebuild = W.slider(c, { label: 'Rebuild cost = payout R', min: 1, max: 30, step: 0.5, value: 10, fmt: f1, onChange: draw });
  const prob = W.slider(c, { label: 'Probability of fire p', min: 0.01, max: 0.5, step: 0.01, value: 0.1, fmt: (v) => W.pct(v, 0), onChange: draw });
  const prem = W.slider(c, { label: 'Premium charged', min: 0, max: 8, step: 0.1, value: 1, fmt: f1, onChange: draw });
  const fric = W.slider(c, { label: 'Extra cost of new money after a fire', min: 0, max: IMPOSSIBLE, step: 0.5, value: IMPOSSIBLE,
    fmt: (v) => (v >= IMPOSSIBLE ? 'impossible' : f1(v)), onChange: draw });
  draw();
  // Redraw with a narrower viewBox on small screens so that the SVG labels stay legible.
  window.addEventListener('resize', () => { const n = el.clientWidth > 0 && el.clientWidth < 560; if (n !== narrow) draw(); });
});
