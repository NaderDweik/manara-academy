import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  buildPlan,
  daysBetween,
  formatDay,
  parseDay,
  parseSaved,
  PLAN_SUBJECTS,
  type PlanInput,
} from '../src/features/study-planner/logic';

const base: PlanInput = { today: '2027-01-10', examDate: '2027-01-24', subjects: ['math', 'physics'], hoursPerWeek: 6 };
const ok = (input: Partial<PlanInput>) => {
  const r = buildPlan({ ...base, ...input });
  assert.equal(r.ok, true, JSON.stringify(r));
  return r as Extract<typeof r, { ok: true }>;
};

test('parseDay rejects impossible calendar days, including a non-leap February 29', () => {
  assert.ok(parseDay('2028-02-29'));
  assert.equal(parseDay('2027-02-29'), null);
  assert.equal(parseDay('2027-13-01'), null);
  assert.equal(parseDay('2027-1-5'), null);
  assert.equal(parseDay('10/01/2027'), null);
  assert.equal(parseDay(undefined), null);
});

test('formatDay keeps the calendar day, even just after midnight', () => {
  const d = parseDay('2027-03-31');
  assert.equal(formatDay(d!), '2027-03-31');
});

test('day counts cross month and year ends', () => {
  assert.equal(daysBetween(parseDay('2026-02-27')!, parseDay('2026-03-01')!), 2);
  assert.equal(daysBetween(parseDay('2026-12-30')!, parseDay('2027-01-02')!), 3);
  assert.equal(daysBetween(parseDay('2027-01-05')!, parseDay('2027-01-01')!), -4);
});

test('a bad or missing date is reported as a date error', () => {
  assert.deepEqual(buildPlan({ ...base, examDate: 'soon' }), { ok: false, error: 'date' });
  assert.deepEqual(buildPlan({ ...base, examDate: '2027-02-30' }), { ok: false, error: 'date' });
});

test('an exam today or in the past cannot be planned', () => {
  assert.deepEqual(buildPlan({ ...base, examDate: base.today }), { ok: false, error: 'past' });
  assert.deepEqual(buildPlan({ ...base, examDate: '2027-01-01' }), { ok: false, error: 'past' });
});

test('at least one known subject is required and unknown names are ignored', () => {
  assert.deepEqual(buildPlan({ ...base, subjects: [] }), { ok: false, error: 'subjects' });
  assert.deepEqual(buildPlan({ ...base, subjects: ['poetry'] }), { ok: false, error: 'subjects' });
  const r = ok({ subjects: ['poetry', 'coding', 'coding'] });
  const names = new Set(r.weeks.flatMap((w) => w.blocks.map((b) => b.subject)));
  assert.deepEqual([...names], ['coding']);
});

test('hours must be a whole number from 1 to 30', () => {
  for (const hoursPerWeek of [0, 31, 1.5, NaN, -3]) {
    assert.deepEqual(buildPlan({ ...base, hoursPerWeek }), { ok: false, error: 'hours' }, String(hoursPerWeek));
  }
  assert.equal(buildPlan({ ...base, hoursPerWeek: 1 }).ok, true);
  assert.equal(buildPlan({ ...base, hoursPerWeek: 30 }).ok, true);
});

test('two full weeks use exactly the weekly budget each time', () => {
  const r = ok({ examDate: '2027-01-24', hoursPerWeek: 6 }); // 14 study days
  assert.equal(r.days, 14);
  assert.equal(r.weeks.length, 2);
  for (const w of r.weeks) {
    assert.equal(w.minutes, 360);
    assert.equal(w.blocks.reduce((sum, b) => sum + b.minutes, 0), 360);
  }
});

test('a part week gets a share of the budget and the final week is marked for revision', () => {
  const r = ok({ examDate: '2027-01-20', hoursPerWeek: 7 }); // 10 days: 7 + 3
  assert.equal(r.weeks.length, 2);
  assert.equal(r.weeks[1].days, 3);
  assert.equal(r.weeks[1].minutes, 180); // 7 h * 3/7, already a multiple of 15
  assert.equal(r.weeks[1].end, '2027-01-19', 'studying stops the day before the exam');
  assert.equal(r.weeks[0].revision, false);
  assert.equal(r.weeks[1].revision, true);
});

test('every subject appears every full week when the budget allows it', () => {
  const r = ok({ subjects: [...PLAN_SUBJECTS], hoursPerWeek: 6, examDate: '2027-01-24' });
  for (const w of r.weeks) assert.equal(w.blocks.length, PLAN_SUBJECTS.length);
});

test('a short budget is shared fairly, so no subject is left out of the whole plan', () => {
  // 1 hour = four 15-minute units for six subjects; the leftovers rotate week to week.
  const r = ok({ subjects: [...PLAN_SUBJECTS], hoursPerWeek: 1, examDate: '2027-03-10' });
  const totals = new Map<string, number>();
  for (const w of r.weeks) for (const b of w.blocks) totals.set(b.subject, (totals.get(b.subject) ?? 0) + b.minutes);
  assert.equal(totals.size, PLAN_SUBJECTS.length);
  for (const v of totals.values()) assert.ok(v > 0);
});

test('blocks are whole 15-minute units', () => {
  const r = ok({ subjects: ['math', 'english', 'coding'], hoursPerWeek: 5, examDate: '2027-02-15' });
  for (const w of r.weeks) for (const b of w.blocks) assert.equal(b.minutes % 15, 0);
});

test('a plan that crosses a month end keeps the right dates', () => {
  const r = ok({ today: '2027-01-29', examDate: '2027-02-12', hoursPerWeek: 4 });
  assert.equal(r.weeks[0].start, '2027-01-29');
  assert.equal(r.weeks[0].end, '2027-02-04');
  assert.equal(r.weeks[1].start, '2027-02-05');
  assert.equal(r.weeks[1].end, '2027-02-11');
});

test('saved planner settings are only restored when every field is valid', () => {
  const good = { examDate: '2027-06-01', subjects: ['physics', 'nope'], hoursPerWeek: 9 };
  assert.deepEqual(parseSaved(good), { examDate: '2027-06-01', subjects: ['physics'], hoursPerWeek: 9 });
  assert.equal(parseSaved(null), null);
  assert.equal(parseSaved('{"examDate":"2027-06-01"}'), null);
  assert.equal(parseSaved({ ...good, examDate: '2027-02-31' }), null);
  assert.equal(parseSaved({ ...good, hoursPerWeek: 999 }), null);
  assert.equal(parseSaved({ ...good, subjects: 'math' }), null);
});
