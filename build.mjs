// Static site generator for the 15.401 study companion.
// Usage: node build.mjs            -> builds into dist/
//        node build.mjs --strict   -> also fails on warnings
import fs from 'node:fs';
import crypto from 'node:crypto';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import * as yaml from 'js-yaml';
import matter from 'gray-matter';
import { renderMarkdown, renderInline, extractToc, stripTags, diagnostics, escapeHtml as esc } from './lib/markdown.mjs';
import { prepQuestion, countQuestions, leafIds, resetIds } from './lib/questions.mjs';
import { SITE, layout, pageHead, styledTitle, inlineToc, card, searchBox, pager, quizSection, jsonScript } from './lib/templates.mjs';

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const CONTENT = path.join(ROOT, 'content');
const ASSETS = path.join(ROOT, 'assets');
const argv = process.argv.slice(2);
const argOf = (k) => { const i = argv.indexOf(k); return i >= 0 ? argv[i + 1] : null; };
const DIST = argOf('--out') ? path.resolve(argOf('--out')) : path.join(ROOT, 'dist');
const ONLY = argOf('--only'); // chapter slug: report only this chapter's diagnostics
const STRICT = argv.includes('--strict');
const { errors, warnings } = diagnostics;

// ---------------------------------------------------------------- helpers
const read = (p) => fs.readFileSync(p, 'utf8');
const exists = (p) => fs.existsSync(p);
function loadYaml(p) {
  try {
    return yaml.load(read(p));
  } catch (e) {
    errors.push(`[yaml] ${path.relative(ROOT, p)}: ${e.message.split('\n')[0]}`);
    return null;
  }
}
function parseMd(p) {
  try {
    return matter(read(p));
  } catch (e) {
    errors.push(`[frontmatter] ${path.relative(ROOT, p)}: ${String(e.reason || e.message).split(/\n/)[0]} (line ${e.mark ? e.mark.line + 1 : '?'}) — tip: use single quotes for strings containing backslashes`);
    return { data: {}, content: '' };
  }
}
function write(rel, html) {
  const p = path.join(DIST, rel);
  fs.mkdirSync(path.dirname(p), { recursive: true });
  fs.writeFileSync(p, html);
}
function copyDir(src, dst) {
  if (!exists(src)) return;
  fs.mkdirSync(dst, { recursive: true });
  for (const e of fs.readdirSync(src, { withFileTypes: true })) {
    const s = path.join(src, e.name), d = path.join(dst, e.name);
    e.isDirectory() ? copyDir(s, d) : fs.copyFileSync(s, d);
  }
}
const stripNum = (name) => name.replace(/^\d+[-_]/, '');
const rel = (p) => path.relative(ROOT, p).replace(/\\/g, '/');

// Find widgets used in html -> script tags
function widgetScripts(html, where) {
  const names = [...new Set([...html.matchAll(/data-widget="([a-z0-9-]+)"/g)].map((m) => m[1]))];
  if (!names.length) return [];
  for (const n of names) if (!exists(path.join(ASSETS, 'widgets', n + '.js'))) errors.push(`[widget] ${where}: no assets/widgets/${n}.js`);
  return ['/assets/widgets/_lib.js', ...names.filter((n) => exists(path.join(ASSETS, 'widgets', n + '.js'))).map((n) => `/assets/widgets/${n}.js`)];
}

// ---------------------------------------------------------------- load course
const courseCfg = loadYaml(path.join(CONTENT, 'course.yaml'));
if (!courseCfg) {
  console.error(errors.join('\n'));
  process.exit(1);
}
resetIds();

const chapterDirs = new Map(); // slug -> dir
for (const d of fs.readdirSync(path.join(CONTENT, 'chapters'), { withFileTypes: true })) {
  if (d.isDirectory()) chapterDirs.set(stripNum(d.name), path.join(CONTENT, 'chapters', d.name));
}

