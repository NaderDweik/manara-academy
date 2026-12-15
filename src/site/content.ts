// MANARA ACADEMY — all copy (EN + AR) plus language-neutral data
// (courses, timetable slots, seats, fees, placement-quiz bank, recommendation rules).

export type Lang = 'en' | 'ar';
export type T = { en: string; ar: string };
export type Stage = 'kids' | 'middle' | 'tawjihi' | 'intl';
export type Subject = 'math' | 'physics' | 'chemistry' | 'english' | 'science' | 'coding';
export type Mode = 'centre' | 'online';
export type TeacherId = 'yazan' | 'hala' | 'basel' | 'dima' | 'lina' | 'nour' | 'kareem';
export type CourseId =
  | 'tw-math'
  | 'tw-math-on'
  | 'tw-phys'
  | 'phys-clinic'
  | 'tw-chem'
  | 'tw-eng'
  | 'mid-math'
  | 'mid-sci'
  | 'mid-eng'
  | 'kids-eng-1'
  | 'kids-eng-2'
  | 'kids-code'
  | 'teen-code'
  | 'igcse-math'
  | 'sat-math'
  | 'igcse-eng';
export type QuizSubject = 'math' | 'physics' | 'english';
export type Band = 'g46' | 'g79' | 'taw' | 'intl';
export type Level = 'foundation' | 'core' | 'advanced';
export type Plan = 'monthly' | 'term';

export const stages: Stage[] = ['kids', 'middle', 'tawjihi', 'intl'];
export const subjects: Subject[] = ['math', 'physics', 'chemistry', 'english', 'science', 'coding'];
export const modes: Mode[] = ['centre', 'online'];
export const teacherIds: TeacherId[] = ['yazan', 'hala', 'basel', 'dima', 'lina', 'nour', 'kareem'];
export const quizSubjects: QuizSubject[] = ['math', 'physics', 'english'];
export const levels: Level[] = ['foundation', 'core', 'advanced'];

/** Which grade bands each quiz subject offers */
export const quizBands: Record<QuizSubject, Band[]> = {
  math: ['g79', 'taw', 'intl'],
  physics: ['g79', 'taw', 'intl'],
  english: ['g46', 'g79', 'taw', 'intl'],
};
/** Which questions (by index into the subject bank) each band answers — 7 per quiz */
export const bandQuestions: Record<Band, number[]> = {
  g46: [0, 1, 2, 3, 4, 5, 6],
  g79: [1, 2, 3, 4, 5, 6, 7],
  taw: [2, 3, 4, 5, 6, 7, 8],
  intl: [2, 3, 4, 5, 6, 7, 8],
};

export interface Course {
  id: CourseId;
  stage: Stage;
  subject: Subject;
  teacher: TeacherId;
  mode: Mode;
  /** [dayIndex (0 = Saturday … 5 = Thursday), 'HH:MM'] */
  slots: [number, string][];
  /** minutes per session */
  dur: number;
  cap: number;
  /** seats still free (deterministic for the demo) */
  left: number;
  /** JOD per month */
  fee: number;
}

export const courses: Course[] = [
  { id: 'tw-math', stage: 'tawjihi', subject: 'math', teacher: 'yazan', mode: 'centre', slots: [[0, '16:00'], [2, '16:00'], [4, '16:00']], dur: 90, cap: 14, left: 3, fee: 65 },
  { id: 'tw-math-on', stage: 'tawjihi', subject: 'math', teacher: 'yazan', mode: 'online', slots: [[1, '20:00'], [3, '20:00']], dur: 75, cap: 20, left: 8, fee: 50 },
  { id: 'tw-phys', stage: 'tawjihi', subject: 'physics', teacher: 'hala', mode: 'centre', slots: [[1, '16:00'], [3, '16:00'], [5, '16:00']], dur: 90, cap: 14, left: 2, fee: 65 },
  { id: 'phys-clinic', stage: 'tawjihi', subject: 'physics', teacher: 'hala', mode: 'online', slots: [[0, '20:00'], [4, '20:00']], dur: 60, cap: 24, left: 11, fee: 40 },
  { id: 'tw-chem', stage: 'tawjihi', subject: 'chemistry', teacher: 'basel', mode: 'centre', slots: [[0, '18:00'], [2, '18:00']], dur: 90, cap: 14, left: 0, fee: 60 },
  { id: 'tw-eng', stage: 'tawjihi', subject: 'english', teacher: 'dima', mode: 'centre', slots: [[1, '18:00'], [3, '18:00']], dur: 75, cap: 16, left: 5, fee: 50 },
  { id: 'mid-math', stage: 'middle', subject: 'math', teacher: 'lina', mode: 'centre', slots: [[1, '15:00'], [3, '15:00']], dur: 75, cap: 12, left: 4, fee: 40 },
  { id: 'mid-sci', stage: 'middle', subject: 'science', teacher: 'lina', mode: 'centre', slots: [[2, '15:00'], [4, '15:00']], dur: 75, cap: 12, left: 6, fee: 40 },
  { id: 'mid-eng', stage: 'middle', subject: 'english', teacher: 'dima', mode: 'online', slots: [[2, '17:00'], [4, '17:00']], dur: 60, cap: 14, left: 1, fee: 35 },
  { id: 'kids-eng-1', stage: 'kids', subject: 'english', teacher: 'nour', mode: 'centre', slots: [[0, '14:30'], [2, '14:30']], dur: 60, cap: 10, left: 3, fee: 35 },
  { id: 'kids-eng-2', stage: 'kids', subject: 'english', teacher: 'nour', mode: 'centre', slots: [[1, '16:30'], [3, '16:30']], dur: 60, cap: 10, left: 2, fee: 35 },
  { id: 'kids-code', stage: 'kids', subject: 'coding', teacher: 'kareem', mode: 'centre', slots: [[0, '11:45'], [5, '15:00']], dur: 90, cap: 10, left: 4, fee: 45 },
  { id: 'teen-code', stage: 'middle', subject: 'coding', teacher: 'kareem', mode: 'online', slots: [[2, '18:30'], [4, '18:30']], dur: 75, cap: 12, left: 7, fee: 50 },
  { id: 'igcse-math', stage: 'intl', subject: 'math', teacher: 'yazan', mode: 'centre', slots: [[0, '10:00'], [5, '17:30']], dur: 90, cap: 10, left: 2, fee: 70 },
  { id: 'sat-math', stage: 'intl', subject: 'math', teacher: 'yazan', mode: 'online', slots: [[1, '17:30'], [3, '17:30']], dur: 90, cap: 16, left: 9, fee: 75 },
  { id: 'igcse-eng', stage: 'intl', subject: 'english', teacher: 'dima', mode: 'online', slots: [[0, '13:00'], [5, '18:30']], dur: 75, cap: 12, left: 6, fee: 60 },
];

export const courseById = (id: string): Course | undefined => courses.find((c) => c.id === id);

/** 'HH:MM' + minutes → 'HH:MM' */
export const addMin = (time: string, min: number): string => {
  const [h, m] = time.split(':').map(Number);
  const t = h * 60 + m + min;
  return `${String(Math.floor(t / 60)).padStart(2, '0')}:${String(t % 60).padStart(2, '0')}`;
};

/* ---------- fees ---------- */
export const fees = {
  /** one-time registration (waived if the placement quiz was taken) */
  registration: 10,
  /** a sibling already enrolled */
  siblingPct: 10,
  /** pay a 4-month term upfront */
  termPct: 8,
  termMonths: 4,
};

export interface FeeBreakdown {
  monthly: number;
  months: number;
  subtotal: number;
  sibling: number;
  term: number;
  registration: number;
  total: number;
  after: number;
}
export const computeFees = (fee: number, plan: Plan, sibling: boolean, quizDone: boolean, trial: boolean): FeeBreakdown => {
  if (trial) return { monthly: fee, months: 0, subtotal: 0, sibling: 0, term: 0, registration: 0, total: 0, after: 0 };
  const months = plan === 'term' ? fees.termMonths : 1;
  const subtotal = fee * months;
  const sib = sibling ? Math.round(subtotal * fees.siblingPct) / 100 : 0;
  const term = plan === 'term' ? Math.round((subtotal - sib) * fees.termPct) / 100 : 0;
  const registration = quizDone ? 0 : fees.registration;
  const total = Math.round((subtotal - sib - term + registration) * 100) / 100;
  const after = plan === 'monthly' ? Math.round((fee - (sibling ? (fee * fees.siblingPct) / 100 : 0)) * 100) / 100 : 0;
  return { monthly: fee, months, subtotal, sibling: sib, term, registration, total, after };
};
export const jod = (n: number) => (Number.isInteger(n) ? String(n) : n.toFixed(2));

/* ---------- placement quiz ---------- */
export interface Question {
  q: T;
  /** formula or English sentence shown LTR */
  f?: string;
  opts: T[];
  a: number;
  why: T;
  /** options are formulas / English — render LTR */
  ltr?: boolean;
}
const s = (...a: string[]): T[] => a.map((x) => ({ en: x, ar: x }));

