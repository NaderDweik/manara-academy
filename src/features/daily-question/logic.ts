// Question of the day: one question per local day, a streak, and the full working. Pure functions only.
import { quizBank, type Question, type QuizSubject } from '../../site/content';
import { addDays, daysBetween, formatDay, parseDay } from '../study-planner/logic';

export interface DailyItem extends Question {
  id: string;
  subject: QuizSubject;
}

/** Every question in the placement bank, in a fixed order, so the same day always gives the same question. */
export const QUESTIONS: DailyItem[] = (Object.keys(quizBank) as QuizSubject[]).flatMap((subject) =>
  quizBank[subject].map((q, i) => ({ ...q, id: `${subject}-${i}`, subject })),
);

/** Stored answers: local day (YYYY-MM-DD) to the question id and the option picked. */
export type Answers = Record<string, { id: string; pick: number }>;

const EPOCH = new Date(1970, 0, 1);

/** The question for a local calendar day. Depends only on the day key, so it is the same on every device that day. */
export function questionFor(dayKey: string, bank: DailyItem[] = QUESTIONS): DailyItem | null {
  const day = parseDay(dayKey);
  if (!day || bank.length === 0) return null;
  const n = daysBetween(EPOCH, day);
  return bank[((n % bank.length) + bank.length) % bank.length];
}

export const isCorrect = (item: DailyItem, pick: number): boolean => pick === item.a;

/** Keeps only well-formed answers: a real day, a known question, and an option that exists. */
export function cleanAnswers(value: unknown, bank: DailyItem[] = QUESTIONS): Answers {
  const out: Answers = {};
  if (!value || typeof value !== 'object' || Array.isArray(value)) return out;
  for (const [day, raw] of Object.entries(value as Record<string, unknown>)) {
    if (!parseDay(day) || !raw || typeof raw !== 'object') continue;
    const { id, pick } = raw as { id?: unknown; pick?: unknown };
    const item = bank.find((q) => q.id === id);
    if (!item || typeof pick !== 'number' || !Number.isInteger(pick) || pick < 0 || pick >= item.opts.length) continue;
    out[day] = { id: item.id, pick };
  }
  return out;
}

/**
 * Days in a row with an answer. If today is not answered yet, the streak counts from yesterday,
 * so it is still alive until the day ends.
 */
export function streakAt(answers: Answers, todayKey: string): number {
  const today = parseDay(todayKey);
  if (!today) return 0;
  let day = answers[todayKey] ? today : addDays(today, -1);
  let n = 0;
  while (answers[formatDay(day)]) {
    n += 1;
    day = addDays(day, -1);
  }
  return n;
}

/** Whole seconds left until the next local midnight, rounded up. */
export function secondsUntilNext(now: Date): number {
  const next = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
  return Math.max(0, Math.ceil((next.getTime() - now.getTime()) / 1000));
}

/** hh:mm:ss for a count of seconds. */
export function clock(seconds: number): string {
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = seconds % 60;
  const p = (n: number) => String(n).padStart(2, '0');
  return `${p(h)}:${p(m)}:${p(s)}`;
}
