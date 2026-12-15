// Mistake notebook: wrong placement-quiz answers are kept until the student practises them right. Pure functions only.
import type { QuizSubject } from '../../site/content';
import { isCorrect, QUESTIONS, type DailyItem } from '../daily-question/logic';
import { parseDay } from '../study-planner/logic';

export interface Mistake {
  id: string; // question id, e.g. "math-3"
  pick: number; // the option the student last chose wrongly
  day: string; // local day (YYYY-MM-DD) of that wrong answer
  times: number; // how many wrong answers so far
}

export const MAX_MISTAKES = 200;

/** Keeps well-formed entries only, one per question, newest first, at most MAX_MISTAKES. */
export function cleanMistakes(value: unknown, bank: DailyItem[] = QUESTIONS): Mistake[] {
  if (!Array.isArray(value)) return [];
  const out: Mistake[] = [];
  const seen = new Set<string>();
  for (const raw of value) {
    if (!raw || typeof raw !== 'object') continue;
    const { id, pick, day, times } = raw as Record<string, unknown>;
    const item = bank.find((q) => q.id === id);
    if (!item || seen.has(item.id)) continue;
    if (typeof pick !== 'number' || !Number.isInteger(pick) || pick < 0 || pick >= item.opts.length) continue;
    if (typeof day !== 'string' || !parseDay(day)) continue;
    if (typeof times !== 'number' || !Number.isInteger(times) || times < 1) continue;
    seen.add(item.id);
    out.push({ id: item.id, pick, day, times });
  }
  return sortMistakes(out).slice(0, MAX_MISTAKES);
}

/** Most recent first; for the same day, the question missed most often first. */
export function sortMistakes(list: Mistake[]): Mistake[] {
  return [...list].sort((a, b) => b.day.localeCompare(a.day) || b.times - a.times || a.id.localeCompare(b.id));
}

/** Adds every wrong answer from a finished quiz. Right answers are not saved, unanswered questions are skipped. */
export function recordMistakes(
  list: Mistake[],
  subject: QuizSubject,
  qs: number[],
  picks: number[],
  today: string,
  bank: DailyItem[] = QUESTIONS,
): Mistake[] {
  if (!parseDay(today)) return list;
  let out = list.map((m) => ({ ...m }));
  qs.forEach((qi, i) => {
    if (i >= picks.length) return; // not answered
    const item = bank.find((q) => q.id === `${subject}-${qi}`);
    const pick = picks[i];
    if (!item || !Number.isInteger(pick) || pick < 0 || pick >= item.opts.length || isCorrect(item, pick)) return;
    const at = out.findIndex((m) => m.id === item.id);
    if (at >= 0) out[at] = { id: item.id, pick, day: today, times: out[at].times + 1 };
    else out = [...out, { id: item.id, pick, day: today, times: 1 }];
  });
  return sortMistakes(out).slice(0, MAX_MISTAKES);
}

/** One practice attempt: a right answer removes the question from the notebook, a wrong one updates it. */
export function practise(list: Mistake[], id: string, pick: number, today: string, bank: DailyItem[] = QUESTIONS): Mistake[] {
  const item = bank.find((q) => q.id === id);
  const current = list.find((m) => m.id === id);
  if (!item || !current || !parseDay(today)) return list;
  if (isCorrect(item, pick)) return list.filter((m) => m.id !== id);
  return sortMistakes(list.map((m) => (m.id === id ? { id, pick, day: today, times: m.times + 1 } : m)));
}

/** Storage key for the number of mistakes practised until right. Counted here, so the badges can read it. */
export const FIXED_KEY = 'manara:fixed';

/** Reads the saved count. Anything that is not a whole number of zero or more counts as zero. */
export function countFixed(raw: string | null): number {
  try {
    const n: unknown = JSON.parse(raw ?? 'null');
    return typeof n === 'number' && Number.isSafeInteger(n) && n >= 0 ? n : 0;
  } catch {
    return 0;
  }
}
