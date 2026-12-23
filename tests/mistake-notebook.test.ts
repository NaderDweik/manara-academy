import { test } from 'node:test';
import assert from 'node:assert/strict';
import { QUESTIONS } from '../src/features/daily-question/logic';
import { cleanMistakes, practise, recordMistakes, sortMistakes, MAX_MISTAKES, type Mistake } from '../src/features/mistake-notebook/logic';

const wrongPick = (id: string) => {
  const item = QUESTIONS.find((q) => q.id === id)!;
  return (item.a + 1) % item.opts.length;
};

test('cleaning keeps valid entries and drops unknown questions, bad picks, bad days and duplicates', () => {
  const raw = [
    { id: 'math-0', pick: 0, day: '2026-12-14', times: 1 },
    { id: 'math-0', pick: 1, day: '2026-12-13', times: 2 },
    { id: 'no-such', pick: 0, day: '2026-12-14', times: 1 },
    { id: 'math-1', pick: 9, day: '2026-12-14', times: 1 },
    { id: 'math-2', pick: 0, day: '2026-02-30', times: 1 },
    { id: 'math-3', pick: 0, day: '2026-12-14', times: 0 },
    'junk',
    null,
  ];
  assert.deepEqual(cleanMistakes(raw), [{ id: 'math-0', pick: 0, day: '2026-12-14', times: 1 }]);
  assert.deepEqual(cleanMistakes('not an array'), []);
  assert.deepEqual(cleanMistakes(undefined), []);
});

test('sorting puts the newest day first, then the most missed', () => {
  const list: Mistake[] = [
    { id: 'math-0', pick: 0, day: '2026-12-10', times: 5 },
    { id: 'math-1', pick: 0, day: '2026-12-14', times: 1 },
    { id: 'math-2', pick: 0, day: '2026-12-14', times: 3 },
  ];
  assert.deepEqual(sortMistakes(list).map((m) => m.id), ['math-2', 'math-1', 'math-0']);
});

test('a finished quiz saves its wrong answers only, and skips questions not reached', () => {
  const qs = [0, 1, 2];
  const picks = [QUESTIONS[0].a, wrongPick('math-1')]; // first right, second wrong, third not answered
  const out = recordMistakes([], 'math', qs, picks, '2026-12-15');
  assert.deepEqual(out, [{ id: 'math-1', pick: wrongPick('math-1'), day: '2026-12-15', times: 1 }]);
});

test('a question missed again goes up its count and takes the newest day', () => {
  const before: Mistake[] = [{ id: 'math-1', pick: 0, day: '2026-12-01', times: 2 }];
  const out = recordMistakes(before, 'math', [1], [wrongPick('math-1')], '2026-12-15');
  assert.deepEqual(out, [{ id: 'math-1', pick: wrongPick('math-1'), day: '2026-12-15', times: 3 }]);
  assert.equal(before[0].times, 2, 'the input list is not changed');
});

test('bad input from a quiz is ignored, and a bad day is refused', () => {
  const qs = [1];
  assert.deepEqual(recordMistakes([], 'math', qs, [99], '2026-12-15'), []);
  assert.deepEqual(recordMistakes([], 'math', qs, [1.5], '2026-12-15'), []);
  assert.deepEqual(recordMistakes([], 'math', qs, [wrongPick('math-1')], 'tomorrow'), []);
});

test('the notebook never grows past its limit', () => {
  const bank = Array.from({ length: MAX_MISTAKES + 50 }, (_, i) => ({ ...QUESTIONS[0], id: `math-${i}` }));
  const raw = bank.map((q, i) => ({ id: q.id, pick: q.a === 0 ? 1 : 0, day: '2026-11-01', times: 1 + (i % 3) }));
  const cleaned = cleanMistakes(raw, bank);
  assert.equal(cleaned.length, MAX_MISTAKES);
  const out = recordMistakes(cleaned, 'math', [0], [QUESTIONS[0].a === 0 ? 1 : 0], '2026-12-15', bank);
  assert.ok(out.length <= MAX_MISTAKES);
});

test('practising right removes the question, practising wrong keeps it with a new count', () => {
  const list: Mistake[] = [{ id: 'math-1', pick: 0, day: '2026-12-01', times: 2 }];
  const item = QUESTIONS.find((q) => q.id === 'math-1')!;
  assert.deepEqual(practise(list, 'math-1', item.a, '2026-12-15'), []);
  assert.deepEqual(practise(list, 'math-1', wrongPick('math-1'), '2026-12-15'), [
    { id: 'math-1', pick: wrongPick('math-1'), day: '2026-12-15', times: 3 },
  ]);
  assert.deepEqual(practise(list, 'no-such', item.a, '2026-12-15'), list);
});
