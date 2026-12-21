// Compare courses: up to three groups side by side. Pure functions only.
import { computeFees, courses, fees, type Course, type CourseId } from '../../site/content';

export const MAX_COMPARE = 3;

/** Keeps known group ids in catalogue order, without repeats, and never more than MAX_COMPARE. */
export function cleanCompare(value: unknown, catalogue: Course[] = courses): CourseId[] {
  if (!Array.isArray(value)) return [];
  const wanted = new Set(value.filter((x): x is string => typeof x === 'string'));
  return catalogue
    .filter((c) => wanted.has(c.id))
    .map((c) => c.id)
    .slice(0, MAX_COMPARE);
}

/** Teaching hours in one week: each session's length, added up. */
export function weeklyHours(c: Course): number {
  const minutes = c.slots.length * c.dur;
  return Math.round((minutes / 60) * 100) / 100;
}

/** Price of the four-month term, paid upfront, before the one-time registration fee. */
export function termPrice(c: Course): number {
  return computeFees(c.fee, 'term', false, true, false).total;
}

/** Percentage off for paying the term upfront, for the copy. */
export const TERM_DISCOUNT_PCT = fees.termPct;

export interface Highlights {
  fee: CourseId[];
  hours: CourseId[];
  seats: CourseId[];
}

/**
 * Which groups are best on each measure: lowest fee, fewest hours, most seats left.
 * Ties share the mark, unless every group ties. Nothing is marked when fewer than two groups are compared,
 * because a single group has nothing to be better than.
 */
export function highlights(list: Course[]): Highlights {
  const none: Highlights = { fee: [], hours: [], seats: [] };
  if (list.length < 2) return none;
  const best = (score: (c: Course) => number, pick: 'min' | 'max') => {
    const values = list.map(score);
    const target = pick === 'min' ? Math.min(...values) : Math.max(...values);
    const winners = list.filter((c) => score(c) === target).map((c) => c.id);
    // When every group ties there is no best one to mark.
    return winners.length === list.length ? [] : winners;
  };
  return {
    fee: best((c) => c.fee, 'min'),
    hours: best((c) => weeklyHours(c), 'min'),
    // With no seats left anywhere there is no best choice to mark.
    seats: list.some((c) => c.left > 0) ? best((c) => c.left, 'max') : [],
  };
}
