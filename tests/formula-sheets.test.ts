import { test } from 'node:test';
import assert from 'node:assert/strict';
import { isValidList, normalize, searchFormulas, type Formula } from '../src/features/formula-sheets/logic';
import { strings } from '../src/features/formula-sheets/strings';

const items: Formula[] = [
  { id: 'quad', subject: 'math', name: 'Quadratic formula', formula: 'x = (−b ± √(b² − 4ac)) / 2a', note: 'Solves ax² + bx + c = 0' },
  { id: 'ohm', subject: 'physics', name: "Ohm's law", formula: 'V = I × R', note: 'Voltage across a resistor' },
  { id: 'mole', subject: 'chemistry', name: 'Moles', formula: 'n = m ÷ M', note: 'Mass divided by molar mass' },
];

test('normalize folds case, spacing and Arabic spelling variants', () => {
  assert.equal(normalize('  Ohm   LAW '), 'ohm law');
  assert.equal(normalize('أَلْجَبْر'), normalize('الجبر'), 'diacritics and hamza forms match');
  assert.equal(normalize('مدرسة'), normalize('مدرسه'), 'ta marbuta matches ha');
  assert.equal(normalize('على'), normalize('علي'), 'alef maksura matches ya');
});

test('an empty query returns every formula, and a blank one does too', () => {
  assert.equal(searchFormulas(items, '').length, 3);
  assert.equal(searchFormulas(items, '   ').length, 3);
});

test('every word must match, in any order', () => {
  assert.deepEqual(searchFormulas(items, 'law ohm').map((f) => f.id), ['ohm']);
  assert.deepEqual(searchFormulas(items, 'ohm mass').map((f) => f.id), []);
});

test('search also reads the symbols, so a formula can be found by its letters', () => {
  assert.deepEqual(searchFormulas(items, 'V = I').map((f) => f.id), ['ohm']);
  assert.deepEqual(searchFormulas(items, 'b²').map((f) => f.id), ['quad']);
});

test('the subject filter narrows results and combines with the query', () => {
  assert.deepEqual(searchFormulas(items, '', 'physics').map((f) => f.id), ['ohm']);
  assert.deepEqual(searchFormulas(items, 'mass', 'physics').map((f) => f.id), []);
  assert.deepEqual(searchFormulas(items, 'mass', 'chemistry').map((f) => f.id), ['mole']);
});

test('a list with duplicate ids, unknown subjects or empty text is rejected', () => {
  assert.equal(isValidList(items), true);
  assert.equal(isValidList([]), false);
  assert.equal(isValidList([items[0], items[0]]), false);
  assert.equal(isValidList([{ ...items[0], subject: 'history' as Formula['subject'] }]), false);
  assert.equal(isValidList([{ ...items[0], formula: '  ' }]), false);
});

test('English and Arabic sheets have the same formulas, in the same subjects', () => {
  const en = strings.en.items;
  const ar = strings.ar.items;
  assert.equal(en.length, ar.length);
  assert.ok(isValidList(en as Formula[]));
  assert.ok(isValidList(ar as Formula[]));
  for (let i = 0; i < en.length; i++) {
    assert.equal(ar[i].id, en[i].id);
    assert.equal(ar[i].subject, en[i].subject);
    assert.equal(ar[i].formula, en[i].formula, `formula ${en[i].id} must be the same in both languages`);
  }
});
