import { content, courseById, type CourseId, type Lang, type Plan } from './content';

/** One saved enrolment (full term or free trial), kept in localStorage under manara:enrolments. */
export interface Enrolment {
  id: string;
  ref: string;
  student: string;
  course: CourseId;
  kind: 'trial' | 'full';
  plan: Plan;
  /** [dayIndex (0 = Saturday … 5 = Thursday), 'HH:MM'] for trial lessons */
  slot: [number, string] | null;
  at: string;
}

/** Sessions in a full term. */
const TERM_WEEKS = 12;

export const isEnrolment = (x: unknown): x is Enrolment => {
  if (!x || typeof x !== 'object') return false;
  const e = x as Enrolment;
  return (
    typeof e.id === 'string' &&
    typeof e.ref === 'string' &&
    typeof e.student === 'string' &&
    !!courseById(e.course) &&
    (e.kind === 'trial' || e.kind === 'full') &&
    typeof e.at === 'string' &&
    !Number.isNaN(Date.parse(e.at))
  );
};

/** course day index (0 = Saturday) to JS getDay() (0 = Sunday) */
const jsDay = (d: number) => (d + 6) % 7;

/** The next `count` dates of a weekly slot, starting from the day of `from` (may be earlier than `from` on the same day). */
const occurrences = ([d, time]: [number, string], from: Date, count: number): Date[] => {
  const [hh, mm] = time.split(':').map(Number);
  const first = new Date(from.getFullYear(), from.getMonth(), from.getDate(), hh || 0, mm || 0, 0, 0);
  first.setDate(first.getDate() + ((jsDay(d) - first.getDay() + 7) % 7));
  return Array.from({ length: count }, (_, i) => {
    const x = new Date(first);
    x.setDate(first.getDate() + i * 7);
    return x;
  });
};

const hash = (s: string) => {
  let h = 7;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0;
  return h;
};

export interface Progress {
  total: number;
  done: number;
  /** null when no attendance has been recorded yet */
  attended: number | null;
  upcoming: Date[];
}

/** Demo progress: sessions are counted from the enrolment date; attendance is a stable estimate per reference. */
export const progressFor = (e: Enrolment, now: Date): Progress => {
  const c = courseById(e.course);
  const since = new Date(e.at);
  const slots: [number, string][] = e.kind === 'trial' ? (e.slot ? [e.slot] : []) : c ? c.slots : [];
  const weeks = e.kind === 'trial' ? 1 : TERM_WEEKS;
  const all = slots
    .flatMap((s) => occurrences(s, since, weeks))
    .filter((d) => d >= since)
    .sort((a, b) => a.getTime() - b.getTime());
  const total = all.length;
  const done = all.filter((d) => d < now).length;
  const missed = Math.min(done, hash(e.ref) % 3);
  const attended = e.kind === 'trial' || done === 0 ? null : Math.round(((done - missed) / done) * 100);
  return { total, done, attended, upcoming: all.filter((d) => d >= now).slice(0, 3) };
};

const tpl = (s: string, vars: Record<string, string | number>) => s.replace(/\{(\w+)\}/g, (_, k: string) => String(vars[k] ?? ''));

const el = <K extends keyof HTMLElementTagNameMap>(tag: K, cls?: string, text?: string): HTMLElementTagNameMap[K] => {
  const n = document.createElement(tag);
  if (cls) n.className = cls;
  if (text !== undefined) n.textContent = text;
  return n;
};

/** Renders one card per enrolment into `list`. All user-entered text is set with textContent. */
export const renderPortal = (list: HTMLElement, items: Enrolment[], lang: Lang, now: Date, onRemove: (id: string) => void) => {
  const t = content[lang];
  const P = t.portal;
  const fmt = new Intl.DateTimeFormat(lang === 'ar' ? 'ar-JO' : 'en-GB', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
  });
  list.replaceChildren();
  items
    .filter((e) => courseById(e.course))
    .slice()
    .sort((a, b) => a.at.localeCompare(b.at))
    .forEach((e) => {
      const c = courseById(e.course)!;
      const p = progressFor(e, now);
      const pct = p.total ? Math.round((p.done / p.total) * 100) : 0;

      const card = el('article', 'mn-pcard');
      const head = el('header', 'mn-pcard__head');
      const name = el('h2', 'mn-pcard__name', e.student);
      name.id = `mn-p-${e.id}`;
      card.setAttribute('aria-labelledby', name.id);
      head.append(name, el('span', 'mn-pill', e.kind === 'trial' ? P.trial : P.full));

      const bar = el('div', 'mn-pbar');
      bar.setAttribute('role', 'progressbar');
      bar.setAttribute('aria-valuemin', '0');
      bar.setAttribute('aria-valuemax', '100');
      bar.setAttribute('aria-valuenow', String(pct));
      bar.setAttribute('aria-label', `${P.progress}: ${pct}%`);
      const fillEl = el('span');
      fillEl.style.width = `${pct}%`;
      bar.append(fillEl);

      const stats = el('dl', 'mn-pstats');
      const addStat = (k: string, v: string) => {
        const row = el('div');
        row.append(el('dt', '', k), el('dd', '', v));
        stats.append(row);
      };
      addStat(P.progress, tpl(P.progressOf, { done: p.done, total: p.total }));
      addStat(P.attendance, p.attended === null ? P.attendanceNone : `${p.attended}%`);
      addStat(P.ref, e.ref);

      const up = el('div', 'mn-pcard__up');
      up.append(el('h3', 'mn-pcard__h', P.upcoming));
      if (p.upcoming.length === 0) {
        up.append(el('p', 'mn-pcard__meta', P.upcomingNone));
      } else {
        const ul = el('ul', 'mn-pcard__list');
        p.upcoming.forEach((d) => {
          const li = el('li');
          const time = el('time', '', fmt.format(d));
          time.dateTime = d.toISOString();
          li.append(time);
          ul.append(li);
        });
        up.append(ul);
      }

      const course = el('p', 'mn-pcard__course', `${t.courseText[c.id].name} · ${P.teacher}: ${t.teachers.list[c.teacher].name}`);
      const rm = el('button', 'mn-btn mn-btn--ghost mn-btn--sm mn-pcard__rm', P.remove);
      rm.type = 'button';
      rm.setAttribute('aria-label', `${P.remove}: ${e.student}`);
      rm.addEventListener('click', () => onRemove(e.id));

      card.append(head, course, bar, stats, up, rm);
      list.append(card);
    });
};
