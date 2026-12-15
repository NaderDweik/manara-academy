import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  addDaysKey,
  addSession,
  afterBreak,
  afterFocus,
  formatClock,
  parseLog,
  remainingSeconds,
  weekBars,
  weekByTag,
  type Session,
} from '../src/features/focus-timer/logic';

test('focus sessions alternate with short breaks, and every fourth one gets a long break', () => {
  const phases = [1, 2, 3, 4, 5, 6, 7, 8].map((n) => afterFocus(n));
  assert.deepEqual(phases, ['short', 'short', 'short', 'long', 'short', 'short', 'short', 'long']);
  assert.equal(afterBreak(), 'focus');
  assert.equal(afterFocus(0), 'short', 'a zero count never starts a long break');
});

test('remaining time rounds up and never goes negative', () => {
  assert.equal(remainingSeconds(10_000, 0), 10);
  assert.equal(remainingSeconds(10_000, 9_200), 1, 'part of a second still shows as one');
  assert.equal(remainingSeconds(10_000, 10_000), 0);
  assert.equal(remainingSeconds(10_000, 20_000), 0);
});

test('the clock shows minutes and seconds with leading zeros', () => {
  assert.equal(formatClock(1500), '25:00');
  assert.equal(formatClock(61), '01:01');
  assert.equal(formatClock(-5), '00:00');
  assert.equal(formatClock(59.9), '00:59');
});

test('a session is only logged when the day, tag and minutes are valid', () => {
  const ok: Session = { day: '2027-03-10', tag: 'math', minutes: 25 };
  assert.equal(addSession([], ok).length, 1);
  assert.equal(addSession([], { ...ok, minutes: 0 }).length, 0);
  assert.equal(addSession([], { ...ok, minutes: 241 }).length, 0);
  assert.equal(addSession([], { ...ok, minutes: 12.5 }).length, 0);
  assert.equal(addSession([], { ...ok, tag: 'poetry' as Session['tag'] }).length, 0);
  assert.equal(addSession([], { ...ok, day: '2027-02-31' }).length, 0);
  assert.equal(addSession([], { ...ok, tag: 'none' }).length, 1, 'no subject is a valid tag');
});

test('saved logs keep only valid entries', () => {
  const raw = [
    { day: '2027-03-10', tag: 'physics', minutes: 25 },
    { day: '2027-03-10', tag: 'poetry', minutes: 25 },
    { day: '2027-03-10', tag: 'math', minutes: -1 },
    { day: 'yesterday', tag: 'math', minutes: 25 },
    null,
    'junk',
  ];
  assert.deepEqual(parseLog(raw), [{ day: '2027-03-10', tag: 'physics', minutes: 25 }]);
  assert.deepEqual(parseLog({ day: '2027-03-10' }), []);
  assert.deepEqual(parseLog(null), []);
});

test('day arithmetic crosses month and leap-day boundaries', () => {
  assert.equal(addDaysKey('2028-02-28', 1), '2028-02-29');
  assert.equal(addDaysKey('2027-03-01', -1), '2027-02-28');
  assert.equal(addDaysKey('2027-03-01', 6), '2027-03-07');
  assert.equal(addDaysKey('2027-13-01', 1), null);
});

test('the weekly chart shows seven days ending today, oldest first, and ignores older sessions', () => {
  const today = '2027-03-03';
  const log: Session[] = [
    { day: '2027-02-25', tag: 'math', minutes: 50 }, // six days ago: counted
    { day: '2027-02-24', tag: 'math', minutes: 99 }, // seven days ago: not in the chart
    { day: '2027-03-03', tag: 'math', minutes: 25 },
    { day: '2027-03-03', tag: 'coding', minutes: 25 },
  ];
  const bars = weekBars(log, today);
  assert.equal(bars.length, 7);
  assert.equal(bars[0].day, '2027-02-25');
  assert.equal(bars[6].day, '2027-03-03');
  assert.equal(bars[0].minutes, 50);
  assert.equal(bars[6].minutes, 50);
  assert.equal(bars.reduce((sum, b) => sum + b.minutes, 0), 100);
});

test('subject totals for the week match the chart', () => {
  const log: Session[] = [
    { day: '2027-03-01', tag: 'math', minutes: 25 },
    { day: '2027-03-02', tag: 'math', minutes: 50 },
    { day: '2027-02-20', tag: 'english', minutes: 25 }, // outside the week
    { day: '2027-03-02', tag: 'none', minutes: 10 },
  ];
  assert.deepEqual(weekByTag(log, '2027-03-03'), { math: 75, none: 10 });
});
