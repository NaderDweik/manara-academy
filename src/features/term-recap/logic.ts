// Term recap: hours of focus, the longest run of answered days and cards known well, for a calendar year.
// Pure functions only. Numbers come from what the visitor really saved; without any, an example is shown and labelled.
import { cleanAnswers } from '../daily-question/logic';
import { addDaysKey, LEARNED_BOX, parseProgress } from '../flashcards/logic';
import { strings as cardStrings } from '../flashcards/strings';
import { parseLog } from '../focus-timer/logic';

export interface Raw { daily: string | null; cards: string | null; focus: string | null }

export interface Recap {
  year: number;
  minutes: number;
  /** Longest run of days in a row with an answer, within the year. */
  streak: number;
  /** Cards known well now (box 4 or 5). Cards do not keep dates, so this is not limited to the year. */
  known: number;
  total: number;
  /** True when nothing was saved for the year: the numbers are an example, not the visitor's. */
  sample: boolean;
}

/** Example numbers for an empty page. Always shown with the words "Example data". */
export const EXAMPLE = { minutes: 750, streak: 5, known: 34 } as const;

const CARD_IDS = new Set(Object.entries(cardStrings.en.decks).flatMap(([sub, cards]) => cards.map((_, i) => `${sub}-${i}`)));
export const CARD_TOTAL = CARD_IDS.size;

/** This year and the one before, newest first. */
export const yearChoices = (now: Date): number[] => [now.getFullYear(), now.getFullYear() - 1];

/** Longest run of consecutive day keys (YYYY-MM-DD), counted by calendar day. */
export function longestRun(days: string[]): number {
  const sorted = [...new Set(days)].sort();
  let best = 0;
  let run = 0;
  let prev: string | null = null;
  for (const d of sorted) {
    run = prev !== null && addDaysKey(prev, 1) === d ? run + 1 : 1;
    best = Math.max(best, run);
    prev = d;
  }
  return best;
}

const parse = (text: string | null): unknown => {
  try { return JSON.parse(text ?? 'null'); } catch { return null; }
};

export function recapFor(raw: Raw, year: number): Recap {
  const prefix = `${year}-`;
  const minutes = parseLog(parse(raw.focus))
    .filter((s) => s.day.startsWith(prefix))
    .reduce((sum, s) => sum + s.minutes, 0);
  const answered = Object.keys(cleanAnswers(parse(raw.daily))).filter((d) => d.startsWith(prefix));
  const known = Object.values(parseProgress(parse(raw.cards), CARD_IDS)).filter((e) => e.box >= LEARNED_BOX).length;
  const streak = longestRun(answered);
  if (minutes === 0 && streak === 0 && known === 0) {
    return { year, minutes: EXAMPLE.minutes, streak: EXAMPLE.streak, known: Math.min(EXAMPLE.known, CARD_TOTAL), total: CARD_TOTAL, sample: true };
  }
  return { year, minutes, streak, known, total: CARD_TOTAL, sample: false };
}

/** Hours with one decimal place, from minutes. */
export const hoursOf = (minutes: number): string => (Math.round(minutes / 6) / 10).toFixed(1);
