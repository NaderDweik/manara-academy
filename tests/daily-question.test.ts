import { test } from 'node:test';
import assert from 'node:assert/strict';
import { quizBank } from '../src/site/content';
import {
  cleanAnswers,
  clock,
  isCorrect,
  questionFor,
  QUESTIONS,
  secondsUntilNext,
  streakAt,
  type Answers,
} from '../src/features/daily-question/logic';

test('the bank holds every placement question once, with unique ids', () => {
  const total = Object.values(quizBank).reduce((n, list) => n + list.length, 0);
  assert.equal(QUESTIONS.length, total);
  assert.equal(new Set(QUESTIONS.map((q) => q.id)).size, total);
});

test('one question per day, the same for a given day key, and every question comes round in a cycle', () => {
  assert.equal(questionFor('2026-12-15')?.id, questionFor('2026-12-15')?.id);
  const ids = new Set<string>();
  const start = new Date(2026, 11, 1);
  for (let i = 0; i < QUESTIONS.length; i++) {
    const d = new Date(start.getFullYear(), start.getMonth(), start.getDate() + i);
    const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    ids.add(questionFor(key)!.id);
  }
  assert.equal(ids.size, QUESTIONS.length, 'no repeats within one cycle');
});

test('a bad day key gives no question', () => {
  assert.equal(questionFor('2026-02-30'), null);
  assert.equal(questionFor('tomorrow'), null);
});

test('a pick is correct only for the option marked right', () => {
  const item = QUESTIONS[0];
  assert.equal(isCorrect(item, item.a), true);
  for (let i = 0; i < item.opts.length; i++) if (i !== item.a) assert.equal(isCorrect(item, i), false);
});

test('streak counts back from today, or from yesterday while today is still open', () => {
  const a: Answers = { '2026-12-13': { id: 'math-0', pick: 0 }, '2026-12-14': { id: 'math-1', pick: 1 } };
  assert.equal(streakAt(a, '2026-12-15'), 2, 'today is open, yesterday keeps it alive');
  a['2026-12-15'] = { id: 'math-2', pick: 0 };
  assert.equal(streakAt(a, '2026-12-15'), 3, 'answering today extends it');
  assert.equal(streakAt({ '2026-12-13': { id: 'math-0', pick: 0 } }, '2026-12-15'), 0, 'a missed day breaks it');
  assert.equal(streakAt({}, '2026-12-15'), 0);
  assert.equal(streakAt(a, 'not a day'), 0);
});

test('the streak crosses a month end and a leap day', () => {
  const a: Answers = { '2028-02-28': { id: 'math-0', pick: 0 }, '2028-02-29': { id: 'math-0', pick: 0 }, '2028-03-01': { id: 'math-0', pick: 0 } };
  assert.equal(streakAt(a, '2028-03-01'), 3);
});

test('stored answers are cleaned: junk, bad days, unknown ids and out-of-range picks are dropped', () => {
  const raw = {
    '2026-12-14': { id: 'math-0', pick: 1 },
    '2026-02-30': { id: 'math-0', pick: 1 },
    '2026-12-13': { id: 'no-such', pick: 0 },
    '2026-12-12': { id: 'math-0', pick: 9 },
    '2026-12-11': { id: 'math-0', pick: 1.5 },
    '2026-12-10': 'oops',
  };
  assert.deepEqual(cleanAnswers(raw), { '2026-12-14': { id: 'math-0', pick: 1 } });
  assert.deepEqual(cleanAnswers('[]'), {});
  assert.deepEqual(cleanAnswers(['x']), {});
  assert.deepEqual(cleanAnswers(null), {});
});

test('seconds until midnight count down to the next local day', () => {
  assert.equal(secondsUntilNext(new Date(2026, 11, 15, 23, 59, 30)), 30);
  assert.equal(secondsUntilNext(new Date(2026, 11, 15, 12, 0, 0)), 12 * 3600);
  assert.equal(secondsUntilNext(new Date(2026, 11, 15, 0, 0, 0)), 24 * 3600);
});

test('the clock shows hours, minutes and seconds with two digits each', () => {
  assert.equal(clock(0), '00:00:00');
  assert.equal(clock(3725), '01:02:05');
  assert.equal(clock(86399), '23:59:59');
});
