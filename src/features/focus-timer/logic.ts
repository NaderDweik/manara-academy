// Focus timer: focus and break cycles, a session log with subject tags, and a weekly minutes view.
// Pure functions only. The page keeps time with timestamps, so a backgrounded tab stays correct.

export type Phase = 'focus' | 'short' | 'long';

export const MINUTES: Record<Phase, number> = { focus: 25, short: 5, long: 15 };
/** After this many focus sessions, the break is a long one. */
export const CYCLE = 4;

export const SUBJECT_TAGS = ['math', 'physics', 'chemistry', 'english', 'science', 'coding'] as const;
export type SubjectTag = (typeof SUBJECT_TAGS)[number];
export const NO_TAG = 'none' as const;
export type Tag = SubjectTag | typeof NO_TAG;

export interface Session {
  /** Local calendar day, YYYY-MM-DD. */
  day: string;
  tag: Tag;
  minutes: number;
}

export const MAX_SESSION_MINUTES = 240;
const MAX_LOG = 1000;
const DAY_KEY = /^(\d{4})-(\d{2})-(\d{2})$/;
const DAY_MS = 86_400_000;

/** The phase that follows a finished focus session. `completed` counts focus sessions so far, including this one. */
export function afterFocus(completed: number): Phase {
  return completed > 0 && completed % CYCLE === 0 ? 'long' : 'short';
}

/** The phase that follows a finished break. */
export function afterBreak(): Phase {
  return 'focus';
}

export function remainingSeconds(endAt: number, now: number): number {
  return Math.max(0, Math.ceil((endAt - now) / 1000));
}

export function formatClock(totalSeconds: number): string {
  const s = Math.max(0, Math.floor(totalSeconds));
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${pad(Math.floor(s / 60))}:${pad(s % 60)}`;
}

function parseDay(key: string): Date | null {
  const m = DAY_KEY.exec(key);
  if (!m) return null;
  const y = Number(m[1]);
  const mo = Number(m[2]);
  const d = Number(m[3]);
  const date = new Date(Date.UTC(y, mo - 1, d));
  if (date.getUTCFullYear() !== y || date.getUTCMonth() !== mo - 1 || date.getUTCDate() !== d) return null;
  return date;
}

/** Day key `n` days from a key (UTC arithmetic, so no local-time shifts). Null for a bad key. */
export function addDaysKey(key: string, n: number): string | null {
  const base = parseDay(key);
  if (!base) return null;
  const t = new Date(base.getTime() + n * DAY_MS);
  const pad = (v: number) => String(v).padStart(2, '0');
  return `${t.getUTCFullYear()}-${pad(t.getUTCMonth() + 1)}-${pad(t.getUTCDate())}`;
}

export function todayKey(now: Date = new Date()): string {
  const pad = (v: number) => String(v).padStart(2, '0');
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
}

function isTag(v: unknown): v is Tag {
  return v === NO_TAG || (typeof v === 'string' && (SUBJECT_TAGS as readonly string[]).includes(v));
}

/** Adds a finished focus session. Returns the log unchanged if the session is not valid. */
export function addSession(log: Session[], session: Session): Session[] {
  const { day, tag, minutes } = session;
  if (!parseDay(day)) return log;
  if (!isTag(tag)) return log;
  if (!Number.isInteger(minutes) || minutes < 1 || minutes > MAX_SESSION_MINUTES) return log;
  return [...log, { day, tag, minutes }].slice(-MAX_LOG);
}

/** Reads a saved log. Bad entries are dropped, never trusted. */
export function parseLog(raw: unknown): Session[] {
  if (!Array.isArray(raw)) return [];
  const out: Session[] = [];
  for (const item of raw) {
    if (!item || typeof item !== 'object') continue;
    const { day, tag, minutes } = item as Record<string, unknown>;
    if (typeof day !== 'string' || !parseDay(day)) continue;
    if (!isTag(tag)) continue;
    if (typeof minutes !== 'number' || !Number.isInteger(minutes) || minutes < 1 || minutes > MAX_SESSION_MINUTES) continue;
    out.push({ day, tag, minutes });
  }
  return out.slice(-MAX_LOG);
}

export interface DayBar {
  day: string;
  minutes: number;
}

/** Minutes per day for the seven days ending today, oldest first. */
export function weekBars(log: Session[], today: string): DayBar[] {
  const days: DayBar[] = [];
  for (let i = 6; i >= 0; i--) {
    const day = addDaysKey(today, -i);
    if (day) days.push({ day, minutes: 0 });
  }
  const index = new Map(days.map((d, i) => [d.day, i]));
  for (const s of log) {
    const i = index.get(s.day);
    if (i !== undefined) days[i].minutes += s.minutes;
  }
  return days;
}

/** Minutes per subject tag for the seven days ending today. */
export function weekByTag(log: Session[], today: string): Partial<Record<Tag, number>> {
  const totals: Partial<Record<Tag, number>> = {};
  const bars = new Set(weekBars(log, today).map((b) => b.day));
  for (const s of log) {
    if (bars.has(s.day)) totals[s.tag] = (totals[s.tag] ?? 0) + s.minutes;
  }
  return totals;
}
