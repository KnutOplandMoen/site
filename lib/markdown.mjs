// Markdown + KaTeX rendering used for all content (lessons, questions, exams).
// Math delimiters: \( inline \)  and  \[ display \].  A bare "$" is ALWAYS a literal dollar sign.
import MarkdownIt from 'markdown-it';
import container from 'markdown-it-container';
import katex from 'katex';

export const diagnostics = { errors: [], warnings: [] };

const MACROS = {
  '\\E': '\\mathbb{E}',
  '\\Var': '\\operatorname{Var}',
  '\\Cov': '\\operatorname{Cov}',
  '\\Corr': '\\operatorname{Corr}',
  '\\NPV': '\\text{NPV}',
  '\\PV': '\\text{PV}',
  '\\FV': '\\text{FV}',
  '\\IRR': '\\text{IRR}',
  '\\WACC': '\\text{WACC}',
};

function renderTex(tex, display, ctx) {
  try {
    return katex.renderToString(tex, {
      displayMode: display,
      throwOnError: true,
      strict: 'ignore',
      macros: { ...MACROS },
      output: 'html',
    });
  } catch (e) {
    diagnostics.errors.push(`[math] ${ctx}: ${e.message.split('\n')[0]}  in: ${tex.slice(0, 80)}`);
    return `<code class="math-error" title="${escapeHtml(e.message)}">${escapeHtml(tex)}</code>`;
  }
}

export function escapeHtml(s) {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function slugify(s) {
  return String(s)
    .toLowerCase()
    .replace(/<[^>]+>/g, '')
    .replace(/&[a-z]+;/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 60);
}

// ---- callout containers -------------------------------------------------------------
// ::: definition Optional title
// ...
// :::
const CALLOUTS = {
  definition: 'Definition',
  example: 'Worked example',
  intuition: 'Intuition',
  pitfall: 'Common pitfall',
  formula: 'Formula',
  exam: 'Exam tip',
  motivation: 'Why this matters',
  note: 'Note',
  recap: 'Recap',
  case: 'Case connection',
  slides: 'From the lecture',
  check: 'Check your understanding',
};

function makeMd() {
  const md = new MarkdownIt({ html: true, typographer: true, linkify: false, breaks: false });
  // keep smart quotes but not (c)/(r)/(tm)/+- replacements — '(c)' is a sub-part label here, not ©
  md.disable('replacements');

  for (const [name, label] of Object.entries(CALLOUTS)) {
    md.use(container, name, {
      render(tokens, idx) {
        const t = tokens[idx];
        if (t.nesting === 1) {
          const title = t.info.trim().slice(name.length).trim();
          const head = `<div class="callout-label">${label}</div>${title ? `<div class="callout-title">${md.renderInline(title)}</div>` : ''}`;
          return `<aside class="callout callout-${name}">${head}<div class="callout-body">\n`;
        }
        return '</div></aside>\n';
      },
    });
  }
  // Collapsible solution / hint blocks
  for (const [name, label] of [['solution', 'Show solution'], ['hint', 'Show hint'], ['details', 'Show details']]) {
    md.use(container, name, {
      render(tokens, idx) {
        const t = tokens[idx];
        if (t.nesting === 1) {
          const title = t.info.trim().slice(name.length).trim();
          return `<details class="reveal reveal-${name}"><summary>${title ? md.renderInline(title) : label}</summary><div class="reveal-body">\n`;
        }
        return '</div></details>\n';
      },
    });
  }

  // Heading ids (h2/h3) for the table of contents
  md.core.ruler.push('heading_ids', (state) => {
    const seen = new Map();
    const toks = state.tokens;
    for (let i = 0; i < toks.length; i++) {
      if (toks[i].type === 'heading_open' && (toks[i].tag === 'h2' || toks[i].tag === 'h3')) {
        const text = toks[i + 1].content.replace(/@@M\d+@@/g, '');
        let id = slugify(text) || 'section';
        const n = seen.get(id) || 0;
        seen.set(id, n + 1);
        if (n) id = `${id}-${n}`;
        toks[i].attrSet('id', id);
      }
    }
  });

  // Wrap tables for horizontal scroll on mobile
  md.renderer.rules.table_open = () => '<div class="table-wrap" tabindex="0"><table>\n';
  md.renderer.rules.table_close = () => '</table></div>\n';
  return md;
}

const mdi = makeMd();

function protectMath(src, ctx) {
  const store = [];
  let out = String(src ?? '');
  out = out.replace(/\\\[([\s\S]+?)\\\]/g, (_, tex) => {
    store.push(`<div class="math-display">${renderTex(tex.trim(), true, ctx)}</div>`);
    return `\n\n@@M${store.length - 1}@@\n\n`;
  });
  out = out.replace(/\\\(([\s\S]+?)\\\)/g, (_, tex) => {
    store.push(renderTex(tex.trim(), false, ctx));
    return `@@M${store.length - 1}@@`;
  });
  return { out, store };
}

function restoreMath(html, store) {
  return html
    .replace(/<p>\s*@@M(\d+)@@\s*<\/p>/g, (m, i) => (store[i].startsWith('<div') ? store[i] : m.replace(/@@M\d+@@/, store[i])))
    .replace(/@@M(\d+)@@/g, (_, i) => store[i]);
}

// Quiet presentation tweaks applied to rendered lesson html (text only, never inside tags or svg):
//  - slide references such as "(L4 s.47)" become small grey citations
//  - wide figures are marked so phones can scroll them instead of shrinking the labels
//  - the opening paragraph of "Why this matters" gets a drop cap
const CITE = /\s?\((?:(?:L\d+|LQ ?\d|Recitation|PSet|Problem Set|BMAE)[^()<>]{0,70})\)/g;
export function polish(html) {
  return html
    .split(/(<svg[\s\S]*?<\/svg>|<[^>]+>)/)
    .map((part, i) => (i % 2 ? part : part.replace(CITE, (m) => `<span class="cite">${m}</span>`)))
    .join('')
    .replace(/<figure class="fig">(\s*<svg[^>]*viewBox="0 0 (\d+))/g, (m, rest, w) => (+w > 450 ? `<figure class="fig fig-wide"><div class="fig-scroll" tabindex="0">${rest}` : m))
    .replace(/(<div class="fig-scroll" tabindex="0">\s*<svg[\s\S]*?<\/svg>)/g, '$1</div>')
    .replace(/(<aside class="callout callout-motivation">[\s\S]*?<div class="callout-body">\s*)<p>(?=[A-Z][a-z ])/, '$1<p class="dropcap">');
}

export function renderMarkdown(src, ctx = '?') {
  const { out, store } = protectMath(src, ctx);
  return polish(restoreMath(mdi.render(out), store));
}

export function renderInline(src, ctx = '?') {
  const { out, store } = protectMath(src, ctx);
  return restoreMath(mdi.renderInline(out), store);
}

// Extract h2/h3 headings (id + text) from rendered html for a TOC
export function extractToc(html) {
  const toc = [];
  const re = /<h([23]) id="([^"]+)">([\s\S]*?)<\/h\1>/g;
  let m;
  while ((m = re.exec(html))) {
    const inner = m[3].replace(/<span class="cite">[\s\S]*?<\/span>/g, '').trim();
    toc.push({ level: +m[1], id: m[2], text: stripTags(inner), html: inner.replace(/<\/?a\b[^>]*>/g, '') });
  }
  return toc;
}

export function stripTags(html) {
  return String(html)
    .replace(/<span class="katex-mathml">[\s\S]*?<\/span>/g, '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/\s+/g, ' ')
    .trim();
}
