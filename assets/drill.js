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
      head.innerHTML = `<h3>${wrong.length} question${wrong.length === 1 ? '' : 's'} to revisit</h3><p class="quiz-intro" style="margin:0">You have attempted ${attempted} questions on this device. Solve a question correctly to remove it from this list (reload to refresh).</p>`;
      const reset = document.createElement('button');
      reset.className = 'btn btn-small';
      reset.textContent = 'Reset all progress';
      reset.style.marginTop = '10px';
      reset.onclick = () => { if (reset.dataset.armed) { window.Fin.reset(); location.reload(); } else { reset.dataset.armed = 1; reset.textContent = 'Click again to confirm reset'; } };
      head.appendChild(reset);
      app.appendChild(head);
      if (!wrong.length) { app.insertAdjacentHTML('beforeend', '<p>Nothing here yet — either you are flawless or you have not started. Try a <a href="/practice/">random drill</a>.</p>'); return; }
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
  panel.innerHTML = `<h3>Build a drill</h3>
  <div class="panel-row"><span>Chapters</span>${chapters.map((c) => `<button type="button" class="chip${!pre || pre === c.slug ? ' is-on' : ''}" data-ch="${c.slug}">${c.n}. ${esc(c.t)}</button>`).join('')}</div>
  <div class="panel-row"><span>Difficulty</span>${['Any', 'Easy', 'Medium', 'Hard'].map((t, i) => `<button type="button" class="chip${i === 0 ? ' is-on' : ''}" data-d="${i}">${t}</button>`).join('')}</div>
  <div class="panel-row"><span>Questions</span>${[5, 10, 20, 40].map((n) => `<button type="button" class="chip${n === 10 ? ' is-on' : ''}" data-n="${n}">${n}</button>`).join('')}</div>
  <div class="panel-row"><span>Options</span><button type="button" class="chip is-on" data-opt="unsolved">Prefer unsolved</button><button type="button" class="chip" data-opt="exam">Include chapter-exam questions</button></div>
  <button type="button" class="btn btn-primary" id="goDrill">Start drill</button>`;
  app.appendChild(panel);
  const mount = document.createElement('div');
  app.appendChild(mount);
  panel.addEventListener('click', (e) => {
    const c = e.target.closest('.chip');
    if (!c) return;
    if (c.dataset.ch || c.dataset.opt) c.classList.toggle('is-on');
    else {
      const attr = c.dataset.d !== undefined ? 'data-d' : 'data-n';
      panel.querySelectorAll(`[${attr}]`).forEach((x) => x.classList.toggle('is-on', x === c));
    }
  });
  panel.querySelector('#goDrill').onclick = async () => {
    const chs = [...panel.querySelectorAll('[data-ch].is-on')].map((x) => x.dataset.ch);
    const d = +panel.querySelector('[data-d].is-on').dataset.d;
    const n = +panel.querySelector('[data-n].is-on').dataset.n;
    const unsolved = panel.querySelector('[data-opt="unsolved"]').classList.contains('is-on');
    const exam = panel.querySelector('[data-opt="exam"]').classList.contains('is-on');
    if (!chs.length) { mount.innerHTML = '<p>Select at least one chapter.</p>'; return; }
    mount.innerHTML = '<p class="quiz-intro">Loading…</p>';
    let pool = (await Promise.all(chs.map(load))).flat().filter((q) => (exam || q.sub !== 'exam') && (!d || q.d === d));
    const p = window.Fin.load();
    pool = pool.map((q) => [Math.random() + (unsolved && leafIds(q).every((id) => p[id] && p[id].c) ? 1 : 0), q]).sort((a, b) => a[0] - b[0]).map((x) => x[1]);
    const pick = pool.slice(0, n);
    if (!pick.length) { mount.innerHTML = '<p>No questions match. Loosen the filters.</p>'; return; }
    window.Quiz.practiceList(mount, pick, { decorate });
    mount.scrollIntoView({ behavior: 'smooth' });
  };
  if (pre) panel.querySelector('#goDrill').click();
})();
