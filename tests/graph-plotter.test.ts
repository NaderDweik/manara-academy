import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  bounds, curvePath, DEFAULT_VIEW, findRoots, fmt, niceStep, pan, parseFunction, zoomAt, MAX_SCALE, MIN_SCALE,
} from '../src/features/graph-plotter/logic';

const at = (text: string, x: number) => {
  const r = parseFunction(text);
  if (!r.ok) assert.fail(`${text} should parse: ${r.error}`);
  return r.fn(x);
};
const close = (a: number, b: number) => assert.ok(Math.abs(a - b) < 1e-9, `${a} is not ${b}`);

test('arithmetic follows the usual order of operations', () => {
  close(at('2+3*4', 0), 14);
  close(at('(2+3)*4', 0), 20);
  close(at('8/2/2', 0), 2);
  close(at('2^3^2', 0), 512); // right-associative: 2^9
  close(at('-2^2', 0), -4); // minus applies after the power
  close(at('x^2-5x+6', 3), 0);
});

test('implicit multiplication works with x, numbers and brackets', () => {
  close(at('2x', 4), 8);
  close(at('3(x+1)', 1), 6);
  close(at('2x^2', 3), 18);
  close(at('(x)(x)', 5), 25);
  close(at('2sin(x)', Math.PI / 2), 2);
});

test('functions, constants and Arabic digits and symbols', () => {
  close(at('sqrt(x)', 9), 3);
  close(at('log(1000)', 0), 3);
  close(at('ln(e)', 0), 1);
  close(at('abs(-4)', 0), 4);
  close(at('pi', 0), Math.PI);
  close(at('٢x + ٥', 1), 7);
  close(at('2×x', 3), 6);
  close(at('−x', 3), -3);
});

test('bad input is refused with a reason and never runs code', () => {
  assert.deepEqual(parseFunction('   '), { ok: false, error: 'empty' });
  assert.deepEqual(parseFunction('x +'), { ok: false, error: 'syntax' });
  assert.deepEqual(parseFunction('(x+1'), { ok: false, error: 'paren' });
  assert.deepEqual(parseFunction('x+1)'), { ok: false, error: 'paren' });
  assert.deepEqual(parseFunction('y+1'), { ok: false, error: 'name' });
  assert.deepEqual(parseFunction('sin x'), { ok: false, error: 'noBrackets' });
  assert.deepEqual(parseFunction('x#2'), { ok: false, error: 'char' });
  assert.deepEqual(parseFunction('1.2.3'), { ok: false, error: 'syntax' });
  assert.deepEqual(parseFunction('.'), { ok: false, error: 'syntax' });
  assert.deepEqual(parseFunction('alert(1)'), { ok: false, error: 'name' });
});

test('roots of a quadratic and of a sine, inside the range only', () => {
  const q = parseFunction('x^2-5x+6');
  assert.ok(q.ok);
  assert.deepEqual(findRoots(q.fn, -10, 10).map((r) => Math.round(r * 1e6) / 1e6), [2, 3]);
  assert.deepEqual(findRoots(q.fn, 2.5, 10).map((r) => Math.round(r * 1e6) / 1e6), [3]);
  const s = parseFunction('sin(x)');
  assert.ok(s.ok);
  assert.equal(findRoots(s.fn, -7, 7).length, 5); // -2pi, -pi, 0, pi, 2pi
});

test('an asymptote is not reported as a root', () => {
  const r = parseFunction('1/x');
  assert.ok(r.ok);
  assert.deepEqual(findRoots(r.fn, -5, 5), []);
});

test('zoom keeps the point under the pointer fixed, and stays within the limits', () => {
  const w = 600;
  const h = 400;
  const px = 150;
  const py = 300;
  const before = bounds(DEFAULT_VIEW, w, h);
  const v = zoomAt(DEFAULT_VIEW, 2, px, py, w, h);
  const wx = DEFAULT_VIEW.cx + (px - w / 2) / DEFAULT_VIEW.scale;
  close(v.cx + (px - w / 2) / v.scale, wx); // the same world point is under the pointer
  assert.equal(v.scale, DEFAULT_VIEW.scale * 2);
  assert.ok(bounds(v, w, h).xmax - bounds(v, w, h).xmin < before.xmax - before.xmin);
  assert.equal(zoomAt(DEFAULT_VIEW, 1e9, 0, 0, w, h).scale, MAX_SCALE);
  assert.equal(zoomAt(DEFAULT_VIEW, 1e-9, 0, 0, w, h).scale, MIN_SCALE);
});

test('panning right moves the centre left, and panning down moves it up', () => {
  const v = pan(DEFAULT_VIEW, 40, 40);
  assert.equal(v.cx, -1);
  assert.equal(v.cy, 1);
});

test('axis steps are round numbers', () => {
  assert.equal(niceStep(16), 2);
  assert.equal(niceStep(100), 10);
  assert.equal(niceStep(0.8), 0.1);
  assert.equal(fmt(2.0000000001), '2');
  assert.equal(fmt(-0.25), '-0.25');
  assert.equal(fmt(1 / 3), '0.333');
});

test('the curve has a gap at an asymptote instead of a line across it', () => {
  const r = parseFunction('1/x');
  assert.ok(r.ok);
  const d = curvePath(r.fn, DEFAULT_VIEW, 600, 400);
  assert.ok(d.length > 0);
  assert.equal(d.includes('NaN') || d.includes('Infinity'), false);
  assert.ok((d.match(/M/g) ?? []).length >= 2, 'two pieces, one each side of x = 0');
});

test('roots where the graph only touches the axis are found, and near misses are not', () => {
  const sq = parseFunction('(x-1)^2');
  assert.ok(sq.ok);
  assert.deepEqual(findRoots(sq.fn, -5, 5).map((r) => Math.round(r * 1e4) / 1e4), [1]);
  const near = parseFunction('x^2+0.01');
  assert.ok(near.ok);
  assert.deepEqual(findRoots(near.fn, -5, 5), []);
  const edge = parseFunction('x-3');
  assert.ok(edge.ok);
  assert.deepEqual(findRoots(edge.fn, 0, 3), [3], 'a root exactly at the right edge counts');
});
