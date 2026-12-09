// Question bank schema, validation, and conversion to client-side JSON.
import { renderMarkdown, renderInline, diagnostics } from './markdown.mjs';

export const TYPES = ['mcq', 'multi', 'numeric', 'tf', 'open', 'group'];
const seenIds = new Map();

export function resetIds() {
  seenIds.clear();
}

function err(ctx, msg) {
  diagnostics.errors.push(`[question] ${ctx}: ${msg}`);
}
function warn(ctx, msg) {
  diagnostics.warnings.push(`[question] ${ctx}: ${msg}`);
}

// tol: number => absolute tolerance; "x%" => relative tolerance. Default: 1% relative (min abs 0.011)
function parseTol(tol) {
  if (tol === undefined || tol === null) return { rel: 0.01, abs: 0.011 };
  if (typeof tol === 'number') return { abs: tol, rel: 0 };
  const m = String(tol).trim().match(/^([0-9.]+)\s*%$/);
  if (m) return { rel: parseFloat(m[1]) / 100, abs: 0 };
  const n = parseFloat(tol);
  if (!isNaN(n)) return { abs: n, rel: 0 };
  return null;
}

// ── Deterministic choice shuffling ────────────────────────────────────────────
// Authors (human or LLM) tend to put the right answer at B. At build time we permute mcq/multi
// choices with a PRNG seeded by the question id, so the published position is uniform but stable
// across builds. Skipped when order matters or text refers to letters; opt out with `shuffle: false`.
function hashStr(s) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
  return h >>> 0;
}
function rng(seed) {
  return () => {
    seed = (seed + 0x6d2b79f5) >>> 0;
    let t = seed;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const LETTER_REF = /\b(?:choices?|options?|answers?|statements?)\s*\(?[A-F]\b|\([A-F]\)|(?:^|[\s(])[A-F][.)](?=[\s,;]|$)|\b[A-F]\s*(?:and|or|&|,)\s*[A-F]\b|\bonly [A-F]\b/m;
// "choice 2", "option #3", "the first option", "the last choice", "statement (iii)", "items i and iii"
const POS_REF = /\b(?:choices?|options?|statements?|items?|answers?)\s*(?:#|no\.?\s*)?\(?(?:[0-9]|i{1,3}|iv|v)\)?(?![0-9.%])|\b(?:first|second|third|fourth|fifth|last|top|bottom)\s+(?:choice|option|statement|answer)\b|\((?:i{1,3}|iv|v)\)/i;
const ORDER_WORDS = /\b(?:(?:all|none|both|neither|any|each) of the (?:above|preceding|previous|others|other choices)|the above|above (?:choices|answers|options|statements)|(?:both|either|neither) [A-F] (?:and|or|nor) [A-F])\b/i;
function firstNumber(s) {
  const m = String(s).replace(/[,$]/g, '').replace(/−/g, '-').match(/-?\d+(?:\.\d+)?/);
  return m ? parseFloat(m[0]) : null;
}
function shouldShuffle(q) {
  if (q.shuffle === false) return false;
  const choices = q.choices.map(String);
  if (choices.some((c) => ORDER_WORDS.test(c) || LETTER_REF.test(c))) return false;
  const text = [q.prompt, q.solution, q.explanation, q.explain, q.hint].filter(Boolean).join('\n');
  if (LETTER_REF.test(text) || POS_REF.test(text)) return false;
  // credit-rating ladders (AAA, AA, A, BBB, ...) read better in order
  if (choices.every((c) => /^\s*(?:\*\*)?(?:AAA|AA|A|BBB|BB|B|CCC|CC|C|D)[+-]?\b/.test(c))) return false;
  // numeric ladders (sorted values) read better in order
  const nums = choices.map(firstNumber);
  if (nums.every((n) => n !== null)) {
    const asc = nums.every((n, i) => i === 0 || n >= nums[i - 1]);
    const desc = nums.every((n, i) => i === 0 || n <= nums[i - 1]);
    if (asc || desc) return false;
  }
  return true;
}
function shuffledOrder(n, seedStr) {
  const r = rng(hashStr(seedStr));
  const idx = [...Array(n).keys()];
  for (let i = n - 1; i > 0; i--) {
    const j = Math.floor(r() * (i + 1));
    [idx[i], idx[j]] = [idx[j], idx[i]];
  }
  return idx; // idx[newPos] = oldPos
}

// Convert one question (YAML object) into the client format. `file` is for error messages.
export function prepQuestion(q, file, { inGroup = false, isExam = false } = {}) {
  const ctx = `${file} :: ${q && q.id ? q.id : '(no id)'}`;
  if (!q || typeof q !== 'object') {
    err(file, 'question is not an object');
    return null;
  }
  if (!q.id) err(ctx, 'missing id');
  else if (!inGroup) {
    if (seenIds.has(q.id)) err(ctx, `duplicate id (also in ${seenIds.get(q.id)})`);
    seenIds.set(q.id, file);
  }
  if (!TYPES.includes(q.type)) err(ctx, `invalid type "${q.type}" (valid: ${TYPES.join(', ')})`);
  if (!q.prompt && q.type !== 'group') err(ctx, 'missing prompt');

  const out = {
    id: q.id,
    type: q.type,
    d: q.difficulty ?? 2,
    pts: q.points ?? (isExam ? 1 : undefined),
    prompt: q.prompt ? renderMarkdown(q.prompt, ctx) : '',
    sol: q.solution ? renderMarkdown(q.solution, ctx) : '',
  };
  if (q.tags) out.tags = q.tags;
  if (q.source) out.src = String(q.source);

  switch (q.type) {
    case 'mcq':
    case 'multi': {
      if (!Array.isArray(q.choices) || q.choices.length < 2) err(ctx, 'mcq/multi needs >= 2 choices');
      out.choices = (q.choices || []).map((c) => renderInline(String(c), ctx));
      if (q.type === 'mcq') {
        if (!Number.isInteger(q.answer) || q.answer < 0 || q.answer >= (q.choices || []).length)
          err(ctx, `mcq answer must be a 0-based index into choices (got ${JSON.stringify(q.answer)})`);
      } else if (!Array.isArray(q.answer) || !q.answer.every((a) => Number.isInteger(a) && a >= 0 && a < q.choices.length))
        err(ctx, 'multi answer must be an array of 0-based indices');
      out.answer = q.answer;
      if (Array.isArray(q.choices) && q.choices.length > 2 && shouldShuffle(q)) {
        const order = shuffledOrder(q.choices.length, String(q.id || q.prompt));
        const newPos = new Map(order.map((oldPos, i) => [oldPos, i]));
        out.choices = order.map((oldPos) => out.choices[oldPos]);
        out.answer = Array.isArray(q.answer) ? q.answer.map((a) => newPos.get(a)).sort((a, b) => a - b) : newPos.get(q.answer);
      }
      if (q.shuffle === false) out.noShuffle = true;
      break;
    }
    case 'numeric': {
      const a = typeof q.answer === 'string' ? parseFloat(q.answer.replace(/[,$%\s]/g, '')) : q.answer;
      if (typeof a !== 'number' || isNaN(a)) err(ctx, `numeric answer must be a number (got ${JSON.stringify(q.answer)})`);
      out.answer = a;
      const t = parseTol(q.tol);
      if (!t) err(ctx, `bad tol "${q.tol}"`);
      // Site-wide floor: always accept answers within 0.1% (rounded intermediate steps, discount factors
      // to 4 dp). Conceptual errors are far larger. Opt out with `strict_tol: true`.
      if (t && q.strict_tol !== true) t.rel = Math.max(t.rel || 0, 0.001);
      out.tol = t;
      if (q.unit) out.unit = String(q.unit); // "$", "%", "years", "x" ...
      if (q.decimals !== undefined) out.dec = q.decimals;
      break;
    }
    case 'tf': {
      if (typeof q.answer !== 'boolean') err(ctx, 'tf answer must be true or false');
      out.answer = q.answer;
      if (q.explain !== false) out.explain = true; // ask user to justify (exam style)
      break;
    }
    case 'open': {
      if (!q.solution) err(ctx, 'open question needs a solution (model answer)');
      break;
    }
    case 'group': {
      if (!q.prompt) err(ctx, 'group needs a scenario prompt');
      if (!Array.isArray(q.parts) || !q.parts.length) err(ctx, 'group needs parts');
      out.parts = (q.parts || []).map((p, i) => {
        const pid = p.id || `${q.id}-${String.fromCharCode(97 + i)}`;
        const pp = prepQuestion({ ...p, id: pid }, file, { inGroup: true, isExam });
        if (p.type === 'group') err(ctx, 'nested groups are not allowed');
        return pp;
      });
      if (isExam && q.points === undefined) out.pts = out.parts.reduce((s, p) => s + (p?.pts || 0), 0);
      break;
    }
  }
  if (!q.solution && q.type !== 'group') warn(ctx, 'no solution/explanation');
  if (q.type === 'group' && (q.parts || []).some((p) => !p.solution)) warn(ctx, 'group part without solution');
  return out;
}

export function countQuestions(list) {
  return (list || []).reduce((s, q) => s + (q && q.type === 'group' ? (q.parts || []).length : 1), 0);
}

// Flatten to leaf ids (for progress tracking)
export function leafIds(list) {
  const ids = [];
  for (const q of list || []) {
    if (!q) continue;
    if (q.type === 'group') for (const p of q.parts || []) p && ids.push(p.id);
    else ids.push(q.id);
  }
  return ids;
}
