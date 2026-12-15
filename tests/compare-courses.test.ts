import { test } from 'node:test';
import assert from 'node:assert/strict';
import { courseById, type Course } from '../src/site/content';
import { cleanCompare, highlights, MAX_COMPARE, termPrice, weeklyHours } from '../src/features/compare-courses/logic';
import { strings } from '../src/features/compare-courses/strings';

const course = (id: string): Course => {
  const c = courseById(id);
  if (!c) throw new Error(`missing course ${id}`);
  return c;
};

test('a comparison keeps at most three known groups, in catalogue order, without repeats', () => {
  assert.deepEqual(cleanCompare(['mid-math', 'tw-chem', 'tw-phys', 'tw-math']), ['tw-math', 'tw-phys', 'tw-chem']);
  assert.equal(MAX_COMPARE, 3);
  assert.deepEqual(cleanCompare(['tw-math', 'tw-math', 'nope', 7]), ['tw-math']);
  assert.deepEqual(cleanCompare('tw-math'), [], 'a stored string is not a list');
  assert.deepEqual(cleanCompare(undefined), []);
});

test('weekly hours add up each session length', () => {
  assert.equal(weeklyHours(course('tw-math')), 4.5, 'three sessions of 90 minutes');
  assert.equal(weeklyHours(course('mid-math')), 2.5, 'two sessions of 75 minutes');
  assert.equal(weeklyHours(course('kids-code')), 3, 'two sessions of 90 minutes');
});

test('the term price is four months less 8%, with no registration fee added', () => {
  assert.equal(termPrice(course('tw-math')), 239.2, '65 × 4 = 260, less 20.80');
  assert.equal(termPrice(course('mid-math')), 147.2, '40 × 4 = 160, less 12.80');
});

test('the best value on each measure is marked, and ties share the mark', () => {
  const marks = highlights([course('tw-math'), course('tw-phys'), course('tw-chem')]);
  assert.deepEqual(marks.fee, ['tw-chem'], 'Chemistry is 60 JOD, the others 65');
  assert.deepEqual(marks.hours, ['tw-chem'], 'Chemistry is 3 hours a week, the others 4.5');
  assert.deepEqual(marks.seats, ['tw-math'], 'Tawjihi maths has 3 seats left, the most');
  const three = highlights([course('tw-math'), course('tw-phys'), course('tw-chem')].map((c, i) => (i === 2 ? { ...c, fee: 70, left: 1 } : c)));
  assert.deepEqual(three.fee, ['tw-math', 'tw-phys'], 'equal lowest fees both carry the mark');
  const tie = highlights([course('tw-math'), course('tw-phys')]);
  assert.deepEqual(tie.fee, [], 'when every group ties on the fee, none is called lowest');
  assert.deepEqual(tie.hours, [], 'same for the hours');
});

test('nothing is marked for one group, and no seats are marked when all are full', () => {
  assert.deepEqual(highlights([course('tw-math')]), { fee: [], hours: [], seats: [] });
  assert.deepEqual(highlights([]), { fee: [], hours: [], seats: [] });
  const full = [course('tw-math'), course('tw-chem')].map((c) => ({ ...c, left: 0 }));
  assert.deepEqual(highlights(full).seats, [], 'every group is full, so none is the best choice');
});

test('English and Arabic strings have the same keys', () => {
  const keys = (v: unknown, at = ''): string[] =>
    v && typeof v === 'object' ? Object.entries(v).flatMap(([k, x]) => keys(x, `${at}.${k}`)) : [at];
  assert.deepEqual(keys(strings.ar).sort(), keys(strings.en).sort());
});