let chapterNum = 0;
const allChapters = [];
const course = {
  ...courseCfg,
  parts: courseCfg.parts.map((p) => ({
    ...p,
    chapters: p.chapters.map((slug) => {
      const dir = chapterDirs.get(slug);
      const num = chapterNum++;
      if (!dir) {
        warnings.push(`[course] chapter "${slug}" listed in course.yaml but no content/chapters/NN-${slug}/ folder`);
        const ch = { slug, num, title: slug, short: slug, url: `/ch/${slug}/`, subs: [], part: p, missing: true, fm: {}, body: '', exam: null, qcount: 0 };
        allChapters.push(ch);
        return ch;
      }
      const ch = loadChapter(slug, dir, num, p);
      allChapters.push(ch);
      return ch;
    }),
  })),
};
for (const slug of chapterDirs.keys())
  if (!allChapters.find((c) => c.slug === slug)) warnings.push(`[course] chapter folder "${slug}" is not listed in course.yaml`);

function loadChapter(slug, dir, num, part) {
  const url = `/ch/${slug}/`;
  const chFile = path.join(dir, '_chapter.md');
  let fm = {}, body = '';
  if (exists(chFile)) ({ data: fm, content: body } = parseMd(chFile));
  else errors.push(`[chapter] ${slug}: missing _chapter.md`);
  const subs = [];
  const files = fs.readdirSync(dir).filter((f) => /^\d+[-_].+\.md$/.test(f)).sort();
  files.forEach((f, i) => {
    const base = f.replace(/\.md$/, '');
    const subslug = stripNum(base);
    const { data, content } = parseMd(path.join(dir, f));
    const qFile = path.join(dir, base + '.q.yaml');
    const qraw = exists(qFile) ? loadYaml(qFile) || [] : [];
    if (!exists(qFile)) warnings.push(`[chapter] ${slug}/${subslug}: no ${base}.q.yaml question file`);
    subs.push({ slug: subslug, num: i + 1, title: data.title || subslug, fm: data, md: content, url: `${url}${subslug}/`, qraw, qfile: rel(qFile), file: rel(path.join(dir, f)) });
  });
  const examFile = path.join(dir, 'exam.yaml');
  const exam = exists(examFile) ? loadYaml(examFile) : null;
  if (!exam) warnings.push(`[chapter] ${slug}: no exam.yaml (chapter exam)`);
  const formulas = exists(path.join(dir, 'formulas.md')) ? read(path.join(dir, 'formulas.md')) : null;
  const flash = exists(path.join(dir, 'flashcards.yaml')) ? loadYaml(path.join(dir, 'flashcards.yaml')) || [] : [];
  return { slug, num, url, dir, fm, body, title: fm.title || slug, short: fm.short || fm.title || slug, subs, exam, examFile: rel(examFile), formulas, flash, part };
}

// ---------------------------------------------------------------- render
fs.rmSync(DIST, { recursive: true, force: true });
fs.mkdirSync(DIST, { recursive: true });
copyDir(ASSETS, path.join(DIST, 'assets'));
{
  const h = crypto.createHash('sha1');
  const walk = (d) => { for (const e of fs.readdirSync(d, { withFileTypes: true }).sort((a, b) => (a.name < b.name ? -1 : 1))) e.isDirectory() ? walk(path.join(d, e.name)) : h.update(fs.readFileSync(path.join(d, e.name))); };
  walk(ASSETS);
  SITE.v = h.digest('hex').slice(0, 8);
}
copyDir(path.join(ROOT, 'node_modules', 'katex', 'dist', 'fonts'), path.join(DIST, 'assets', 'katex', 'fonts'));
fs.copyFileSync(path.join(ROOT, 'node_modules', 'katex', 'dist', 'katex.min.css'), path.join(DIST, 'assets', 'katex', 'katex.min.css'));

const searchIndex = [];
const qIndex = {}; // chapter -> { subs: {sub: [ids]}, exam: [ids] }
const qByChapter = {}; // chapter -> [client questions w/ meta] (for drill/review)
const stats = [];

// linear order of all lesson pages for prev/next
const linear = [];
for (const ch of allChapters) {
  linear.push({ url: ch.url, label: `${ch.num}. ${ch.title}` });
  for (const s of ch.subs) linear.push({ url: s.url, label: `${ch.num}.${s.num} ${s.title}` });
  linear.push({ url: ch.url + 'exam/', label: `Chapter ${ch.num} exam` });
}
const neighbors = (url) => {
  const i = linear.findIndex((l) => l.url === url);
  return [linear[i - 1], linear[i + 1]];
};

