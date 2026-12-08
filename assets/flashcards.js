// Flashcards: filter by chapter, flip, mark known / again (stored locally).
(function () {
  'use strict';
  const app = document.getElementById('flashApp');
  if (!app) return;
  const { cards, chapters } = JSON.parse(document.getElementById('flash-data').textContent);
  const KEY = 'fin401:flash';
  let known = {};
  try { known = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) {}
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(known)); } catch (e) {} };
  const cid = (c) => c.ch + '|' + c.f.replace(/<[^>]+>/g, '').slice(0, 80);
  const pre = new URLSearchParams(location.search).get('ch');
  let sel = new Set(pre ? [pre] : chapters.map((c) => c.slug));
  let hideKnown = false, deck = [], i = 0;

  if (!cards.length) { app.innerHTML = '<p>No flashcards yet.</p>'; return; }
  app.innerHTML = `<div class="panel"><div class="panel-row"><span>Chapters</span>${chapters.map((c) => `<button type="button" class="chip${sel.has(c.slug) ? ' is-on' : ''}" data-ch="${c.slug}">${c.n}. ${c.t}</button>`).join('')}</div>
  <div class="panel-row"><span>Options</span><button type="button" class="chip" data-hide>Hide cards I know</button><button type="button" class="chip" data-shuffle>Shuffle</button></div></div>
  <div class="flash-meta"><span id="fPos"></span><span id="fKnown"></span></div>
  <div class="flashcard" id="fCard" tabindex="0"><div class="flash-inner"><div class="flash-face flash-front"><div id="fFront"></div></div><div class="flash-face flash-back"><div id="fBack"></div></div></div></div>
  <div class="flash-controls"><button class="btn" id="fPrev">← Again</button><button class="btn" id="fFlip">Flip (Space)</button><button class="btn btn-primary" id="fNext">Know it →</button></div>`;
  const $ = (id) => document.getElementById(id);
  function build(shuffle) {
    deck = cards.filter((c) => sel.has(c.ch) && !(hideKnown && known[cid(c)]));
    if (shuffle) deck = deck.map((c) => [Math.random(), c]).sort((a, b) => a[0] - b[0]).map((x) => x[1]);
    i = 0;
    show();
  }
  function show() {
    const card = $('fCard');
    card.classList.remove('flipped');
    if (!deck.length) { $('fFront').innerHTML = 'No cards in this selection 🎉'; $('fBack').innerHTML = ''; $('fPos').textContent = ''; return; }
    const c = deck[i];
    $('fFront').innerHTML = `<small style="display:block;font-family:var(--sans);font-size:.75rem;color:var(--muted);margin-bottom:8px">Chapter ${c.n}</small>${c.f}`;
    $('fBack').innerHTML = c.b;
    $('fPos').textContent = `Card ${i + 1} of ${deck.length}`;
    $('fKnown').textContent = `${deck.filter((x) => known[cid(x)]).length} marked known`;
  }
  const flip = () => $('fCard').classList.toggle('flipped');
  const step = (k) => {
    if (!deck.length) return;
    known[cid(deck[i])] = k ? 1 : 0;
    save();
    i = (i + 1) % deck.length;
    show();
  };
  $('fCard').onclick = flip;
  $('fFlip').onclick = flip;
  $('fNext').onclick = () => step(true);
  $('fPrev').onclick = () => step(false);
  document.addEventListener('keydown', (e) => {
    if (/INPUT|TEXTAREA/.test(document.activeElement.tagName)) return;
    if (e.key === ' ') { e.preventDefault(); flip(); }
    if (e.key === 'ArrowRight') step(true);
    if (e.key === 'ArrowLeft') step(false);
  });
  app.querySelector('.panel').addEventListener('click', (e) => {
    const b = e.target.closest('.chip');
    if (!b) return;
    if (b.dataset.ch) { b.classList.toggle('is-on'); sel.has(b.dataset.ch) ? sel.delete(b.dataset.ch) : sel.add(b.dataset.ch); build(); }
    else if (b.hasAttribute('data-hide')) { hideKnown = !hideKnown; b.classList.toggle('is-on'); build(); }
    else if (b.hasAttribute('data-shuffle')) build(true);
  });
  build();
})();
