// Scenario-table calculator: E[r], Var, SD (one asset) and Cov, Corr, beta (two assets), with the step-by-step work table.
// <div data-widget="risk-statistics-scenario" data-assets="1|2" data-preset="lecture|gdp"></div>
W.register('risk-statistics-scenario', (el, W) => {
  const two = el.dataset.assets === '2';
  const PRESETS = {
    lecture: { name: 'L10 s.27 example', a: 'Stock return', b: 'Market return', rows: [[10, 0, 0], [50, 10, 5], [40, 20, 15]] },
    gdp: { name: 'GDP vs S&P 500 (L10 s.49)', a: 'GDP growth', b: 'S&P 500 return', rows: [[10, -10, -40], [60, 1, 0], [30, 5, 5]] },
    opposite: { name: 'Opposite movers', a: 'Asset A return', b: 'Asset B return', rows: [[50, 20, -10], [50, -10, 20]] },
  };
  let preset = PRESETS[el.dataset.preset] || (two ? PRESETS.gdp : PRESETS.lecture);
  let rows = preset.rows.map((r) => r.slice());
  let names = { a: preset.a, b: preset.b };

  const bar = W.el('div', { class: 'widget-controls' });
  el.appendChild(bar);
  const sel = W.el('select', { 'aria-label': 'Preset' });
  for (const [k, p] of Object.entries(PRESETS)) {
    if (!two && k === 'opposite') continue;
    const o = W.el('option', { value: k }, p.name);
    if (p === preset) o.selected = true;
    sel.appendChild(o);
  }
  const selWrap = W.el('label', {}, '<span>Load an example</span>');
  selWrap.appendChild(sel);
  bar.appendChild(selWrap);
  const btnWrap = W.el('label', {}, '<span>Scenarios</span>');
  const btns = W.el('div', { style: 'display:flex;gap:6px' });
  const add = W.el('button', { type: 'button', class: 'btn' }, '+ add row');
  const del = W.el('button', { type: 'button', class: 'btn' }, '− remove row');
  btns.append(add, del);
  btnWrap.appendChild(btns);
  bar.appendChild(btnWrap);

  const tblWrap = W.el('div', { class: 'table-wrap' });
  el.appendChild(tblWrap);
  const warn = W.el('p', { style: 'margin:4px 0 0;font-size:0.85rem;color:var(--red)' });
  el.appendChild(warn);
  const out = W.readout(el);
  const workWrap = W.el('details', { class: 'reveal' });
  workWrap.innerHTML = '<summary>Show the work table (deviations and weighted products)</summary>';
  const work = W.el('div', { class: 'table-wrap' });
  workWrap.appendChild(work);
  el.appendChild(workWrap);

  const f4 = (x) => (Math.abs(x) < 5e-13 ? '0' : x.toFixed(6).replace(/0+$/, '').replace(/\.$/, ''));
  const pc = (x, d = 2) => (x * 100).toFixed(d) + '%';

  function buildTable() {
    const head = `<tr><th title="Scenario">#</th><th style="text-align:right">Prob. (%)</th><th style="text-align:right">${names.a} (%)</th>${two ? `<th style="text-align:right">${names.b} (%)</th>` : ''}</tr>`;
    const body = rows
      .map(
        (r, i) =>
          `<tr><td>${String.fromCharCode(65 + i)}</td>` +
          [0, 1, 2]
            .filter((j) => two || j < 2)
            .map((j) => `<td style="text-align:right"><input type="number" step="any" data-r="${i}" data-c="${j}" value="${r[j]}" style="width:4.3em;max-width:100%;text-align:right;padding:2px 4px"></td>`)
            .join('') +
          '</tr>'
      )
      .join('');
    tblWrap.innerHTML = `<table><thead>${head}</thead><tbody>${body}</tbody></table>`;
    tblWrap.querySelectorAll('input').forEach((inp) =>
      inp.addEventListener('input', () => {
        const v = parseFloat(inp.value);
        rows[+inp.dataset.r][+inp.dataset.c] = isNaN(v) ? 0 : v;
        compute();
      })
    );
  }

  function compute() {
    const p = rows.map((r) => r[0] / 100), a = rows.map((r) => r[1] / 100), b = rows.map((r) => r[2] / 100);
    const ps = p.reduce((s, x) => s + x, 0);
    warn.textContent = Math.abs(ps - 1) > 1e-9 ? `Probabilities add up to ${(ps * 100).toFixed(2)}%, not 100%. Fix them before trusting the results.` : '';
    const ea = p.reduce((s, x, i) => s + x * a[i], 0), eb = p.reduce((s, x, i) => s + x * b[i], 0);
    const va = p.reduce((s, x, i) => s + x * (a[i] - ea) ** 2, 0), vb = p.reduce((s, x, i) => s + x * (b[i] - eb) ** 2, 0);
    const cv = p.reduce((s, x, i) => s + x * (a[i] - ea) * (b[i] - eb), 0);
    const items = [[`E[${names.a}]`, pc(ea)], [`Var(${names.a})`, f4(va)], [`SD(${names.a})`, pc(Math.sqrt(va))]];
    if (two) {
      const sa = Math.sqrt(va), sb = Math.sqrt(vb);
      items.push([`E[${names.b}]`, pc(eb)], [`Var(${names.b})`, f4(vb)], [`SD(${names.b})`, pc(sb)], ['Cov', f4(cv)],
        ['Corr ρ', sa > 0 && sb > 0 ? (cv / (sa * sb)).toFixed(3) : 'n/a'],
        [`β of ${names.a} on ${names.b} = Cov/Var(${names.b})`, vb > 0 ? (cv / vb).toFixed(3) : 'n/a'],
        [`β of ${names.b} on ${names.a} = Cov/Var(${names.a})`, va > 0 ? (cv / va).toFixed(3) : 'n/a']);
    }
    out.set(items);
    // work table
    let h = `<tr><th>Scen.</th><th style="text-align:right">p</th><th style="text-align:right">p×r<sub>A</sub></th><th style="text-align:right">r<sub>A</sub>−E</th><th style="text-align:right">p×(r<sub>A</sub>−E)²</th>`;
    if (two) h += `<th style="text-align:right">r<sub>B</sub>−E</th><th style="text-align:right">p×(r<sub>B</sub>−E)²</th><th style="text-align:right">p×(r<sub>A</sub>−E)(r<sub>B</sub>−E)</th>`;
    h += '</tr>';
    const tr = rows.map((r, i) => {
      let s = `<tr><td>${String.fromCharCode(65 + i)}</td><td style="text-align:right">${f4(p[i])}</td><td style="text-align:right">${f4(p[i] * a[i])}</td><td style="text-align:right">${f4(a[i] - ea)}</td><td style="text-align:right">${f4(p[i] * (a[i] - ea) ** 2)}</td>`;
      if (two) s += `<td style="text-align:right">${f4(b[i] - eb)}</td><td style="text-align:right">${f4(p[i] * (b[i] - eb) ** 2)}</td><td style="text-align:right">${f4(p[i] * (a[i] - ea) * (b[i] - eb))}</td>`;
      return s + '</tr>';
    });
    let tot = `<tr><td><b>Sum</b></td><td style="text-align:right"><b>${f4(ps)}</b></td><td style="text-align:right"><b>${f4(ea)}</b></td><td></td><td style="text-align:right"><b>${f4(va)}</b></td>`;
    if (two) tot += `<td></td><td style="text-align:right"><b>${f4(vb)}</b></td><td style="text-align:right"><b>${f4(cv)}</b></td>`;
    tot += '</tr>';
    work.innerHTML = `<table><thead>${h}</thead><tbody>${tr.join('')}${tot}</tbody></table><p style="font-size:0.8rem;margin:6px 10px">All values in decimals (0.05 = 5%). Column sums give E, Var${two ? ', Cov' : ''}.</p>`;
  }

  sel.addEventListener('change', () => {
    preset = PRESETS[sel.value];
    rows = preset.rows.map((r) => r.slice());
    names = { a: preset.a, b: preset.b };
    buildTable();
    compute();
  });
  add.addEventListener('click', () => {
    if (rows.length >= 6) return;
    rows.push([0, 0, 0]);
    buildTable();
    compute();
  });
  del.addEventListener('click', () => {
    if (rows.length <= 2) return;
    rows.pop();
    buildTable();
    compute();
  });
  buildTable();
  compute();
});