const dots = (items) => items.filter(Boolean).map((t) => (t.length < 18 ? t.replace(/ /g, '\u00a0') : t)).join(' · ');
const firstSentence = (t) => String(t || '').split(/(?<=[^.]{12}[.?!])\s+(?=[A-Z])/)[0];
// The section cards already list what each section covers, so drop the prose roadmap on chapter pages.
const dropRoadmap = (md) => md.replace(/^(?:\*\*Roadmap\.?\*\*|#{2,3} (?:Roadmap|How the chapter is built))[^\n]*\n[\s\S]*?(?=^(?:#{2,3} |:{3,}|\*\*[A-Z]))/m, '');

for (const ch of allChapters) {
  if (ch.missing) continue;
  qIndex[ch.slug] = { subs: {}, exam: [] };
  qByChapter[ch.slug] = [];
  const chStat = { chapter: `${ch.num} ${ch.slug}`, subs: [], exam: 0 };

  // ----- subchapter pages
  for (const s of ch.subs) {
    const ctx = s.file;
    const qs = (Array.isArray(s.qraw) ? s.qraw : []).map((q) => prepQuestion(q, s.qfile)).filter(Boolean);
    if (s.qraw && !Array.isArray(s.qraw)) errors.push(`[question] ${s.qfile}: top level must be a list`);
    s.qcount = countQuestions(qs);
    qIndex[ch.slug].subs[s.slug] = leafIds(qs);
    for (const q of qs) qByChapter[ch.slug].push({ ...q, ch: ch.slug, sub: s.slug, subTitle: s.title, url: s.url });
    chStat.subs.push([s.slug, s.qcount]);

    const html = renderMarkdown(s.md, ctx);
    const toc = extractToc(html);
    const toc2 = toc.filter((t) => t.level === 2);
    if (qs.length) toc2.push({ id: 'practice', text: 'Practice' });
    const [prev, next] = neighbors(s.url);
    const body = `<article class="lesson">
${pageHead({
  eyebrow: dots([`Chapter ${ch.num}`, `Section ${s.num} of ${ch.subs.length}`, s.fm.minutes ? `${s.fm.minutes} min` : '']),
  title: styledTitle(renderInline(s.title, ctx)),
  lede: s.fm.summary ? renderInline(s.fm.summary, ctx) : '',
})}
${inlineToc(toc2)}
<div class="prose numbered">${html}</div>
${s.fm.slides ? `<p class="sources">Based on ${esc(s.fm.slides)}</p>` : ''}
${qs.length ? quizSection({ id: `${ch.slug}--${s.slug}`, questions: qs, title: 'Practice' }) : ''}
${pager(prev, next)}
</article>`;
    const scripts = ['/assets/quiz.js', ...widgetScripts(html, ctx)];
    write(`ch/${ch.slug}/${s.slug}/index.html`, layout({ title: s.title, back: { url: ch.url, label: `Chapter ${ch.num}` }, body, scripts, kind: 'lesson', description: stripTags(renderInline(s.fm.summary || '', ctx)) }));
    searchIndex.push({ t: `${ch.num}.${s.num} ${s.title}`, u: s.url, c: ch.title, h: toc.map((t) => t.text).join(' · '), x: stripTags(html).slice(0, 6000) });
  }

  // ----- chapter exam
  let examQs = [];
  if (ch.exam) {
    const list = Array.isArray(ch.exam.questions) ? ch.exam.questions : [];
    if (!list.length) errors.push(`[exam] ${ch.examFile}: no questions`);
    examQs = list.map((q) => prepQuestion(q, ch.examFile, { isExam: true })).filter(Boolean);
    qIndex[ch.slug].exam = leafIds(examQs);
    for (const q of examQs) qByChapter[ch.slug].push({ ...q, ch: ch.slug, sub: 'exam', subTitle: 'Chapter exam', url: ch.url + 'exam/' });
    chStat.exam = countQuestions(examQs);
    const totalPts = examQs.reduce((s, q) => s + (q.pts || 0), 0);
    const [prev, next] = neighbors(ch.url + 'exam/');
    const body = `<article class="exam-page">
${pageHead({
  eyebrow: dots([`Chapter ${ch.num}`, `${chStat.exam} questions`, `${totalPts} points`, ch.exam.minutes ? `${ch.exam.minutes} min` : '']),
  title: `${esc(ch.short)}: <em>chapter exam</em>`,
})}
${ch.exam.instructions ? `<div class="prose exam-instructions">${renderMarkdown(ch.exam.instructions, ch.examFile)}</div>` : ''}
${quizSection({ id: `exam-${ch.slug}`, questions: examQs, mode: 'exam', title: '', exam: { id: `ch-${ch.slug}`, minutes: ch.exam.minutes } })}
${pager(prev, next)}
</article>`;
    write(`ch/${ch.slug}/exam/index.html`, layout({ title: `Chapter ${ch.num} exam: ${ch.title}`, back: { url: ch.url, label: `Chapter ${ch.num}` }, body, scripts: ['/assets/quiz.js'], kind: 'exam' }));
  }
  ch.examCount = examQs.length ? countQuestions(examQs) : 0;
  ch.qcount = ch.subs.reduce((s, x) => s + (x.qcount || 0), 0);

  // ----- chapter overview
  const intro = renderMarkdown(dropRoadmap(ch.body), `${ch.slug}/_chapter.md`);
  const [prev, next] = neighbors(ch.url);
  const objectives = Array.isArray(ch.fm.objectives) ? ch.fm.objectives : [];
  const cards = ch.subs.map((s) =>
    card({
      url: s.url,
      tag: s.num,
      title: renderInline(s.title, ch.slug),
      desc: s.fm.summary ? renderInline(firstSentence(s.fm.summary), ch.slug) : '',
      meta: `<span class="card-meta" data-ch="${ch.slug}" data-sub="${s.slug}">${s.qcount} questions</span>`,
      cls: 'card-round',
    })
  );
  if (ch.exam)
    cards.push(card({ url: `${ch.url}exam/`, tag: '✎', title: 'Chapter exam', desc: `${ch.examCount} questions, 100 points${ch.exam.minutes ? `, about ${ch.exam.minutes} minutes` : ''}`, cls: 'card-round card-exam' }));
  const extras = [
    ch.flash.length ? `<a href="/flashcards/?ch=${ch.slug}">${ch.flash.length} flashcards</a>` : '',
    ch.formulas ? `<a href="/formulas/#ch-${ch.slug}">Formula sheet</a>` : '',
    `<a href="/practice/?ch=${ch.slug}">Random drill</a>`,
  ].filter(Boolean);
  const body = `<article class="chapter">
${pageHead({
  eyebrow: dots([`Chapter ${ch.num}`, ch.fm.lectures ? esc(ch.fm.lectures) : '', /\d/.test(ch.fm.bmae || '') ? `BMAE ${esc(ch.fm.bmae)}` : '']),
  title: styledTitle(esc(ch.title)),
  lede: ch.fm.summary ? renderInline(ch.fm.summary, ch.slug) : '',
})}
<div class="cards">${cards.join('')}</div>
<p class="extras">Also for this chapter: ${extras.join(' · ')}</p>
<section class="prose overview"><h2 id="overview">The big picture</h2>${intro}</section>
${objectives.length ? `<section class="prose checklist"><h2 id="objectives">After this chapter you can</h2><ul>${objectives.map((o) => `<li>${renderInline(o, ch.slug)}</li>`).join('')}</ul></section>` : ''}
${pager(prev, next)}
</article>`;
  write(`ch/${ch.slug}/index.html`, layout({ title: `${ch.num}. ${ch.title}`, body, scripts: widgetScripts(intro, ch.slug), kind: 'chapter', description: stripTags(renderInline(ch.fm.summary || '', ch.slug)) }));
  searchIndex.push({ t: `${ch.num}. ${ch.title}`, u: ch.url, c: ch.part.title, h: '', x: stripTags(intro).slice(0, 3000) });
  stats.push(chStat);
}

// ---------------------------------------------------------------- practice exams
const examsDir = path.join(CONTENT, 'exams');
const practiceExams = [];
if (exists(examsDir)) {
  for (const f of fs.readdirSync(examsDir).filter((f) => f.endsWith('.yaml')).sort()) {
    const data = loadYaml(path.join(examsDir, f));
    if (!data) continue;
    const slug = stripNum(f.replace(/\.yaml$/, ''));
    const file = `content/exams/${f}`;
    const qs = (data.questions || []).map((q) => prepQuestion(q, file, { isExam: true })).filter(Boolean);
    const n = countQuestions(qs);
    const pts = qs.reduce((s, q) => s + (q.pts || 0), 0);
    practiceExams.push({ slug, title: data.title, kind: data.kind || 'final', minutes: data.minutes, n, pts, covers: data.covers, blurb: data.description });
    const body = `<article class="exam-page">
${pageHead({
  eyebrow: dots([`${n} questions`, `${pts} points`, data.minutes ? `${data.minutes} min` : '']),
  title: esc(data.title).replace(/^Practice (.*)$/, 'Practice <em>$1</em>'),
  lede: data.covers ? esc(data.covers) : '',
})}
${data.instructions ? `<div class="prose exam-instructions">${renderMarkdown(data.instructions, file)}</div>` : ''}
${quizSection({ id: `pexam-${slug}`, questions: qs, mode: 'exam', title: '', exam: { id: `px-${slug}`, minutes: data.minutes } })}
</article>`;
    write(`exams/${slug}/index.html`, layout({ title: data.title, back: { url: '/exams/', label: 'All exams' }, body, scripts: ['/assets/quiz.js'], kind: 'exam' }));
    stats.push({ chapter: `exam ${slug}`, subs: [], exam: n });
  }
}

// ---------------------------------------------------------------- index-style pages
const totalQ = allChapters.reduce((s, c) => s + (c.qcount || 0) + (c.examCount || 0), 0) + practiceExams.reduce((s, e) => s + e.n, 0);

// Home
{
  const blurbs = course.blurbs || {};
  const about = exists(path.join(CONTENT, 'home.md')) ? renderMarkdown(read(path.join(CONTENT, 'home.md')), 'home.md') : '';
  const chCards = allChapters.filter((c) => !c.missing).map((c) =>
    card({ url: c.url, tag: `Ch ${c.num}`, title: esc(c.short), desc: esc(blurbs[c.slug] || ''), meta: `<span class="card-meta" data-ch="${c.slug}"></span>` })
  );
  const body = `<header class="hero home-hero">
  <span class="course-code">15.401 · MIT Sloan · Fall 2026</span>
  <h1><em>Managerial Finance</em></h1>
  <p class="lede">${esc(course.tagline || '')}</p>
  ${searchBox()}
</header>
<div class="cards">
${card({ url: '/final/', tag: '★', title: 'Get ready for the final', desc: 'What is on it, and a plan for the days left', meta: `<span class="card-meta countdown" data-date="${course.final || ''}"></span>`, cls: 'card-banner' })}
${exists(path.join(CONTENT, 'cheatsheet.md')) ? card({ url: '/cheatsheet/', tag: '▤', title: 'Cheat sheet', desc: 'Your two double-sided sheets, ready to print', cls: 'card-banner' }) : ''}
${card({ url: '/exams/', tag: '✎', title: 'Exams', desc: `${practiceExams.length} full practice exams and an exam for every chapter`, cls: 'card-banner' })}
${card({ url: '/practice/', tag: '⟳', title: 'Random drill', desc: 'Mixed questions from the chapters you pick', cls: 'card-banner' })}
</div>
<h2 class="home-h2" id="chapters">Chapters</h2>
<div class="cards cards-2">${chCards.join('')}</div>
${about ? `<section class="prose info-grid">${about}</section>` : ''}`;
  write('index.html', layout({ title: 'Home', body, home: true, kind: 'home' }));
}

// The final exam: facts and plan
if (exists(path.join(CONTENT, 'final.md'))) {
  const { data, content } = parseMd(path.join(CONTENT, 'final.md'));
  const html = renderMarkdown(content, 'final.md');
  const body = `<article>
${pageHead({ eyebrow: esc(data.eyebrow || ''), title: styledTitle(esc(data.title)), lede: esc(data.lede || '') })}
<div class="prose">${html}</div>
</article>`;
  write('final/index.html', layout({ title: 'The final', body }));
}

// Cheat sheet: the two double-sided sheets allowed in the final.
//  content/cheatsheet.md: "# Page title" starts a printed page, "## Box title" starts a box on it.
if (exists(path.join(CONTENT, 'cheatsheet.md'))) {
  const { data, content } = parseMd(path.join(CONTENT, 'cheatsheet.md'));
  const pages = content.split(/^# +/m).slice(1).map((chunk) => {
    const nl = chunk.indexOf('\n');
    const boxes = chunk.slice(nl + 1).split(/^## +/m).slice(1).map((b) => {
      const i = b.indexOf('\n');
      let title = b.slice(0, i).trim();
      const wide = /\{wide\}$/.test(title);
      title = title.replace(/\s*\{wide\}$/, '');
      return { title, wide, html: renderMarkdown(b.slice(i + 1), `cheatsheet.md/${title}`) };
    });
    return { title: chunk.slice(0, nl).trim(), boxes };
  });
  const pdf = exists(path.join(ASSETS, 'cheatsheet.pdf'));
  const sheets = pages
    .map((pg, i) => `<section class="sheet" id="page-${i + 1}">
<p class="sheet-tab">Page ${i + 1} of ${pages.length} <span>· sheet ${Math.floor(i / 2) + 1}, ${i % 2 ? 'back' : 'front'}</span></p>
<div class="sheet-cols">${pg.boxes.map((b) => `<section class="cs-box${b.wide ? ' cs-wide' : ''}"><h3>${renderInline(b.title, 'cheatsheet.md')}</h3>${b.html}</section>`).join('\n')}</div>
</section>`)
    .join('\n');
  const body = `<article class="cheat">
${pageHead({ eyebrow: esc(data.eyebrow || 'For the final'), title: styledTitle(esc(data.title || 'Cheat sheet')), lede: esc(data.lede || '') })}
<p class="cheat-actions">${pdf ? `<a class="btn btn-primary" href="/assets/cheatsheet.pdf?v=${SITE.v}">Download the PDF (${pages.length} pages)</a>` : ''}<button class="btn" type="button" onclick="window.print()">Print this page</button></p>
${data.note ? `<p class="cheat-note">${renderInline(data.note, 'cheatsheet.md')}</p>` : ''}
<ol class="toc">${pages.map((pg, i) => `<li><a href="#page-${i + 1}"><span class="toc-n">${i + 1}</span>${esc(pg.title)}</a></li>`).join('')}</ol>
${sheets}
</article>
<script>(function(){var a=document.querySelector('article.cheat');function f(){var cw=a.clientWidth,w=Math.min(document.documentElement.clientWidth-40,1240);a.style.setProperty('--cw',cw+'px');a.style.setProperty('--z',(w/793.7).toFixed(4));}f();addEventListener('resize',f);})();</script>
<style>@page { size: A4; margin: 8mm 8.5mm; }</style>`;
  write('cheatsheet/index.html', layout({ title: 'Cheat sheet', body, kind: 'cheat', description: 'Everything for the 15.401 final on two double-sided sheets.' }));
}

