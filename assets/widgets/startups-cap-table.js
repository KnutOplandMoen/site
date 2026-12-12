// Cap table across up to three funding rounds. Founders start with 10M shares.
// Each round: amount I and pre-money V (value of the whole firm just before the round).
W.register('startups-cap-table', (el, W) => {
  const N0 = 10; // founders' shares, millions
  const c = W.controls(el);
  const names = ['Founders', 'Round 1 investor', 'Round 2 investor', 'Round 3 investor'];
  const fills = ['f1', 'f2', 'f3', 'f4'];
  const stageLabels = ['Start', 'After R1', 'After R2', 'After R3'];
  const ch = W.chart(el, {
    x: [-0.5, 3.7], y: [0, 1], h: 290, m: { t: 26 }, xticks: [0, 1, 2, 3],
    xfmt: (v) => stageLabels[Math.round(v)] || '', yfmt: (v) => Math.round(v * 100) + '%', ylabel: 'Ownership',
  });
  const g = ch.layer();
  const out = W.readout(el);
  const tableWrap = W.el('div', { class: 'table-wrap' });
  el.appendChild(tableWrap);
  const fmtM = (v) => '$' + W.num(v, v % 1 ? 1 : 0) + 'M';

  const draw = () => {
    const rounds = [[r1i.get(), r1v.get()], [r2i.get(), r2v.get()], [r3i.get(), r3v.get()]];
    let shares = [N0, 0, 0, 0];
    const snaps = [shares.slice()];
    const rows = [];
    let prevPrice = null, down = [];
    rounds.forEach(([I, V], k) => {
      const tot = shares.reduce((a, b) => a + b, 0);
      if (I > 0) {
        const price = V / tot, n = I / price;
        if (prevPrice !== null && price < prevPrice - 1e-9) down.push(k + 1);
        prevPrice = price;
        shares = shares.slice(); shares[k + 1] = n;
        const tot2 = tot + n;
        rows.push(`<tr><td>R${k + 1}</td><td>${fmtM(I)}</td><td>${fmtM(V)}</td><td>${W.money(price, 3)}</td><td>${W.num(n, 3)}M</td><td>${W.num(tot2, 3)}M</td><td>${fmtM(V + I)}</td><td>${W.pct(shares[0] / tot2, 1)}</td></tr>`);
      } else {
        rows.push(`<tr><td>R${k + 1}</td><td colspan="7">not used</td></tr>`);
      }
      snaps.push(shares.slice());
    });
    // bars
    ch.clear(g);
    const bw = 0.42;
    snaps.forEach((sh, i) => {
      // skip the bar of a round that is not used (it would duplicate the previous bar)
      if (i > 0 && rounds[i - 1][0] <= 0) {
        ch.text(g, i, 0.5, 'not used', { 'font-size': 11, 'text-anchor': 'middle', opacity: 0.6 });
        return;
      }
      const tot = sh.reduce((a, b) => a + b, 0);
      let y0 = 0;
      sh.forEach((s, j) => {
        if (s <= 0) return;
        const f = s / tot;
        const x1 = ch.sx(i - bw / 2), x2 = ch.sx(i + bw / 2);
        ch.add('rect', { parent: g, x: x1, y: ch.sy(y0 + f), width: x2 - x1, height: Math.max(0, ch.sy(y0) - ch.sy(y0 + f)), class: fills[j], opacity: 0.85 });
        if (f >= 0.06) ch.text(g, i + bw / 2 + 0.04, y0 + f / 2 - 0.015, W.pct(f, 1), { 'font-size': 10 });
        y0 += f;
      });
    });
    // legend (short names on a phone-sized chart)
    const small = ch.w < 500, gap = small ? 88 : 140, lx = ch.sx(-0.45), ly = small ? 22 : 2;
    names.forEach((n, j) => {
      ch.add('rect', { parent: g, x: lx + j * gap, y: ly, width: 10, height: 10, class: fills[j] });
      ch.add('text', { parent: g, x: lx + j * gap + 14, y: ly + 9 }, small ? n.replace(' investor', '') : n);
    });
    const fin = snaps[3], tot = fin.reduce((a, b) => a + b, 0);
    let lastPost = null;
    rounds.forEach(([I, V]) => { if (I > 0) lastPost = V + I; });
    const items = [['Founders keep', W.pct(fin[0] / tot, 1)], ['Total given up', W.pct(1 - fin[0] / tot, 1)]];
    if (lastPost !== null) items.push(['Founders’ stake worth (last post-money)', fmtM((fin[0] / tot) * lastPost)]);
    [1, 2, 3].forEach((j) => { if (fin[j] > 0) items.push([names[j] + ' ends with', W.pct(fin[j] / tot, 1)]); });
    if (down.length) items.push(['Down round!', 'Round ' + down.join(', ') + ' is priced below the previous round']);
    out.set(items);
    tableWrap.innerHTML = `<table><thead><tr><th>Round</th><th>Raised</th><th>Pre-money</th><th>Price/share</th><th>New shares</th><th>Total shares</th><th>Post-money</th><th>Founders</th></tr></thead><tbody><tr><td>Start</td><td>—</td><td>—</td><td>—</td><td>—</td><td>${N0}M</td><td>—</td><td>100%</td></tr>${rows.join('')}</tbody></table>`;
  };
  const r1i = W.slider(c, { label: 'Round 1: amount raised', min: 0, max: 20, step: 0.5, value: 2, fmt: fmtM, onChange: draw });
  const r1v = W.slider(c, { label: 'Round 1: pre-money', min: 1, max: 100, step: 1, value: 10, fmt: fmtM, onChange: draw });
  const r2i = W.slider(c, { label: 'Round 2: amount raised', min: 0, max: 40, step: 0.5, value: 6, fmt: fmtM, onChange: draw });
  const r2v = W.slider(c, { label: 'Round 2: pre-money', min: 1, max: 150, step: 1, value: 20, fmt: fmtM, onChange: draw });
  const r3i = W.slider(c, { label: 'Round 3: amount raised', min: 0, max: 60, step: 1, value: 0, fmt: fmtM, onChange: draw });
  const r3v = W.slider(c, { label: 'Round 3: pre-money', min: 1, max: 300, step: 1, value: 50, fmt: fmtM, onChange: draw });
  draw();
});
