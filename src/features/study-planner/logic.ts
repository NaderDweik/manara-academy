// Study planner: exam date and subjects in, a spaced weekly plan out. Pure functions only.

export const PLAN_SUBJECTS = ['math', 'physics', 'chemistry', 'english', 'science', 'coding'] as const;
export type PlanSubject = (typeof PLAN_SUBJECTS)[number];

export const MIN_HOURS = 1;
export const MAX_HOURS = 30;
const UNIT = 15; // minutes; every block is a multiple of this

export interface PlanInput {
  /** Today as YYYY-MM-DD (local calendar day). */
  today: string;
  /** Exam day as YYYY-MM-DD. Studying runs from today up to the day before. */
  examDate: string;
  subjects: string[];
  hoursPerWeek: number;
}

export type PlanError = 'date' | 'past' | 'subjects' | 'hours';

export interface Block {
  subject: PlanSubject;
  minutes: number;
}

export interface Week {
  number: number;
  /** First and last study day, YYYY-MM-DD. */
  start: string;
  end: string;
  /** Days of this week that fall before the exam. */
  days: number;
  minutes: number;
  blocks: Block[];
  /** True for the final week before the exam: revise, do not learn new topics. */
  revision: boolean;
}

export type PlanResult = { ok: true; days: number; weeks: Week[] } | { ok: false; error: PlanError };

const DAY_MS = 86_400_000;

/** Parses YYYY-MM-DD into a local Date. Returns null for anything that is not a real calendar day. */
export function parseDay(value: unknown): Date | null {
  if (typeof value !== 'string') return null;
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (!m) return null;
  const y = Number(m[1]);
  const mo = Number(m[2]);
  const d = Number(m[3]);
  const date = new Date(y, mo - 1, d);
  if (date.getFullYear() !== y || date.getMonth() !== mo - 1 || date.getDate() !== d) return null;
  return date;
}

/** Formats a local Date as YYYY-MM-DD. Never uses toISOString, which would shift the day in UTC+3. */
export function formatDay(date: Date): string {
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

export function addDays(date: Date, n: number): Date {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate() + n);
}

/** Whole calendar days from a to b (both local dates). Negative if b is earlier. */
export function daysBetween(a: Date, b: Date): number {
  const utc = (d: Date) => Date.UTC(d.getFullYear(), d.getMonth(), d.getDate());
  return Math.round((utc(b) - utc(a)) / DAY_MS);
}

/** Today's local calendar day as YYYY-MM-DD. */
export function todayKey(now: Date = new Date()): string {
  return formatDay(now);
}

function cleanSubjects(list: unknown): PlanSubject[] {
  if (!Array.isArray(list)) return [];
  return PLAN_SUBJECTS.filter((s) => list.includes(s));
}

function cleanHours(value: unknown): number | null {
  const n = typeof value === 'string' && value.trim() !== '' ? Number(value) : value;
  if (typeof n !== 'number' || !Number.isInteger(n) || n < MIN_HOURS || n > MAX_HOURS) return null;
  return n;
}

/**
 * Splits a week's minutes across subjects in 15-minute units. Every subject gets an equal share;
 * leftover units go to subjects in an order that rotates each week, so a short budget is shared fairly
 * over the whole plan rather than always favouring the first subjects.
 */
function splitWeek(subjects: PlanSubject[], minutes: number, weekIndex: number): Block[] {
  const units = Math.floor(minutes / UNIT);
  const base = Math.floor(units / subjects.length);
  let extra = units - base * subjects.length;
  const offset = weekIndex % subjects.length;
  const rotated = [...subjects.slice(offset), ...subjects.slice(0, offset)];
  const shares = new Map<PlanSubject, number>();
  for (const s of subjects) shares.set(s, base);
  for (const s of rotated) {
    if (extra <= 0) break;
    shares.set(s, (shares.get(s) ?? 0) + 1);
    extra -= 1;
  }
  return subjects
    .map((subject) => ({ subject, minutes: (shares.get(subject) ?? 0) * UNIT }))
    .filter((b) => b.minutes > 0);
}

export function buildPlan(input: PlanInput): PlanResult {
  const today = parseDay(input.today);
  const exam = parseDay(input.examDate);
  if (!today || !exam) return { ok: false, error: 'date' };

  const subjects = cleanSubjects(input.subjects);
  if (subjects.length === 0) return { ok: false, error: 'subjects' };

  const hours = cleanHours(input.hoursPerWeek);
  if (hours === null) return { ok: false, error: 'hours' };

  const days = daysBetween(today, exam);
  if (days < 1) return { ok: false, error: 'past' };

  const weekCount = Math.ceil(days / 7);
  const weeks: Week[] = [];
  for (let i = 0; i < weekCount; i++) {
    const startDate = addDays(today, i * 7);
    const lastStudy = addDays(exam, -1);
    const endDate = new Date(Math.min(addDays(startDate, 6).getTime(), lastStudy.getTime()));
    const dayCount = daysBetween(startDate, endDate) + 1;
    // A part week gets its share of the budget, rounded to whole 15-minute units (never below one).
    const full = hours * 60;
    const scaled = Math.round((full * dayCount) / 7 / UNIT) * UNIT;
    const minutes = dayCount === 7 ? full : Math.max(UNIT, scaled);
    weeks.push({
      number: i + 1,
      start: formatDay(startDate),
      end: formatDay(endDate),
      days: dayCount,
      minutes,
      blocks: splitWeek(subjects, minutes, i),
      revision: i === weekCount - 1,
    });
  }
  return { ok: true, days, weeks };
}

export interface SavedPlanner {
  examDate: string;
  subjects: PlanSubject[];
  hoursPerWeek: number;
}

/** Reads what was saved in localStorage. Anything malformed is dropped, never trusted. */
export function parseSaved(raw: unknown): SavedPlanner | null {
  if (!raw || typeof raw !== 'object') return null;
  const r = raw as Record<string, unknown>;
  const examDate = typeof r.examDate === 'string' && parseDay(r.examDate) ? r.examDate : null;
  const subjects = cleanSubjects(r.subjects);
  const hoursPerWeek = cleanHours(r.hoursPerWeek);
  if (!examDate || subjects.length === 0 || hoursPerWeek === null) return null;
  return { examDate, subjects, hoursPerWeek };
}