export const quizBank: Record<QuizSubject, Question[]> = {
  math: [
    { q: { en: 'Add the fractions.', ar: 'اجمع الكسرين.' }, f: '3/4 + 1/8 = ?', opts: s('4/12', '7/8', '1'), a: 1, ltr: true,
      why: { en: '3/4 is 6/8, so 6/8 + 1/8 = 7/8.', ar: '3/4 تساوي 6/8، إذن 6/8 + 1/8 = 7/8.' } },
    { q: { en: 'Solve for x.', ar: 'جد قيمة x.' }, f: '2x + 5 = 17', opts: s('x = 6', 'x = 11', 'x = 8.5'), a: 0, ltr: true,
      why: { en: 'Subtract 5 from both sides: 2x = 12, so x = 6.', ar: 'نطرح 5 من الطرفين: 2x = 12، إذن x = 6.' } },
    { q: { en: 'What is 15% of 240?', ar: 'كم تساوي 15% من 240؟' }, f: '15% × 240', opts: s('24', '32', '36'), a: 2, ltr: true,
      why: { en: '10% is 24 and 5% is 12, so 15% is 36.', ar: '10% تساوي 24 و5% تساوي 12، إذن 15% تساوي 36.' } },
    { q: { en: 'Expand the bracket.', ar: 'فُكّ القوس.' }, f: '(x + 3)²', opts: s('x² + 9', 'x² + 6x + 9', 'x² + 3x + 9'), a: 1, ltr: true,
      why: { en: '(x + 3)(x + 3) = x² + 3x + 3x + 9 = x² + 6x + 9.', ar: '(x + 3)(x + 3) = x² + 3x + 3x + 9 = x² + 6x + 9.' } },
    { q: { en: 'Find the slope of the line through these two points.', ar: 'جد ميل المستقيم المارّ بالنقطتين.' }, f: '(1, 2)  and  (3, 8)', opts: s('3', '6', '1/3'), a: 0, ltr: true,
      why: { en: 'Slope = (8 − 2) ÷ (3 − 1) = 6 ÷ 2 = 3.', ar: 'الميل = (8 − 2) ÷ (3 − 1) = 6 ÷ 2 = 3.' } },
    { q: { en: 'Find the roots of the equation.', ar: 'جد جذري المعادلة.' }, f: 'x² − 5x + 6 = 0', opts: s('−2 and −3', '1 and 6', '2 and 3'), a: 2, ltr: true,
      why: { en: 'It factors as (x − 2)(x − 3) = 0, so x = 2 or x = 3.', ar: 'تتحلل إلى (x − 2)(x − 3) = 0، إذن x = 2 أو x = 3.' } },
    { q: { en: 'Evaluate the logarithm.', ar: 'احسب قيمة اللوغاريتم.' }, f: 'log₂ 32', opts: s('5', '16', '6'), a: 0, ltr: true,
      why: { en: '2⁵ = 32, so log₂ 32 = 5.', ar: '2⁵ = 32، إذن log₂ 32 = 5.' } },
    { q: { en: 'Differentiate the function.', ar: 'جد مشتقة الاقتران.' }, f: "f(x) = 3x² − 4x  →  f′(x) = ?", opts: s('3x − 4', '6x − 4', '6x² − 4'), a: 1, ltr: true,
      why: { en: 'Power rule: 3·2x − 4 = 6x − 4.', ar: 'قاعدة القوة: 3·2x − 4 = 6x − 4.' } },
    { q: { en: 'Evaluate the definite integral.', ar: 'احسب التكامل المحدود.' }, f: '∫₀² 2x dx', opts: s('2', '8', '4'), a: 2, ltr: true,
      why: { en: 'The antiderivative is x². From 0 to 2: 4 − 0 = 4.', ar: 'الاقتران الأصلي هو x². من 0 إلى 2: 4 − 0 = 4.' } },
  ],
  physics: [
    { q: { en: 'What is the SI unit of force?', ar: 'ما وحدة قياس القوة في النظام الدولي؟' },
      opts: [{ en: 'newton (N)', ar: 'نيوتن (N)' }, { en: 'joule (J)', ar: 'جول (J)' }, { en: 'watt (W)', ar: 'واط (W)' }], a: 0,
      why: { en: 'Force is measured in newtons: 1 N = 1 kg·m/s².', ar: 'تُقاس القوة بالنيوتن: 1 N = 1 kg·m/s².' } },
    { q: { en: 'A car covers 120 km in 2 hours. What is its average speed?', ar: 'تقطع سيارة 120 كم في ساعتين. ما سرعتها المتوسطة؟' },
      opts: s('240 km/h', '60 km/h', '30 km/h'), a: 1, ltr: true,
      why: { en: 'Speed = distance ÷ time = 120 ÷ 2 = 60 km/h.', ar: 'السرعة = المسافة ÷ الزمن = 120 ÷ 2 = 60 كم/س.' } },
    { q: { en: 'A 5 kg box accelerates at 2 m/s². What is the net force?', ar: 'صندوق كتلته 5 kg يتسارع بمقدار 2 m/s². ما القوة المحصّلة؟' }, f: 'F = m · a',
      opts: s('2.5 N', '7 N', '10 N'), a: 2, ltr: true,
      why: { en: 'F = 5 × 2 = 10 N.', ar: 'F = 5 × 2 = 10 N.' } },
    { q: { en: 'A stone is dropped from rest. How fast is it falling after 3 s? (g = 10 m/s²)', ar: 'سقط حجر من السكون. ما سرعته بعد 3 ثوانٍ؟ (g = 10 m/s²)' }, f: 'v = u + g·t',
      opts: s('30 m/s', '45 m/s', '10 m/s'), a: 0, ltr: true,
      why: { en: 'v = 0 + 10 × 3 = 30 m/s.', ar: 'v = 0 + 10 × 3 = 30 m/s.' } },
    { q: { en: 'What is the kinetic energy of a 2 kg ball moving at 3 m/s?', ar: 'ما الطاقة الحركية لكرة كتلتها 2 kg تتحرك بسرعة 3 m/s؟' }, f: 'KE = ½ m v²',
      opts: s('6 J', '9 J', '18 J'), a: 1, ltr: true,
      why: { en: 'KE = ½ × 2 × 3² = 9 J.', ar: 'KE = ½ × 2 × 3² = 9 J.' } },
    { q: { en: 'Two 6 Ω resistors are connected in parallel. What is the equivalent resistance?', ar: 'وُصلت مقاومتان قيمة كل منهما 6 Ω على التوازي. ما المقاومة المكافئة؟' },
      opts: s('12 Ω', '6 Ω', '3 Ω'), a: 2, ltr: true,
      why: { en: '1/R = 1/6 + 1/6 = 1/3, so R = 3 Ω.', ar: '1/R = 1/6 + 1/6 = 1/3، إذن R = 3 Ω.' } },
    { q: { en: 'What current flows through a 4 Ω resistor connected to 12 V?', ar: 'ما التيار المارّ في مقاومة 4 Ω موصولة بفرق جهد 12 V؟' }, f: 'V = I · R',
      opts: s('3 A', '48 A', '0.33 A'), a: 0, ltr: true,
      why: { en: 'I = V ÷ R = 12 ÷ 4 = 3 A.', ar: 'I = V ÷ R = 12 ÷ 4 = 3 A.' } },
    { q: { en: 'A sound wave travels at 340 m/s with a wavelength of 0.5 m. What is its frequency?', ar: 'موجة صوتية سرعتها 340 m/s وطولها الموجي 0.5 m. ما ترددها؟' }, f: 'v = f · λ',
      opts: s('170 Hz', '680 Hz', '340 Hz'), a: 1, ltr: true,
      why: { en: 'f = v ÷ λ = 340 ÷ 0.5 = 680 Hz.', ar: 'f = v ÷ λ = 340 ÷ 0.5 = 680 Hz.' } },
    { q: { en: 'The total momentum of a system stays constant when…', ar: 'يبقى الزخم الكلي لنظام ثابتاً عندما…' },
      opts: [
        { en: 'its speed is constant', ar: 'تكون سرعته ثابتة' },
        { en: 'energy is lost as heat', ar: 'تُفقد طاقة على شكل حرارة' },
        { en: 'no net external force acts on it', ar: 'لا تؤثر فيه قوة خارجية محصّلة' },
      ], a: 2,
      why: { en: 'Conservation of momentum holds whenever the net external force is zero — even in inelastic collisions.', ar: 'يُحفظ الزخم ما دامت القوة الخارجية المحصّلة صفراً، حتى في التصادمات غير المرنة.' } },
  ],
  english: [
    { q: { en: 'Choose the correct word.', ar: 'اختر الكلمة الصحيحة.' }, f: 'She ___ to school every day.', opts: s('go', 'goes', 'going'), a: 1, ltr: true,
      why: { en: 'Present simple with he/she/it adds -s: she goes.', ar: 'في المضارع البسيط نضيف s مع he/she/it: she goes.' } },
    { q: { en: 'Choose the correct plural.', ar: 'اختر صيغة الجمع الصحيحة.' }, f: 'one child, two ___', opts: s('children', 'childs', 'childrens'), a: 0, ltr: true,
      why: { en: '“Child” has an irregular plural: children.', ar: 'جمع child غير قياسي: children.' } },
    { q: { en: 'Complete with the past simple.', ar: 'أكمل بالماضي البسيط.' }, f: 'Yesterday we ___ a film.', opts: s('watch', 'have watched', 'watched'), a: 2, ltr: true,
      why: { en: '“Yesterday” is a finished time, so we use the past simple: watched.', ar: 'كلمة yesterday تدل على زمن منتهٍ، لذلك نستخدم الماضي البسيط: watched.' } },
    { q: { en: 'Choose the correct form (first conditional).', ar: 'اختر الصيغة الصحيحة (الجملة الشرطية الأولى).' }, f: 'If it rains, we ___ at home.', opts: s('will stay', 'would stay', 'stayed'), a: 0, ltr: true,
      why: { en: 'First conditional: if + present, will + verb.', ar: 'الشرطية الأولى: if + مضارع، ثم will + فعل.' } },
    { q: { en: 'Pick the word closest in meaning.', ar: 'اختر الكلمة الأقرب في المعنى.' }, f: 'rapid', opts: s('calm', 'fast', 'heavy'), a: 1, ltr: true,
      why: { en: '“Rapid” means fast or quick.', ar: 'كلمة rapid تعني سريع.' } },
    { q: { en: 'Choose the correct passive form.', ar: 'اختر صيغة المبني للمجهول الصحيحة.' }, f: 'The letter ___ by Omar yesterday.', opts: s('is writing', 'has wrote', 'was written'), a: 2, ltr: true,
      why: { en: 'Past simple passive: was/were + past participle → was written.', ar: 'المبني للمجهول في الماضي: was/were + التصريف الثالث ← was written.' } },
    { q: { en: 'Choose the correct word.', ar: 'اختر الكلمة الصحيحة.' }, f: 'I’ve lived in Amman ___ 2015.', opts: s('since', 'for', 'from'), a: 0, ltr: true,
      why: { en: 'Use “since” with a point in time and “for” with a period.', ar: 'نستخدم since مع نقطة زمنية محددة، وfor مع مدة.' } },
    { q: { en: 'Choose the best linking word.', ar: 'اختر أداة الربط الأنسب.' }, f: 'The exam was hard; ___, most students passed.', opts: s('therefore', 'nevertheless', 'because'), a: 1, ltr: true,
      why: { en: 'The second idea contrasts with the first, so we need “nevertheless”.', ar: 'الفكرة الثانية تخالف الأولى، لذلك نحتاج nevertheless.' } },
    { q: { en: 'Complete the third conditional.', ar: 'أكمل الجملة الشرطية الثالثة.' }, f: 'If I ___ more time, I would have finished the essay.', opts: s('have', 'had had', 'would have'), a: 1, ltr: true,
      why: { en: 'Third conditional: if + past perfect (had had), would have + past participle.', ar: 'الشرطية الثالثة: if + الماضي التام (had had)، ثم would have + التصريف الثالث.' } },
  ],
};

