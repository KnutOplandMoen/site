# 15.401 Companion

A study site for **MIT 15.401 Managerial Finance** (Sections C/D/E, Fall 2026). It covers every syllabus topic with:
- explanations that start from the motivation and intuition,
- worked examples and interactive figures,
- a large practice bank for every section,
- a 100-point exam for every chapter,
- midterm and final practice exams,
- a printable formula sheet and flashcards,
- a "review mistakes" list.

Your progress is saved in your browser's local storage.

## Structure
```
content/
  course.yaml                 parts, chapter order, syllabus → section coverage map, schedule
  home.md, final.md, formulas-intro.md
  chapters/NN-<chapter>/      _chapter.md, NN-<section>.md (lesson), NN-<section>.q.yaml (questions),
                              exam.yaml, formulas.md, flashcards.yaml
  exams/NN-<slug>.yaml        practice midterms / finals
assets/                       style.css, app.js (nav, search, progress), quiz.js, drill.js, flashcards.js,
                              widgets/*.js (interactive figures)
lib/                          markdown + KaTeX rendering, question validation, HTML templates
build.mjs                     static site generator → dist/
```
The authoring rules for content are in [AUTHORING.md](AUTHORING.md).

## Design
One centred column on a paper background, light only. The top bar holds a single back link, *Exams* and search. The structure is
two levels deep: home → chapter → section (or chapter exam). `assets/style.css` has one card style (`.card`) for every list, and
callouts are a label with at most a thin rule, so nothing sits in a box inside another box. Fonts are in `assets/fonts/`.

## Develop
```bash
npm install
npm run build        # validates all content (YAML, math, ids, syllabus links) and writes dist/
npm run serve        # http://localhost:5173
```

## Deploy (Vercel)
Import this repository in Vercel. `vercel.json` already sets the build command (`npm run build`) and the output directory (`dist`). You don't need any environment variables.

## Cheat sheet

`content/cheatsheet.md` is the two double-sided sheets allowed in the final, served at `/cheatsheet/`.

- A line starting `# ` begins a printed page and `## ` begins a box. Text in `*single asterisks*` prints red (a trap).
- A formula written `\({ ... }\)` (braces just inside) never breaks across lines. Do not use `\[ \]` here.
- Figures are small inline SVGs inside `<figure class="csf">`, 240 units wide, with plain-text labels.
- Worked examples are one-line blockquotes (`> **Example: title.** ...`).
- In print each page is a fixed A4 sheet with three columns at 7pt (rules at the end of `assets/style.css`).
  Content that does not fit a sheet is cut off, so check the fit after every edit. On screens 900px and wider the
  same A4 pages are shown, scaled up to the window by a small script in the page; on phones the boxes flow in
  one column.
- `assets/cheatsheet.pdf` is made from the print view with headless Chrome and committed. After editing the
  content, regenerate it (print `/cheatsheet/` to PDF at 100% on A4 with background graphics on, and confirm
  it is exactly 4 pages) and replace the file.
