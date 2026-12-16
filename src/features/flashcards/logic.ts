// Flashcards with spaced repetition (a Leitner-style box system). Pure functions only.

export const GRADES = ['again', 'hard', 'good', 'easy'] as const;
export type Grade = (typeof GRADES)[number];

export interface Card {
  id: string;
  front: string;
  back: string;
}

/** Where a card is in its schedule. box 1 is "just learning", 5 is "known well". */
export interface Entry {
  box: number;
  /** Next day the card is due, YYYY-MM-DD (local calendar day). */
  due: string;
}

export type Progress = Record<string, Entry>;

export const MIN_BOX = 1;
export const MAX_BOX = 5;
/** A card at box 4 or above counts as learned. */
export const LEARNED_BOX = 4;
/** Days until the next review, by box. */
const INTERVAL_DAYS: Record<number, number> = { 1: 1, 2: 3, 3: 7, 4: 14, 5: 30 };

const DAY_KEY = /^(\d{4})-(\d{2})-(\d{2})$/;

/** Returns the calendar day `n` days after a YYYY-MM-DD key, or null if the key is not a real day. */
export function addDaysKey(key: string, n: number): string | null {
  const m = DAY_KEY.exec(key);
  if (!m) return null;
  const y = Number(m[1]);
  const mo = Number(m[2]);
  const d = Number(m[3]);
  const base = new Date(Date.UTC(y, mo - 1, d));
  if (base.getUTCFullYear() !== y || base.getUTCMonth() !== mo - 1 || base.getUTCDate() !== d) return null;
  const t = new Date(Date.UTC(y, mo - 1, d + n));
  const pad = (v: number) => String(v).padStart(2, '0');
  return `${t.getUTCFullYear()}-${pad(t.getUTCMonth() + 1)}-${pad(t.getUTCDate())}`;
}

/**
 * The new schedule after one review.
 * Again sends the card back to box 1 (due today). Hard keeps the box and waits a day.
 * Good moves up one box, Easy moves up two.
 */
export function nextEntry(prev: Entry | undefined, grade: Grade, today: string): Entry {
  const box = prev ? prev.box : 0;
  if (grade === 'again') return { box: MIN_BOX, due: today };
  if (grade === 'hard') {
    const kept = Math.max(MIN_BOX, box);
    return { box: kept, due: addDaysKey(today, 1) ?? today };
  }
  const step = grade === 'good' ? 1 : 2;
  const nextBox = Math.min(MAX_BOX, Math.max(MIN_BOX, box + step));
  return { box: nextBox, due: addDaysKey(today, INTERVAL_DAYS[nextBox]) ?? today };
}

/** A card with no entry is new and counts as due today. */
export function dueOf(progress: Progress, id: string, today: string): string {
  return progress[id]?.due ?? today;
}

/**
 * The cards to study now: everything due today or earlier (oldest first), new cards last among ties.
 * With `ahead`, the whole deck is returned in due order, for studying before the schedule says so.
 */
export function sessionCards(cards: Card[], progress: Progress, today: string, limit = 20, ahead = false): Card[] {
  const pool = ahead ? cards.slice() : cards.filter((c) => dueOf(progress, c.id, today) <= today);
  pool.sort((a, b) => {
    const da = dueOf(progress, a.id, today);
    const db = dueOf(progress, b.id, today);
    return da < db ? -1 : da > db ? 1 : 0;
  });
  return pool.slice(0, Math.max(0, limit));
}

export interface DeckStats {
  total: number;
  due: number;
  fresh: number;
  learned: number;
}

export function deckStats(cards: Card[], progress: Progress, today: string): DeckStats {
  let due = 0;
  let fresh = 0;
  let learned = 0;
  for (const c of cards) {
    const entry = progress[c.id];
    if (!entry) fresh += 1;
    if (dueOf(progress, c.id, today) <= today) due += 1;
    if (entry && entry.box >= LEARNED_BOX) learned += 1;
  }
  return { total: cards.length, due, fresh, learned };
}

/** Reads saved progress. Unknown card ids, bad boxes and bad dates are dropped rather than trusted. */
export function parseProgress(raw: unknown, knownIds: ReadonlySet<string>): Progress {
  const out: Progress = {};
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return out;
  for (const [id, value] of Object.entries(raw as Record<string, unknown>)) {
    if (!knownIds.has(id) || !value || typeof value !== 'object') continue;
    const { box, due } = value as Record<string, unknown>;
    if (typeof box !== 'number' || !Number.isInteger(box) || box < MIN_BOX || box > MAX_BOX) continue;
    if (typeof due !== 'string' || addDaysKey(due, 0) === null) continue;
    out[id] = { box, due };
  }
  return out;
}

/** Today's local calendar day as YYYY-MM-DD. */
export function todayKey(now: Date = new Date()): string {
  const pad = (v: number) => String(v).padStart(2, '0');
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
}