// Syllabus coverage map
{
  const findTarget = (ref) => {
    const [c, s] = String(ref).split('/');
    const ch = allChapters.find((x) => x.slug === c);
    if (!ch) return null;
    if (!s) return { url: ch.url, label: `${ch.num}. ${ch.title}`, q: ch.qcount };
    if (s === 'exam') return { url: ch.url + 'exam/', label: `${ch.num} exam`, q: ch.examCount };
    const sub = ch.subs.find((x) => x.slug === s);
    return sub ? { url: sub.url, label: `${ch.num}.${sub.num} ${sub.title}`, q: sub.qcount } : null;
  };
  const rows = (course.syllabus || [])
    .map((t) => {
      const bullets = (t.bullets || [])
        .map((b) => {
          const links = (b.covered_by || []).map((r) => {
            const tgt = findTarget(r);
            if (!tgt) (STRICT ? errors : warnings).push(`[syllabus] "${b.text}": covered_by "${r}" does not exist`);
            return tgt ? `<a href="${tgt.url}">${esc(tgt.label)}</a>` : `<span class="bad">${esc(r)} (missing)</span>`;
          });
          if (!links.length) warnings.push(`[syllabus] "${b.text}" has no covered_by`);
          return `<li>${renderInline(b.text, 'syllabus')}<span class="syl-links">${links.join('')}</span></li>`;
        })
        .join('');
      return `<section class="syl-topic"><h3>${esc(t.topic)}</h3><div class="eyebrow">${dots([esc(t.part || ''), t.bmae ? `BMAE ${esc(t.bmae)}` : '', esc((t.lectures || []).join(', '))])}</div><ul>${bullets}</ul></section>`;
    })
    .join('');
  const body = `<article>
${pageHead({ eyebrow: 'Sections C, D and E · Fall 2026', title: 'Syllabus', lede: 'Every topic on the official syllabus, linked to the sections that teach and test it.' })}
<div class="prose">${rows}</div>
${course.schedule ? `<section class="prose"><h2 id="schedule">Course schedule</h2><div class="table-wrap" tabindex="0"><table class="schedule"><thead><tr><th>Date</th><th>Session</th><th>Here</th></tr></thead><tbody>${course.schedule
    .map((r) => {
      const tgt = r.chapter ? findTarget(r.chapter) : null;
      return `<tr><td>${esc(r.date)}</td><td>${esc(r.topic)}</td><td>${tgt ? `<a href="${tgt.url}">${esc(tgt.label)}</a>` : ''}</td></tr>`;
    })
    .join('')}</tbody></table></div></section>` : ''}
</article>`;
  write('syllabus/index.html', layout({ title: 'Syllabus', body }));
}

