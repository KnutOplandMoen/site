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
      if (q.shuffle === false) out.noShuffle = true;
      break;
    }
    case 'numeric': {
      const a = typeof q.answer === 'string' ? parseFloat(q.answer.replace(/[,$%\s]/g, '')) : q.answer;
      if (typeof a !== 'number' || isNaN(a)) err(ctx, `numeric answer must be a number (got ${JSON.stringify(q.answer)})`);
      out.answer = a;
      const t = parseTol(q.tol);
      if (!t) err(ctx, `bad tol "${q.tol}"`);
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
