// Links in the tools row of the footer. Each tool adds one line.
export interface ToolLink { hash: string; en: string; ar: string }

export const toolLinks: ToolLink[] = [
  { hash: '#/comfort', en: 'Comfort settings', ar: 'إعدادات الراحة' },
  { hash: '#/offline', en: 'Use offline', ar: 'الاستخدام دون إنترنت' },
  { hash: '#/privacy', en: 'Your data', ar: 'بياناتك' },
  { hash: '#/class-notes', en: 'Class notes', ar: 'ملاحظات الحصة' },
  { hash: '#/badges', en: 'Badges', ar: 'الشارات' },
  { hash: '#/recap', en: 'Term recap', ar: 'ملخص الفصل' },
  { hash: '#/sessions', en: 'Open hours', ar: 'ساعات مفتوحة' },
  { hash: '#/manage', en: 'My session booking', ar: 'حجز الجلسة' },
  { hash: '#/desk', en: 'Team sign-in', ar: 'دخول الفريق' },
];
