// Weighted average calculator, with a "what do I need" mode. Pure functions only.
// This is a general estimate from the marks a student enters. It is not an official result.

export const MAX_MARK = 100;
export const MIN_WEIGHT = 1;
export const MAX_WEIGHT = 10;

export interface Row {
  id: string;
  name: string;
  /** null means the mark is not known yet (a future exam). */
  mark: number | null;
  weight: number;
}

export type RowError = 'mark' | 'weight';

/** Checks one row. Returns the first problem, or null. A blank mark is allowed: it means "not yet". */
export function checkRow(row: { mark: unknown; weight: unknown }): RowError | null {
  const { mark, weight } = row;
  if (mark !== null && (typeof mark !== 'number' || !Number.isFinite(mark) || mark < 0 || mark > MAX_MARK)) return 'mark';
  if (typeof weight !== 'number' || !Number.isInteger(weight) || weight < MIN_WEIGHT || weight > MAX_WEIGHT) return 'weight';
  return null;
}

/** Parses a number typed into a form field. Empty text becomes null, anything not a number becomes NaN. */
export function parseNumber(text: string): number | null {
  // Accept Arabic-Indic digits and a decimal comma, which people type on Arabic keyboards.
  const t = text
    .trim()
    .replace(/[٠-٩]/g, (c) => String(c.charCodeAt(0) - 0x0660))
    .replace(/[٫,]/g, '.');
  if (t === '') return null;
  return Number(t);
}

/** Average of the marks that are known, weighted. Null when no mark is known yet. */
export function currentAverage(rows: Row[]): number | null {
  const known = rows.filter((r) => r.mark !== null);
  const weight = known.reduce((sum, r) => sum + r.weight, 0);
  if (known.length === 0 || weight === 0) return null;
  const total = known.reduce((sum, r) => sum + (r.mark as number) * r.weight, 0);
  return total / weight;
}

export type Need =
  | { status: 'no-target' }
  | { status: 'no-future' }
  | { status: 'reached' }
  | { status: 'needed'; mark: number }
  | { status: 'impossible'; mark: number };

/**
 * The mark needed in every blank row so the final weighted average reaches `target`.
 * Rounds up to one decimal, so a student is never told a mark that falls just short.
 */
export function requiredMark(rows: Row[], target: number): Need {
  if (!Number.isFinite(target) || target < 0 || target > MAX_MARK) return { status: 'no-target' };
  const future = rows.filter((r) => r.mark === null);
  const futureWeight = future.reduce((sum, r) => sum + r.weight, 0);
  if (futureWeight === 0) return { status: 'no-future' };
  const known = rows.filter((r) => r.mark !== null);
  const knownWeight = known.reduce((sum, r) => sum + r.weight, 0);
  const knownTotal = known.reduce((sum, r) => sum + (r.mark as number) * r.weight, 0);
  const raw = (target * (knownWeight + futureWeight) - knownTotal) / futureWeight;
  if (raw <= 0) return { status: 'reached' };
  const mark = Math.ceil(raw * 10) / 10;
  if (mark > MAX_MARK) return { status: 'impossible', mark };
  return { status: 'needed', mark };
}

/** Rounds an average to one decimal for display. */
export function roundOne(n: number): number {
  return Math.round(n * 10) / 10;
}
