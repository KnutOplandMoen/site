# Authoring guide — 15.401 Companion

This site is a study companion for **MIT 15.401 Managerial Finance (Sections C/D/E, Fall 2026)**. The reader is an MBA /
graduate student preparing for a **closed-book exam** (calculator + formula sheets). The final exam (Dec 17) is
cumulative but weighted toward the second half (capital structure → options). Your job is to make every concept
**well motivated, well explained, and heavily practiced** — and to stay **exactly on the syllabus**.

Paths below are relative to `site/`.

---------------------------------------------------------------------------------------------------------------------

## 1. Sources of truth (read before writing)

- `../_work/syllabus/*.md` — exhaustive maps of every lecture deck, problem set, lecture question, case and past exam
  (slide numbers, formulas, worked examples with numbers, exam patterns, slide errors). **These define the syllabus.**
  - `01-intro-npv-capbudget.md`, `02-stocks-bonds.md`, `03-startups-midterm-exams.md` (incl. past-midterm catalog and
    exam-format analysis), `04-capstructure-diversification.md` (incl. Strava), `05-riskreturn-buffett-final.md`
    (incl. Buffett case, PSet 3, final-review deck), `06-futures-options.md`, `07-addendum-session14-recitations.md`
    (Session 14 "CAPM in the data", recitation problems, accounting glossary).
- `../_work/text/*.txt` — raw text of all slides/psets/exams if you need to double-check something.
- Original PDFs in `../files/` (view pages with the Read tool, `pages` param) when the map is ambiguous.