// Exams index
{
  const best = '<span class="card-meta exam-best"></span>';
  const px = practiceExams.map((e) =>
    card({ url: `/exams/${e.slug}/`, tag: esc(e.title.split(' ').pop()), title: esc(e.title), desc: `${e.kind === 'midterm' ? 'Sessions 1–7' : 'Cumulative'}, ${e.minutes} minutes, ${e.pts} points`, meta: best, attrs: `data-exam="px-${e.slug}"`, cls: 'card-round' })
  );
  const chExams = allChapters.filter((c) => c.exam).map((c) =>
    card({ url: `${c.url}exam/`, tag: `Ch ${c.num}`, title: esc(c.short), desc: `${c.examCount} questions${c.exam.minutes ? `, ${c.exam.minutes} min` : ''}`, meta: best, attrs: `data-exam="ch-${c.slug}"` })
  );
  const body = `<article>
${pageHead({ eyebrow: 'Test yourself', title: 'Exams', lede: 'Practice exams follow the real closed-book format. Chapter exams check one chapter at a time.' })}
${px.length ? `<h2 class="home-h2" id="practice-exams">Practice midterms and finals</h2><div class="cards">${px.join('')}</div>` : ''}
<h2 class="home-h2" id="chapter-exams">Chapter exams</h2><div class="cards cards-2">${chExams.join('')}</div>
</article>`;
  write('exams/index.html', layout({ title: 'Exams', body, scripts: ['/assets/exams-index.js'] }));
}

