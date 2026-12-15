import { test } from 'node:test';
import assert from 'node:assert/strict';
import { QUESTIONS } from '../src/features/daily-question/logic';
import { levelFor, standingFor, standings, statsFrom, THRESHOLDS, type Raw } from '../src/features/badges/logic';

const none: Raw = { daily: null, cards: null, focus: null, fixed: null };
const dayKey = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const today = new Date(2026, 11, 15);
const ago = (n: number) => dayKey(new Date(2026, 11, 15 - n));
const q = QUESTIONS[0];

test('a level is earned exactly at its threshold', () => {
  const [a, b, c] = THRESHOLDS.streak;
  assert.equal(levelFor('streak', a - 1), 0);
  assert.equal(levelFor('streak', a), 1);
  assert.equal(levelFor('streak', b), 2);
  assert.equal(levelFor('streak', c), 3);
  assert.equal(levelFor('streak', 10_000), 3);
});

test('the bar shows the way to the next level and is full at the top', () => {
  const mid = standingFor('cards', 30);
  assert.equal(mid.level, 1);
  assert.equal(mid.next, 50);
  assert.equal(mid.share, 0.5);
  assert.deepEqual(standingFor('fixed', 60), { track: 'fixed', value: 60, level: 3, next: null, share: 1 });
  assert.equal(standingFor('focus', 0).share, 0);
});

test('streak counts from yesterday until today is answered', () => {
  const answers = (days: number[]) => JSON.stringify(Object.fromEntries(days.map((n) => [ago(n), { id: q.id, pick: 0 }])));
  assert.equal(statsFrom({ ...none, daily: answers([1, 2, 3]) }, dayKey(today)).streak, 3);
  assert.equal(statsFrom({ ...none, daily: answers([0, 1]) }, dayKey(today)).streak, 2);
  assert.equal(statsFrom({ ...none, daily: answers([2, 3]) }, dayKey(today)).streak, 0);
});

test('only learned cards of this deck count, and junk is ignored', () => {
  const cards = JSON.stringify({
    'math-0': { box: 4, due: ago(-1) },
    'math-1': { box: 5, due: ago(-1) },
    'math-2': { box: 2, due: ago(-1) },
    'nope-99': { box: 5, due: ago(-1) },
    'math-3': { box: 9, due: ago(-1) },
  });
  assert.equal(statsFrom({ ...none, cards }, dayKey(today)).cards, 2);
});

test('focus minutes add up and bad focus logs count as nothing', () => {
  const focus = JSON.stringify([
    { day: ago(0), tag: 'math', minutes: 25 },
    { day: ago(3), tag: 'none', minutes: 50 },
    { day: ago(0), tag: 'alien', minutes: 999 },
  ]);
  assert.equal(statsFrom({ ...none, focus }, dayKey(today)).focus, 75);
  assert.equal(statsFrom({ ...none, focus: '{not json' }, dayKey(today)).focus, 0);
});

test('mistakes fixed read the saved count and refuse anything else', () => {
  assert.equal(statsFrom({ ...none, fixed: '12' }, dayKey(today)).fixed, 12);
  assert.equal(statsFrom({ ...none, fixed: '-3' }, dayKey(today)).fixed, 0);
  assert.equal(statsFrom({ ...none, fixed: '"7"' }, dayKey(today)).fixed, 0);
});

test('nothing saved gives no badges and every bar at zero', () => {
  const all = standings(statsFrom(none, dayKey(today)));
  assert.equal(all.length, 4);
  assert.ok(all.every((s) => s.level === 0 && s.share === 0));
});
