// Searchable formula sheets. Pure functions only.

export const SUBJECTS = ['math', 'physics', 'chemistry'] as const;
export type FormulaSubject = (typeof SUBJECTS)[number];
export type SubjectFilter = FormulaSubject | 'all';

export interface Formula {
  id: string;
  subject: FormulaSubject;
  name: string;
  /** Written with Unicode symbols, so it prints and reads the same everywhere. */
  formula: string;
  note: string;
}

/**
 * Makes text comparable for search: case-folded, spacing collapsed, Arabic diacritics removed,
 * and the common letter variants (alef forms, ta marbuta, alef maksura) unified.
 */
export function normalize(text: string): string {
  return text
    .normalize('NFKC')
    .replace(/[ً-ٰٟ]/g, '')
    .replace(/[أإآٱ]/g, 'ا')
    .replace(/ة/g, 'ه')
    .replace(/ى/g, 'ي')
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * A single letter only matches as a whole word, so "i" finds "I" in "V = I × R" but not the "i" inside "quadratic".
 * Longer pieces and symbols match anywhere in the text.
 */
function tokenIn(haystack: string, token: string): boolean {
  if (token.length === 1 && /\p{L}/u.test(token)) {
    return new RegExp(`(^|[^\\p{L}\\p{N}])${token}($|[^\\p{L}\\p{N}])`, 'u').test(haystack);
  }
  return haystack.includes(token);
}

/** Formulas matching every word of the query, within one subject or all subjects. */
export function searchFormulas(items: Formula[], query: string, subject: SubjectFilter = 'all'): Formula[] {
  const words = normalize(query).split(' ').filter(Boolean);
  return items.filter((f) => {
    if (subject !== 'all' && f.subject !== subject) return false;
    if (words.length === 0) return true;
    const haystack = normalize(`${f.name} ${f.formula} ${f.note}`);
    return words.every((w) => tokenIn(haystack, w));
  });
}

/** Checks that a formula list is complete enough to show: unique ids, known subjects, no empty text. */
export function isValidList(items: Formula[]): boolean {
  const ids = new Set<string>();
  for (const f of items) {
    if (ids.has(f.id)) return false;
    ids.add(f.id);
    if (!(SUBJECTS as readonly string[]).includes(f.subject)) return false;
    if (!f.name.trim() || !f.formula.trim() || !f.note.trim()) return false;
  }
  return items.length > 0;
}