// Formulas
{
  const intro = exists(path.join(CONTENT, 'formulas-intro.md')) ? renderMarkdown(read(path.join(CONTENT, 'formulas-intro.md')), 'formulas-intro.md') : '';
  const secs = allChapters
    .filter((c) => c.formulas)
    .map((c) => `<section class="formula-sec" id="ch-${c.slug}"><h2>${c.num}. ${esc(c.title)}</h2><div class="prose">${renderMarkdown(c.formulas, `${c.slug}/formulas.md`)}</div></section>`)
    .join('');
  const body = `<article class="formulas">
${pageHead({ eyebrow: 'Reference', title: 'Formula sheet', lede: 'Every formula in the course, by chapter. This is the long reference.' })}
<p class="extras">Want the short version for the exam room? <a href="/cheatsheet/">The cheat sheet</a> fits it on two double-sided sheets.</p>
<ol class="toc">${allChapters.filter((c) => c.formulas).map((c) => `<li><a href="#ch-${c.slug}"><span class="toc-n">${String(c.num).padStart(2, '0')}</span>${esc(c.short)}</a></li>`).join('')}</ol>
<div class="prose">${intro}</div>${secs}</article>`;
  write('formulas/index.html', layout({ title: 'Formula sheet', body, kind: 'formulas' }));
}

