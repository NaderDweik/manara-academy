// What can be booked here, when, for how many people and for how much.
export interface Item {
  id: string;
  name: { en: string; ar: string };
  about: { en: string; ar: string };
  minutes: number;
  /** people per session */
  places: number;
  /** price for one person, in fils (1000 fils = 1 JOD) */
  fils: number;
  /** 0 is Sunday */
  weekdays: number[];
  /** start times in Amman, HH:MM */
  times: string[];
}
export interface Site {
  /** first letters of every booking code */
  code: string;
  /** where the demo keeps its data in the browser */
  store: string;
  name: { en: string; ar: string };
  desk: { en: string; ar: string };
  items: Item[];
}
export const site: Site = {
  code: 'MN',
  store: 'manara:api:',
  name: { en: 'Manara Academy', ar: 'أكاديمية منارة' },
  desk: { en: 'Academy desk', ar: 'مكتب الأكاديمية' },
  items: [
    {
      id: 'study-hall',
      name: { en: 'Study hall', ar: 'قاعة الدراسة' },
      about: { en: 'Two quiet hours with a tutor in the room for when you get stuck.', ar: 'ساعتان هادئتان مع معلّم في القاعة عند الحاجة.' },
      minutes: 120,
      places: 20,
      fils: 0,
      weekdays: [0, 1, 2, 3, 4],
      times: ['16:00', '18:30'],
    },
    {
      id: 'exam-clinic',
      name: { en: 'Exam clinic', ar: 'عيادة الامتحانات' },
      about: { en: 'Bring one past paper and go through your mistakes with a teacher.', ar: 'إحضار ورقة امتحان سابقة ومراجعة الأخطاء مع المعلّم.' },
      minutes: 60,
      places: 5,
      fils: 6000,
      weekdays: [1, 3, 6],
      times: ['17:00', '19:00'],
    },
    {
      id: 'parents',
      name: { en: 'Parents’ evening', ar: 'أمسية الأهالي' },
      about: { en: 'How to help at home without doing the homework yourself.', ar: 'كيف تكون المساعدة في البيت من دون حلّ الواجب.' },
      minutes: 60,
      places: 15,
      fils: 0,
      weekdays: [2],
      times: ['19:00'],
    },
  ],
};
