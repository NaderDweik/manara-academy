// Learning badges: earned from what this device really holds (streaks, flashcards, focus time, mistakes fixed).
// Pure functions only: the page passes in the raw saved text and today's date.
import { cleanAnswers, streakAt } from '../daily-question/logic';
import { LEARNED_BOX, parseProgress } from '../flashcards/logic';
import { strings as cardStrings } from '../flashcards/strings';
import { parseLog } from '../focus-timer/logic';
import { countFixed } from '../mistake-notebook/logic';

export const TRACKS = ['streak', 'cards', 'focus', 'fixed'] as const;
export type Track = (typeof TRACKS)[number];
export const LEVELS = 3;

/** What each level of a track needs: days in a row, cards learned, focus minutes, mistakes fixed. */
export const THRESHOLDS: Record<Track, readonly [number, number, number]> = {
  streak: [3, 7, 30],
  cards: [10, 50, 150],
  focus: [60, 300, 1200],
  fixed: [1, 10, 50],
};

export type Stats = Record<Track, number>;
export interface Raw { daily: string | null; cards: string | null; focus: string | null; fixed: string | null }

const CARD_IDS = new Set(Object.entries(cardStrings.en.decks).flatMap(([sub, cards]) => cards.map((_, i) => `${sub}-${i}`)));

const parse = (text: string | null): unknown => {
  try { return JSON.parse(text ?? 'null'); } catch { return null; }
};

/** The numbers behind the badges. `today` is the local day key, read when the page is opened. */
export function statsFrom(raw: Raw, today: string): Stats {
  const learned = Object.values(parseProgress(parse(raw.cards), CARD_IDS)).filter((e) => e.box >= LEARNED_BOX).length;
  const minutes = parseLog(parse(raw.focus)).reduce((sum, s) => sum + s.minutes, 0);
  return {
    streak: streakAt(cleanAnswers(parse(raw.daily)), today),
    cards: learned,
    focus: minutes,
    fixed: countFixed(raw.fixed),
  };
}

/** How many levels (0 to 3) a value has earned on a track. */
export function levelFor(track: Track, value: number): number {
  return THRESHOLDS[track].filter((t) => value >= t).length;
}

export interface Standing {
  track: Track;
  value: number;
  level: number;
  /** The value needed for the next level, or null when every level is earned. */
  next: number | null;
  /** How far from the current level to the next one, 0 to 1. */
  share: number;
}

export function standingFor(track: Track, value: number): Standing {
  const level = levelFor(track, value);
  if (level >= LEVELS) return { track, value, level, next: null, share: 1 };
  const from = level === 0 ? 0 : THRESHOLDS[track][level - 1];
  const next = THRESHOLDS[track][level];
  return { track, value, level, next, share: Math.min(1, Math.max(0, (value - from) / (next - from))) };
}

export const standings = (stats: Stats): Standing[] => TRACKS.map((t) => standingFor(t, stats[t]));
