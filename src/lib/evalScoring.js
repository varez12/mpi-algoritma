import {
  ISIAN_QUESTIONS,
  MATCHING_ITEMS,
  PGK_QUESTIONS,
  PG_QUESTIONS,
} from '../data/assessment.js';

export function normalizeIsianInput(rawVal) {
  return String(rawVal || '')
    .trim()
    .toLowerCase()
    .replace(/[₀₁₂₃₄₅₆₇₈₉]/g, '')
    .replace(/\((biner|desimal|oktal|heksadesimal|basis\s*\d+)\)/g, '')
    .replace(/\bbasis\s*\d+\b/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

export function isIsianCorrect(q, rawVal) {
  const val = normalizeIsianInput(rawVal);
  if (!val) return false;
  if ([3, 4, 6].includes(q.id)) {
    return q.accept.some((acc) => val === acc);
  }
  return q.accept.some((acc) => val === acc || val.includes(acc));
}

export function computeEvaluationScore(answers) {
  let pgOk = 0;
  PG_QUESTIONS.forEach((q) => {
    if (answers.pg?.[q.id] === q.ans) pgOk += 1;
  });

  let pgkOk = 0;
  PGK_QUESTIONS.forEach((q) => {
    const picked = Array.isArray(answers.pgk?.[q.id]) ? [...answers.pgk[q.id]].sort() : [];
    const expected = [...q.ans].sort();
    if (picked.length === 2 && picked[0] === expected[0] && picked[1] === expected[1]) {
      pgkOk += 1;
    }
  });

  let matchOk = 0;
  MATCHING_ITEMS.forEach((m) => {
    if (answers.match?.[m.id] === m.ansKey) matchOk += 1;
  });

  let isianOk = 0;
  ISIAN_QUESTIONS.forEach((q) => {
    if (isIsianCorrect(q, answers.isian?.[q.id])) {
      isianOk += 1;
    }
  });

  const score = Math.round(
    (pgOk / PG_QUESTIONS.length) * 40 +
      (pgkOk / PGK_QUESTIONS.length) * 25 +
      (matchOk / MATCHING_ITEMS.length) * 15 +
      (isianOk / ISIAN_QUESTIONS.length) * 20
  );

  return { score, pgOk, pgkOk, matchOk, isianOk };
}
