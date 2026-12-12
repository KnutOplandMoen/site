// Interactive questions: practice mode (check each) and exam mode (timed, submit all).
// Question types: mcq, multi, numeric, tf, open, group (scenario + parts).
(function () {
  'use strict';
  const Fin = (window.Fin = window.Fin || {});
  const record = (id, ok) => Fin.record && Fin.record(id, ok);
  const prior = (id) => (Fin.get ? Fin.get(id) : null);
  const h = (tag, attrs = {}, html = '') => {
    const el = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) {
      if (k === 'class') el.className = v;
      else if (k.startsWith('on')) el.addEventListener(k.slice(2), v);
      else if (v !== undefined && v !== null && v !== false) el.setAttribute(k, v);
    }
    if (html) el.innerHTML = html;
    return el;
  };
  const TYPE_LABEL = { mcq: 'Multiple choice', multi: 'Select all that apply', numeric: 'Numerical', tf: 'True / False', open: 'Short answer', group: 'Problem' };
  const LETTERS = 'ABCDEFGHIJ';

  function fmtNum(q) {
    const a = q.answer;
    let s;
    if (q.dec !== undefined) s = a.toLocaleString('en-US', { minimumFractionDigits: q.dec, maximumFractionDigits: q.dec });
    else s = a.toLocaleString('en-US', { maximumFractionDigits: Math.abs(a) >= 100 ? 2 : 4 });
    if (q.unit === '$') return (a < 0 ? '−$' : '$') + s.replace('-', '');
    if (q.unit === '%') return s + '%';
    return q.unit ? `${s} ${q.unit}` : s;
  }
  function parseNum(str) {
    if (str == null) return NaN;
    let s = String(str).trim().replace(/[\s,$€£]/g, '').replace(/−/g, '-');
    let neg = false;
    if (/^\(.*\)$/.test(s)) { neg = true; s = s.slice(1, -1); }
    s = s.replace(/%$/, '');
    let mult = 1;
    const m = s.match(/^(-?[\d.]+(?:e-?\d+)?)([kmb])$/i);
    if (m) { s = m[1]; mult = { k: 1e3, m: 1e6, b: 1e9 }[m[2].toLowerCase()]; }
    if (!/^-?(\d+\.?\d*|\.\d+)(e-?\d+)?$/i.test(s)) return NaN;
    const v = parseFloat(s) * mult;
    return neg ? -v : v;
  }
  const within = (x, q) => Math.abs(x - q.answer) <= Math.max(q.tol.abs || 0, (q.tol.rel || 0) * Math.abs(q.answer)) + 1e-12;

  // ------------------------------------------------------------------ single (leaf) question widget
  // returns { el, check(): {answered, correct}, reveal(), reset(), pts, max }
  function leaf(q, mode, label) {
    const root = h('div', { class: 'q-leaf' });
    const state = { answered: false, correct: false, graded: false, selfPts: null };
    const isExam = mode === 'exam';
    let input = null;
    root.appendChild(h('div', { class: 'q-prompt' }, (label ? `<span class="q-part-label">${label}</span>` : '') + q.prompt));

    if (q.type === 'mcq' || q.type === 'multi') {
      const wrap = h('div', { class: 'choices', role: q.type === 'mcq' ? 'radiogroup' : 'group' });
      const name = 'q-' + q.id + '-' + Math.random().toString(36).slice(2, 7);
      q.choices.forEach((c, i) => {
        const lab = h('label', { class: 'choice' });
        const inp = h('input', { type: q.type === 'mcq' ? 'radio' : 'checkbox', name, value: i });
        inp.addEventListener('change', () => {
          wrap.querySelectorAll('.choice').forEach((cl) => cl.classList.toggle('sel', cl.querySelector('input').checked));
          root.dispatchEvent(new Event('answer', { bubbles: true }));
        });
        lab.append(inp, h('span', { class: 'choice-letter' }, LETTERS[i] + '.'), h('span', { class: 'choice-text' }, c));
        wrap.appendChild(lab);
      });
      root.appendChild(wrap);
      input = {
        value: () => [...wrap.querySelectorAll('input')].filter((x) => x.checked).map((x) => +x.value),
        lock: (v) => wrap.querySelectorAll('input').forEach((x) => (x.disabled = v)),
        mark: () => {
          const ans = q.type === 'mcq' ? [q.answer] : q.answer;
          wrap.querySelectorAll('.choice').forEach((cl, i) => {
            const chk = cl.querySelector('input').checked;
            cl.classList.toggle('right', ans.includes(i) && chk);
            cl.classList.toggle('wrong', !ans.includes(i) && chk);
            cl.classList.toggle('missed', ans.includes(i) && !chk);
          });
        },
        clear: () => wrap.querySelectorAll('.choice').forEach((cl) => { cl.className = 'choice'; cl.querySelector('input').checked = false; }),
      };
    } else if (q.type === 'numeric') {
      const row = h('div', { class: 'num-row' });
      const pre = q.unit === '$' ? h('span', { class: 'unit' }, '$') : null;
      const inp = h('input', { type: 'text', inputmode: 'decimal', placeholder: q.unit === '%' ? 'e.g. 8.25' : 'your answer', 'aria-label': 'Answer' });
      inp.addEventListener('input', () => root.dispatchEvent(new Event('answer', { bubbles: true })));
      inp.addEventListener('keydown', (e) => { if (e.key === 'Enter' && !isExam) { e.preventDefault(); root.querySelector('.btn-check')?.click(); } });
      if (pre) row.appendChild(pre);
      row.appendChild(inp);
      if (q.unit && q.unit !== '$') row.appendChild(h('span', { class: 'unit' }, q.unit));
      root.appendChild(row);
      input = {
        value: () => inp.value,
        lock: (v) => (inp.disabled = v),
        mark: (ok) => { row.classList.toggle('right', ok); row.classList.toggle('wrong', !ok); },
        clear: () => { inp.value = ''; row.classList.remove('right', 'wrong'); },
      };
    } else if (q.type === 'tf') {
      const row = h('div', { class: 'tf-row' });
      let val = null;
      const bT = h('button', { type: 'button' }, 'True');
      const bF = h('button', { type: 'button' }, 'False');
      const pick = (v) => { val = v; bT.classList.toggle('sel', v === true); bF.classList.toggle('sel', v === false); root.dispatchEvent(new Event('answer', { bubbles: true })); };
      bT.onclick = () => pick(true);
      bF.onclick = () => pick(false);
      row.append(bT, bF);
      root.appendChild(row);
      let ta = null;
      if (q.explain) { ta = h('textarea', { placeholder: 'Explain briefly (exam style) — then compare with the solution.' }); root.appendChild(ta); }
      input = {
        value: () => val,
        lock: (v) => { bT.disabled = bF.disabled = v; },
        mark: () => {
          [bT, bF].forEach((b) => b.classList.remove('right', 'wrong'));
          const btn = q.answer ? bT : bF;
          btn.classList.add('right');
          if (val !== null && val !== q.answer) (val ? bT : bF).classList.add('wrong');
        },
        clear: () => { val = null; [bT, bF].forEach((b) => (b.className = '')); if (ta) ta.value = ''; },
      };
    } else if (q.type === 'open') {
      const ta = h('textarea', { placeholder: 'Write your answer, then reveal the model answer and grade yourself.' });
      ta.addEventListener('input', () => root.dispatchEvent(new Event('answer', { bubbles: true })));
      root.appendChild(ta);
      input = { value: () => ta.value, lock: (v) => (ta.readOnly = v), mark: () => {}, clear: () => (ta.value = '') };
    }

    const fb = h('div', { class: 'feedback', hidden: true });
    const sol = h('div', { class: 'q-solution', hidden: true }, `<div class="q-solution-label">${q.type === 'open' ? 'Model answer' : 'Solution'}</div>${q.sol || '<p>No worked solution provided.</p>'}${q.src ? `<div class="q-src">Source: ${q.src}</div>` : ''}`);
    const actions = h('div', { class: 'q-actions' });
    root.append(actions, fb, sol);

    function evaluate() {
      const v = input.value();
      if (q.type === 'mcq') return { answered: v.length > 0, correct: v[0] === q.answer };
      if (q.type === 'multi') return { answered: v.length > 0, correct: v.length === q.answer.length && v.every((x) => q.answer.includes(x)) };
      if (q.type === 'numeric') {
        const x = parseNum(v);
        return { answered: String(v).trim() !== '', correct: !isNaN(x) && within(x, q), x };
      }
      if (q.type === 'tf') return { answered: v !== null, correct: v === q.answer };
      if (q.type === 'open') return { answered: String(v).trim() !== '', correct: null };
    }

    function showFeedback(r) {
      fb.hidden = false;
      if (q.type === 'open') {
        fb.className = 'feedback neutral';
        fb.innerHTML = '';
        const sg = h('div', { class: 'self-grade' }, '<span>How did you do?</span>');
        const mk = (txt, val) => h('button', { type: 'button', class: 'btn btn-small', onclick: () => {
          state.selfPts = val; state.correct = val === 1; state.graded = true;
          record(q.id, val === 1);
          sg.querySelectorAll('button').forEach((b) => b.classList.remove('btn-primary'));
          event.currentTarget.classList.add('btn-primary');
          root.dispatchEvent(new CustomEvent('selfgrade', { bubbles: true }));
        } }, txt);
        sg.append(mk('Got it', 1), mk('Partly', 0.5), mk('Missed it', 0));
        fb.appendChild(sg);
        return;
      }
      if (!r.answered) { fb.className = 'feedback bad'; fb.innerHTML = `Not answered. Correct answer: <b>${answerText()}</b>`; return; }
      if (r.correct) { fb.className = 'feedback ok'; fb.innerHTML = q.type === 'numeric' ? `Correct <span style="font-weight:400">(exact: ${fmtNum(q)})</span>` : 'Correct'; }
      else {
        fb.className = 'feedback bad';
        let extra = '';
        if (q.type === 'numeric' && !isNaN(r.x)) {
          if (q.unit === '%' && within(r.x * 100, q)) extra = ' — it looks like you entered a decimal; this answer is in percent.';
          else if (within(-r.x, q)) extra = ' — check the sign.';
          else if (q.answer && Math.abs(r.x / q.answer - 1) < 0.05) extra = ' — close! Check rounding or timing conventions.';
        }
        if (q.type === 'numeric' && isNaN(r.x)) extra = ' — could not read your number.';
        fb.innerHTML = `Not quite${extra}. Correct answer: <b>${answerText()}</b>`;
      }
    }
    function answerText() {
      if (q.type === 'mcq') return LETTERS[q.answer];
      if (q.type === 'multi') return q.answer.map((i) => LETTERS[i]).join(', ');
      if (q.type === 'numeric') return fmtNum(q);
      if (q.type === 'tf') return q.answer ? 'True' : 'False';
      return '';
    }

    function check(silent) {
      const r = evaluate();
      state.answered = r.answered;
      state.correct = r.correct;
      state.graded = q.type !== 'open';
      input.lock(true);
      input.mark(r.correct);
      showFeedback(r);
      sol.hidden = false;
      if (q.type !== 'open' && (r.answered || !silent)) record(q.id, !!r.correct);
      return r;
    }
    function reset() {
      input.clear(); input.lock(false); fb.hidden = true; sol.hidden = true;
      state.answered = state.correct = state.graded = false; state.selfPts = null;
      renderActions();
    }

    function renderActions() {
      actions.innerHTML = '';
      if (isExam) return;
      const checkBtn = h('button', { type: 'button', class: 'btn btn-primary btn-small btn-check' }, q.type === 'open' ? 'Show model answer' : 'Check');
      checkBtn.onclick = () => {
        const r = evaluate();
        if (!r.answered && q.type !== 'open') { fb.hidden = false; fb.className = 'feedback neutral'; fb.textContent = 'Enter an answer first (or use "Show solution").'; return; }
        check();
        actions.innerHTML = '';
        const again = h('button', { type: 'button', class: 'btn btn-small' }, 'Try again');
        again.onclick = reset;
        actions.appendChild(again);
        root.dispatchEvent(new CustomEvent('checked', { bubbles: true }));
      };
      const showBtn = h('button', { type: 'button', class: 'btn btn-ghost btn-small' }, 'Show solution');
      showBtn.onclick = () => { sol.hidden = !sol.hidden; showBtn.textContent = sol.hidden ? 'Show solution' : 'Hide solution'; };
      actions.append(checkBtn);
      if (q.type !== 'open') actions.append(showBtn);
    }
    renderActions();

    return {
      el: root,
      q,
      state,
      check: () => check(true),
      isAnswered: () => evaluate().answered,
      max: q.pts || 1,
      score: () => (q.type === 'open' ? (state.selfPts || 0) * (q.pts || 1) : state.correct ? q.pts || 1 : 0),
    };
  }

  // ------------------------------------------------------------------ card (leaf or group)
  // Exam prompts start with "Question 3 (12 points)."; the label above already says that.
  const trimLabel = (html) => html.replace(/(<strong>)\s*Question \d+ \(\d+ points?\)[.:]?\s*/, '$1').replace(/<strong><\/strong>\s*/, '');
  function card(q, mode, num) {
    const el = h('div', { class: 'q', 'data-id': q.id });
    const leafIds = q.type === 'group' ? q.parts.map((p) => p.id) : [q.id];
    const done = leafIds.every((id) => prior(id) && prior(id).c);
    const tried = leafIds.some((id) => prior(id));
    const bits = [`<span class="q-num">${num ? 'Question ' + num : 'Check yourself'}</span>`];
    if (mode === 'exam') { if (q.pts) bits.push(`<span>${q.pts} point${q.pts === 1 ? '' : 's'}</span>`); }
    else {
      if (num) bits.push(`<span>${['', 'Easy', 'Medium', 'Hard'][q.d] || ''}</span>`);
      if (tried) bits.push(`<span class="q-status ${done ? 'ok' : 'bad'}">${done ? 'Solved' : 'Try again'}</span>`);
    }
    el.appendChild(h('div', { class: 'q-label' }, bits.join('')));
    let leaves;
    if (q.type === 'group') {
      el.appendChild(h('div', { class: 'q-scenario q-prompt' }, trimLabel(q.prompt)));
      leaves = q.parts.map((p, i) => {
        const lf = leaf(p, mode, `${String.fromCharCode(97 + i)})`);
        const wrap = h('div', { class: 'q-part' });
        wrap.appendChild(lf.el);
        el.appendChild(wrap);
        return lf;
      });
      if (q.sol) el.appendChild(h('details', { class: 'reveal' }, `<summary>Overall discussion</summary><div class="reveal-body">${q.sol}</div>`));
    } else {
      leaves = [leaf(q, mode, '')];
      el.appendChild(leaves[0].el);
    }
    return { el, q, leaves, solved: done };
  }

  // ------------------------------------------------------------------ lists
  function practiceList(mount, questions, opts = {}) {
    mount.innerHTML = '';
    const total = questions.reduce((s, q) => s + (q.type === 'group' ? q.parts.length : 1), 0);
    const bar = h('div', { class: 'quiz-toolbar' });
    const listEl = h('div', { class: 'quiz-list' });
    const filt = { d: 0, hideSolved: false };
    const PAGE = opts.page || 5;
    let limit = PAGE;
    const score = h('span', { class: 'quiz-score' });
    const ids = questions.flatMap((q) => (q.type === 'group' ? q.parts.map((p) => p.id) : [q.id]));
    const paintScore = () => { const n = ids.filter((id) => prior(id) && prior(id).c).length; score.textContent = `${n} of ${total} solved`; };
    const chips = [['All', 0], ['Easy', 1], ['Medium', 2], ['Hard', 3]].map(([t, d]) => {
      const c = h('button', { type: 'button', class: 'chip' + (d === 0 ? ' is-on' : '') }, t);
      c.onclick = () => { filt.d = d; limit = PAGE; chips.forEach((x) => x.classList.toggle('is-on', x === c)); draw(); };
      return c;
    });
    const hide = h('button', { type: 'button', class: 'chip' }, 'Hide solved');
    hide.onclick = () => { filt.hideSolved = !filt.hideSolved; limit = PAGE; hide.classList.toggle('is-on', filt.hideSolved); draw(); };
    if (!opts.noToolbar) {
      bar.append(...chips, hide, h('span', { class: 'spacer' }), score);
      mount.appendChild(bar);
    }
    mount.appendChild(listEl);
    const more = h('div', { class: 'more' });
    mount.appendChild(more);
    // Show a few questions at a time; "Show more" appends without touching answers already typed.
    let queue = [], shown = 0;
    function draw() {
      listEl.innerHTML = '';
      shown = 0;
      queue = questions.filter((q) => {
        if (filt.d && q.d !== filt.d) return false;
        const lids = q.type === 'group' ? q.parts.map((p) => p.id) : [q.id];
        return !(filt.hideSolved && lids.every((id) => prior(id) && prior(id).c));
      });
      if (!queue.length) listEl.appendChild(h('p', { class: 'quiz-intro' }, 'No questions match this filter.'));
      extend();
    }
    function extend() {
      for (const q of queue.slice(shown, limit)) {
        const c = card(q, 'practice', questions.indexOf(q) + 1);
        if (opts.decorate) opts.decorate(c, q);
        listEl.appendChild(c.el);
      }
      shown = Math.min(limit, queue.length);
      more.innerHTML = '';
      const left = queue.length - shown;
      if (left <= 0) return;
      more.append(h('button', { type: 'button', class: 'btn', onclick: () => { limit += PAGE; extend(); } }, `Show ${Math.min(PAGE, left)} more`));
      if (left > PAGE) more.append(h('button', { type: 'button', class: 'btn btn-ghost show-all', onclick: () => { limit = Infinity; extend(); } }, `Show all ${queue.length}`));
    }
    draw();
    paintScore();
    document.addEventListener('fin:progress', paintScore);
  }

  function examList(block, mount, questions) {
    const examId = block.dataset.examId;
    const minutes = +block.dataset.minutes || 0;
    const key = 'fin401:exam:' + examId;
    let best = null;
    try { best = JSON.parse(localStorage.getItem(key)); } catch (e) {}
    const maxPts = questions.reduce((s, q) => s + (q.pts || 1), 0);
    mount.innerHTML = '';
    const start = h('div', { class: 'exam-start' }, `<p>Answer everything, then submit to see your score and the full solutions. You grade written answers yourself against a model answer.</p>${best ? `<p><b>Your best so far:</b> ${best.best}/${best.total} (${Math.round((100 * best.best) / best.total)}%)</p>` : ''}`);
    const acts = h('div', { class: 'q-actions' });
    const go = (timed) => () => { start.remove(); run(timed); };
    if (minutes) acts.append(h('button', { type: 'button', class: 'btn btn-primary', onclick: go(true) }, `Start timed (${minutes} min)`));
    acts.append(h('button', { type: 'button', class: 'btn' + (minutes ? '' : ' btn-primary'), onclick: go(false) }, minutes ? 'Start untimed' : 'Start exam'));
    start.appendChild(acts);
    mount.appendChild(start);

    function run(timed) {
      const ebar = h('div', { class: 'exam-bar' });
      const timer = h('span', { class: 'timer' }, timed ? fmtTime(minutes * 60) : '0:00');
      const prog = h('span', { class: 'exam-prog' });
      const submit = h('button', { type: 'button', class: 'btn btn-primary btn-small' }, 'Submit');
      ebar.append(timer, prog, h('span', { class: 'spacer' }), submit);
      mount.appendChild(ebar);
      const cards = questions.map((q, i) => card(q, 'exam', i + 1));
      const leaves = cards.flatMap((c) => c.leaves);
      cards.forEach((c) => mount.appendChild(c.el));
      const paint = () => (prog.textContent = `${leaves.filter((l) => l.isAnswered()).length}/${leaves.length} answered`);
      paint();
      mount.addEventListener('answer', paint);
      const t0 = Date.now();
      const tick = setInterval(() => {
        const el = Math.floor((Date.now() - t0) / 1000);
        if (timed) {
          const left = minutes * 60 - el;
          timer.textContent = fmtTime(Math.max(0, left));
          timer.classList.toggle('low', left < 300);
          if (left <= 0) { clearInterval(tick); finish(true); }
        } else timer.textContent = fmtTime(el);
      }, 1000);
      submit.onclick = () => {
        const un = leaves.filter((l) => !l.isAnswered()).length;
        if (un && !confirmInline(submit, `${un} unanswered — submit anyway?`)) return;
        clearInterval(tick);
        finish(false);
      };
      let result = null;
      function finish(timeUp) {
        leaves.forEach((l) => l.check());
        submit.remove();
        timer.textContent = timeUp ? "Time's up" : 'Submitted';
        result = h('div', { class: 'exam-result' });
        mount.insertBefore(result, ebar.nextSibling);
        const paintResult = () => {
          const pts = Math.round(leaves.reduce((s, l) => s + l.score(), 0) * 10) / 10;
          const pendingOpen = leaves.filter((l) => l.q.type === 'open' && !l.state.graded).length;
          result.innerHTML = `<h3>Result</h3><div class="big">${pts} / ${maxPts}</div><p>${Math.round((100 * pts) / maxPts)}% · ${leaves.filter((l) => l.state.correct).length} of ${leaves.length} fully correct${pendingOpen ? ` · <b>${pendingOpen} open answer(s) still to self-grade below</b>` : ''}. Wrong answers are collected on the <a href="/review/">Review mistakes</a> page.</p>`;
          const rec = { best: Math.max(pts, best ? best.best : 0), last: pts, total: maxPts, t: Date.now() };
          try { localStorage.setItem(key, JSON.stringify(rec)); } catch (e) {}
        };
        paintResult();
        mount.addEventListener('selfgrade', paintResult);
        const again = h('button', { type: 'button', class: 'btn btn-small', onclick: () => location.reload() }, 'Retake');
        ebar.appendChild(again);
        result.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  }
  function confirmInline(btn, msg) {
    if (btn.dataset.armed) return true;
    btn.dataset.armed = '1';
    btn.textContent = msg;
    setTimeout(() => { delete btn.dataset.armed; btn.textContent = 'Submit'; }, 4000);
    return false;
  }
  const fmtTime = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;

  // ------------------------------------------------------------------ boot
  window.Quiz = { card, practiceList, examList };
  function boot() {
    const byId = new Map();
    const blocks = [...document.querySelectorAll('.quiz-block')];
    const data = new Map();
    for (const b of blocks) {
      const s = document.getElementById('qset-' + b.dataset.qset);
      if (!s) continue;
      const qs = JSON.parse(s.textContent);
      data.set(b, qs);
      qs.forEach((q) => byId.set(q.id, q));
    }
    // inline "check yourself" questions placed in lesson prose: <div data-q="question-id"></div>
    const inline = new Set();
    document.querySelectorAll('.prose [data-q]').forEach((el) => {
      const q = byId.get(el.dataset.q);
      if (!q) { el.textContent = '[missing question ' + el.dataset.q + ']'; return; }
      inline.add(q.id);
      const c = card(q, 'practice', 0);
      c.el.classList.add('inline-q');
      el.replaceWith(c.el);
    });
    for (const b of blocks) {
      const qs = data.get(b) || [];
      const mount = b.querySelector('.quiz-mount');
      if (b.dataset.mode === 'exam') examList(b, mount, qs);
      else practiceList(mount, qs.filter((q) => !inline.has(q.id)));
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
