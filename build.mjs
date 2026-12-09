// Static site generator for the 15.401 study companion.
// Usage: node build.mjs            -> builds into dist/
//        node build.mjs --strict   -> also fails on warnings
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import * as yaml from 'js-yaml';
import matter from 'gray-matter';
import { renderMarkdown, renderInline, extractToc, stripTags, diagnostics, escapeHtml as esc } from './lib/markdown.mjs';
import { prepQuestion, countQuestions, leafIds, resetIds } from './lib/questions.mjs';
import { layout, breadcrumb, pager, quizSection, jsonScript } from './lib/templates.mjs';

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

function metaLine(items) {
  return `<div class="meta-line">${items.filter(Boolean).map((t) => `<span>${t}</span>`).join('')}</div>`;
}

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
    if (qs.length) toc.push({ level: 2, id: 'practice', text: `Practice (${s.qcount})` });
    const [prev, next] = neighbors(s.url);
    const body = `<article class="lesson">
${breadcrumb([{ label: 'Home', url: '/' }, { label: `${ch.num}. ${ch.title}`, url: ch.url }, { label: s.title }])}
<header class="page-head">
  <div class="eyebrow">Chapter ${ch.num} · Section ${ch.num}.${s.num}</div>
  <h1>${renderInline(s.title, ctx)}</h1>
  ${s.fm.summary ? `<p class="lede">${renderInline(s.fm.summary, ctx)}</p>` : ''}
  ${metaLine([s.fm.slides ? `Lecture slides: ${esc(s.fm.slides)}` : '', s.fm.minutes ? `~${s.fm.minutes} min read` : '', s.qcount ? `<a href="#practice">${s.qcount} practice questions</a>` : ''])}
</header>
<div class="prose">${html}</div>
${qs.length ? quizSection({ id: `${ch.slug}--${s.slug}`, questions: qs, title: `Practice: ${s.title}`, intro: `<p class="quiz-intro">Answer, check, then read the worked solution. Progress is saved in this browser.</p>` }) : ''}
${pager(prev, next)}
</article>`;
    const scripts = ['/assets/quiz.js', ...widgetScripts(html, ctx)];
    write(`ch/${ch.slug}/${s.slug}/index.html`, layout({ course, title: `${ch.num}.${s.num} ${s.title}`, url: s.url, chapter: ch.slug, body, toc, scripts, kind: 'lesson', description: s.fm.summary }));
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
${breadcrumb([{ label: 'Home', url: '/' }, { label: `${ch.num}. ${ch.title}`, url: ch.url }, { label: 'Chapter exam' }])}
<header class="page-head">
  <div class="eyebrow">Chapter ${ch.num} · Exam</div>
  <h1>${esc(ch.exam.title || `${ch.title}: chapter exam`)}</h1>
  ${metaLine([`${chStat.exam} questions`, `${totalPts} points`, ch.exam.minutes ? `${ch.exam.minutes} minutes suggested` : ''])}
  ${ch.exam.instructions ? `<div class="prose exam-instructions">${renderMarkdown(ch.exam.instructions, ch.examFile)}</div>` : ''}
</header>
${quizSection({ id: `exam-${ch.slug}`, questions: examQs, mode: 'exam', title: '', exam: { id: `ch-${ch.slug}`, minutes: ch.exam.minutes } })}
${pager(prev, next)}
</article>`;
    write(`ch/${ch.slug}/exam/index.html`, layout({ course, title: `Chapter ${ch.num} exam: ${ch.title}`, url: ch.url + 'exam/', chapter: ch.slug, body, scripts: ['/assets/quiz.js'], kind: 'exam' }));
  }
  ch.examCount = examQs.length ? countQuestions(examQs) : 0;
  ch.qcount = ch.subs.reduce((s, x) => s + (x.qcount || 0), 0);

  // ----- chapter overview
  const intro = renderMarkdown(ch.body, `${ch.slug}/_chapter.md`);
  const [prev, next] = neighbors(ch.url);
  const objectives = Array.isArray(ch.fm.objectives) && ch.fm.objectives.length
    ? `<section class="objectives"><h2 id="objectives">After this chapter you can…</h2><ul>${ch.fm.objectives.map((o) => `<li>${renderInline(o, ch.slug)}</li>`).join('')}</ul></section>`
    : '';
  const cards = ch.subs
    .map(
      (s) => `<a class="sub-card" href="${s.url}"><span class="sub-num">${ch.num}.${s.num}</span><span class="sub-body"><b>${renderInline(s.title, ch.slug)}</b>${s.fm.summary ? `<span>${renderInline(s.fm.summary, ch.slug)}</span>` : ''}</span><span class="sub-meta"><span>${s.qcount} q</span><span class="prog-bar" data-ch="${ch.slug}" data-sub="${s.slug}"><i></i></span></span></a>`
    )
    .join('');
  const body = `<article class="chapter">
