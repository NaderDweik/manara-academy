import { test } from 'node:test';
import assert from 'node:assert/strict';
import { cleanNote, decodeNote, encodeNote, hasPhoneNumber, LIMITS, parseMaths } from '../src/features/class-notes/logic';

test('fractions, powers, subscripts and roots are read from the markup', () => {
  assert.deepEqual(parseMaths('x = {1|2} + y^2'), [
    { kind: 'text', text: 'x = ' },
    { kind: 'frac', num: '1', den: '2' },
    { kind: 'text', text: ' + y' },
    { kind: 'sup', text: '2' },
  ]);
  assert.deepEqual(parseMaths('a_{i+1} = sqrt{9}'), [
    { kind: 'text', text: 'a' },
    { kind: 'sub', text: 'i+1' },
    { kind: 'text', text: ' = ' },
    { kind: 'root', text: '9' },
  ]);
  assert.deepEqual(parseMaths('x^{n+1}'), [{ kind: 'text', text: 'x' }, { kind: 'sup', text: 'n+1' }]);
});

test('broken markup stays as plain text and is never read as code', () => {
  assert.deepEqual(parseMaths('open {1|2'), [{ kind: 'text', text: 'open {1|2' }]);
  assert.deepEqual(parseMaths('x^{2'), [{ kind: 'text', text: 'x^{2' }]);
  assert.deepEqual(parseMaths('<b>x^2</b>'), [
    { kind: 'text', text: '<b>x' },
    { kind: 'sup', text: '2' },
    { kind: 'text', text: '</b>' },
  ]);
  assert.deepEqual(parseMaths(''), []);
});

test('a note survives a round trip through a link, Arabic included', () => {
  const note = { title: 'قوانين الأسس', body: 'x^{n} · x^{m} = x^{n+m}\n{1|2} of 10 = 5' };
  const token = encodeNote(note);
  assert.ok(token);
  assert.match(token, /^[A-Za-z0-9_-]+$/);
  assert.deepEqual(decodeNote(token), { ok: true, note });
});

test('a broken, edited or foreign link is refused', () => {
  const good = encodeNote({ title: 'a', body: 'b' })!;
  assert.equal(decodeNote(undefined).ok, false);
  assert.equal(decodeNote('').ok, false);
  assert.equal(decodeNote('not base64!').ok, false);
  assert.equal(decodeNote(good.slice(0, -3) + '!!!').ok, false);
  const raw = (o: unknown) => Buffer.from(JSON.stringify(o), 'utf8').toString('base64url');
  assert.equal(decodeNote(raw({ v: 2, t: 'a', b: 'b' })).ok, false);
  assert.equal(decodeNote(raw({ v: 1, t: 5, b: 'b' })).ok, false);
  assert.equal(decodeNote(raw({ v: 1, t: 'a'.repeat(LIMITS.title + 1), b: '' })).ok, false);
  assert.equal(decodeNote(raw(['v', 1])).ok, false);
  assert.equal(decodeNote('a'.repeat(LIMITS.link + 1)).ok, false);
});

test('a note too long for a link gives no link', () => {
  assert.equal(encodeNote({ title: 't', body: 'é'.repeat(LIMITS.body) }), null);
});

test('stored notes are cleaned and limited', () => {
  assert.deepEqual(cleanNote(null), { title: '', body: '' });
  assert.deepEqual(cleanNote({ title: 1, body: 'x' }), { title: '', body: '' });
  assert.equal(cleanNote({ title: 'a'.repeat(200), body: 'b' }).title.length, LIMITS.title);
});

test('phone numbers are caught, maths and dates are not', () => {
  assert.equal(hasPhoneNumber('call 0791 234 567 after class'), true);
  assert.equal(hasPhoneNumber('+962 6 555-1234'), true);
  assert.equal(hasPhoneNumber('x^2 + 3x = 10, {1|2} of 40'), false);
  assert.equal(hasPhoneNumber('Unit 2, page 14, 2026-12-15'), false);
});
