import { test } from 'node:test';
import assert from 'node:assert/strict';
import { courses, courseById, type Course } from '../src/site/content';
import {
  buildCalendar,
  cleanPicks,
  escapeText,
  findClashes,
  firstDate,
  foldLine,
  sessionsFor,
  TERM_WEEKS,
  toMinutes,
  weekdayOf,
} from '../src/features/timetable-builder/logic';
import { strings } from '../src/features/timetable-builder/strings';

const course = (id: string): Course => {
  const c = courseById(id);
  if (!c) throw new Error(`missing course ${id}`);
  return c;
};

test('clock times parse only as HH:MM inside a day', () => {
  assert.equal(toMinutes('16:00'), 960);
  assert.equal(toMinutes('00:05'), 5);
  assert.equal(toMinutes('24:00'), null);
  assert.equal(toMinutes('16:60'), null);
  assert.equal(toMinutes('9:00'), null);
});

test('a group has one session per slot, lasting its full length', () => {
  const sessions = sessionsFor([course('tw-math')]);
  assert.deepEqual(
    sessions.map((s) => [s.day, s.start, s.end]),
    [
      [0, 960, 1050],
      [2, 960, 1050],
      [4, 960, 1050],
    ],
  );
});

test('overlapping sessions on the same day are flagged; back-to-back ones are not', () => {
  // Middle-school maths runs 15:00 to 16:15 on Sunday and Tuesday; Tawjihi physics starts at 16:00 on both days.
  const clashes = findClashes(sessionsFor([course('mid-math'), course('tw-phys')]));
  assert.deepEqual(clashes.map((c) => c.a.day), [1, 3]);
  assert.ok(clashes.every((c) => c.a.courseId === 'mid-math' && c.b.courseId === 'tw-phys'));

  const touching: Course[] = [
    { ...course('tw-math'), id: 'tw-math', slots: [[0, '14:30']], dur: 90 },
    { ...course('tw-chem'), id: 'tw-chem', slots: [[0, '16:00']], dur: 90 },
  ];
  assert.deepEqual(findClashes(sessionsFor(touching)), [], 'ending at 16:00 and starting at 16:00 is fine');
});

test('the same group never clashes with itself, and other days never clash', () => {
  assert.deepEqual(findClashes(sessionsFor([course('tw-math')])), []);
  // Tawjihi maths (Saturday 16:00) and Tawjihi physics (Sunday 16:00) share a time but not a day.
  assert.deepEqual(findClashes(sessionsFor([course('tw-math'), course('tw-phys')])), []);
});

test('picks keep only known groups, in catalogue order, without repeats', () => {
  assert.deepEqual(cleanPicks(['tw-phys', 'tw-math', 'tw-phys', 'no-such-group', 42]), ['tw-math', 'tw-phys']);
  assert.deepEqual(cleanPicks('tw-math'), [], 'a stored string is not a list');
  assert.deepEqual(cleanPicks(null), []);
  assert.deepEqual(cleanPicks({ 0: 'tw-math' }), []);
});

test('content day indexes map to JavaScript weekdays (0 is Saturday, 5 is Thursday)', () => {
  assert.equal(weekdayOf(0), 6, 'Saturday');
  assert.equal(weekdayOf(1), 0, 'Sunday');
  assert.equal(weekdayOf(5), 4, 'Thursday');
});

test('the first session date is the same day when it is today, and never earlier', () => {
  const tuesday = new Date(2026, 11, 15); // 15 December 2026 is a Tuesday
  assert.equal(tuesday.getDay(), 2);
  assert.equal(firstDate(tuesday, 3).getDate(), 15, 'Tuesday is day 3 and counts as today');
  assert.equal(firstDate(tuesday, 0).getDate(), 19, 'next Saturday');
  assert.equal(firstDate(tuesday, 1).getDate(), 20, 'next Sunday');
  assert.equal(firstDate(tuesday, 5).getDate(), 17, 'next Thursday');
  const late = new Date(2026, 11, 15, 23, 59);
  assert.equal(firstDate(late, 3).getDate(), 15, 'late evening keeps the same local day');
});

test('long text is folded at 75 octets and unfolds to the same text', () => {
  const long = 'بطاقات تعليمية ' + 'a'.repeat(40) + ' — ' + 'b'.repeat(60);
  const folded = foldLine(long);
  for (const line of folded.split('\r\n')) {
    assert.ok(new TextEncoder().encode(line).length <= 75, `line too long: ${line}`);
  }
  assert.equal(folded.replace(/\r\n /g, ''), long);
});

test('text values escape commas, semicolons, backslashes and line breaks', () => {
  assert.equal(escapeText('Maths, physics; a\\b'), 'Maths\\, physics\\; a\\\\b');
  assert.equal(escapeText('one\ntwo'), 'one\\ntwo');
});

test('the calendar file has one weekly event per session, in Amman time', () => {
  const today = new Date(2026, 11, 15);
  const ics = buildCalendar([course('tw-math'), course('kids-code')], {
    today,
    now: new Date(Date.UTC(2026, 11, 15, 8, 30, 0)),
    describe: (id) => ({ summary: courseById(id)!.id, description: 'Test, group' }),
  });
  const unfolded = ics.replace(/\r\n /g, '');
  const lines = unfolded.split('\r\n');
  assert.equal(lines[0], 'BEGIN:VCALENDAR');
  assert.equal(lines.at(-2), 'END:VCALENDAR');
  assert.equal(ics.endsWith('\r\n'), true, 'CRLF at the end');
  assert.equal(ics.split('BEGIN:VEVENT').length - 1, 5, 'tw-math has 3 slots and kids-code has 2');
  assert.match(ics, /TZID:Asia\/Amman/);
  assert.match(ics, /DTSTAMP:20261215T083000Z/);
  // Saturday 19 December 16:00 to 17:30, repeating weekly for a term.
  assert.match(unfolded, /DTSTART;TZID=Asia\/Amman:20261219T160000\r\nDTEND;TZID=Asia\/Amman:20261219T173000/);
  assert.equal(unfolded.includes(`RRULE:FREQ=WEEKLY;COUNT=${TERM_WEEKS}`), true);
  assert.equal(TERM_WEEKS, 16, 'four months of weekly sessions');
  for (const physical of ics.split('\r\n')) {
    assert.ok(new TextEncoder().encode(physical).length <= 75, `physical line too long: ${physical}`);
  }
});

test('the calendar follows the date it is given, not a date from load time', () => {
  const a = buildCalendar([course('tw-math')], { today: new Date(2026, 11, 15), now: new Date(0), describe: () => ({ summary: 'x', description: 'y' }) });
  const b = buildCalendar([course('tw-math')], { today: new Date(2026, 11, 20), now: new Date(0), describe: () => ({ summary: 'x', description: 'y' }) });
  assert.notEqual(a, b);
  assert.match(b, /DTSTART;TZID=Asia\/Amman:20261226T160000/, 'Sunday 20 December: the next Saturday is 26 December');
});

test('English and Arabic labels exist for every key', () => {
  assert.deepEqual(Object.keys(strings.ar).sort(), Object.keys(strings.en).sort());
  assert.ok(courses.length > 0);
});