${breadcrumb([{ label: 'Home', url: '/' }, { label: `${ch.part.label}` }, { label: `${ch.num}. ${ch.title}` }])}
<header class="page-head chapter-head">
  <div class="eyebrow">${esc(ch.part.label)} · Chapter ${ch.num}</div>
  <h1>${esc(ch.title)}</h1>
  ${ch.fm.summary ? `<p class="lede">${renderInline(ch.fm.summary, ch.slug)}</p>` : ''}
  ${metaLine([ch.fm.lectures ? `Lectures: ${esc(ch.fm.lectures)}` : '', ch.fm.bmae ? `Textbook: BMAE ${esc(ch.fm.bmae)}` : '', ch.fm.instructor ? esc(ch.fm.instructor) : '', `${ch.qcount} practice questions`, ch.examCount ? `${ch.examCount}-question exam` : ''])}
</header>
<div class="prose">${intro}</div>
${objectives}
<section><h2 id="sections">Sections</h2><div class="sub-cards">${cards}</div></section>
<section class="cta-row">
  ${ch.exam ? `<a class="cta" href="${ch.url}exam/"><b>Take the chapter exam</b><span>${ch.examCount} questions${ch.exam.minutes ? ` · ${ch.exam.minutes} min` : ''}</span></a>` : ''}
  <a class="cta cta-alt" href="/practice/?ch=${ch.slug}"><b>Random drill</b><span>Mixed questions from this chapter</span></a>
  ${ch.flash.length ? `<a class="cta cta-alt" href="/flashcards/?ch=${ch.slug}"><b>Flashcards</b><span>${ch.flash.length} cards</span></a>` : ''}
  ${ch.formulas ? `<a class="cta cta-alt" href="/formulas/#ch-${ch.slug}"><b>Formula sheet</b><span>Key formulas for this chapter</span></a>` : ''}
</section>
${pager(prev, next)}
</article>`;
  write(`ch/${ch.slug}/index.html`, layout({ course, title: `${ch.num}. ${ch.title}`, url: ch.url, chapter: ch.slug, body, toc: extractToc(intro), scripts: widgetScripts(intro, ch.slug), kind: 'chapter', description: ch.fm.summary }));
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
${breadcrumb([{ label: 'Home', url: '/' }, { label: 'Exams', url: '/exams/' }, { label: data.title }])}
<header class="page-head">
  <div class="eyebrow">Practice ${esc(data.kind || 'exam')}</div>
  <h1>${esc(data.title)}</h1>
  ${metaLine([`${n} questions`, `${pts} points`, data.minutes ? `${data.minutes} minutes` : '', data.covers ? esc(data.covers) : ''])}
  ${data.instructions ? `<div class="prose exam-instructions">${renderMarkdown(data.instructions, file)}</div>` : ''}
</header>
${quizSection({ id: `pexam-${slug}`, questions: qs, mode: 'exam', title: '', exam: { id: `px-${slug}`, minutes: data.minutes } })}
</article>`;
    write(`exams/${slug}/index.html`, layout({ course, title: data.title, url: `/exams/${slug}/`, body, scripts: ['/assets/quiz.js'], kind: 'exam' }));
    stats.push({ chapter: `exam ${slug}`, subs: [], exam: n });
  }
}

// ---------------------------------------------------------------- index-style pages
const totalQ = allChapters.reduce((s, c) => s + (c.qcount || 0) + (c.examCount || 0), 0) + practiceExams.reduce((s, e) => s + e.n, 0);

function chapterCard(ch) {
  return `<a class="ch-card" href="${ch.url}">
  <span class="ch-card-num">${ch.num}</span>
  <span class="ch-card-body"><b>${esc(ch.title)}</b><span>${ch.fm.summary ? renderInline(ch.fm.summary, ch.slug) : ''}</span>
  <span class="ch-card-meta">${ch.subs.length} sections · ${ch.qcount || 0} questions${ch.examCount ? ` · exam` : ''}</span></span>
  <span class="ring" data-ch="${ch.slug}"><svg viewBox="0 0 36 36"><circle cx="18" cy="18" r="15.5" class="ring-bg"/><circle cx="18" cy="18" r="15.5" class="ring-fg"/></svg><i>0%</i></span>
</a>`;
}

