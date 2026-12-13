// HTML templates. All URLs are absolute and directory-style ("/ch/npv/annuities/").
// Layout: one centred column, a slim top bar with a single "back" link, no sidebars.
import { escapeHtml as esc } from './markdown.mjs';

export const SITE = {
  name: '15.401 Managerial Finance',
  course: '15.401 Managerial Finance',
  v: '', // asset version (set by build.mjs) so browsers never mix old and new CSS/JS
};

export function jsonScript(id, data) {
  return `<script type="application/json" id="${id}">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`;
}

const SEARCH_ICON = '<svg class="search-ico" viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg>';

export const searchBox = (placeholder = 'Search all chapters…') =>
  `<div class="search" id="search">${SEARCH_ICON}<input id="searchInput" type="search" placeholder="${placeholder}" autocomplete="off" aria-label="Search"><div class="search-results" id="searchResults" hidden></div></div>`;

const FOOT_LINKS = [
  ['/', 'Chapters'], ['/exams/', 'Exams'], ['/practice/', 'Random drill'], ['/review/', 'Review mistakes'],
  ['/flashcards/', 'Flashcards'], ['/cheatsheet/', 'Cheat sheet'], ['/formulas/', 'Formula sheet'], ['/final/', 'The final'], ['/syllabus/', 'Syllabus'],
];

// back: { url, label } shown next to the brand; home pages pass null
export function layout({ title, body, back = { url: '/', label: 'All chapters' }, home = false, scripts = [], kind = 'page', description = '' }) {
  const v = (u) => `${u}?v=${SITE.v}`;
  const allScripts = ['/assets/app.js', ...scripts];
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="light">
<meta name="theme-color" content="#f4f1ea">
<title>${home ? SITE.name : `${esc(title)} · 15.401`}</title>
<meta name="description" content="${esc(description || 'Study companion for MIT 15.401 Managerial Finance: explanations, practice questions, chapter exams and practice finals.')}">
<link rel="icon" href="/assets/favicon.svg" type="image/svg+xml">
<link rel="preload" href="/assets/fonts/newsreader.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${v('/assets/katex/katex.min.css')}">
<link rel="stylesheet" href="${v('/assets/style.css')}">
</head>
<body class="kind-${kind}">
<a class="skip" href="#main">Skip to content</a>
<header class="site-nav"><div class="container">
  <a class="brand" href="/">15.401</a>
  ${!home && back ? `<a class="nav-back" href="${back.url}">← ${esc(back.label)}</a>` : ''}
  <span class="nav-gap"></span>
  ${home ? '<a class="nav-link" href="/practice/">Practice</a>' : ''}<a class="nav-link" href="/exams/">Exams</a>${home ? '<a class="nav-link" href="/syllabus/">Syllabus</a>' : ''}
  ${home ? '' : `${searchBox('Search…')}<button class="search-btn" id="searchBtn" type="button" aria-label="Search" aria-expanded="false">${SEARCH_ICON}</button>`}
</div></header>
<main id="main" class="container">
${body}
</main>
<footer class="footer"><div class="container">
  <nav aria-label="Site">${FOOT_LINKS.map(([u, l]) => `<a href="${u}">${l}</a>`).join('')}</nav>
  <p>Unofficial study companion for ${SITE.course}, Fall 2026. Not affiliated with MIT Sloan. The slides on Canvas take precedence.</p>
</div></footer>
${allScripts.map((s) => `<script src="${v(s)}" defer></script>`).join('\n')}
</body>
</html>`;
}

// "Growth, Payout and ROE: When Does …" -> second half set in blue italics
export function styledTitle(html) {
  html = html.replace(/ (I{1,3}): /, '\u00a0$1: ');
  const i = html.indexOf(': ');
  return i > 0 ? `${html.slice(0, i)}: <em>${html.slice(i + 2)}</em>` : html;
}

export function pageHead({ eyebrow = '', title, lede = '', note = '' }) {
  return `<header class="hero">
  ${eyebrow ? `<div class="eyebrow">${eyebrow}</div>` : ''}
  <h1>${title}</h1>
  ${lede ? `<p class="lede">${lede}</p>` : ''}
  ${note ? `<p class="hero-note">${note}</p>` : ''}
</header>`;
}

// Numbered inline table of contents
export function inlineToc(items) {
  if (!items || items.length < 2) return '';
  return `<ol class="toc" aria-label="On this page">${items.map((t, i) => `<li><a href="#${t.id}"><span class="toc-n">${String(i + 1).padStart(2, '0')}</span><span>${t.html || esc(t.text)}</span></a></li>`).join('')}</ol>`;
}

// The one card used everywhere (home, chapter page, exams page)
export function card({ url, tag, title, desc = '', meta = '', attrs = '', cls = '' }) {
  return `<a class="card ${cls}" href="${url}" ${attrs}><span class="card-tag">${tag}</span><span class="card-info"><span class="card-title">${title}</span>${desc ? `<span class="card-desc">${desc}</span>` : ''}${meta}</span><span class="card-arrow" aria-hidden="true">→</span></a>`;
}

export function pager(prev, next) {
  return `<nav class="pager" aria-label="Previous and next">${prev ? `<a href="${prev.url}"><small>← Previous</small>${esc(prev.label)}</a>` : '<span></span>'}${
    next ? `<a class="pager-next" href="${next.url}"><small>Next →</small>${esc(next.label)}</a>` : '<span></span>'
  }</nav>`;
}

export function quizSection({ id, questions, mode = 'practice', title = 'Practice', intro = '', exam = null }) {
  const examAttr = exam ? ` data-exam-id="${esc(exam.id)}" data-minutes="${exam.minutes || 0}"` : '';
  return `<section class="quiz-block" data-qset="${id}" data-mode="${mode}"${examAttr}>
  ${title ? `<h2 id="${mode === 'exam' ? 'exam' : 'practice'}">${esc(title)}</h2>` : ''}
  ${intro}
  <div class="quiz-mount"><noscript>Enable JavaScript to use the interactive questions.</noscript></div>
</section>
${jsonScript('qset-' + id, questions)}`;
}
