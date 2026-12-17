import { test } from 'node:test';
import assert from 'node:assert/strict';
import { parseStored, resolveTheme, toggled } from '../src/features/night-study-theme/logic';

test('only the two known saved values are trusted', () => {
  assert.equal(parseStored('night'), 'night');
  assert.equal(parseStored('day'), 'day');
  assert.equal(parseStored('dark'), null);
  assert.equal(parseStored('NIGHT'), null);
  assert.equal(parseStored(''), null);
  assert.equal(parseStored(null), null);
  assert.equal(parseStored({ theme: 'night' }), null);
});

test('with no saved choice the device setting decides', () => {
  assert.equal(resolveTheme(null, true), 'night');
  assert.equal(resolveTheme(null, false), 'day');
});

test('a saved choice overrides the device setting in both directions', () => {
  assert.equal(resolveTheme('day', true), 'day');
  assert.equal(resolveTheme('night', false), 'night');
});

test('toggling always flips the theme and twice returns to the start', () => {
  assert.equal(toggled('day'), 'night');
  assert.equal(toggled('night'), 'day');
  assert.equal(toggled(toggled('day')), 'day');
});
