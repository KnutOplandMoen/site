// Random drill builder and "review mistakes" page.
(function () {
  'use strict';
  const app = document.getElementById('drillApp');
  if (!app) return;
  const chapters = JSON.parse(document.getElementById('drill-chapters').textContent);
  const mode = app.dataset.mode;
  const cache = {};
  const load = (slug) => (cache[slug] = cache[slug] || fetch(`/data/q/${slug}.json`).then((r) => r.json()).catch(() => []));
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const leafIds = (q) => (q.type === 'group' ? q.parts.map((p) => p.id) : [q.id]);
  const decorate = (c, q) => {
    const a = document.createElement('div');
    a.className = 'q-src';
    a.innerHTML = `From <a href="${q.url}">${esc(q.subTitle)}</a>`;
    c.el.appendChild(a);
  };

  if (mode === 'review') {
    (async () => {
      app.innerHTML = '<p class="quiz-intro">Loading…</p>';
      const p = window.Fin.load();
      const all = (await Promise.all(chapters.map((c) => load(c.slug)))).flat();
      const wrong = all.filter((q) => leafIds(q).some((id) => p[id] && !p[id].c));
      app.innerHTML = '';
      const head = document.createElement('div');
      head.className = 'panel';
      const attempted = Object.keys(p).length;
      head.innerHTML = `<h3>${wrong.length} question${wrong.length === 1 ? '' : 's'} to revisit</h3><p class="quiz-intro">You have tried ${attempted} questions in this browser.</p>`;
      const reset = document.createElement('button');
      reset.className = 'btn btn-small';
      reset.textContent = 'Reset all progress';
      reset.onclick = () => { if (reset.dataset.armed) { window.Fin.reset(); location.reload(); } else { reset.dataset.armed = 1; reset.textContent = 'Click again to confirm reset'; } };
      app.appendChild(head);
      if (attempted) head.appendChild(reset);
      if (!wrong.length) { app.insertAdjacentHTML('beforeend', '<p>Nothing to review yet. Try a <a href="/practice/">random drill</a>.</p>'); return; }
      const mount = document.createElement('div');
      app.appendChild(mount);
      window.Quiz.practiceList(mount, wrong, { decorate });
    })();
    return;
  }

  // ---- drill builder
  const params = new URLSearchParams(location.search);
  const pre = params.get('ch');
  const panel = document.createElement('div');
  panel.className = 'panel';
  const row = (label, chips) => `<div class="panel-row"><span class="panel-label">${label}</span><div class="panel-chips">${chips}</div></div>`;
  const chip = (attr, val, text, on) => `<button type="button" class="chip${on ? ' is-on' : ''}" data-${attr}="${val}">${text}</button>`;
  panel.innerHTML =
    row('Chapters', chip('ch', 'all', 'All', !pre) + chapters.map((c) => chip('ch', c.slug, esc(c.t), pre === c.slug)).join('')) +
    row('Difficulty', ['Any', 'Easy', 'Medium', 'Hard'].map((t, i) => chip('d', i, t, i === 0)).join('')) +
    row('How many', [5, 10, 20, 40].map((n) => chip('n', n, n, n === 10)).join('')) +
    `<button type="button" class="btn btn-primary" id="goDrill">Start drill</button>`;
  app.appendChild(panel);
  const mount = document.createElement('div');
  app.appendChild(mount);
  panel.addEventListener('click', (e) => {
    const c = e.target.closest('.chip');
    if (!c) return;
    if (c.dataset.ch) window.Fin.pickChapters(panel, c);
    else {
      const attr = c.dataset.d !== undefined ? 'data-d' : 'data-n';
      panel.querySelectorAll(`[${attr}]`).forEach((x) => x.classList.toggle('is-on', x === c));
    }
  });
  panel.querySelector('#goDrill').onclick = async () => {
    const on = [...panel.querySelectorAll('[data-ch].is-on')].map((x) => x.dataset.ch);
    const chs = on.includes('all') ? chapters.map((c) => c.slug) : on;
    const d = +panel.querySelector('[data-d].is-on').dataset.d;
    const n = +panel.querySelector('[data-n].is-on').dataset.n;
    mount.innerHTML = '<p class="quiz-intro">Loading…</p>';
    let pool = (await Promise.all(chs.map(load))).flat().filter((q) => q.sub !== 'exam' && (!d || q.d === d));
    const p = window.Fin.load();
    pool = pool.map((q) => [Math.random() + (leafIds(q).every((id) => p[id] && p[id].c) ? 1 : 0), q]).sort((a, b) => a[0] - b[0]).map((x) => x[1]);
    const pick = pool.slice(0, n);
    if (!pick.length) { mount.innerHTML = '<p>No questions match. Loosen the filters.</p>'; return; }
    window.Quiz.practiceList(mount, pick, { decorate, noToolbar: true, page: 40 });
    mount.scrollIntoView({ behavior: 'smooth' });
  };
  if (pre) panel.querySelector('#goDrill').click();
})();
