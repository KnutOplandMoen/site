// Global behaviour: progress store, search, progress text, countdown.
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
  // chapter chips: "All", or any set of single chapters
  Fin.pickChapters = function (root, chip) {
    const all = root.querySelector('[data-ch="all"]');
    if (chip === all) root.querySelectorAll('[data-ch]').forEach((x) => x.classList.toggle('is-on', x === all));
    else { chip.classList.toggle('is-on'); all.classList.toggle('is-on', !root.querySelector('[data-ch].is-on:not([data-ch="all"])')); }
  };
  let qindexP = null;
  Fin.qindex = () => (qindexP = qindexP || fetch('/data/qindex.json').then((r) => r.json()).catch(() => ({})));

  // ---------------- search field behind an icon on phones
  const searchBtn = document.getElementById('searchBtn');
  const setSearch = (open) => {
    document.body.classList.toggle('search-open', open);
    searchBtn.setAttribute('aria-expanded', String(open));
    if (open) document.getElementById('searchInput').focus();
  };
  if (searchBtn) searchBtn.addEventListener('click', () => setSearch(!document.body.classList.contains('search-open')));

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
      ? scored.slice(0, 7).map(([, d]) => `<a href="${d.u}"><b>${esc(d.t)}</b><small>${snippet(d.x, terms)}</small></a>`).join('')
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
      } else if (e.key === 'Escape') { box.hidden = true; input.blur(); searchBtn && setSearch(false); }
    });
    document.addEventListener('click', (e) => { if (!e.target.closest('.search, .search-btn')) { box.hidden = true; searchBtn && setSearch(false); } });
    document.addEventListener('keydown', (e) => {
      if (e.key === '/' && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) { e.preventDefault(); input.focus(); }
    });
  }

  // ---------------- progress text on cards
  async function paintProgress() {
    const qi = await Fin.qindex();
    const p = Fin.load();
    const solved = (ids) => ids.filter((id) => p[id] && p[id].c).length;
    document.querySelectorAll('.card-meta[data-ch]').forEach((el) => {
      const d = qi[el.dataset.ch];
      if (!d) return;
      const ids = el.dataset.sub ? d.subs[el.dataset.sub] || [] : [...Object.values(d.subs).flat(), ...d.exam];
      const n = solved(ids);
      if (!n) return;
      el.textContent = el.dataset.sub ? `${n} of ${ids.length} solved` : `${Math.max(1, Math.round((100 * n) / ids.length))}% solved`;
      el.classList.add('is-done');
    });
  }
  if (document.querySelector('.card-meta[data-ch]')) {
    paintProgress();
    window.addEventListener('pageshow', (e) => { if (e.persisted) { cache = null; paintProgress(); } });
  }

  // ---------------- countdown
  document.querySelectorAll('.countdown[data-date]').forEach((el) => {
    if (!el.dataset.date) return;
    const today = new Date(); today.setHours(0, 0, 0, 0);
    const days = Math.round((new Date(el.dataset.date + 'T00:00:00') - today) / 86400000);
    if (days >= 0) el.textContent = days === 0 ? 'Today, 1:30pm' : days === 1 ? 'Tomorrow, 1:30pm' : `${days} days left`;
  });
})();
