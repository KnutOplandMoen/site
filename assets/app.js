// Global behaviour: theme, mobile nav, search, progress display, countdown, TOC highlight.
(function () {
  'use strict';
  const KEY = 'fin401:progress';

  // ---------------- progress store (shared with quiz.js)
  const Fin = (window.Fin = window.Fin || {});
  let cache = null;
  Fin.load = function () {
    if (cache) return cache;
    try { cache = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { cache = {}; }
    return cache;
  };
  Fin.get = (id) => Fin.load()[id];
  Fin.record = function (id, correct) {
    const p = Fin.load();
    const prev = p[id] || { c: 0, n: 0 };
    p[id] = { c: correct ? 1 : 0, n: prev.n + 1, t: Date.now(), ever: prev.ever || (correct ? 1 : 0) };
    try { localStorage.setItem(KEY, JSON.stringify(p)); } catch (e) {}
    document.dispatchEvent(new CustomEvent('fin:progress'));
  };
  Fin.reset = function () { cache = {}; localStorage.removeItem(KEY); document.dispatchEvent(new CustomEvent('fin:progress')); };
  let qindexP = null;
  Fin.qindex = () => (qindexP = qindexP || fetch('/data/qindex.json').then((r) => r.json()).catch(() => ({})));

  // ---------------- theme
  const themeBtn = document.getElementById('themeBtn');
  if (themeBtn) themeBtn.addEventListener('click', () => {
    const cur = document.documentElement.dataset.theme || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    const next = cur === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem('fin401:theme', next); } catch (e) {}
  });
  if (!document.documentElement.dataset.theme && matchMedia('(prefers-color-scheme: dark)').matches) document.documentElement.dataset.theme = 'dark';

  // ---------------- mobile nav
  const menuBtn = document.getElementById('menuBtn');
  const scrim = document.getElementById('scrim');
  const setNav = (open) => { document.body.classList.toggle('nav-open', open); menuBtn && menuBtn.setAttribute('aria-expanded', String(open)); };
  menuBtn && menuBtn.addEventListener('click', () => setNav(!document.body.classList.contains('nav-open')));
  scrim && scrim.addEventListener('click', () => setNav(false));
  const cur = document.querySelector('.sidebar .is-current');
  if (cur) cur.scrollIntoView({ block: 'center' });

  // ---------------- search
  const input = document.getElementById('searchInput');
  const box = document.getElementById('searchResults');
  let index = null, active = -1;
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  function loadIndex() {
    if (!index) index = fetch('/data/search.json').then((r) => r.json()).catch(() => []);
    return index;
  }
  function snippet(text, terms) {
    const low = text.toLowerCase();
    let pos = -1;
    for (const t of terms) { pos = low.indexOf(t); if (pos >= 0) break; }
    if (pos < 0) return esc(text.slice(0, 120)) + '…';
    const start = Math.max(0, pos - 50);
    let s = esc(text.slice(start, start + 160));
    for (const t of terms) s = s.replace(new RegExp('(' + t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')', 'ig'), '<mark>$1</mark>');
    return (start ? '…' : '') + s + '…';
  }
  async function doSearch() {
    const q = input.value.trim().toLowerCase();
    if (q.length < 2) { box.hidden = true; return; }
    const terms = q.split(/\s+/).filter(Boolean);
    const data = await loadIndex();
    const scored = [];
    for (const d of data) {
      const t = d.t.toLowerCase(), h = (d.h || '').toLowerCase(), x = d.x.toLowerCase();
      let s = 0, all = true;
      for (const term of terms) {
        let ts = 0;
        if (t.includes(term)) ts += 10;
        if (h.includes(term)) ts += 4;
        const n = x.split(term).length - 1;
        ts += Math.min(n, 6);
        if (!ts) all = false;
        s += ts;
      }
      if (all && s) scored.push([s, d]);
    }
    scored.sort((a, b) => b[0] - a[0]);
    active = -1;
    box.innerHTML = scored.length
      ? scored.slice(0, 9).map(([, d]) => `<a href="${d.u}"><b>${esc(d.t)}</b><small>${esc(d.c)}</small><span class="snip">${snippet(d.x, terms)}</span></a>`).join('')
      : '<div class="search-empty">No matches. Try another term (e.g. "annuity", "beta", "put-call").</div>';
    box.hidden = false;
  }
  if (input) {
    let tmr;
    input.addEventListener('input', () => { clearTimeout(tmr); tmr = setTimeout(doSearch, 120); });
    input.addEventListener('focus', loadIndex);
    input.addEventListener('keydown', (e) => {
      const links = [...box.querySelectorAll('a')];
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault();
        active = Math.max(0, Math.min(links.length - 1, active + (e.key === 'ArrowDown' ? 1 : -1)));
        links.forEach((l, i) => l.classList.toggle('is-active', i === active));
      } else if (e.key === 'Enter' && links.length) {
        location.href = (links[active] || links[0]).href;
      } else if (e.key === 'Escape') { box.hidden = true; input.blur(); }
    });
    document.addEventListener('click', (e) => { if (!e.target.closest('.search')) box.hidden = true; });
    document.addEventListener('keydown', (e) => {
      if (e.key === '/' && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) { e.preventDefault(); input.focus(); }
    });
  }

  // ---------------- progress display
  async function paintProgress() {
    const qi = await Fin.qindex();
    const p = Fin.load();
    const pct = (ids) => (ids.length ? ids.filter((id) => p[id] && p[id].c).length / ids.length : 0);
    let tot = 0, done = 0;
    for (const [ch, d] of Object.entries(qi)) {
      const ids = [...Object.values(d.subs).flat(), ...d.exam];
      const r = pct(ids);
      tot += ids.length; done += ids.filter((id) => p[id] && p[id].c).length;
      document.querySelectorAll(`.prog-dot[data-ch="${ch}"]`).forEach((el) => el.style.setProperty('--p', (r * 100).toFixed(0) + '%'));
      document.querySelectorAll(`.ring[data-ch="${ch}"]`).forEach((el) => {
        el.style.setProperty('--off', (97.4 * (1 - r)).toFixed(1));
        el.querySelector('i').textContent = Math.round(r * 100) + '%';
      });
      for (const [sub, sids] of Object.entries(d.subs))
        document.querySelectorAll(`.prog-bar[data-ch="${ch}"][data-sub="${sub}"]`).forEach((el) => el.style.setProperty('--p', (pct(sids) * 100).toFixed(0) + '%'));
    }
    const ov = document.getElementById('overallProgress');
    if (ov) {
      ov.querySelector('.overall-bar').style.setProperty('--p', tot ? ((done / tot) * 100).toFixed(1) + '%' : '0%');
      ov.querySelector('span').textContent = `${done} of ${tot} questions answered correctly`;
    }
  }
  if (document.querySelector('.prog-dot, .ring, .prog-bar, #overallProgress')) {
    paintProgress();
    document.addEventListener('fin:progress', paintProgress);
  }

  // ---------------- countdown
  document.querySelectorAll('.countdown[data-date]').forEach((el) => {
    const d = el.dataset.date;
    if (!d) return;
    const target = new Date(d + 'T09:00:00');
    const days = Math.ceil((target - new Date()) / 86400000);
    const num = el.querySelector('.cd-num');
    if (days > 0) num.textContent = days;
    else { num.textContent = '✓'; el.querySelector('.cd-label').textContent = 'Final exam done'; }
  });

  // ---------------- TOC highlight
  const tocLinks = [...document.querySelectorAll('.toc a')];
  if (tocLinks.length && 'IntersectionObserver' in window) {
    const map = new Map(tocLinks.map((a) => [decodeURIComponent(a.hash.slice(1)), a]));
    const io = new IntersectionObserver((entries) => {
      for (const e of entries)
        if (e.isIntersecting) {
          tocLinks.forEach((a) => a.classList.remove('is-active'));
          const a = map.get(e.target.id);
          a && a.classList.add('is-active');
        }
    }, { rootMargin: '-20% 0px -70% 0px' });
    map.forEach((_, id) => { const el = document.getElementById(id); el && io.observe(el); });
  }
})();
