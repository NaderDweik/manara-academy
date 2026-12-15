export interface FormulaText {
  id: string;
  subject: 'math' | 'physics' | 'chemistry';
  name: string;
  formula: string;
  note: string;
}

const en = {
  kicker: 'Formula sheets',
  title: 'The formulas you need most, searchable and ready to print',
  lead: 'Maths, physics and chemistry formulas in one place. Search by name, symbol or word, then print a clean sheet to revise from.',
  searchLabel: 'Search formulas',
  searchHint: 'Try “ohm”, “V = I” or “moles”.',
  filterLabel: 'Subject',
  all: 'All',
  subjects: { math: 'Maths', physics: 'Physics', chemistry: 'Chemistry' },
  count: 'Showing {n} of {total} formulas',
  none: 'No formula matches. Try a shorter word, or choose All.',
  print: 'Print this sheet',
  footnote: 'Check your syllabus for the notation your teacher uses. Units are SI unless a note says otherwise.',
  footLink: 'Formula sheets',
  link: 'Open the formula sheets',
  items: [
    { id: 'quad', subject: 'math', name: 'Quadratic formula', formula: 'x = (−b ± √(b² − 4ac)) ÷ (2a)', note: 'Solves ax² + bx + c = 0 when a ≠ 0.' },
    { id: 'diffsq', subject: 'math', name: 'Difference of two squares', formula: 'a² − b² = (a − b)(a + b)', note: 'Factorising a squared minus b squared.' },
    { id: 'pyth', subject: 'math', name: 'Pythagoras’ theorem', formula: 'a² + b² = c²', note: 'In a right-angled triangle, c is the hypotenuse.' },
    { id: 'slope', subject: 'math', name: 'Gradient of a line', formula: 'm = (y₂ − y₁) ÷ (x₂ − x₁)', note: 'The slope through two points on the line.' },
    { id: 'circle', subject: 'math', name: 'Area and circumference of a circle', formula: 'A = πr²,   C = 2πr', note: 'r is the radius. π is about 3.14.' },
    { id: 'deriv', subject: 'math', name: 'Power rule for derivatives', formula: 'd/dx (xⁿ) = n·xⁿ⁻¹', note: 'Differentiating a power of x.' },
    { id: 'newton2', subject: 'physics', name: 'Newton’s second law', formula: 'F = m × a', note: 'Force in newtons, mass in kilograms, acceleration in m/s².' },
    { id: 'uniform', subject: 'physics', name: 'Final speed with constant acceleration', formula: 'v = u + a·t', note: 'u is the starting speed and t the time.' },
    { id: 'displacement', subject: 'physics', name: 'Displacement with constant acceleration', formula: 's = u·t + ½·a·t²', note: 'Distance covered in time t, starting at speed u.' },
    { id: 'ohm', subject: 'physics', name: 'Ohm’s law', formula: 'V = I × R', note: 'Volts for voltage, amperes for current, ohms for resistance.' },
    { id: 'power', subject: 'physics', name: 'Power', formula: 'P = W ÷ t', note: 'Power in watts when work W is in joules and time t in seconds.' },
    { id: 'kinetic', subject: 'physics', name: 'Kinetic energy', formula: 'Eₖ = ½ m v²', note: 'Energy in joules, mass in kilograms, speed in m/s.' },
    { id: 'moles', subject: 'chemistry', name: 'Amount of substance', formula: 'n = m ÷ M', note: 'Mass in grams, molar mass in g/mol, n in moles.' },
    { id: 'conc', subject: 'chemistry', name: 'Concentration', formula: 'c = n ÷ V', note: 'Gives mol/L when the volume V is in litres.' },
    { id: 'gas', subject: 'chemistry', name: 'Ideal gas law', formula: 'P·V = n·R·T', note: 'P in pascals, V in m³, T in kelvin, R = 8.314 J·mol⁻¹·K⁻¹.' },
    { id: 'ph', subject: 'chemistry', name: 'pH', formula: 'pH = −log₁₀[H⁺]', note: 'Neutral water at 25 °C has a pH of 7. [H⁺] is in mol/L.' },
    { id: 'yield', subject: 'chemistry', name: 'Percentage yield', formula: '% yield = (A ÷ T) × 100', note: 'A is the actual yield and T the theoretical yield, both in the same unit.' },
    { id: 'density', subject: 'chemistry', name: 'Density', formula: 'ρ = m ÷ V', note: 'Mass in grams and volume in cm³ give g/cm³.' },
  ] as FormulaText[],
};