export const levelFor = (pct: number): Level => (pct >= 0.8 ? 'advanced' : pct >= 0.5 ? 'core' : 'foundation');

/** Placement rule: subject × band (× level) → recommended group (+ an alternative) */
export const recommend = (subject: QuizSubject, band: Band, level: Level): { course: CourseId; alt?: CourseId } => {
  if (subject === 'math') {
    if (band === 'g79') return { course: 'mid-math', alt: 'teen-code' };
    if (band === 'taw') return { course: 'tw-math', alt: 'tw-math-on' };
    return level === 'advanced' ? { course: 'sat-math', alt: 'igcse-math' } : { course: 'igcse-math', alt: 'sat-math' };
  }
  if (subject === 'physics') {
    if (band === 'g79') return { course: 'mid-sci' };
    if (band === 'taw') return { course: 'tw-phys', alt: 'phys-clinic' };
    return { course: 'phys-clinic', alt: 'igcse-math' };
  }
  if (band === 'g46') return { course: 'kids-eng-2', alt: 'kids-code' };
  if (band === 'g79') return { course: 'mid-eng' };
  if (band === 'taw') return { course: 'tw-eng' };
  return { course: 'igcse-eng' };
};

/* ================================================================== */
/*                               COPY                                 */
/* ================================================================== */

