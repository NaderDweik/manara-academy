import { test } from 'node:test';
import assert from 'node:assert/strict';
import { CARD_TOTAL, EXAMPLE, hoursOf, longestRun, recapFor, yearChoices } from '../src/features/term-recap/logic';

const none = { daily: null, cards: null, focus: null };
const answer = (days: string[]) => JSON.stringify(Object.fromEntries(days.map((d) => [d, { id: 'math-0', pick: 0 }])));

test('the two choices are this year and the one before, newest first', () => {
  assert.deepEqual(yearChoices(new Date(2026, 11, 15)), [2026, 2025]);
});

test('the longest run crosses month and year ends, and ignores gaps', () => {
  assert.equal(longestRun([]), 0);
  assert.equal(longestRun(['2026-12-30', '2026-12-31', '2027-01-01']), 3);
  assert.equal(longestRun(['2026-03-01', '2026-03-03', '2026-03-04', '2026-03-05']), 3);
  assert.equal(longestRun(['2026-03-01', '2026-03-01']), 1);
});

test('only the chosen year counts for minutes and streaks', () => {
  const focus = JSON.stringify([
    { day: '2026-02-10', tag: 'math', minutes: 60 },
    { day: '2025-02-10', tag: 'math', minutes: 500 },
    { day: '2026-02-11', tag: 'coding', minutes: 30 },
  ]);
  const daily = answer(['2025-12-31', '2026-01-01', '2026-01-02', '2026-01-04']);
  const r = recapFor({ ...none, focus, daily }, 2026);
  assert.equal(r.minutes, 90);
  assert.equal(r.streak, 2);
  assert.equal(r.sample, false);
});

test('a year with nothing saved shows the labelled example, not zeros', () => {
  const r = recapFor(none, 2025);
  assert.equal(r.sample, true);
  assert.equal(r.minutes, EXAMPLE.minutes);
  assert.ok(r.known <= r.total);
});

test('junk in storage is ignored and cards count only when known well', () => {
  const cards = JSON.stringify({ 'math-0': { box: 5, due: '2026-12-20' }, 'math-1': { box: 3, due: '2026-12-20' }, 'nope-1': { box: 5, due: '2026-12-20' } });
  const r = recapFor({ daily: '[', cards, focus: 'x' }, 2026);
  assert.equal(r.known, 1);
  assert.equal(r.total, CARD_TOTAL);
  assert.equal(r.sample, false);
});

test('hours show one decimal place', () => {
  assert.equal(hoursOf(0), '0.0');
  assert.equal(hoursOf(90), '1.5');
  assert.equal(hoursOf(750), '12.5');
});
