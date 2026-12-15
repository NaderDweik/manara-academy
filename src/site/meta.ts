import type { DemoMeta } from '../types';

export const meta: DemoMeta = {
  slug: 'manara-academy',
  domain: 'manara.edu.jo',
  name: { en: 'Manara Academy', ar: 'أكاديمية منارة' },
  type: { en: 'Tutoring & learning centre', ar: 'مركز تدريس وتعليم' },
  tagline: {
    en: 'Tawjihi, IGCSE, SAT, kids English and coding in Tla’ Al-Ali — in the group that actually fits.',
    ar: 'توجيهي وIGCSE وSAT وإنجليزي للأطفال وبرمجة في تلاع العلي — في المجموعة المناسبة فعلاً.',
  },
  brief: {
    en: 'Parents kept calling to ask “which level is my child?”, which teacher, what schedule and how much. Registration was on paper, so groups ended up over- or under-filled.',
    ar: 'كان الأهالي يتصلون باستمرار ليسألوا «أي مستوى يناسب ابني؟» ومن المعلّم وما المواعيد وكم الرسوم. والتسجيل كان ورقياً، فكانت المجموعات تمتلئ أكثر من اللازم أو تبقى ناقصة.',
  },
  solution: {
    en: 'A bright, bilingual “smart notebook” site built around a placement quiz: seven questions with instant feedback recommend a level and a group with free seats, which flows straight into an online enrolment form with a live fee summary.',
    ar: 'موقع بلغتين بروح «الدفتر الذكي» مبني حول اختبار مستوى: سبعة أسئلة مع تصحيح فوري تقترح مستوى ومجموعة فيها مقاعد شاغرة، وتنتقل مباشرة إلى نموذج تسجيل أونلاين مع ملخّص رسوم حيّ.',
  },
  features: {
    en: [
      'Placement quiz with instant feedback and a recommended group',
      'Course catalog filtered by stage, subject and mode, with live seats',
      'Weekly timetable view',
      'Teacher profiles with illustrated portraits',
      'Enrolment form with sibling discount, payment plans and live fee summary',
      'Free trial lesson booking and parent FAQ',
      'Parent portal with saved enrolments, progress bars, attendance and upcoming sessions',
      'Catalog search, plus a friendly 404 page',
      'Study planner: exam date and subjects in, a spaced weekly plan out',
      'Flashcards for every subject, with starter decks and spaced review',
      'Average calculator with a what-do-I-need mode for upcoming exams',
      'Night study mode that follows the device and remembers your choice',
      'Focus timer with breaks, subject tags and a weekly minutes chart',
      'Searchable maths, physics and chemistry formula sheets, printable',
      'Timetable builder: pick groups, clashes flagged, calendar file for your phone',
      'Compare up to three groups side by side: fee, term price, hours and seats',
      'Question of the day from maths, physics and English, with streak and full working',
      'Mistake notebook: wrong quiz answers saved and practised again until right'
    ],
    ar: [
      'اختبار مستوى مع تصحيح فوري ومجموعة مقترحة',
      'دليل دورات بفلاتر المرحلة والمادة وطريقة الدراسة، مع المقاعد المتبقية',
      'عرض الجدول الأسبوعي',
      'ملفات المعلّمين برسوم توضيحية',
      'نموذج تسجيل مع خصم الإخوة وخطط الدفع وملخّص رسوم حيّ',
      'حجز حصة تجريبية مجانية وأسئلة الأهالي',
      'بوابة الأهالي مع التسجيلات المحفوظة وأشرطة التقدّم والحضور والحصص القادمة',
      'بحث في الدورات، وصفحة خطأ 404 واضحة',
      'مخطط مذاكرة: موعد الامتحان والمواد، وخطة أسبوعية متوازنة',
      'بطاقات تعليمية لكل مادة، مع مجموعات جاهزة ومراجعة متباعدة',
      'حاسبة معدل مع وضع «ماذا أحتاج» للامتحانات القادمة',
      'وضع دراسة ليلي يتبع جهازك ويحفظ اختيارك',
      'مؤقت تركيز مع استراحات ووسوم للمواد ومخطط دقائق الأسبوع',
      'أوراق قوانين قابلة للبحث في الرياضيات والفيزياء والكيمياء، وجاهزة للطباعة',
      'منشئ جدول: اختر المجموعات، وتظهر التعارضات، وملف تقويم لهاتفك',
      'قارن حتى ثلاث مجموعات: الرسوم وسعر الفصل والساعات والمقاعد',
      'سؤال اليوم من الرياضيات والفيزياء والإنجليزي، مع سلسلة أيام والحل الكامل',
      'دفتر الأخطاء: تُحفظ إجابات اختبار المستوى الخاطئة وتُراجع حتى تصيب'
    ],
  },
  views: ['', 'courses', 'quiz', 'teachers', 'enrol', 'portal', 'planner', 'flashcards', 'average', 'focus', 'formulas', 'timetable', 'compare', 'daily', 'notebook'],
  pages: {
    en: ['Home', 'Courses', 'Placement quiz', 'Teachers', 'Enrol', 'Parent portal', 'Study planner', 'Flashcards', 'Average calculator', 'Focus timer', 'Formula sheets', 'Timetable builder', 'Compare groups', 'Question of the day', 'Mistake notebook'],
    ar: ['الرئيسية', 'الدورات', 'اختبار المستوى', 'المعلمون', 'التسجيل', 'بوابة الأهالي', 'مخطط المذاكرة', 'البطاقات التعليمية', 'حاسبة المعدل', 'مؤقت التركيز', 'أوراق القوانين', 'منشئ الجدول', 'قارن المجموعات', 'سؤال اليوم', 'دفتر الأخطاء'],
  },
  palette: [
    { name: { en: 'Ink blue', ar: 'أزرق الحبر' }, hex: '#16264a' },
    { name: { en: 'Lighthouse amber', ar: 'كهرماني المنارة' }, hex: '#ffbf3c' },
    { name: { en: 'Coral', ar: 'مرجاني' }, hex: '#ff6f5e' },
    { name: { en: 'Sky', ar: 'سماوي' }, hex: '#8fd0f5' },
    { name: { en: 'Notebook paper', ar: 'ورق الدفتر' }, hex: '#fbf7ec' },
  ],
  fonts: [
    { role: { en: 'Headings', ar: 'العناوين' }, family: 'Bricolage Grotesque' },
    { role: { en: 'Body', ar: 'النصوص' }, family: 'Nunito' },
    { role: { en: 'Handwritten notes', ar: 'الملاحظات المكتوبة بخط اليد' }, family: 'Caveat' },
    { role: { en: 'Arabic headings', ar: 'العناوين العربية' }, family: 'Changa' },
    { role: { en: 'Arabic body', ar: 'النصوص العربية' }, family: 'Cairo' },
  ],
  fontsUrl:
    'https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,700;12..96,800&family=Cairo:wght@400;500;600;700;800&family=Caveat:wght@500;700&family=Changa:wght@500;600;700&family=Nunito:wght@400;500;600;700;800&display=swap',
  themeColor: '#fbf7ec',
};
