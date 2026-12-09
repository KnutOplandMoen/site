// Two-asset portfolio frontier with a correlation slider (chapter: portfolios, section two-asset)
W.register('portfolios-two-asset', (el, W) => {
  const PRESETS = {
    ibm: { name: 'IBM & Merck (monthly, L11 s.69)', n1: 'IBM', n2: 'Merck', E1: 0.0096, s1: 0.0769, E2: 0.009, s2: 0.0698, rho: 0.158, dec: 2, xr: [0, 0.12], xt: [0, 0.02, 0.04, 0.06, 0.08, 0.1, 0.12], yr: [0.0085, 0.01], yt: [0.0085, 0.009, 0.0095, 0.01] },
    abc: { name: 'ABC & XYZ (annual, PSet 3-1)', n1: 'ABC', n2: 'XYZ', E1: 0.2, s1: 0.2, E2: 0.15, s2: 0.25, rho: 0.2, dec: 2, xr: [0, 0.4], xt: [0, 0.1, 0.2, 0.3, 0.4], yr: [0.12, 0.24], yt: [0.12, 0.15, 0.18, 0.21, 0.24] },
    sb: { name: 'Stocks & bonds (annual, illustrative)', n1: 'Stocks', n2: 'Bonds', E1: 0.09, s1: 0.18, E2: 0.04, s2: 0.07, rho: 0.1, dec: 2, xr: [0, 0.3], xt: [0, 0.05, 0.1, 0.15, 0.2, 0.25, 0.3], yr: [0, 0.12], yt: [0, 0.03, 0.06, 0.09, 0.12] },
  };
  const c = W.controls(el);
  const sel = W.el('select', { style: 'width:100%' });
  for (const [k, p] of Object.entries(PRESETS)) sel.appendChild(W.el('option', { value: k }, p.name));
  const lab = W.el('label', {}, '<span>Assets</span>');
  lab.appendChild(sel);
  c.appendChild(lab);
  const box = W.el('div');
  el.appendChild(box);
  const out = W.readout(el);
  const note = W.el('p', { class: 'widget-out', style: 'font-size:0.82rem;margin:8px 0 0' },
    'Solid curve: long-only mixes (0–100%). Dashed: short sales (−50% to 150%). Dotted straight line: what you would get with ρ = +1. The red dot is the lowest-risk mix without short sales; at 100% or 0% it means no long-only mix beats the safer asset.');
  el.appendChild(note);

  let P = PRESETS.ibm, ch, g;
  const stats = (w, rho) => {
    const v = w * w * P.s1 * P.s1 + (1 - w) ** 2 * P.s2 * P.s2 + 2 * w * (1 - w) * rho * P.s1 * P.s2;
    return [Math.sqrt(Math.max(v, 0)), w * P.E1 + (1 - w) * P.E2];
  };
  const build = () => {
    box.innerHTML = '';
    ch = W.chart(box, { x: P.xr, y: P.yr, xticks: P.xt, yticks: P.yt, xlabel: 'Standard deviation', ylabel: 'Expected return',
      xfmt: (v) => W.pct(v, 0), yfmt: (v) => W.pct(v, P.dec), m: { l: 62 } });
    g = ch.layer();
    xmaxG = P.xr[1]; yG = P.yr;
  };
  let xmaxG = 1, yG = [0, 1];
  const inside = (p) => p[0] <= xmaxG && p[1] >= yG[0] && p[1] <= yG[1];
  const draw = () => {
    const rho = rhoS.get(), w = wS.get();
    ch.clear(g);
    // rho = +1 reference (straight line between the assets)
    ch.path(g, [[P.s2, P.E2], [P.s1, P.E1]], 'muted');
    const seg = (a, b, cls) => {
      const pts = [];
      for (let i = 0; i <= 120; i++) { const p = stats(a + ((b - a) * i) / 120, rho); if (inside(p)) pts.push(p); }
      if (pts.length > 1) { const e = ch.path(g, pts, cls); if (cls.includes('dashed')) e.setAttribute('stroke-dasharray', '6 4'); }
    };
    seg(-0.5, 0, 's3 dashed');
    seg(1, 1.5, 's3 dashed');
    seg(0, 1, 's1');
    // GMV
    const c12 = rho * P.s1 * P.s2;
    const den = P.s1 * P.s1 + P.s2 * P.s2 - 2 * c12;
    // lowest-SD long-only mix: the variance is convex in w, so clamp the unconstrained minimum to [0, 1]
    const wu = den > 1e-12 ? (P.s2 * P.s2 - c12) / den : (P.s1 <= P.s2 ? 1 : 0);
    const wg = Math.min(1, Math.max(0, wu));
    const gp = stats(wg, rho);
    if (inside(gp)) ch.dot(g, gp[0], gp[1], 4, 'f4');
    ch.dot(g, P.s1, P.E1, 5, 'f3');
    ch.dot(g, P.s2, P.E2, 5, 'f3');
    ch.text(g, P.s1, P.E1, ' ' + P.n1, { dx: 8, dy: -6 });
    ch.text(g, P.s2, P.E2, ' ' + P.n2, { dx: 8, dy: 14 });
    const cur = stats(w, rho);
    if (inside(cur)) ch.dot(g, cur[0], cur[1], 6, 'f2');
    const d = P.dec;
    out.set([
      [`Weight in ${P.n1} / ${P.n2}`, `${W.pct(w, 0)} / ${W.pct(1 - w, 0)}`],
      ['Portfolio E[r]', W.pct(cur[1], d)],
      ['Portfolio SD', W.pct(cur[0], d)],
      ['Weighted avg of SDs', W.pct(w * P.s1 + (1 - w) * P.s2, d)],
      ['Lowest-SD long-only mix (red dot)', `${W.pct(wg, 1)} ${P.n1}, SD ${W.pct(gp[0], d)}`],
    ]);
  };
  const rhoS = W.slider(c, { label: 'Correlation ρ', min: -1, max: 1, step: 0.01, value: P.rho, fmt: (v) => v.toFixed(2), onChange: draw });
  const wS = W.slider(c, { label: 'Weight in asset 1', min: -0.5, max: 1.5, step: 0.01, value: 0.5, fmt: (v) => W.pct(v, 0), onChange: draw });
  sel.addEventListener('change', () => { P = PRESETS[sel.value]; build(); rhoS.set(P.rho); draw(); });
  build();
  draw();
});