// Home
{
  const homeMd = exists(path.join(CONTENT, 'home.md')) ? renderMarkdown(read(path.join(CONTENT, 'home.md')), 'home.md') : '';
  const parts = course.parts
    .map((p) => `<section class="part"><div class="part-head"><span class="part-label">${esc(p.label)}</span><h2 id="part-${p.id}">${esc(p.title)}</h2>${p.note ? `<p>${esc(p.note)}</p>` : ''}</div><div class="ch-cards">${p.chapters.filter((c) => !c.missing).map(chapterCard).join('')}</div></section>`)
    .join('');
  const body = `<div class="home">
<section class="hero">
  <div class="hero-text">
    <div class="eyebrow">MIT Sloan · ${esc(course.term || '')}</div>
    <h1>${esc(course.title)}</h1>
    <p class="lede">${esc(course.tagline || '')}</p>
    <div class="hero-actions"><a class="btn btn-primary" href="${allChapters[0]?.url || '/'}">Start from chapter 0</a><a class="btn" href="/exams/">Practice exams</a><a class="btn" href="/practice/">Random drill</a></div>
  </div>
  <div class="hero-side">
    <div class="countdown" data-date="${course.final || ''}"><span class="cd-num">–</span><span class="cd-label">days to the final exam</span><small>${esc(course.final_note || '')}</small></div>
    <div class="stat-row"><div><b>${allChapters.length}</b><span>chapters</span></div><div><b>${allChapters.reduce((s, c) => s + c.subs.length, 0)}</b><span>sections</span></div><div><b>${totalQ}</b><span>questions</span></div></div>
    <div class="overall" id="overallProgress"><div class="overall-bar"><i></i></div><span>0 of ${totalQ} answered correctly</span></div>
  </div>
</section>
${homeMd ? `<section class="prose home-intro">${homeMd}</section>` : ''}
${parts}
</div>`;
  write('index.html', layout({ course, title: 'Home', url: '/', body, kind: 'home' }));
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
            return tgt ? `<a href="${tgt.url}">${esc(tgt.label)}</a><small>${tgt.q ?? 0}q</small>` : `<span class="bad">${esc(r)} (missing)</span>`;
          });
          if (!links.length) warnings.push(`[syllabus] "${b.text}" has no covered_by`);
          return `<li><span class="syl-bullet">${renderInline(b.text, 'syllabus')}</span><span class="syl-links">${links.join('')}</span></li>`;
        })
        .join('');
      return `<tr><td><b>${esc(t.topic)}</b><div class="syl-meta">${esc(t.part || '')}${t.bmae ? ` · BMAE ${esc(t.bmae)}` : ''}</div><div class="syl-meta">${esc((t.sessions || []).join(', '))}</div><div class="syl-meta">${esc((t.lectures || []).join(', '))}</div></td><td><ul class="syl-list">${bullets}</ul></td></tr>`;
    })
    .join('');
  const body = `<article>
${breadcrumb([{ label: 'Home', url: '/' }, { label: 'Syllabus map' }])}
<header class="page-head"><div class="eyebrow">Coverage</div><h1>Syllabus map</h1><p class="lede">Every topic and bullet point from the official 15.401 (Sections C/D/E, Fall 2026) syllabus, linked to the sections of this site that teach and test it.</p></header>
<div class="table-wrap"><table class="syllabus-table"><thead><tr><th>Syllabus topic</th><th>Syllabus bullet → where it's covered</th></tr></thead><tbody>${rows}</tbody></table></div>
${course.schedule ? `<h2 id="schedule">Course schedule</h2><div class="table-wrap"><table><thead><tr><th>Date</th><th>Session</th><th>Instructor</th><th>Here</th></tr></thead><tbody>${course.schedule
    .map((r) => {
      const tgt = r.chapter ? findTarget(r.chapter) : null;
      return `<tr><td>${esc(r.date)}</td><td>${esc(r.topic)}</td><td>${esc(r.who || '')}</td><td>${tgt ? `<a href="${tgt.url}">${esc(tgt.label)}</a>` : ''}</td></tr>`;
    })
    .join('')}</tbody></table></div>` : ''}
</article>`;
  write('syllabus/index.html', layout({ course, title: 'Syllabus map', url: '/syllabus/', body, kind: 'page' }));
}