**Scope rule.** Teach what the course teaches, with the course's notation and conventions. You may add standard
background that the slides implicitly rely on (e.g. how to read an amortization table) if it helps understanding, but:
- never introduce testable techniques the course does not cover (e.g. no convexity formulas, no Greeks beyond what the
  slides show, no APV/WACC variants not in L9, no N(d) table lookups if the review deck says they won't be asked);
- anything clearly beyond the course goes in a `::: note Beyond the course` callout and is never asked in questions.
- If a slide contains an error flagged in the map, use the correct number and add a short `::: note` explaining.
- Do not copy slide text or past-exam questions verbatim (copyright). Re-explain in your own words; write **original**
  questions *in the style of* the exams (you may cite "style of Midterm S25 Q3" in `source`). Short factual data from
  lectures (e.g. "Tesla beta ≈ 1.9") is fine.

---------------------------------------------------------------------------------------------------------------------

## 2. Files you write (one chapter folder)

```
content/chapters/NN-<chapter>/
  _chapter.md                 chapter overview (frontmatter + intro body)
  01-<section>.md             section lesson (one per section, numbered in teaching order)
  01-<section>.q.yaml         practice questions for that section
  ...
  exam.yaml                   chapter exam
  formulas.md                 chapter formula sheet (feeds /formulas/)
  flashcards.yaml             flashcards (feeds /flashcards/)
assets/widgets/<chapter>-<name>.js   interactive widgets (prefix with the chapter slug!)
```
Section **slugs are fixed by the plan** you were given (the syllabus map links to them) — the file is
`NN-<slug>.md`, where NN orders the sections. Never edit files outside your chapter folder and your own widgets
(except when the task says so). Never edit `build.mjs`, `lib/`, `assets/*.js|css`, `content/course.yaml`.

### 2.1 `_chapter.md`
```markdown
---
title: 'Capital Structure and the WACC'
short: 'Capital Structure'          # name on cards and in lists (keep the given one)
lectures: 'L9, L10 s.3–12'
bmae: 'Ch. 17–19'
instructor: 'Prof. Taillard'
summary: 'One sentence that tells the student what this chapter answers.'
objectives:
  - 'Explain why, without frictions, capital structure does not change firm value (MM I).'
  - 'Compute the cost of equity of a levered firm from \(r_A\), \(r_D\), \(D/E\) (MM II).'
---
Body: 250–600 words. The big question of the chapter and why a manager cares (use the lecture's real examples),
how this chapter connects to previous/next chapters, a roadmap of the sections, and what the exam tends to ask
(from the maps' exam-relevance notes). Optionally one key figure.
```

### 2.2 Section lessons `NN-<slug>.md`
```markdown
---
title: 'The Weighted Average Cost of Capital'
summary: 'One sentence.'
slides: 'L9 s.37–38; L10 s.6–7'
minutes: 15
---
```
Then Markdown. Use `##` for main headings and `###` below (the `##` headings form the numbered list at the top of the page). **Do not** use `#`.

**Required pedagogical shape of every lesson** (adapt order where natural):
1. `::: motivation` — the concrete problem / real example from the lecture that makes the idea necessary
   (2–5 sentences). Start from the question a manager or investor actually faces.
2. Build the intuition **before** the formula: a tiny numeric example, a story, or a picture.
3. The concept precisely: `::: definition`, then the formula in a `::: formula` callout with every symbol defined
   and units/timing conventions stated.
4. Why the formula is what it is (derivation or argument at the level the course uses — e.g. replication,
   no-arbitrage, "PV of each cash flow").
5. **Worked examples** (`::: example`) with full numbers and a collapsible `solution` — at least 2 per lesson,
   one taken from the lecture (cite slide), one new. Show every step and the final interpretation.
6. 1–3 **inline check questions** (`<div data-q="id"></div>`, the id must exist in this section's `.q.yaml`),
   placed right after the idea they test.
7. `::: pitfall` (common mistakes the professor warns about / that the past exams punish) and
   `::: exam` (how this shows up on the exam, from the maps' exam-relevance notes).
8. `::: recap` at the end: 3–6 bullet takeaways.
Length: typically **1,200–2,800 words**. Explain like an excellent TA: plain language, short paragraphs, signposting,
no hand-waving; every number reproducible. Prefer tables for cash-flow timelines.

### 2.3 Markdown features
- **Math:** inline `\( ... \)`, display `\[ ... \]` (KaTeX). A bare `$` is ALWAYS a literal dollar sign — write
  money as `$1,250`. Inside math write dollars as `\$`. Macros available: `\E \Var \Cov \Corr \NPV \PV \FV \IRR \WACC`.
  Use `\text{...}` for words, `\times` for multiplication, `\%` for percent inside math.
- **Callouts:** `::: definition|example|intuition|pitfall|formula|exam|motivation|note|recap|case|slides|check [Title]`
  … `:::`.
- **Collapsible:** `::: solution [Summary text]`, `::: hint`, `::: details`.
- **Nesting:** the OUTER block must use MORE colons than the inner one:
  ```
  :::: example Pricing a 3-year bond
  Text…
  ::: solution
  Steps…
  :::
  ::::
  ```
- **Tables:** GitHub-style pipe tables; right-align number columns with `---:`.
- **Static figures:** inline SVG inside `<figure class="fig"> … <figcaption>…</figcaption></figure>`.
  Use the CSS classes, never hard-coded colours: lines `class="s1|s2|s3|s4"` (green/gold/blue/red strokes),
  fills `f1..f4`, soft fills `soft1 soft2`, axes `axis`, gridlines `grid`, dashed `dash`, muted `muted`. Text uses
  `<text>` (auto-coloured). Give the svg a `viewBox` and `width="100%"`, keep it ≤ 680px wide. Leave a blank line
  before and after raw HTML blocks.
- **Interactive widgets:** `<div data-widget="<chapter>-<name>" data-title="Title shown"></div>` plus
  `assets/widgets/<chapter>-<name>.js`. See §5.

---------------------------------------------------------------------------------------------------------------------

## 3. Questions (`NN-<slug>.q.yaml`) — the most important part

A YAML **list**. Every item:
```yaml
- id: capital-structure-wacc-01        # <chapter>-<section>-NN, globally unique
  type: numeric                         # mcq | multi | numeric | tf | open | group
  difficulty: 2                         # 1 easy (direct application), 2 medium (exam standard), 3 hard (exam's hardest part)
  prompt: |
    Firm X has $40M of debt yielding 5% and equity worth $60M with \(r_E = 12\%\). The tax rate is 21%.
    What is the after-tax WACC? Answer in percent.
  answer: 8.78
  unit: '%'                             # '$' | '%' | 'years' | 'x' | any short unit; shown next to the input
  tol: 0.02                             # number = absolute tolerance; '1%' = relative; default = 1% relative
  solution: |
    Weights: \(D/V = 0.4\), \(E/V = 0.6\).
    \[ \WACC = 0.4 \times 5\% \times (1-0.21) + 0.6 \times 12\% = 1.58\% + 7.20\% = 8.78\% \]
  source: 'Like L9 s.38 example'        # optional: where the idea comes from
  tags: [wacc]
```
Type specifics:
- `mcq`: `choices: [...]` (3–5 options), `answer:` 0-based index. Vary the correct position. Distractors must be
  *plausible mistakes* (wrong timing, forgot taxes, used D/E instead of D/V, sign error…). The solution explains
  why the right answer is right AND why the tempting wrong ones are wrong.
- `multi`: `answer: [0, 2]` (select all that apply).
- `numeric`: number in `answer` (no `$`, no `%` sign, no commas). Percent answers in **percent units** with
  `unit: '%'` (8.78 means 8.78%). Money in the units stated in the prompt ("in $ millions"). Tell the reader the
  rounding/units in the prompt. Choose `tol` so that answers computed with sensible intermediate rounding (4 sig.
  figs) are accepted but conceptual errors are not (typical: `tol: '0.5%'` or an absolute like 0.05 for percents). The build always accepts answers within 0.1% of the key (opt out per question with `strict_tol: true`).
- mcq/multi choices are shuffled at build time (deterministic per id) so the correct answer is not always B. Never
  refer to choices by letter, number or position in solutions; quote the choice text. Shuffling is skipped automatically
  for numeric ladders, rating ladders and "all of the above"-style choices; force it off with `shuffle: false`.
- `tf`: `answer: true|false`. Write them like the exams' Question 1: a statement that sounds plausible, where the
  explanation is the point. The solution gives the 1–3 sentence explanation an exam grader wants. (A textbox for the
  student's justification is shown automatically.)
- `open`: short conceptual answer; `solution` is the model answer (bullet points of what earns credit).
- `group`: a multi-part exam-style problem. `prompt` = the shared scenario (tables welcome). `parts:` = list of
  sub-questions (same fields; ids optional — auto `<id>-a`, `-b`…; no nested groups). Each part has its own solution.

**YAML safety (the build will fail otherwise):**
- Use `|` block scalars for any multi-line text and for anything with `\(` math.
- For one-line strings with backslashes use **single quotes**: `'Compute \(PV\)'`. Never put `\(` inside double
  quotes. A single quote inside single quotes is written `''`.
- Strings starting with `*`, `&`, `!`, `%`, `@`, `` ` ``, `{`, `[`, `>`, `|`, `-`+space or containing `: ` must be quoted.
- Choices that start with `$` are fine unquoted, but if a choice contains `: ` or starts with a special char, quote it.

**Quantity & mix per section (minimum):**
- First-half chapters: **≥ 14 leaf questions** per section; second-half chapters (capital-structure → options):
  **≥ 18**. (A group with 4 parts counts 4.) Short conceptual sections may have fewer (≥ 10) if the material is thin,
  but compensate elsewhere.
- Mix: ≈40% numeric (incl. parts), ≈20% tf, ≈25% mcq/multi, ≥ 2 `group` problems per section mirroring how the exam
  combines steps, ≥ 1 `open` (explain/interpret) per section.
- Difficulty spread ≈ 30% / 45% / 25%. Hard questions should match or exceed the hardest exam sub-questions.
- Cover **every** concept, formula and worked example in the section's slide range (use the map as a checklist),
  including every in-class exercise, problem-set problem and recitation problem on this topic (as **original
  variants** with changed numbers, plus at most a faithful re-statement where useful — cite them in `source`).
- **Verify every numeric answer by computation** (e.g. `node -e "console.log(...)"`) — never by mental math. Recompute
  after any edit. Wrong answer keys are the worst possible bug on this site.

### 3.1 Chapter exam (`exam.yaml`)
```yaml
title: 'Chapter 7 exam: Capital Structure and the WACC'
minutes: 60
instructions: |
  Closed book, calculator allowed. Show your reasoning; explanations matter as much as numbers.
questions:          # same schema as above, plus `points:` (integer) on every leaf question or part
  - id: capital-structure-exam-01
    type: group
    prompt: |
      ...
    parts:
      - type: tf
        points: 4
        ...
```
- Mirror the real exam: first a block of 5–8 **True/False-with-explanation** items, then **3–4 multi-part problems**
  (groups) that chain several sections of the chapter. Total exactly **100 points**, 50–70 minutes.
- Questions must be **new** (not duplicates of the section banks) and cover all sections of the chapter.
- Difficulty: like the real midterm/final (map 03 has a format analysis of real exams).

### 3.2 `formulas.md`
Concise reference: every formula of the chapter with one-line meaning and conventions, grouped by section
(markdown + math, tables allowed, no long prose). This feeds the printable /formulas/ page.

### 3.3 `flashcards.yaml`
```yaml
- front: 'Modigliani–Miller Proposition II'
  back: |
    \( r_E = r_A + \frac{D}{E}(r_A - r_D) \) — leverage raises the cost of equity exactly enough to keep the WACC
    (without taxes) constant.
```
20–40 cards per chapter: definitions, formulas, intuitions, "why" questions, common traps.

---------------------------------------------------------------------------------------------------------------------

## 4. Conventions (course-wide)
- Cash flows at end of period unless stated; \(t=0\) is today. Annual compounding unless stated (state it!).
- Notation follows the slides: \(r\) discount rate, \(g\) growth, \(C\) cash flow, \(r_E, r_D, r_A\), \(\beta_E,
  \beta_D, \beta_A\), \(\tau\) corporate tax (as in the slides; never \(T_c\)), \(\sigma\), \(\rho\), \(S, K, T\) for options, \(F_{0,T}\) forwards.
- Write numbers with thousands separators; state units ("$ millions"). Round final answers sensibly (2 decimals
  for $ and %, more for rates when needed).
- Use "the professor" / "the lecture" neutrally; refer to slides as "L9 s.38".

---------------------------------------------------------------------------------------------------------------------

## 5. Widgets (interactive figures)

A widget is a small vanilla-JS file registering a renderer; the helper library is `assets/widgets/_lib.js`
(read it — ~100 lines). Example:
```js
// assets/widgets/npv-discounting.js
W.register('npv-discounting', (el, W) => {
  const c = W.controls(el);                       // grid for sliders
  const out = W.readout(el);                      // key numbers
  const ch = W.chart(el, { x: [0, 30], y: [0, 1], xlabel: 'Years', ylabel: 'PV of $1',
                           yfmt: (v) => v.toFixed(1) });
  const g = ch.layer();
  const draw = () => {
    const r = rate.get();
    ch.clear(g);
    const pts = []; for (let t = 0; t <= 30; t++) pts.push([t, 1 / (1 + r) ** t]);
    ch.path(g, pts, 's1');                        // classes s1..s4 = series colours
    out.set([['PV of $1 in 10 years', W.money(1 / (1 + r) ** 10, 3)]]);
  };
  const rate = W.slider(c, { label: 'Discount rate', min: 0, max: 0.2, step: 0.005, value: 0.08,
                             fmt: (v) => W.pct(v, 1), onChange: draw });
  draw();
});
```
Helpers: `W.money, W.pct, W.num, W.el, W.slider, W.controls, W.readout, W.chart (sx, sy, path, dot, text, add, layer,
clear), W.npv, W.irr, W.annuity, W.normCdf`. Data attributes on the div are available via `el.dataset`.
Aim for **1–3 widgets per chapter** where manipulation builds intuition (e.g. NPV profile & IRR, annuity/mortgage
amortization, bond price vs yield & duration, two-asset frontier with correlation slider, CAL/tangency, SML with
alpha, payoff-diagram builder, binomial tree, Black-Scholes sensitivities, forward arbitrage table). Widgets must work
on desktop and at phone width, 360px (use the CSS classes, not hard-coded colours). Figures wider than 450 units scroll sideways on phones; `W.chart` draws on a narrower canvas there.

---------------------------------------------------------------------------------------------------------------------

## 6. Build & check (do this repeatedly)

```bash
cd site
node build.mjs --out ../_work/preview/<chapter> --only <chapter>   # validates YAML/math/ids/links for your chapter
node serve.mjs 51NN --dir ../_work/preview/<chapter>               # (background) preview on your own port
cd ../_work/qa && node qa.mjs --dist ../preview/<chapter> --base http://localhost:51NN --filter /ch/<chapter>/ --answers
```
- `--only` prints only your chapter's errors/warnings; fix all errors and all warnings for your chapter.
- `qa.mjs --answers` loads every page in headless Chrome, reports JS/math/rendering errors, stray `:::`, unrendered
  TeX, broken widgets, and **enters every stored answer into the UI to confirm it is graded correct** (catches unit /
  tolerance mistakes).
- For a visual check, screenshot pages:
  `"/c/Program Files/Google/Chrome/Application/chrome.exe" --headless=new --hide-scrollbars --virtual-time-budget=4000 --window-size=1400,2400 --screenshot=C:/.../_work/shots/<name>.png http://localhost:51NN/ch/<chapter>/<section>/`
  and look at it with the Read tool. Check figures, tables, math, widgets.
- Use your own port 51NN (given in your task) and stop your server when done.

> **Git Bash tip:** run `export MSYS_NO_PATHCONV=1` before `qa.mjs`, otherwise `--filter /ch/...` is rewritten to a Windows path (qa.mjs now errors if 0 pages match). `--answers` also checks chapter/practice exam pages (starts the exam, enters every key, submits, verifies grading and the 100-point total).