const ar: typeof en = {
  kicker: 'أوراق القوانين',
  title: 'أهم القوانين التي تحتاجها، قابلة للبحث وجاهزة للطباعة',
  lead: 'قوانين الرياضيات والفيزياء والكيمياء في مكان واحد. ابحث بالاسم أو الرمز أو الكلمة، ثم اطبع ورقة نظيفة للمراجعة منها.',
  searchLabel: 'ابحث في القوانين',
  searchHint: 'جرّب «أوم» أو «V = I» أو «المولات».',
  filterLabel: 'المادة',
  all: 'الكل',
  subjects: { math: 'الرياضيات', physics: 'الفيزياء', chemistry: 'الكيمياء' },
  count: 'عرض {n} من أصل {total} قانوناً',
  none: 'لا يوجد قانون مطابق. جرّب كلمة أقصر، أو اختر «الكل».',
  print: 'اطبع هذه الورقة',
  footnote: 'راجع منهاجك للرموز التي يستخدمها معلمك. الوحدات دولية (SI) ما لم تذكر الملاحظة غير ذلك.',
  footLink: 'أوراق القوانين',
  link: 'افتح أوراق القوانين',
  items: [
    { id: 'quad', subject: 'math', name: 'القانون العام للمعادلة التربيعية', formula: 'x = (−b ± √(b² − 4ac)) ÷ (2a)', note: 'يحل المعادلة ax² + bx + c = 0 عندما يكون a ≠ 0.' },
    { id: 'diffsq', subject: 'math', name: 'فرق بين مربعين', formula: 'a² − b² = (a − b)(a + b)', note: 'تحليل الفرق بين مربع a ومربع b إلى عاملين.' },
    { id: 'pyth', subject: 'math', name: 'نظرية فيثاغورس', formula: 'a² + b² = c²', note: 'في المثلث القائم الزاوية، c هو الوتر.' },
    { id: 'slope', subject: 'math', name: 'ميل المستقيم', formula: 'm = (y₂ − y₁) ÷ (x₂ − x₁)', note: 'ميل المستقيم المار بنقطتين عليه.' },
    { id: 'circle', subject: 'math', name: 'مساحة الدائرة ومحيطها', formula: 'A = πr²,   C = 2πr', note: 'r نصف القطر، وπ تقريباً 3.14.' },
    { id: 'deriv', subject: 'math', name: 'قاعدة القوة في الاشتقاق', formula: 'd/dx (xⁿ) = n·xⁿ⁻¹', note: 'اشتقاق قوة للمتغير x.' },
    { id: 'newton2', subject: 'physics', name: 'قانون نيوتن الثاني', formula: 'F = m × a', note: 'القوة بالنيوتن، والكتلة بالكيلوغرام، والتسارع بالمتر لكل ثانية مربعة.' },
    { id: 'uniform', subject: 'physics', name: 'السرعة النهائية بتسارع ثابت', formula: 'v = u + a·t', note: 'u السرعة الابتدائية، وt الزمن.' },
    { id: 'displacement', subject: 'physics', name: 'الإزاحة بتسارع ثابت', formula: 's = u·t + ½·a·t²', note: 'المسافة المقطوعة خلال الزمن t، وبدء الحركة بالسرعة u.' },
    { id: 'ohm', subject: 'physics', name: 'قانون أوم', formula: 'V = I × R', note: 'الفولت للجهد، والأمبير للتيار، والأوم للمقاومة.' },
    { id: 'power', subject: 'physics', name: 'القدرة', formula: 'P = W ÷ t', note: 'القدرة بالواط إذا كان الشغل W بالجول والزمن t بالثانية.' },
    { id: 'kinetic', subject: 'physics', name: 'الطاقة الحركية', formula: 'Eₖ = ½ m v²', note: 'الطاقة بالجول، والكتلة بالكيلوغرام، والسرعة بالمتر لكل ثانية.' },
    { id: 'moles', subject: 'chemistry', name: 'عدد المولات', formula: 'n = m ÷ M', note: 'الكتلة بالغرام، والكتلة المولية بالغرام لكل مول، وn بالمول.' },
    { id: 'conc', subject: 'chemistry', name: 'التركيز المولاري', formula: 'c = n ÷ V', note: 'يعطي التركيز بالمول لكل لتر إذا كان الحجم V باللتر.' },
    { id: 'gas', subject: 'chemistry', name: 'قانون الغاز المثالي', formula: 'P·V = n·R·T', note: 'P بالباسكال، وV بالمتر المكعب، وT بالكلفن، وR = 8.314 J·mol⁻¹·K⁻¹.' },
    { id: 'ph', subject: 'chemistry', name: 'الرقم الهيدروجيني pH', formula: 'pH = −log₁₀[H⁺]', note: 'الماء النقي عند 25 °م له pH يساوي 7. و[H⁺] بالمول لكل لتر.' },
    { id: 'yield', subject: 'chemistry', name: 'النسبة المئوية للمردود', formula: '% yield = (A ÷ T) × 100', note: 'A الناتج الفعلي وT الناتج النظري، بالوحدة نفسها.' },
    { id: 'density', subject: 'chemistry', name: 'الكثافة', formula: 'ρ = m ÷ V', note: 'الكتلة بالغرام والحجم بالسنتيمتر المكعب تعطيان الكثافة بالغرام لكل سنتيمتر مكعب.' },
  ] as FormulaText[],
};

export const strings = { en, ar };