// Flashcards
{
  const cards = [];
  for (const c of allChapters)
    for (const f of c.flash || []) {
      if (!f || !f.front || !f.back) {
        errors.push(`[flashcards] ${c.slug}: card missing front/back`);
        continue;
      }
      cards.push({ ch: c.slug, n: c.num, f: renderInline(f.front, `${c.slug}/flashcards`), b: renderMarkdown(f.back, `${c.slug}/flashcards`) });
    }
  const body = `<article>
${pageHead({ eyebrow: 'Active recall', title: 'Flashcards', lede: 'Definitions, formulas and intuitions. Tap a card to turn it over.' })}
<div id="flashApp" class="flash-app"></div>
${jsonScript('flash-data', { cards, chapters: allChapters.filter((c) => c.flash && c.flash.length).map((c) => ({ slug: c.slug, n: c.num, t: c.short })) })}
</article>`;
  write('flashcards/index.html', layout({ title: 'Flashcards', body, scripts: ['/assets/flashcards.js'] }));
}

// Drill + review pages (load per-chapter question JSON lazily)
{
  const chList = allChapters.filter((c) => !c.missing).map((c) => ({ slug: c.slug, n: c.num, t: c.short, q: (c.qcount || 0) + (c.examCount || 0), subs: c.subs.map((s) => ({ slug: s.slug, t: s.title, n: s.num })) }));
  for (const [slug, title, lede] of [
    ['practice', 'Random drill', 'Pick chapters and how many questions. Ones you have not solved come first.'],
    ['review', 'Review mistakes', 'Every question you got wrong and have not fixed yet. Get it right here to clear it.'],
  ]) {
    const body = `<article>
${pageHead({ eyebrow: 'Practice', title, lede })}
<div id="drillApp" data-mode="${slug}"></div>
${jsonScript('drill-chapters', chList)}
</article>`;
    write(`${slug}/index.html`, layout({ title, body, scripts: ['/assets/quiz.js', '/assets/drill.js'] }));
  }
  for (const [slug, list] of Object.entries(qByChapter)) write(`data/q/${slug}.json`, JSON.stringify(list));
}