const en = {
  brand: { name: 'Manara', sub: 'Academy' },
  nav: {
    items: [
      { id: 'home', label: 'Home' },
      { id: 'courses', label: 'Courses' },
      { id: 'quiz', label: 'Placement quiz' },
      { id: 'teachers', label: 'Teachers' },
      { id: 'enrol', label: 'Enrol' },
    ],
    cta: 'Free trial lesson',
    menu: 'Menu',
    skip: 'Skip to content',
    primary: 'Main',
    homeLabel: 'Manara Academy — home',
    quizSaved: 'Quiz result saved',
  },
  days: {
    short: ['Sat', 'Sun', 'Mon', 'Tue', 'Wed', 'Thu'],
    long: ['Saturday', 'Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday'],
  },
  stages: {
    kids: { name: 'Kids', grades: 'Grades 1–6', blurb: 'Phonics, reading and first steps in coding — small, playful groups of up to 10.' },
    middle: { name: 'Middle school', grades: 'Grades 7–9', blurb: 'Close the gaps in maths, science and English before the big years arrive.' },
    tawjihi: { name: 'Tawjihi', grades: 'Grades 11–12', blurb: 'Scientific-stream maths, physics, chemistry and English — past papers every week.' },
    intl: { name: 'International', grades: 'IGCSE · SAT', blurb: 'Cambridge IGCSE maths & English, plus SAT Math for university applications.' },
  },
  subjects: { math: 'Maths', physics: 'Physics', chemistry: 'Chemistry', english: 'English', science: 'Science', coding: 'Coding' },
  modes: { centre: 'In-centre', online: 'Online' },
  levels: {
    foundation: { name: 'Foundations', group: 'Group A · Foundations', note: 'We rebuild the basics first, then pick up speed.' },
    core: { name: 'Core', group: 'Group B · Core', note: 'Solid base — this group follows the syllabus at full pace.' },
    advanced: { name: 'Advanced', group: 'Group C · Advanced', note: 'Strong start — this group adds harder problems and exam strategy.' },
  },
  currency: 'JOD',
  perMonth: '/ month',
  min: 'min',
  home: {
    kicker: 'Tutoring & learning centre · Tla’ Al-Ali, Amman',
    title: ['Find the right class,', 'first time.'],
    titleMark: 'first time.',
    sub: 'No more guessing on the phone. A 3-minute placement quiz tells you your child’s level, the group that fits, who teaches it and exactly what it costs — then you enrol online in two minutes.',
    ctaPrimary: 'Take the placement quiz',
    ctaSecondary: 'Browse courses',
    note: 'Winter term starts 9 January',
    noteSmall: 'Groups of 10–14 · seats shown live',
    heroLabel: 'Notebook doodle: a lighthouse beam lighting up formulas and arrows',
    trust: ['Tawjihi', 'IGCSE', 'SAT', 'Kids English', 'Coding'],
    howKicker: 'How it works',
    howTitle: 'From “which level?” to enrolled — in one sitting.',
    how: [
      { t: 'Take the quiz', b: 'Pick subject and grade, answer 7 short questions with instant feedback.' },
      { t: 'Get your group', b: 'We match the score to a level, a teacher and a schedule with free seats.' },
      { t: 'Enrol online', b: 'Details, payment plan and sibling discount — see the total before you send.' },
    ],
    howCta: 'Start the quiz',
    stagesKicker: 'Who we teach',
    stagesTitle: 'Four stages, one ladder.',
    stagesLink: 'See courses',
    resultsKicker: 'Results',
    resultsTitle: 'Small groups. Real marks.',
    stats: [
      { n: 92, suffix: '%', l: 'of our Tawjihi students raised their maths grade last year' },
      { n: 1400, suffix: '+', l: 'students taught in Tla’ Al-Ali since 2015' },
      { n: 14, suffix: '', l: 'students max per group — kids groups max 10' },
      { n: 4.9, suffix: '/5', l: 'average rating from 380 parents' },
    ],
    testimonials: [
      { q: 'We stopped guessing. The quiz put Yousef in the core physics group, and his monthly test went from 61 to 88.', who: 'Reem A.', role: 'Mother of a Tawjihi student' },
      { q: 'Mr. Yazan explains integration like a story. I finished Tawjihi with 97.4 and got into engineering at JU.', who: 'Leen K.', role: 'Tawjihi 2025, scientific stream' },
      { q: 'My two daughters are in English Adventurers. The sibling discount and the online form made it so easy.', who: 'Mohammad S.', role: 'Father of two' },
    ],
    teachersKicker: 'The team',
    teachersTitle: 'Teachers your kids will actually like.',
    teachersLink: 'Meet all teachers',
    trialKicker: 'Not sure yet?',
    trialTitle: 'Sit in one free lesson first.',
    trialBody: 'Choose any group with free seats. Your child joins a real class, the teacher sends you a short note afterwards, and you decide — no payment, no pressure.',
    trialCta: 'Book a free trial lesson',
    trialAlt: 'Or take the quiz first',
    faqKicker: 'Parent FAQ',
    faqTitle: 'Questions parents ask us most.',
    faq: [
      { q: 'How do you decide which group my child joins?', a: 'The online placement quiz gives a first level (Foundations, Core or Advanced). In the first lesson the teacher confirms it — if the group isn’t right, we move your child within the first two weeks at no cost.' },
      { q: 'How big are the groups?', a: 'Tawjihi and middle-school groups are capped at 14 (online at 20–24). Kids groups are capped at 10. Seat counts on every course card are live.' },
      { q: 'What does it cost, and are there discounts?', a: 'Monthly fees range from 35 to 75 JOD depending on the course. Siblings get 10% off, paying a 4-month term upfront saves another 8%, and the 10 JOD registration fee is waived when you take the placement quiz.' },
      { q: 'Can my child switch between in-centre and online?', a: 'Yes. Most subjects have both. You can switch at the start of any month if the other group has seats.' },
      { q: 'What happens if my child misses a lesson?', a: 'Every in-centre lesson is recorded on the board camera. Your child gets the recording and the worksheet the same evening, plus a 15-minute catch-up slot before the next class.' },
      { q: 'How will I know how my child is doing?', a: 'A short monthly test in every course, and a WhatsApp report to parents with the mark, attendance and one thing to practise at home.' },
    ],
    visitKicker: 'Visit us',
    visitTitle: 'Two minutes from Arab Bank roundabout.',
    visitBody: 'Free parking behind the building. Drop-off bay at the entrance for little ones.',
    mapLabel: 'Map of Tla’ Al-Ali showing Manara Academy near the roundabout',
    mapPin: 'Manara',
    mapStreet: 'Al-Kindi St',
    mapMain: 'Wasfi Al-Tal St',
    mapPark: 'Park',
    directions: 'Get directions',
    whatsapp: 'WhatsApp us',
  },
  courses: {
    kicker: 'Course catalog',
    title: 'Pick a group that fits — level, time and budget.',
    intro: 'Every group shows its teacher, days, times, monthly fee and how many seats are left. Filter, then enrol or book a free trial lesson.',
    filterStage: 'Stage',
    filterSubject: 'Subject',
    filterMode: 'Mode',
    all: 'All',
    viewLabel: 'Layout',
    viewCards: 'Cards',
    viewWeek: 'Weekly timetable',
    count: '{n} groups',
    countOne: '1 group',
    none: 'No group matches these filters.',
    clear: 'Clear filters',
    seats: '{n} of {cap} seats left',
    lastSeat: 'Last seat!',
    almost: 'Almost full',
    full: 'Group full — waitlist open',
    with: 'with',
    perMonth: '/ month',
    enrol: 'Enrol',
    waitlist: 'Join waitlist',
    trial: 'Free trial',
    details: 'Details',
    teacherLabel: 'Teacher',
    scheduleLabel: 'Schedule',
    feeLabel: 'Monthly fee',
    quizBanner: 'Your placement result: {group} in {course}.',
    quizBannerCta: 'Enrol in it',
    notSure: 'Not sure which level?',
    notSureBody: 'Seven questions, three minutes — and we point you to the right group.',
    notSureCta: 'Take the quiz',
    weekNote: 'Friday off. Tap a day to see its groups.',
    weekEmpty: 'No groups on this day with the current filters.',
    dayLabel: 'Day',
    waitTitle: 'You’re on the waitlist',
    waitBody: 'This group is full. We’ll WhatsApp you the moment a seat opens — usually within a week at the start of term.',
    waitPreview: 'Waitlist request',
  },
  courseText: {
    'tw-math': { name: 'Tawjihi Maths — Scientific stream', grade: 'Grade 12', desc: 'Calculus, integration and probability, with a full past paper every other week.' },
    'tw-math-on': { name: 'Tawjihi Maths — Evening online', grade: 'Grade 12', desc: 'The same syllabus, live on Zoom, for students who train or travel. Recordings included.' },
    'tw-phys': { name: 'Tawjihi Physics', grade: 'Grade 12', desc: 'Mechanics, electricity and modern physics, built around the ministry’s question styles.' },
    'phys-clinic': { name: 'Physics problem clinic', grade: 'Grade 11–12 · IGCSE', desc: 'Bring your hardest questions. One hour, live online, solved step by step on the board.' },
    'tw-chem': { name: 'Tawjihi Chemistry', grade: 'Grade 12', desc: 'Organic, equilibrium and electrochemistry, with weekly mini-tests and lab-style demos.' },
    'tw-eng': { name: 'Tawjihi English', grade: 'Grade 12', desc: 'Grammar, reading and the writing paper — model answers and timed practice.' },
    'mid-math': { name: 'Maths Foundations', grade: 'Grades 7–9', desc: 'Fractions to algebra, done properly. Fills the gaps that hurt in Tawjihi later.' },
    'mid-sci': { name: 'Science Lab', grade: 'Grades 7–9', desc: 'Physics, chemistry and biology through hands-on experiments and clear notes.' },
    'mid-eng': { name: 'English Skills', grade: 'Grades 7–9', desc: 'Grammar, vocabulary and confident speaking in small online groups.' },
    'kids-eng-1': { name: 'English Explorers', grade: 'Grades 1–3', desc: 'Phonics, songs and first reading books. Lots of talking, no boring drills.' },
    'kids-eng-2': { name: 'English Adventurers', grade: 'Grades 4–6', desc: 'Reading clubs, short writing and spelling games that build real fluency.' },
    'kids-code': { name: 'Little Coders — Scratch', grade: 'Ages 8–11', desc: 'Kids build their own games and animations — logic and maths, disguised as fun.' },
    'teen-code': { name: 'Python for Teens', grade: 'Ages 12–15', desc: 'Real programming: variables, loops and small projects that run on their own laptop.' },
    'igcse-math': { name: 'IGCSE Maths — Extended', grade: 'Year 10–11', desc: 'Cambridge 0580 Extended syllabus with topic tests and past papers.' },
    'sat-math': { name: 'SAT Math Intensive', grade: 'Grades 10–12', desc: 'Digital SAT format, Desmos strategy and four full practice tests.' },
    'igcse-eng': { name: 'IGCSE English as a Second Language', grade: 'Year 10–11', desc: 'Cambridge 0510 — reading, writing, listening and the speaking test.' },
  },
  quiz: {
    kicker: 'Placement quiz',
    title: 'Which level is my child? Let’s find out.',
    intro: 'Seven short questions, instant feedback, and a recommended group at the end. Takes about three minutes — do it together with your child.',
    stepSetup: 'Setup',
    subjectLabel: 'Subject',
    gradeLabel: 'Grade',
    bands: { g46: 'Grades 4–6', g79: 'Grades 7–9', taw: 'Grades 10–12 · Tawjihi', intl: 'IGCSE / SAT' },
    nameLabel: 'Student’s first name (optional)',
    namePh: 'e.g. Yousef',
    start: 'Start the quiz',
    perks: ['7 questions', '≈ 3 minutes', 'Instant feedback', 'No sign-up'],
    progress: 'Question {n} of {total}',
    progressLabel: 'Quiz progress',
    choose: 'Choose an answer',
    keysHint: 'Tip: press 1, 2 or 3 to answer, Enter for next.',
    correct: 'Correct!',
    wrong: 'Not quite.',
    answerWas: 'The answer is {a}.',
    next: 'Next question',
    finish: 'See my result',
    quit: 'Start over',
    score: 'Score',
    resultKicker: 'Your placement',
    resultTitle: '{name}, we recommend {group}.',
    resultTitleNoName: 'We recommend {group}.',
    scoreLine: '{n} of {total} correct',
    recommended: 'Recommended group',
    alsoConsider: 'Also worth a look',
    enrolCta: 'Enrol in this group',
    trialCta: 'Book a free trial lesson',
    retake: 'Retake the quiz',
    otherSubject: 'Try another subject',
    savedNote: 'Saved on this device — the enrolment form will prefill it, and the 10 JOD registration fee is waived.',
    reviewTitle: 'Your answers',
    reviewYou: 'You',
    reviewRight: 'Answer',
    sideTitle: 'Why a quiz?',
    sideBody: 'Parents used to call us asking “which level?” and groups ended up over- or under-filled. Now every child starts in a group that matches — and the teacher confirms it in lesson one.',
    sidePoints: ['Questions follow the Jordanian curriculum and Cambridge syllabi', 'Teachers review borderline results', 'Free move between groups in the first two weeks'],
  },
  teachers: {
    kicker: 'Teachers',
    title: 'Seven teachers. Zero boring lessons.',
    intro: 'Every Manara teacher has taught their subject for years, writes their own worksheets and replies to parents on WhatsApp the same day.',
    filterAll: 'All subjects',
    years: '{n} years teaching',
    yearsLabel: 'Experience',
    qualsLabel: 'Qualifications',
    teaches: 'Teaches',
    seeCourses: 'See their groups',
    portrait: 'Illustrated portrait of {name}',
    list: {
      yazan: { name: 'Yazan Al-Masri', role: 'Maths · Tawjihi, IGCSE & SAT', years: 14, quals: 'MSc Applied Mathematics, University of Jordan', quote: 'If you can explain it on a napkin, you understand it.', bio: 'Yazan has prepared more than 900 Tawjihi students. His classes are famous for colour-coded notes and his “one-page summary” before every test.' },
      hala: { name: 'Hala Al-Qudah', role: 'Physics · Tawjihi & clinic', years: 11, quals: 'BSc Physics, JUST · Teaching diploma', quote: 'Physics is just curiosity with units.', bio: 'Hala turns every law into an experiment you can do at home. She runs the online problem clinic where no question is too small.' },
      basel: { name: 'Basel Odeh', role: 'Chemistry · Tawjihi', years: 9, quals: 'MSc Chemistry, Yarmouk University', quote: 'Memorise less, understand more — the reactions will follow.', bio: 'Basel built Manara’s weekly mini-test system. His students know exactly which topic to revise before the ministry exam.' },
      dima: { name: 'Dima Khalil', role: 'English · Tawjihi, IGCSE & middle', years: 12, quals: 'MA TESOL · CELTA', quote: 'Confidence first. Grammar sticks better when you’re not afraid to speak.', bio: 'Dima teaches across three stages and leads the writing programme. Her model answers are passed around every Tawjihi group chat in Amman.' },
      lina: { name: 'Lina Al-Tarawneh', role: 'Maths & Science · Grades 7–9', years: 8, quals: 'BSc Mathematics Education, Mutah University', quote: 'Every “I’m bad at maths” is just a gap nobody filled yet.', bio: 'Lina specialises in the middle years, when gaps quietly grow. Parents love her short weekly notes on what to practise at home.' },
      nour: { name: 'Nour Abu Zaid', role: 'Kids English · Grades 1–6', years: 7, quals: 'BA English Literature · Jolly Phonics certified', quote: 'Kids learn when they forget they’re learning.', bio: 'Nour’s classroom is all songs, story cards and reading corners. Her Explorers are reading their first books by the end of term.' },
      kareem: { name: 'Kareem Al-Shami', role: 'Coding · Scratch & Python', years: 6, quals: 'BSc Computer Science, PSUT', quote: 'Break it, fix it, ship it — that’s how coders think.', bio: 'Kareem left a software job to teach. Every term ends with a “demo day” where kids present the games they built to their parents.' },
    },
    meetTitle: 'Want to meet a teacher first?',
    meetBody: 'Book a free trial lesson — you can stay for the last ten minutes and talk to the teacher directly.',
    meetCta: 'Book a free trial',
  },
  enrol: {
    kicker: 'Enrolment',
    title: 'Register in two minutes.',
    intro: 'Your seat is held for 48 hours while we confirm by WhatsApp. Pay at reception, by CliQ or by card in the first lesson.',
    typeLabel: 'What would you like to do?',
    types: { full: 'Enrol now', trial: 'Free trial lesson first' },
    studentTitle: 'Student',
    studentName: 'Student’s full name',
    studentNamePh: 'e.g. Yousef Ahmad',
    grade: 'Grade / year',
    gradePh: 'Choose…',
    grades: ['Grade 1', 'Grade 2', 'Grade 3', 'Grade 4', 'Grade 5', 'Grade 6', 'Grade 7', 'Grade 8', 'Grade 9', 'Grade 10', 'Grade 11', 'Grade 12 (Tawjihi)', 'IGCSE Year 10', 'IGCSE Year 11'],
    school: 'School (optional)',
    schoolPh: 'e.g. Al-Ahliyyah School',
    parentTitle: 'Parent or guardian',
    parentName: 'Parent’s name',
    parentNamePh: 'e.g. Reem Ahmad',
    relation: 'Relation',
    relations: { mother: 'Mother', father: 'Father', guardian: 'Guardian' },
    phone: 'Mobile (WhatsApp)',
    phonePh: '07X XXX XXXX',
    phoneHint: 'Jordanian mobile — we confirm the seat on WhatsApp.',
    courseTitle: 'Course & payment',
    course: 'Course / group',
    coursePh: 'Choose a group…',
    fromQuiz: 'Prefilled from your placement quiz · {group}',
    trialDay: 'Preferred trial day',
    trialDayPh: 'Choose a session…',
    sibling: 'A brother or sister is already enrolled at Manara',
    siblingNote: '−{pct}% on every month',
    plan: 'Payment plan',
    plans: {
      monthly: { t: 'Monthly', d: 'Pay at the start of each month' },
      term: { t: 'Full term', d: '4 months upfront · save {pct}%' },
    },
    notes: 'Anything the teacher should know? (optional)',
    notesPh: 'e.g. needs extra help with fractions, wears glasses — sits at the front',
    agree: 'I agree to Manara’s attendance and make-up lesson policy.',
    submit: 'Send registration',
    submitTrial: 'Book the free lesson',
    summaryTitle: 'Fee summary',
    summaryEmpty: 'Choose a course to see the fees.',
    lines: {
      monthly: 'Monthly fee',
      months: '× {n} months',
      subtotal: 'Subtotal',
      sibling: 'Sibling discount ({pct}%)',
      term: 'Term discount ({pct}%)',
      registration: 'Registration (one time)',
      waived: 'Waived — quiz taken',
      total: 'Due at first lesson',
      after: 'Then {amount} JOD each month',
      trial: 'Free trial lesson',
      trialTotal: 'Due today',
      trialNote: 'You only pay if you decide to continue.',
    },
    seatsNote: '{n} seats left in this group',
    fullNote: 'This group is full — we’ll add you to the waitlist and hold the first free seat.',
    errors: {
      studentName: 'Please enter the student’s full name.',
      grade: 'Please choose a grade.',
      parentName: 'Please enter a parent or guardian name.',
      phone: 'Enter a Jordanian mobile number, e.g. 079 123 4567.',
      course: 'Please choose a course.',
      trialDay: 'Please choose a trial session.',
      agree: 'Please accept the policy to continue.',
      summary: 'A few details are missing — check the highlighted fields.',
    },
    noticeTitle: 'Registration received',
    noticeBody: 'In the real site this goes to Manara’s front desk and the parent gets a WhatsApp confirmation within the hour.',
    noticeTrialTitle: 'Trial lesson booked',
    noticeTrialBody: 'In the real site the teacher is notified and the parent gets a WhatsApp reminder the evening before.',
    preview: {
      title: 'MANARA ACADEMY — REGISTRATION',
      trialTitle: 'MANARA ACADEMY — FREE TRIAL LESSON',
      ref: 'Ref.',
      student: 'Student',
      grade: 'Grade',
      school: 'School',
      parent: 'Parent',
      phone: 'Mobile',
      course: 'Group',
      teacher: 'Teacher',
      schedule: 'Schedule',
      level: 'Placement',
      plan: 'Plan',
      trialDay: 'Trial session',
      total: 'Due at first lesson',
      after: 'Monthly after',
      notes: 'Notes',
      waitlist: 'Status: waitlist (group full)',
      bring: 'Bring: notebook, calculator, pencil case.',
    },
    asideTitle: 'What happens next',
    aside: [
      { t: 'WhatsApp confirmation', b: 'Within the hour, during opening times.' },
      { t: 'First lesson', b: 'Arrive 10 minutes early to meet the teacher.' },
      { t: 'Two-week check', b: 'Wrong level? We move your child for free.' },
    ],
    help: 'Prefer to talk? Call {phone}',
  },
  catalogSearch: {
    label: 'Search groups',
    placeholder: 'Try “Tawjihi”, “Hala” or “coding”',
  },
  portal: {
    kicker: 'Parent portal',
    title: 'Your children’s progress, in one place.',
    intro: 'Every group you enrol in shows up here: sessions so far, attendance and the next lessons on the timetable.',
    emptyTitle: 'No enrolments yet',
    emptyBody: 'Enrol a child or book a free trial lesson and their progress will appear here.',
    emptyCta: 'Enrol now',
    trial: 'Free trial',
    full: 'Full term',
    group: 'Group',
    teacher: 'Teacher',
    progress: 'Sessions completed',
    progressOf: '{done} of {total} sessions',
    attendance: 'Attendance',
    attendanceNone: 'Not yet',
    upcoming: 'Upcoming sessions',
    upcomingNone: 'No upcoming sessions.',
    ref: 'Reference',
    remove: 'Remove',
    removeConfirm: 'Remove this enrolment from this device? This does not cancel it with the academy.',
    removed: 'Enrolment removed from your portal.',
    note: 'Progress and attendance are estimates for this demo, based on the enrolment date.',
  },
  missing: {
    kicker: 'Error 404',
    title: 'We couldn’t find that page.',
    body: 'The link may be old or the page may have moved. Head back home or browse our groups.',
    home: 'Back to home',
    courses: 'Browse courses',
  },
  footer: {
    portal: 'Parent portal',
    tagline: 'A small learning centre with a big lamp on. Tawjihi, IGCSE, SAT, kids English and coding in Tla’ Al-Ali.',
    hoursTitle: 'Opening hours',
    hours: [
      { d: 'Saturday', t: '10:00 – 21:30' },
      { d: 'Sunday – Thursday', t: '14:00 – 21:30' },
      { d: 'Friday', t: 'Closed' },
    ],
    visitTitle: 'Find us',
    address: ['Al-Kindi St. 14, 2nd floor', 'Tla’ Al-Ali, Amman'],
    phone: '\u2066+962\u00a06\u00a0553\u00a01408\u2069',
    mobile: '\u2066+962\u00a079\u00a0555\u00a00142\u2069',
    email: 'hello@manara.edu.jo',
    navTitle: 'Explore',
    socialTitle: 'Follow',
    socials: ['Instagram', 'Facebook', 'YouTube'],
    rights: '© 2026 Manara Academy. Licensed by the Ministry of Education.',
    top: 'Back to top',
    noop: 'Social links are placeholders in this demo.',
  },
  live: {
    filtered: '{n} groups shown',
    feeTotal: 'Total due: {total} JOD',
  },
};