// Exams index
{
  const chExams = allChapters
    .filter((c) => c.exam)
    .map((c) => `<a class="exam-card" href="${c.url}exam/" data-exam="ch-${c.slug}"><span class="exam-kind">Chapter ${c.num}</span><b>${esc(c.title)}</b><span>${c.examCount} questions${c.exam.minutes ? ` · ${c.exam.minutes} min` : ''}</span><span class="exam-best"></span></a>`)
    .join('');
  const px = practiceExams
    .map((e) => `<a class="exam-card exam-card-big" href="/exams/${e.slug}/" data-exam="px-${e.slug}"><span class="exam-kind">Practice ${esc(e.kind)}</span><b>${esc(e.title)}</b><span>${e.n} questions · ${e.pts} pts${e.minutes ? ` · ${e.minutes} min` : ''}</span>${e.blurb ? `<small>${esc(e.blurb)}</small>` : ''}<span class="exam-best"></span></a>`)
    .join('');
  const body = `<article>
${breadcrumb([{ label: 'Home', url: '/' }, { label: 'Exams' }])}
<header class="page-head"><div class="eyebrow">Test yourself</div><h1>Exams</h1><p class="lede">Chapter exams check one chapter at a time. Practice exams copy the real closed-book format (80-minute midterm, cumulative final weighted toward the second half).</p></header>
${px ? `<h2 id="practice-exams">Practice midterms & finals</h2><div class="exam-grid">${px}</div>` : ''}
<h2 id="chapter-exams">Chapter exams</h2><div class="exam-grid">${chExams}</div>
</article>`;
  write('exams/index.html', layout({ course, title: 'Exams', url: '/exams/', body, scripts: ['/assets/exams-index.js'], kind: 'page' }));
}

// Formulas
{
  const intro = exists(path.join(CONTENT, 'formulas-intro.md')) ? renderMarkdown(read(path.join(CONTENT, 'formulas-intro.md')), 'formulas-intro.md') : '';
  const secs = allChapters
    .filter((c) => c.formulas)
    .map((c) => `<section class="formula-sec" id="ch-${c.slug}"><h2 id="f-${c.slug}">${c.num}. ${esc(c.title)}</h2><div class="prose">${renderMarkdown(c.formulas, `${c.slug}/formulas.md`)}</div></section>`)
    .join('');
  const body = `<article class="formulas">
${breadcrumb([{ label: 'Home', url: '/' }, { label: 'Formula sheet' }])}
<header class="page-head"><div class="eyebrow">Reference</div><h1>Formula sheet</h1><p class="lede">Every formula in the course, grouped by chapter. Print it (Ctrl/Cmd + P) as a starting point for your own two allowed formula sheets.</p></header>
<div class="prose">${intro}</div>${secs}</article>`;
  write('formulas/index.html', layout({ course, title: 'Formula sheet', url: '/formulas/', body, toc: allChapters.filter((c) => c.formulas).map((c) => ({ level: 2, id: `f-${c.slug}`, text: `${c.num}. ${c.short}` })), kind: 'formulas' }));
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
${breadcrumb([{ label: 'Home', url: '/' }, { label: 'Flashcards' }])}
<header class="page-head"><div class="eyebrow">Active recall</div><h1>Flashcards</h1><p class="lede">Definitions, formulas and intuitions. Flip with Space, mark with ← / →.</p></header>
<div id="flashApp" class="flash-app"></div>
${jsonScript('flash-data', { cards, chapters: allChapters.filter((c) => c.flash && c.flash.length).map((c) => ({ slug: c.slug, n: c.num, t: c.short })) })}
</article>`;
  write('flashcards/index.html', layout({ course, title: 'Flashcards', url: '/flashcards/', body, scripts: ['/assets/flashcards.js'], kind: 'page' }));
}

// Drill + review pages (load per-chapter question JSON lazily)
{
  const chList = allChapters.filter((c) => !c.missing).map((c) => ({ slug: c.slug, n: c.num, t: c.short, q: (c.qcount || 0) + (c.examCount || 0), subs: c.subs.map((s) => ({ slug: s.slug, t: s.title, n: s.num })) }));
  for (const [slug, title, lede] of [
    ['practice', 'Random drill', 'Build a custom quiz: pick chapters, difficulty and how many questions. Questions come from all section banks and chapter exams.'],
    ['review', 'Review mistakes', 'Every question you have answered incorrectly (and not yet fixed), across the whole site. Get it right here to clear it.'],
  ]) {
    const body = `<article>
${breadcrumb([{ label: 'Home', url: '/' }, { label: title }])}
<header class="page-head"><div class="eyebrow">Practice</div><h1>${title}</h1><p class="lede">${lede}</p></header>
<div id="drillApp" data-mode="${slug}"></div>
${jsonScript('drill-chapters', chList)}
</article>`;
    write(`${slug}/index.html`, layout({ course, title, url: `/${slug}/`, body, scripts: ['/assets/quiz.js', '/assets/drill.js'], kind: 'page' }));
  }
  for (const [slug, list] of Object.entries(qByChapter)) write(`data/q/${slug}.json`, JSON.stringify(list));
}

write('data/search.json', JSON.stringify(searchIndex));
write('data/qindex.json', JSON.stringify(qIndex));
write('404.html', layout({ course, title: 'Not found', url: '/404', body: `<article><header class="page-head"><h1>Page not found</h1><p class="lede">Try the search box, or go back to the <a href="/">home page</a>.</p></header></article>` }));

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
