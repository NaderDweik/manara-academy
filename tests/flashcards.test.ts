import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  addDaysKey,
  deckStats,
  dueOf,
  nextEntry,
  parseProgress,
  sessionCards,
  type Card,
  type Progress,
} from '../src/features/flashcards/logic';

const TODAY = '2027-03-10';
const cards: Card[] = ['a', 'b', 'c', 'd'].map((id) => ({ id, front: `${id}?`, back: id }));

test('addDaysKey crosses month, year and leap-day boundaries', () => {
  assert.equal(addDaysKey('2027-12-31', 1), '2028-01-01');
  assert.equal(addDaysKey('2028-02-28', 1), '2028-02-29');
  assert.equal(addDaysKey('2027-02-28', 1), '2027-03-01');
  assert.equal(addDaysKey('2027-03-10', -10), '2027-02-28');
  assert.equal(addDaysKey('2027-02-31', 1), null);
  assert.equal(addDaysKey('tomorrow', 1), null);
});

test('a card answered Again goes back to box 1 and is due again today', () => {
  const e = nextEntry({ box: 4, due: '2027-04-01' }, 'again', TODAY);
  assert.deepEqual(e, { box: 1, due: TODAY });
});

test('Good climbs one box per review, with longer gaps each time', () => {
  let e = nextEntry(undefined, 'good', TODAY);
  assert.deepEqual(e, { box: 1, due: '2027-03-11' });
  e = nextEntry(e, 'good', TODAY);
  assert.deepEqual(e, { box: 2, due: '2027-03-13' });
  e = nextEntry(e, 'good', TODAY);
  assert.deepEqual(e, { box: 3, due: '2027-03-17' });
  e = nextEntry(e, 'good', TODAY);
  assert.equal(e.box, 4);
  assert.equal(e.due, '2027-03-24');
});

test('Easy jumps two boxes and never goes above box 5', () => {
  assert.equal(nextEntry(undefined, 'easy', TODAY).box, 2);
  assert.equal(nextEntry({ box: 4, due: TODAY }, 'easy', TODAY).box, 5);
  assert.equal(nextEntry({ box: 5, due: TODAY }, 'good', TODAY).box, 5);
});

test('Hard keeps the box and waits one day', () => {
  assert.deepEqual(nextEntry({ box: 3, due: TODAY }, 'hard', TODAY), { box: 3, due: '2027-03-11' });
  assert.deepEqual(nextEntry(undefined, 'hard', TODAY), { box: 1, due: '2027-03-11' });
});

test('a new card counts as due today', () => {
  assert.equal(dueOf({}, 'a', TODAY), TODAY);
  assert.equal(dueOf({ a: { box: 2, due: '2027-03-20' } }, 'a', TODAY), '2027-03-20');
});

test('the session shows overdue cards first, then new ones, and skips cards not yet due', () => {
  const progress: Progress = {
    a: { box: 2, due: '2027-03-01' }, // overdue, oldest
    b: { box: 3, due: '2027-03-09' }, // overdue, newer
    c: { box: 1, due: '2027-03-20' }, // not due
  };
  const ids = sessionCards(cards, progress, TODAY).map((c) => c.id);
  assert.deepEqual(ids, ['a', 'b', 'd']);
});

test('the session limit is respected and never negative', () => {
  assert.equal(sessionCards(cards, {}, TODAY, 2).length, 2);
  assert.equal(sessionCards(cards, {}, TODAY, -5).length, 0);
});

test('ahead mode includes cards that are not due yet, in due order', () => {
  const progress: Progress = { a: { box: 1, due: '2027-03-30' }, b: { box: 1, due: '2027-03-12' } };
  const ids = sessionCards(cards, progress, TODAY, 10, true).map((c) => c.id);
  assert.deepEqual(ids, ['c', 'd', 'b', 'a']);
});

test('deck stats count due, new and learned cards', () => {
  const progress: Progress = {
    a: { box: 4, due: '2027-04-01' }, // learned, not due
    b: { box: 2, due: '2027-03-01' }, // due
    c: { box: 5, due: '2027-03-10' }, // learned and due today
  };
  assert.deepEqual(deckStats(cards, progress, TODAY), { total: 4, due: 3, fresh: 1, learned: 2 });
  assert.deepEqual(deckStats([], {}, TODAY), { total: 0, due: 0, fresh: 0, learned: 0 });
});

test('saved progress keeps only known cards with valid boxes and dates', () => {
  const known = new Set(['a', 'b', 'c']);
  const raw = {
    a: { box: 3, due: '2027-03-12' },
    b: { box: 6, due: '2027-03-12' }, // box too high
    c: { box: 2.5, due: '2027-03-12' }, // not an integer
    x: { box: 2, due: '2027-03-12' }, // unknown card
    d: { box: 1, due: '2027-03-12' }, // not in this deck
  };
  assert.deepEqual(parseProgress(raw, known), { a: { box: 3, due: '2027-03-12' } });
  assert.deepEqual(parseProgress({ a: { box: 1, due: '2027-02-31' } }, known), {});
  assert.deepEqual(parseProgress(null, known), {});
  assert.deepEqual(parseProgress([1, 2], known), {});
  assert.deepEqual(parseProgress('junk', known), {});
});