const ar: typeof en = {
  brand: { name: 'منارة', sub: 'أكاديمية' },
  nav: {
    items: [
      { id: 'home', label: 'الرئيسية' },
      { id: 'courses', label: 'الدورات' },
      { id: 'quiz', label: 'اختبار المستوى' },
      { id: 'teachers', label: 'المعلمون' },
      { id: 'enrol', label: 'التسجيل' },
    ],
    cta: 'حصة تجريبية مجانية',
    menu: 'القائمة',
    skip: 'انتقل إلى المحتوى',
    primary: 'الرئيسية',
    homeLabel: 'أكاديمية منارة — الصفحة الرئيسية',
    quizSaved: 'تم حفظ نتيجة الاختبار',
  },
  days: {
    short: ['السبت', 'الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس'],
    long: ['السبت', 'الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس'],
  },
  stages: {
    kids: { name: 'الأطفال', grades: 'الصفوف 1–6', blurb: 'قراءة وصوتيات وأولى خطوات البرمجة، في مجموعات صغيرة ممتعة لا تتجاوز 10 طلاب.' },
    middle: { name: 'المرحلة الإعدادية', grades: 'الصفوف 7–9', blurb: 'نسدّ الفجوات في الرياضيات والعلوم والإنجليزي قبل أن تأتي السنوات الصعبة.' },
    tawjihi: { name: 'التوجيهي', grades: 'الصفّان 11–12', blurb: 'رياضيات وفيزياء وكيمياء وإنجليزي للفرع العلمي، مع امتحانات سنوات سابقة كل أسبوع.' },
    intl: { name: 'البرامج الدولية', grades: 'IGCSE · SAT', blurb: 'رياضيات وإنجليزي IGCSE من كامبريدج، ورياضيات SAT للتقديم للجامعات.' },
  },
  subjects: { math: 'الرياضيات', physics: 'الفيزياء', chemistry: 'الكيمياء', english: 'الإنجليزي', science: 'العلوم', coding: 'البرمجة' },
  modes: { centre: 'في المركز', online: 'أونلاين' },
  levels: {
    foundation: { name: 'تأسيسي', group: 'المجموعة A · تأسيسي', note: 'نبني الأساسيات أولاً، ثم نرفع السرعة تدريجياً.' },
    core: { name: 'أساسي', group: 'المجموعة B · أساسي', note: 'أساس متين — هذه المجموعة تسير مع المنهاج بالسرعة الكاملة.' },
    advanced: { name: 'متقدّم', group: 'المجموعة C · متقدّم', note: 'بداية قوية — هذه المجموعة تضيف مسائل أصعب واستراتيجيات للامتحان.' },
  },
  currency: 'د.أ',
  perMonth: '/ شهرياً',
  min: 'دقيقة',
  home: {
    kicker: 'مركز تدريس وتعليم · تلاع العلي، عمّان',
    title: ['الصفّ المناسب،', 'من أول مرة.'],
    titleMark: 'من أول مرة.',
    sub: 'لا مزيد من التخمين على الهاتف. اختبار مستوى مدته 3 دقائق يخبرك بمستوى ابنك أو ابنتك، والمجموعة المناسبة، ومن يدرّسها، وكم تكلّف بالضبط — ثم تسجّل أونلاين في دقيقتين.',
    ctaPrimary: 'ابدأ اختبار المستوى',
    ctaSecondary: 'تصفّح الدورات',
    note: 'الفصل الشتوي يبدأ 9 كانون الثاني',
    noteSmall: 'مجموعات من 10–14 · المقاعد محدّثة مباشرة',
    heroLabel: 'رسم في دفتر: ضوء منارة يُنير معادلات وأسهماً',
    trust: ['توجيهي', 'IGCSE', 'SAT', 'إنجليزي للأطفال', 'برمجة'],
    howKicker: 'كيف تعمل',
    howTitle: 'من «أي مستوى؟» إلى التسجيل — في جلسة واحدة.',
    how: [
      { t: 'خذ الاختبار', b: 'اختر المادة والصف، وأجب عن 7 أسئلة قصيرة مع تصحيح فوري.' },
      { t: 'اعرف مجموعتك', b: 'نطابق النتيجة مع مستوى ومعلّم وجدول فيه مقاعد شاغرة.' },
      { t: 'سجّل أونلاين', b: 'البيانات وخطة الدفع وخصم الإخوة — ترى المجموع قبل الإرسال.' },
    ],
    howCta: 'ابدأ الاختبار',
    stagesKicker: 'من ندرّس',
    stagesTitle: 'أربع مراحل، سلّم واحد.',
    stagesLink: 'عرض الدورات',
    resultsKicker: 'النتائج',
    resultsTitle: 'مجموعات صغيرة. علامات حقيقية.',
    stats: [
      { n: 92, suffix: '%', l: 'من طلاب التوجيهي لدينا رفعوا علامة الرياضيات العام الماضي' },
      { n: 1400, suffix: '+', l: 'طالب وطالبة درسوا معنا في تلاع العلي منذ 2015' },
      { n: 14, suffix: '', l: 'طالباً كحدّ أقصى في المجموعة — ومجموعات الأطفال 10' },
      { n: 4.9, suffix: '/5', l: 'متوسط تقييم 380 وليّ أمر' },
    ],
    testimonials: [
      { q: 'توقفنا عن التخمين. الاختبار وضع يوسف في مجموعة الفيزياء الأساسية، وارتفعت علامته الشهرية من 61 إلى 88.', who: 'ريم ع.', role: 'والدة طالب توجيهي' },
      { q: 'أستاذ يزن يشرح التكامل كأنه قصة. أنهيت التوجيهي بمعدل 97.4 ودخلت الهندسة في الجامعة الأردنية.', who: 'لين ك.', role: 'توجيهي 2025، الفرع العلمي' },
      { q: 'ابنتاي في مجموعة «مغامرو الإنجليزي». خصم الإخوة والتسجيل أونلاين سهّلا علينا كل شيء.', who: 'محمد س.', role: 'أب لطفلتين' },
    ],
    teachersKicker: 'الفريق',
    teachersTitle: 'معلّمون سيحبّهم أولادك فعلاً.',
    teachersLink: 'تعرّف على جميع المعلمين',
    trialKicker: 'لم تقرّر بعد؟',
    trialTitle: 'احضر حصة مجانية أولاً.',
    trialBody: 'اختر أي مجموعة فيها مقاعد شاغرة. يحضر ابنك أو ابنتك حصة حقيقية، ويرسل لك المعلّم ملاحظة قصيرة بعدها، والقرار لك — بلا دفع ولا ضغط.',
    trialCta: 'احجز حصة تجريبية مجانية',
    trialAlt: 'أو خذ الاختبار أولاً',
    faqKicker: 'أسئلة الأهالي',
    faqTitle: 'أكثر ما يسألنا عنه الأهالي.',
    faq: [
      { q: 'كيف تحدّدون المجموعة المناسبة لابني؟', a: 'اختبار المستوى أونلاين يعطي مستوى مبدئياً (تأسيسي أو أساسي أو متقدّم). وفي الحصة الأولى يؤكّده المعلّم — وإن لم تكن المجموعة مناسبة ننقله خلال أول أسبوعين دون أي تكلفة.' },
      { q: 'كم عدد الطلاب في المجموعة؟', a: 'مجموعات التوجيهي والإعدادي حدّها 14 طالباً (وأونلاين 20–24). ومجموعات الأطفال حدّها 10. عدد المقاعد على كل بطاقة دورة محدّث مباشرة.' },
      { q: 'كم الرسوم، وهل يوجد خصومات؟', a: 'الرسوم الشهرية بين 35 و75 ديناراً حسب الدورة. الإخوة يحصلون على خصم 10%، ودفع فصل كامل (4 أشهر) مقدّماً يوفّر 8% إضافية، ورسوم التسجيل (10 دنانير) تُلغى عند أخذ اختبار المستوى.' },
      { q: 'هل يمكن التبديل بين الحضور في المركز والأونلاين؟', a: 'نعم. معظم المواد متوفرة بالطريقتين، ويمكن التبديل في بداية أي شهر إذا توفّرت مقاعد في المجموعة الأخرى.' },
      { q: 'ماذا لو غاب ابني عن حصة؟', a: 'كل حصة في المركز مسجّلة بكاميرا اللوح. يصله التسجيل وورقة العمل في نفس المساء، مع 15 دقيقة تعويض قبل الحصة التالية.' },
      { q: 'كيف أتابع مستوى ابني؟', a: 'امتحان شهري قصير في كل دورة، وتقرير على واتساب لوليّ الأمر فيه العلامة والحضور وشيء واحد للتدرّب عليه في البيت.' },
    ],
    visitKicker: 'زورونا',
    visitTitle: 'دقيقتان من دوّار البنك العربي.',
    visitBody: 'موقف سيارات مجاني خلف المبنى، ومكان توقف سريع عند المدخل لإنزال الصغار.',
    mapLabel: 'خريطة تلاع العلي تُظهر أكاديمية منارة قرب الدوار',
    mapPin: 'منارة',
    mapStreet: 'شارع الكندي',
    mapMain: 'شارع وصفي التل',
    mapPark: 'حديقة',
    directions: 'الاتجاهات',
    whatsapp: 'راسلنا على واتساب',
  },
  courses: {
    kicker: 'دليل الدورات',
    title: 'اختر مجموعة تناسبك — مستوى ووقتاً وميزانية.',
    intro: 'كل مجموعة تعرض معلّمها وأيامها وأوقاتها ورسومها الشهرية وعدد المقاعد المتبقية. فلتر، ثم سجّل أو احجز حصة تجريبية مجانية.',
    filterStage: 'المرحلة',
    filterSubject: 'المادة',
    filterMode: 'طريقة الدراسة',
    all: 'الكل',
    viewLabel: 'طريقة العرض',
    viewCards: 'بطاقات',
    viewWeek: 'الجدول الأسبوعي',
    count: 'عدد المجموعات: {n}',
    countOne: 'مجموعة واحدة',
    none: 'لا توجد مجموعة تطابق هذه الفلاتر.',
    clear: 'مسح الفلاتر',
    seats: 'المقاعد المتبقية: {n} من {cap}',
    lastSeat: 'آخر مقعد!',
    almost: 'شبه ممتلئة',
    full: 'المجموعة ممتلئة — قائمة الانتظار مفتوحة',
    with: 'مع',
    perMonth: '/ شهرياً',
    enrol: 'سجّل',
    waitlist: 'انضم لقائمة الانتظار',
    trial: 'حصة مجانية',
    details: 'التفاصيل',
    teacherLabel: 'المعلّم',
    scheduleLabel: 'المواعيد',
    feeLabel: 'الرسوم الشهرية',
    quizBanner: 'نتيجة اختبار المستوى: {group} في {course}.',
    quizBannerCta: 'سجّل فيها',
    notSure: 'لست متأكداً من المستوى؟',
    notSureBody: 'سبعة أسئلة في ثلاث دقائق — ونوجّهك إلى المجموعة الصحيحة.',
    notSureCta: 'خذ الاختبار',
    weekNote: 'الجمعة عطلة. اضغط على يوم لعرض مجموعاته.',
    weekEmpty: 'لا توجد مجموعات في هذا اليوم مع الفلاتر الحالية.',
    dayLabel: 'اليوم',
    waitTitle: 'أنت على قائمة الانتظار',
    waitBody: 'هذه المجموعة ممتلئة. سنراسلك على واتساب فور توفّر مقعد — عادةً خلال أسبوع في بداية الفصل.',
    waitPreview: 'طلب قائمة انتظار',
  },
  courseText: {
    'tw-math': { name: 'رياضيات التوجيهي — الفرع العلمي', grade: 'الصف 12', desc: 'التفاضل والتكامل والاحتمالات، مع امتحان سنوات سابقة كامل كل أسبوعين.' },
    'tw-math-on': { name: 'رياضيات التوجيهي — مسائي أونلاين', grade: 'الصف 12', desc: 'نفس المنهاج مباشرةً عبر زوم، للطلاب المشغولين أو المسافرين. التسجيلات متاحة.' },
    'tw-phys': { name: 'فيزياء التوجيهي', grade: 'الصف 12', desc: 'الميكانيكا والكهرباء والفيزياء الحديثة، مبنية على نمط أسئلة الوزارة.' },
    'phys-clinic': { name: 'عيادة مسائل الفيزياء', grade: 'الصفّان 11–12 · IGCSE', desc: 'أحضر أصعب أسئلتك. ساعة مباشرة أونلاين، تُحلّ خطوة بخطوة على اللوح.' },
    'tw-chem': { name: 'كيمياء التوجيهي', grade: 'الصف 12', desc: 'العضوية والاتزان والكهركيمياء، مع امتحانات قصيرة أسبوعية وتجارب توضيحية.' },
    'tw-eng': { name: 'إنجليزي التوجيهي', grade: 'الصف 12', desc: 'القواعد والقراءة وورقة الكتابة — إجابات نموذجية وتدريب بوقت محدد.' },
    'mid-math': { name: 'تأسيس الرياضيات', grade: 'الصفوف 7–9', desc: 'من الكسور إلى الجبر، بشكل صحيح. نسدّ الفجوات التي تؤلم لاحقاً في التوجيهي.' },
    'mid-sci': { name: 'مختبر العلوم', grade: 'الصفوف 7–9', desc: 'فيزياء وكيمياء وأحياء من خلال تجارب عملية وملخصات واضحة.' },
    'mid-eng': { name: 'مهارات الإنجليزي', grade: 'الصفوف 7–9', desc: 'قواعد ومفردات ومحادثة بثقة في مجموعات أونلاين صغيرة.' },
    'kids-eng-1': { name: 'مستكشفو الإنجليزي', grade: 'الصفوف 1–3', desc: 'صوتيات وأغانٍ وأول كتب القراءة. كلام كثير وتمارين مملّة أقل.' },
    'kids-eng-2': { name: 'مغامرو الإنجليزي', grade: 'الصفوف 4–6', desc: 'نوادي قراءة وكتابة قصيرة وألعاب تهجئة تبني طلاقة حقيقية.' },
    'kids-code': { name: 'المبرمج الصغير — Scratch', grade: 'الأعمار 8–11', desc: 'يبني الأطفال ألعابهم ورسومهم المتحركة — منطق ورياضيات بثوب المرح.' },
    'teen-code': { name: 'بايثون لليافعين', grade: 'الأعمار 12–15', desc: 'برمجة حقيقية: متغيّرات وحلقات ومشاريع صغيرة تعمل على حاسوبهم.' },
    'igcse-math': { name: 'رياضيات IGCSE — المستوى الموسّع', grade: 'Year 10–11', desc: 'منهاج كامبريدج 0580 الموسّع مع امتحانات وحدات وأوراق سابقة.' },
    'sat-math': { name: 'رياضيات SAT المكثّف', grade: 'الصفوف 10–12', desc: 'صيغة SAT الرقمية، واستراتيجيات Desmos، وأربعة امتحانات تجريبية كاملة.' },
    'igcse-eng': { name: 'إنجليزي IGCSE كلغة ثانية', grade: 'Year 10–11', desc: 'منهاج كامبريدج 0510 — قراءة وكتابة واستماع وامتحان المحادثة.' },
  },
  quiz: {
    kicker: 'اختبار المستوى',
    title: 'أي مستوى يناسب ابني؟ لنعرف معاً.',
    intro: 'سبعة أسئلة قصيرة، وتصحيح فوري، ومجموعة مقترحة في النهاية. يستغرق نحو ثلاث دقائق — جرّبوه معاً.',
    stepSetup: 'الإعداد',
    subjectLabel: 'المادة',
    gradeLabel: 'الصف',
    bands: { g46: 'الصفوف 4–6', g79: 'الصفوف 7–9', taw: 'الصفوف 10–12 · توجيهي', intl: 'IGCSE / SAT' },
    nameLabel: 'الاسم الأول للطالب (اختياري)',
    namePh: 'مثال: يوسف',
    start: 'ابدأ الاختبار',
    perks: ['7 أسئلة', '≈ 3 دقائق', 'تصحيح فوري', 'بدون تسجيل'],
    progress: 'السؤال {n} من {total}',
    progressLabel: 'تقدّم الاختبار',
    choose: 'اختر إجابة',
    keysHint: 'نصيحة: اضغط 1 أو 2 أو 3 للإجابة، وEnter للسؤال التالي.',
    correct: 'إجابة صحيحة!',
    wrong: 'ليس تماماً.',
    answerWas: 'الإجابة الصحيحة: {a}.',
    next: 'السؤال التالي',
    finish: 'اعرض النتيجة',
    quit: 'ابدأ من جديد',
    score: 'النتيجة',
    resultKicker: 'المستوى المقترح',
    resultTitle: '{name}، ننصح بـ{group}.',
    resultTitleNoName: 'ننصح بـ{group}.',
    scoreLine: 'الإجابات الصحيحة: {n} من {total}',
    recommended: 'المجموعة المقترحة',
    alsoConsider: 'تستحق نظرة أيضاً',
    enrolCta: 'سجّل في هذه المجموعة',
    trialCta: 'احجز حصة تجريبية مجانية',
    retake: 'أعد الاختبار',
    otherSubject: 'جرّب مادة أخرى',
    savedNote: 'محفوظة على هذا الجهاز — سيُعبّأ نموذج التسجيل تلقائياً، وتُلغى رسوم التسجيل (10 دنانير).',
    reviewTitle: 'إجاباتك',
    reviewYou: 'إجابتك',
    reviewRight: 'الصحيح',
    sideTitle: 'لماذا اختبار؟',
    sideBody: 'كان الأهالي يتصلون ليسألوا «أي مستوى؟»، وكانت المجموعات تمتلئ أكثر من اللازم أو تبقى ناقصة. الآن يبدأ كل طالب في مجموعة تناسبه — ويؤكّد المعلّم ذلك في الحصة الأولى.',
    sidePoints: ['الأسئلة مبنية على المنهاج الأردني ومناهج كامبريدج', 'المعلّمون يراجعون النتائج الحدّية', 'نقل مجاني بين المجموعات خلال أول أسبوعين'],
  },
  teachers: {
    kicker: 'المعلّمون',
    title: 'سبعة معلّمين. وصفر حصص مملّة.',
    intro: 'كل معلّم في منارة درّس مادته لسنوات، ويكتب أوراق عمله بنفسه، ويردّ على الأهالي على واتساب في نفس اليوم.',
    filterAll: 'كل المواد',
    years: 'سنوات التدريس: {n}',
    yearsLabel: 'الخبرة',
    qualsLabel: 'المؤهلات',
    teaches: 'يدرّس',
    seeCourses: 'عرض مجموعاته',
    portrait: 'رسم توضيحي لـ{name}',
    list: {
      yazan: { name: 'يزن المصري', role: 'رياضيات · توجيهي وIGCSE وSAT', years: 14, quals: 'ماجستير رياضيات تطبيقية، الجامعة الأردنية', quote: 'إذا استطعت شرحها على منديل، فقد فهمتها.', bio: 'حضّر يزن أكثر من 900 طالب توجيهي. حصصه مشهورة بالملاحظات الملوّنة و«ملخص الصفحة الواحدة» قبل كل امتحان.' },
      hala: { name: 'هالة القضاة', role: 'فيزياء · توجيهي والعيادة', years: 11, quals: 'بكالوريوس فيزياء، جامعة العلوم والتكنولوجيا · دبلوم تربية', quote: 'الفيزياء مجرد فضول… بوحدات قياس.', bio: 'تحوّل هالة كل قانون إلى تجربة يمكن عملها في البيت. وتدير عيادة المسائل أونلاين حيث لا يوجد سؤال صغير.' },
      basel: { name: 'باسل عودة', role: 'كيمياء · توجيهي', years: 9, quals: 'ماجستير كيمياء، جامعة اليرموك', quote: 'احفظ أقل وافهم أكثر — والتفاعلات ستتبعك.', bio: 'بنى باسل نظام الامتحانات القصيرة الأسبوعية في منارة. طلابه يعرفون بالضبط أي وحدة يراجعون قبل امتحان الوزارة.' },
      dima: { name: 'ديما خليل', role: 'إنجليزي · توجيهي وIGCSE وإعدادي', years: 12, quals: 'ماجستير TESOL · شهادة CELTA', quote: 'الثقة أولاً. القواعد تثبت أكثر عندما لا تخاف من الكلام.', bio: 'تدرّس ديما في ثلاث مراحل وتقود برنامج الكتابة. إجاباتها النموذجية تنتشر في مجموعات التوجيهي في كل عمّان.' },
      lina: { name: 'لينا الطراونة', role: 'رياضيات وعلوم · الصفوف 7–9', years: 8, quals: 'بكالوريوس تعليم الرياضيات، جامعة مؤتة', quote: 'كل «أنا ضعيف بالرياضيات» هي فجوة لم يسدّها أحد بعد.', bio: 'تتخصص لينا في السنوات الإعدادية، حين تكبر الفجوات بصمت. الأهالي يحبّون ملاحظاتها الأسبوعية القصيرة عمّا يُتدرّب عليه في البيت.' },
      nour: { name: 'نور أبو زيد', role: 'إنجليزي للأطفال · الصفوف 1–6', years: 7, quals: 'بكالوريوس أدب إنجليزي · معتمدة في Jolly Phonics', quote: 'الأطفال يتعلّمون حين ينسون أنهم يتعلّمون.', bio: 'صفّ نور كله أغانٍ وبطاقات قصص وزوايا قراءة. مستكشفوها يقرؤون أول كتبهم مع نهاية الفصل.' },
      kareem: { name: 'كريم الشامي', role: 'برمجة · Scratch وبايثون', years: 6, quals: 'بكالوريوس علم الحاسوب، جامعة الأميرة سمية', quote: 'اكسرها، أصلحها، أطلقها — هكذا يفكّر المبرمجون.', bio: 'ترك كريم وظيفته في البرمجيات ليدرّس. كل فصل ينتهي بـ«يوم العرض» حيث يقدّم الأطفال ألعابهم لأهاليهم.' },
    },
    meetTitle: 'تريد مقابلة المعلّم أولاً؟',
    meetBody: 'احجز حصة تجريبية مجانية — يمكنك البقاء في آخر عشر دقائق والتحدث مع المعلّم مباشرة.',
    meetCta: 'احجز حصة مجانية',
  },
  enrol: {
    kicker: 'التسجيل',
    title: 'سجّل في دقيقتين.',
    intro: 'نحجز المقعد لمدة 48 ساعة حتى نؤكّد معك على واتساب. الدفع في الاستقبال أو عبر CliQ أو بالبطاقة في الحصة الأولى.',
    typeLabel: 'ماذا تريد أن تفعل؟',
    types: { full: 'سجّل الآن', trial: 'حصة تجريبية مجانية أولاً' },
    studentTitle: 'الطالب',
    studentName: 'اسم الطالب الكامل',
    studentNamePh: 'مثال: يوسف أحمد',
    grade: 'الصف',
    gradePh: 'اختر…',
    grades: ['الصف الأول', 'الصف الثاني', 'الصف الثالث', 'الصف الرابع', 'الصف الخامس', 'الصف السادس', 'الصف السابع', 'الصف الثامن', 'الصف التاسع', 'الصف العاشر', 'الصف الحادي عشر', 'الصف الثاني عشر (توجيهي)', 'IGCSE Year 10', 'IGCSE Year 11'],
    school: 'المدرسة (اختياري)',
    schoolPh: 'مثال: المدرسة الأهلية',
    parentTitle: 'وليّ الأمر',
    parentName: 'اسم وليّ الأمر',
    parentNamePh: 'مثال: ريم أحمد',
    relation: 'صلة القرابة',
    relations: { mother: 'الأم', father: 'الأب', guardian: 'وصيّ' },
    phone: 'رقم الموبايل (واتساب)',
    phonePh: '07X XXX XXXX',
    phoneHint: 'رقم أردني — نؤكّد المقعد على واتساب.',
    courseTitle: 'الدورة والدفع',
    course: 'الدورة / المجموعة',
    coursePh: 'اختر مجموعة…',
    fromQuiz: 'معبّأ من اختبار المستوى · {group}',
    trialDay: 'موعد الحصة التجريبية',
    trialDayPh: 'اختر حصة…',
    sibling: 'لديّ ابن أو ابنة آخر مسجّل في منارة',
    siblingNote: '−{pct}% على كل شهر',
    plan: 'خطة الدفع',
    plans: {
      monthly: { t: 'شهرياً', d: 'الدفع في بداية كل شهر' },
      term: { t: 'فصل كامل', d: '4 أشهر مقدّماً · وفّر {pct}%' },
    },
    notes: 'هل من شيء يجب أن يعرفه المعلّم؟ (اختياري)',
    notesPh: 'مثال: يحتاج مساعدة إضافية في الكسور، يلبس نظارة — يجلس في الأمام',
    agree: 'أوافق على سياسة الحضور وحصص التعويض في منارة.',
    submit: 'أرسل التسجيل',
    submitTrial: 'احجز الحصة المجانية',
    summaryTitle: 'ملخّص الرسوم',
    summaryEmpty: 'اختر دورة لعرض الرسوم.',
    lines: {
      monthly: 'الرسوم الشهرية',
      months: '× {n} أشهر',
      subtotal: 'المجموع الفرعي',
      sibling: 'خصم الإخوة ({pct}%)',
      term: 'خصم الفصل ({pct}%)',
      registration: 'رسوم التسجيل (مرة واحدة)',
      waived: 'ملغاة — تم أخذ الاختبار',
      total: 'المستحق في الحصة الأولى',
      after: 'ثم {amount} د.أ كل شهر',
      trial: 'حصة تجريبية مجانية',
      trialTotal: 'المستحق اليوم',
      trialNote: 'تدفع فقط إذا قرّرت الاستمرار.',
    },
    seatsNote: 'المقاعد المتبقية في هذه المجموعة: {n}',
    fullNote: 'هذه المجموعة ممتلئة — سنضيفك لقائمة الانتظار ونحجز لك أول مقعد يتوفّر.',
    errors: {
      studentName: 'يرجى إدخال اسم الطالب الكامل.',
      grade: 'يرجى اختيار الصف.',
      parentName: 'يرجى إدخال اسم وليّ الأمر.',
      phone: 'أدخل رقم موبايل أردنياً، مثل \u2066079\u00a0123\u00a04567\u2069.',
      course: 'يرجى اختيار دورة.',
      trialDay: 'يرجى اختيار موعد الحصة التجريبية.',
      agree: 'يرجى الموافقة على السياسة للمتابعة.',
      summary: 'بعض البيانات ناقصة — راجع الحقول المحدّدة.',
    },
    noticeTitle: 'تم استلام التسجيل',
    noticeBody: 'في الموقع الحقيقي يصل هذا إلى استقبال منارة، ويصل لوليّ الأمر تأكيد على واتساب خلال ساعة.',
    noticeTrialTitle: 'تم حجز الحصة التجريبية',
    noticeTrialBody: 'في الموقع الحقيقي يُبلَّغ المعلّم، ويصل لوليّ الأمر تذكير على واتساب في المساء السابق.',
    preview: {
      title: 'أكاديمية منارة — تسجيل',
      trialTitle: 'أكاديمية منارة — حصة تجريبية مجانية',
      ref: 'الرقم المرجعي',
      student: 'الطالب',
      grade: 'الصف',
      school: 'المدرسة',
      parent: 'وليّ الأمر',
      phone: 'الموبايل',
      course: 'المجموعة',
      teacher: 'المعلّم',
      schedule: 'المواعيد',
      level: 'المستوى',
      plan: 'خطة الدفع',
      trialDay: 'موعد الحصة',
      total: 'المستحق في الحصة الأولى',
      after: 'شهرياً بعد ذلك',
      notes: 'ملاحظات',
      waitlist: 'الحالة: قائمة انتظار (المجموعة ممتلئة)',
      bring: 'أحضر معك: دفتر، آلة حاسبة، مقلمة.',
    },
    asideTitle: 'ماذا يحدث بعد ذلك',
    aside: [
      { t: 'تأكيد على واتساب', b: 'خلال ساعة، ضمن أوقات الدوام.' },
      { t: 'الحصة الأولى', b: 'احضر قبل 10 دقائق للتعرّف على المعلّم.' },
      { t: 'مراجعة بعد أسبوعين', b: 'المستوى غير مناسب؟ ننقل ابنك مجاناً.' },
    ],
    help: 'تفضّل الحديث؟ اتصل على {phone}',
  },
  catalogSearch: {
    label: 'ابحث عن مجموعة',
    placeholder: 'جرّب «توجيهي» أو «هالة» أو «برمجة»',
  },
  portal: {
    kicker: 'بوابة الأهالي',
    title: 'تقدّم أبنائكم، في مكان واحد.',
    intro: 'كل مجموعة تسجّلون فيها تظهر هنا: الحصص المنجزة والحضور والحصص القادمة في الجدول.',
    emptyTitle: 'لا توجد تسجيلات بعد',
    emptyBody: 'سجّلوا طالباً أو احجزوا حصة تجريبية مجانية، وسيظهر تقدّمه هنا.',
    emptyCta: 'سجّل الآن',
    trial: 'حصة تجريبية',
    full: 'فصل كامل',
    group: 'المجموعة',
    teacher: 'المعلّم',
    progress: 'الحصص المنجزة',
    progressOf: '{done} من {total} حصة',
    attendance: 'الحضور',
    attendanceNone: 'ليس بعد',
    upcoming: 'الحصص القادمة',
    upcomingNone: 'لا توجد حصص قادمة.',
    ref: 'رقم المرجع',
    remove: 'حذف',
    removeConfirm: 'هل تريدون حذف هذا التسجيل من هذا الجهاز؟ لن يُلغى التسجيل لدى الأكاديمية.',
    removed: 'تم حذف التسجيل من البوابة.',
    note: 'نسب التقدّم والحضور تقديرية في هذا العرض، وتُحسب من تاريخ التسجيل.',
  },
  missing: {
    kicker: 'خطأ 404',
    title: 'لم نجد هذه الصفحة.',
    body: 'ربما الرابط قديم أو نُقلت الصفحة. عُد إلى الرئيسية أو تصفّح مجموعاتنا.',
    home: 'العودة للرئيسية',
    courses: 'تصفّح الدورات',
  },
  footer: {
    portal: 'بوابة الأهالي',
    tagline: 'مركز تعليمي صغير بضوء كبير. توجيهي وIGCSE وSAT وإنجليزي للأطفال وبرمجة في تلاع العلي.',
    hoursTitle: 'أوقات الدوام',
    hours: [
      { d: 'السبت', t: '10:00 – 21:30' },
      { d: 'الأحد – الخميس', t: '14:00 – 21:30' },
      { d: 'الجمعة', t: 'مغلق' },
    ],
    visitTitle: 'موقعنا',
    address: ['شارع الكندي 14، الطابق الثاني', 'تلاع العلي، عمّان'],
    phone: '\u2066+962\u00a06\u00a0553\u00a01408\u2069',
    mobile: '\u2066+962\u00a079\u00a0555\u00a00142\u2069',
    email: 'hello@manara.edu.jo',
    navTitle: 'استكشف',
    socialTitle: 'تابعنا',
    socials: ['إنستغرام', 'فيسبوك', 'يوتيوب'],
    rights: '© 2026 أكاديمية منارة. مرخّصة من وزارة التربية والتعليم.',
    top: 'إلى الأعلى',
    noop: 'روابط التواصل للعرض فقط في هذا النموذج.',
  },
  live: {
    filtered: 'المجموعات المعروضة: {n}',
    feeTotal: 'المجموع المستحق: {total} د.أ',
  },
};

export const content = { en, ar };
export type Copy = typeof en;
