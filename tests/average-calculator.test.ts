import { test } from 'node:test';
import assert from 'node:assert/strict';
import { checkRow, currentAverage, parseNumber, requiredMark, roundOne, type Row } from '../src/features/average-calculator/logic';

const row = (id: string, mark: number | null, weight = 1): Row => ({ id, name: id, mark, weight });

test('checkRow accepts blank marks and rejects out-of-range or non-numeric ones', () => {
  assert.equal(checkRow({ mark: null, weight: 1 }), null);
  assert.equal(checkRow({ mark: 0, weight: 1 }), null);
  assert.equal(checkRow({ mark: 100, weight: 10 }), null);
  assert.equal(checkRow({ mark: 100.5, weight: 1 }), 'mark');
  assert.equal(checkRow({ mark: -1, weight: 1 }), 'mark');
  assert.equal(checkRow({ mark: NaN, weight: 1 }), 'mark');
  assert.equal(checkRow({ mark: '80', weight: 1 }), 'mark');
  assert.equal(checkRow({ mark: 80, weight: 0 }), 'weight');
  assert.equal(checkRow({ mark: 80, weight: 2.5 }), 'weight');
  assert.equal(checkRow({ mark: 80, weight: 11 }), 'weight');
});

test('parseNumber treats blank as missing and keeps text that is not a number as NaN', () => {
  assert.equal(parseNumber('  '), null);
  assert.equal(parseNumber(' 85 '), 85);
  assert.ok(Number.isNaN(parseNumber('eighty')));
});

test('parseNumber accepts a decimal comma and Arabic-Indic digits', () => {
  assert.equal(parseNumber('85,5'), 85.5);
  assert.equal(parseNumber('٨٥'), 85);
  assert.equal(parseNumber('٨٥٫٥'), 85.5);
});

test('the current average weights each known mark and ignores blank rows', () => {
  const rows = [row('maths', 90, 3), row('arabic', 60, 1), row('physics', null, 4)];
  assert.equal(currentAverage(rows), (90 * 3 + 60) / 4);
});

test('the current average is null until at least one mark is known', () => {
  assert.equal(currentAverage([]), null);
  assert.equal(currentAverage([row('a', null), row('b', null)]), null);
});

test('what do I need: a single blank row gets exactly the mark that reaches the target', () => {
  const rows = [row('maths', 80, 2), row('arabic', 70, 1), row('physics', null, 1)];
  // (80*2 + 70 + m) / 4 = 80  =>  m = 90
  assert.deepEqual(requiredMark(rows, 80), { status: 'needed', mark: 90 });
});

test('what do I need: several blank rows share one required mark in proportion to their weight', () => {
  const rows = [row('known', 60, 2), row('x', null, 1), row('y', null, 3)];
  // (120 + 4m) / 6 = 75 => 4m = 330 => m = 82.5
  assert.deepEqual(requiredMark(rows, 75), { status: 'needed', mark: 82.5 });
});

test('what do I need rounds up to one decimal so the target is never missed', () => {
  const rows = [row('known', 50, 2), row('x', null, 3)];
  // (100 + 3m) / 5 = 70 => m = 83.33..., shown as 83.4 so the final average still reaches 70
  const r = requiredMark(rows, 70);
  assert.deepEqual(r, { status: 'needed', mark: 83.4 });
  const final = (100 + 3 * (r as { mark: number }).mark) / 5;
  assert.ok(final >= 70, `final ${final} must reach 70`);
});

test('a target that is already secured needs no more marks', () => {
  const rows = [row('a', 95, 1), row('b', null, 1)];
  assert.deepEqual(requiredMark(rows, 40), { status: 'reached' });
});

test('a target above 100 that cannot be reached is reported with the mark it would take', () => {
  const rows = [row('a', 50, 1), row('b', null, 1)];
  // (50 + m)/2 = 90 => m = 130
  assert.deepEqual(requiredMark(rows, 90), { status: 'impossible', mark: 130 });
});

test('without blank rows, or with a bad target, there is nothing to calculate', () => {
  assert.deepEqual(requiredMark([row('a', 80)], 70), { status: 'no-future' });
  assert.deepEqual(requiredMark([row('a', null)], 101), { status: 'no-target' });
  assert.deepEqual(requiredMark([row('a', null)], NaN), { status: 'no-target' });
  assert.deepEqual(requiredMark([row('a', null)], -1), { status: 'no-target' });
});

test('with no known marks, the whole target falls on the blank rows', () => {
  // no known marks: the whole target falls on the blank rows
  assert.deepEqual(requiredMark([row('a', null, 1), row('b', null, 1)], 60), { status: 'needed', mark: 60 });
});

test('roundOne keeps one decimal', () => {
  assert.equal(roundOne(81.25), 81.3);
  assert.equal(roundOne(80), 80);
});
