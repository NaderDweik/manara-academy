// Timetable builder: pick groups, flag clashes, export the weeks as a calendar file. Pure functions only.
import { courses, fees, type Course, type CourseId } from '../../site/content';
import { addDays, formatDay } from '../study-planner/logic';

/** A term is four months (fees.termMonths), one group session per week. */
export const TERM_WEEKS = fees.termMonths * 4;

/** Amman has been on UTC+3 all year since 2022, so a fixed offset is exact. */
const TZ = 'Asia/Amman';
const TZ_OFFSET = '+0300';

/** One weekly session of a group. Minutes count from midnight. */
export interface Session {
  courseId: CourseId;
  /** Index into content day lists: 0 = Saturday … 5 = Thursday. */
  day: number;
  start: number;
  end: number;
}

export interface Clash {
  a: Session;
  b: Session;
}

/** 'HH:MM' → minutes after midnight, or null when it is not a clock time. */
export function toMinutes(time: string): number | null {
  const m = /^([01]\d|2[0-3]):([0-5]\d)$/.exec(time);
  return m ? Number(m[1]) * 60 + Number(m[2]) : null;
}

/** Every weekly session of the given groups, earliest day first. */
export function sessionsFor(list: Course[]): Session[] {
  const out: Session[] = [];
  for (const c of list) {
    for (const [day, time] of c.slots) {
      const start = toMinutes(time);
      if (start === null) continue;
      out.push({ courseId: c.id, day, start, end: start + c.dur });
    }
  }
  return out.sort((x, y) => x.day - y.day || x.start - y.start);
}

/** Two sessions clash when they share a day and their times overlap. Touching at one end is fine. */
export function findClashes(sessions: Session[]): Clash[] {
  const clashes: Clash[] = [];
  for (let i = 0; i < sessions.length; i++) {
    for (let j = i + 1; j < sessions.length; j++) {
      const a = sessions[i];
      const b = sessions[j];
      if (a.day === b.day && a.courseId !== b.courseId && a.start < b.end && b.start < a.end) clashes.push({ a, b });
    }
  }
  return clashes;
}

/**
 * Keeps only known group ids, in catalogue order, with no repeats.
 * Anything else in saved storage (junk, old ids, a non-list) is dropped.
 */
export function cleanPicks(value: unknown, catalogue: Course[] = courses): CourseId[] {
  if (!Array.isArray(value)) return [];
  const wanted = new Set(value.filter((x): x is string => typeof x === 'string'));
  return catalogue.filter((c) => wanted.has(c.id)).map((c) => c.id);
}

/** JS weekday (0 = Sunday) for a content day index (0 = Saturday). */
export function weekdayOf(day: number): number {
  return (day + 6) % 7;
}

/** The first date on or after `from` (local calendar day) that falls on the content day index. */
export function firstDate(from: Date, day: number): Date {
  const start = new Date(from.getFullYear(), from.getMonth(), from.getDate());
  const ahead = (weekdayOf(day) - start.getDay() + 7) % 7;
  return addDays(start, ahead);
}

/** Escapes text for an iCalendar value (RFC 5545 section 3.3.11). */
export function escapeText(text: string): string {
  return text.replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\r?\n/g, '\\n');
}

/** Folds a content line to 75 octets, continuing with a space, without splitting a character. */
export function foldLine(line: string): string {
  const enc = new TextEncoder();
  const out: string[] = [];
  let cur = '';
  let bytes = 0;
  let limit = 75;
  for (const ch of line) {
    const n = enc.encode(ch).length;
    if (bytes + n > limit) {
      out.push(cur);
      cur = '';
      bytes = 0;
      limit = 74; // the leading space of a continuation line counts as one octet
    }
    cur += ch;
    bytes += n;
  }
  out.push(cur);
  return out.join('\r\n ');
}

const pad = (n: number) => String(n).padStart(2, '0');

/** Local date and minutes as YYYYMMDDTHHMMSS (no zone suffix). */
function localStamp(date: Date, minutes: number): string {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return `${formatDay(date).replace(/-/g, '')}T${pad(h)}${pad(m)}00`;
}

/** UTC timestamp for DTSTAMP, YYYYMMDDTHHMMSSZ. */
function utcStamp(now: Date): string {
  return `${now.getUTCFullYear()}${pad(now.getUTCMonth() + 1)}${pad(now.getUTCDate())}T${pad(now.getUTCHours())}${pad(now.getUTCMinutes())}${pad(now.getUTCSeconds())}Z`;
}

export interface CalendarOptions {
  /** Today's date. Each group starts on its first session on or after this day. */
  today: Date;
  /** The moment the file is made, for DTSTAMP. */
  now: Date;
  /** Weekly repeats per group. */
  weeks?: number;
  /** Summary and description for each group, in the reader's language. */
  describe: (id: CourseId) => { summary: string; description: string };
}

/**
 * Builds an .ics file with one weekly repeating event per session of each chosen group.
 * Times are Amman time (TZID), so they stay right for a parent abroad.
 */
export function buildCalendar(list: Course[], opts: CalendarOptions): string {
  const weeks = opts.weeks ?? TERM_WEEKS;
  const lines: string[] = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Manara Academy//Timetable//EN',
    'CALSCALE:GREGORIAN',
    'BEGIN:VTIMEZONE',
    `TZID:${TZ}`,
    'BEGIN:STANDARD',
    'DTSTART:19700101T000000',
    `TZOFFSETFROM:${TZ_OFFSET}`,
    `TZOFFSETTO:${TZ_OFFSET}`,
    'END:STANDARD',
    'END:VTIMEZONE',
  ];
  const stamp = utcStamp(opts.now);
  for (const c of list) {
    const { summary, description } = opts.describe(c.id);
    for (const [day, time] of c.slots) {
      const start = toMinutes(time);
      if (start === null) continue;
      const date = firstDate(opts.today, day);
      lines.push(
        'BEGIN:VEVENT',
        `UID:${c.id}-${day}-${time.replace(':', '')}@manara-academy`,
        `DTSTAMP:${stamp}`,
        `DTSTART;TZID=${TZ}:${localStamp(date, start)}`,
        `DTEND;TZID=${TZ}:${localStamp(date, start + c.dur)}`,
        `RRULE:FREQ=WEEKLY;COUNT=${weeks}`,
        `SUMMARY:${escapeText(summary)}`,
        `DESCRIPTION:${escapeText(description)}`,
        'END:VEVENT',
      );
    }
  }
  lines.push('END:VCALENDAR');
  return lines.map(foldLine).join('\r\n') + '\r\n';
}