write('data/search.json', JSON.stringify(searchIndex));
write('data/qindex.json', JSON.stringify(qIndex));
write('404.html', layout({ title: 'Not found', body: pageHead({ title: 'Page not found', lede: 'Try the search, or go back to <a href="/">all chapters</a>.' }) }));

// ---------------------------------------------------------------- report
const pad = (s, n) => String(s).padEnd(n);
console.log('\nContent summary');
console.log('─'.repeat(72));
for (const s of stats) {
  const subTotal = s.subs.reduce((a, [, n]) => a + n, 0);
  console.log(`${pad(s.chapter, 30)} sections:${pad(s.subs.length, 3)} section-q:${pad(subTotal, 5)} exam-q:${s.exam}`);
  for (const [sub, n] of s.subs) console.log(`   ${pad(sub, 40)} ${n}`);
}
console.log('─'.repeat(72));
console.log(`TOTAL questions: ${totalQ}`);
if (ONLY) {
  // keep diagnostics that mention this chapter's folder or slug
  const re = new RegExp(`(chapters[\\\\/]\\d+-${ONLY}[\\\\/])|("${ONLY}")|(\\b${ONLY}/)|(\\] ${ONLY}[:/])|(widgets[\\\\/]${ONLY}-)`);
  const e2 = errors.filter((m) => re.test(m));
  const w2 = warnings.filter((m) => re.test(m));
  console.log(`\n[--only ${ONLY}] ${e2.length} error(s), ${w2.length} warning(s) for this chapter (${errors.length - e2.length} errors elsewhere hidden)`);
  if (w2.length) console.log('  ' + w2.join('\n  '));
  if (e2.length) {
    console.log('ERRORS:\n  ' + e2.join('\n  '));
    process.exit(1);
  }
  console.log('Chapter OK');
  process.exit(0);
}
if (warnings.length) console.log(`\n${warnings.length} warning(s):\n  ` + warnings.join('\n  '));
if (errors.length) {
  console.log(`\n${errors.length} ERROR(S):\n  ` + errors.join('\n  '));
  process.exit(1);
}
if (STRICT && warnings.length) process.exit(1);
console.log(`\nBuild OK → ${DIST}`);
