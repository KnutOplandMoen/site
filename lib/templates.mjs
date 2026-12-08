// HTML templates. All URLs are absolute and directory-style ("/ch/npv/annuities/").
import { escapeHtml as esc } from './markdown.mjs';

export const SITE = {
  name: '15.401 Companion',
  course: '15.401 Managerial Finance',
};

export function jsonScript(id, data) {
  return `<script type="application/json" id="${id}">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`;
}

const LOGO = `<svg class="logo" viewBox="0 0 32 32" aria-hidden="true"><rect x="1" y="1" width="30" height="30" rx="7" class="logo-bg"/><path d="M7 23 L7 19 M12 23 L12 15 M17 23 L17 12 M22 23 L22 9" class="logo-bars"/><path d="M6 13 C 12 13, 18 9, 26 6" class="logo-curve"/></svg>`;

function sidebar(course, current) {
  const parts = course.parts
    .map((p) => {
      const chs = p.chapters
        .map((ch) => {
          const active = current.chapter === ch.slug;
          const subs = active
            ? `<ul class="nav-subs">${ch.subs
                .map(
                  (s) =>
                    `<li><a href="${s.url}" class="${current.url === s.url ? 'is-current' : ''}"><span class="nav-num">${ch.num}.${s.num}</span>${esc(s.title)}</a></li>`
                )
                .join('')}<li><a href="${ch.url}exam/" class="nav-exam ${current.url === ch.url + 'exam/' ? 'is-current' : ''}"><span class="nav-num">✎</span>Chapter exam</a></li></ul>`
            : '';
          return `<li class="${active ? 'is-open' : ''}"><a href="${ch.url}" class="nav-ch ${current.url === ch.url ? 'is-current' : ''}"><span class="nav-chnum">${ch.num}</span><span class="nav-chtitle">${esc(ch.short || ch.title)}</span><span class="prog-dot" data-ch="${ch.slug}"></span></a>${subs}</li>`;
        })
        .join('');
      return `<div class="nav-part"><div class="nav-part-label">${esc(p.label)}<span>${esc(p.title)}</span></div><ul class="nav-chs">${chs}</ul></div>`;
    })
    .join('');
  return `<nav class="sidebar" id="sidebar" aria-label="Chapters">
  <div class="nav-tools">
    <a href="/syllabus/">Syllabus map</a><a href="/exams/">Exams</a><a href="/practice/">Drill</a><a href="/formulas/">Formulas</a><a href="/flashcards/">Flashcards</a><a href="/review/">Review mistakes</a>
  </div>${parts}</nav>`;
}

export function layout({ course, title, url, chapter = null, body, toc = null, scripts = [], kind = 'page', description = '' }) {
  const tocHtml =
    toc && toc.length > 2
      ? `<aside class="toc" aria-label="On this page"><div class="toc-label">On this page</div><ul>${toc
          .map((t) => `<li class="toc-l${t.level}"><a href="#${t.id}">${esc(t.text)}</a></li>`)
          .join('')}</ul></aside>`
      : '';
  const allScripts = ['/assets/app.js', ...scripts];
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)} · ${SITE.name}</title>
<meta name="description" content="${esc(description || 'Study companion for MIT 15.401 Managerial Finance: explanations, practice questions, chapter exams and practice finals.')}">
<link rel="icon" href="/assets/favicon.svg" type="image/svg+xml">
<link rel="stylesheet" href="/assets/katex/katex.min.css">
<link rel="stylesheet" href="/assets/style.css">
<script>(function(){try{var q=new URLSearchParams(location.search).get('theme');var t=q||localStorage.getItem('fin401:theme');if(t)document.documentElement.dataset.theme=t;}catch(e){}})();</script>
</head>
<body class="kind-${kind}${tocHtml ? ' has-toc' : ''}">
<a class="skip" href="#main">Skip to content</a>
<header class="topbar">
  <button class="icon-btn menu-btn" id="menuBtn" aria-label="Open navigation" aria-controls="sidebar" aria-expanded="false"><svg viewBox="0 0 24 24"><path d="M3 6h18M3 12h18M3 18h18"/></svg></button>
  <a class="brand" href="/">${LOGO}<span class="brand-text"><b>15.401</b> Companion</span></a>
  <div class="search">
    <svg viewBox="0 0 24 24" class="search-ico"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg>
    <input id="searchInput" type="search" placeholder="Search concepts, formulas…  ( / )" autocomplete="off" aria-label="Search">
    <div class="search-results" id="searchResults" hidden></div>
  </div>
  <nav class="top-links"><a href="/exams/">Exams</a><a href="/practice/">Drill</a><a href="/formulas/">Formulas</a></nav>
  <button class="icon-btn" id="themeBtn" aria-label="Toggle dark mode"><svg viewBox="0 0 24 24"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg></button>
</header>
<div class="shell">
${sidebar(course, { chapter, url })}
<div class="scrim" id="scrim"></div>
<main id="main" class="main">
${body}
</main>
${tocHtml}
</div>
<footer class="footer"><div>${SITE.course} · Fall 2026 · Unofficial study companion — written from the course syllabus and lecture topics; not affiliated with MIT Sloan. Always check the official slides on Canvas.</div></footer>
${allScripts.map((s) => `<script src="${s}" defer></script>`).join('\n')}
</body>
</html>`;
}

export function breadcrumb(items) {
  return `<nav class="crumbs" aria-label="Breadcrumb">${items
    .map((it, i) => (it.url && i < items.length - 1 ? `<a href="${it.url}">${esc(it.label)}</a>` : `<span>${esc(it.label)}</span>`))
    .join('<span class="crumb-sep">/</span>')}</nav>`;
}

export function pager(prev, next) {
  return `<nav class="pager">${prev ? `<a class="pager-prev" href="${prev.url}"><small>Previous</small><span>${esc(prev.label)}</span></a>` : '<span></span>'}${
    next ? `<a class="pager-next" href="${next.url}"><small>Next</small><span>${esc(next.label)}</span></a>` : '<span></span>'
  }</nav>`;
}

export function quizSection({ id, questions, mode = 'practice', title = 'Practice questions', intro = '', exam = null }) {
  const examAttr = exam ? ` data-exam-id="${esc(exam.id)}" data-minutes="${exam.minutes || 0}"` : '';
  return `<section class="quiz-block" data-qset="${id}" data-mode="${mode}"${examAttr}>
  ${title ? `<h2 class="quiz-title" id="${mode === 'exam' ? 'exam' : 'practice'}">${esc(title)}</h2>` : ''}
  ${intro}
  <div class="quiz-mount"><noscript>Enable JavaScript to use the interactive questions.</noscript></div>
</section>
${jsonScript('qset-' + id, questions)}`;
}
