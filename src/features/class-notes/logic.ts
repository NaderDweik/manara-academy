// Class notes: a note with simple maths markup, saved on the device and shared by link. Pure, no DOM.

export interface Note { title: string; body: string }

export const LIMITS = { title: 80, body: 4000, link: 2048 } as const;
export const KEY = 'manara:class-notes';

/** Pieces of a line after the maths markup is read. Text is always kept as text, never as HTML. */
export type Part =
  | { kind: 'text'; text: string }
  | { kind: 'frac'; num: string; den: string }
  | { kind: 'sup'; text: string }
  | { kind: 'sub'; text: string }
  | { kind: 'root'; text: string };

/**
 * Markup: {top|bottom} is a fraction, x^2 or x^{n+1} a power, x_1 or x_{i} a subscript, sqrt{...} a root.
 * Anything that does not close properly stays as plain text.
 */
const MARK = /sqrt\{([^{}]*)\}|\{([^{}|]*)\|([^{}|]*)\}|\^\{([^{}]*)\}|\^([^\s{}])|_\{([^{}]*)\}|_([^\s{}])/g;

export function parseMaths(line: string): Part[] {
  const parts: Part[] = [];
  let last = 0;
  for (const m of line.matchAll(MARK)) {
    const at = m.index ?? 0;
    if (at > last) parts.push({ kind: 'text', text: line.slice(last, at) });
    if (m[1] !== undefined) parts.push({ kind: 'root', text: m[1] });
    else if (m[2] !== undefined) parts.push({ kind: 'frac', num: m[2], den: m[3] ?? '' });
    else if (m[4] !== undefined || m[5] !== undefined) parts.push({ kind: 'sup', text: m[4] ?? m[5] ?? '' });
    else parts.push({ kind: 'sub', text: m[6] ?? m[7] ?? '' });
    last = at + m[0].length;
  }
  if (last < line.length) parts.push({ kind: 'text', text: line.slice(last) });
  return parts;
}

/** Keeps only a well-formed note: strings, within the limits. Anything else becomes an empty note. */
export function cleanNote(value: unknown): Note {
  const empty: Note = { title: '', body: '' };
  if (!value || typeof value !== 'object') return empty;
  const { title, body } = value as { title?: unknown; body?: unknown };
  if (typeof title !== 'string' || typeof body !== 'string') return empty;
  return { title: title.slice(0, LIMITS.title), body: body.slice(0, LIMITS.body) };
}

/** A phone number: starts with 0, 00 or +, has at least nine digits, and is not part of a longer number or a date. */
export function hasPhoneNumber(text: string): boolean {
  for (const m of text.matchAll(/(?<![\d-])(?:\+|00|0)\d[\d\s-]*\d(?!\d)/g)) {
    if ((m[0].match(/\d/g) ?? []).length >= 9) return true;
  }
  return false;
}

const toB64url = (bytes: Uint8Array): string => {
  let s = '';
  for (const b of bytes) s += String.fromCharCode(b);
  return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
};

const fromB64url = (token: string): Uint8Array | null => {
  if (!/^[A-Za-z0-9_-]+$/.test(token) || token.length % 4 === 1) return null;
  const bin = atob(token.replace(/-/g, '+').replace(/_/g, '/').padEnd(Math.ceil(token.length / 4) * 4, '='));
  return Uint8Array.from(bin, (c) => c.charCodeAt(0));
};

/** The note as a token for the #/class-notes?d= link, or null when it would be too long for a link. */
export function encodeNote(note: Note): string | null {
  const token = toB64url(new TextEncoder().encode(JSON.stringify({ v: 1, t: note.title, b: note.body })));
  return token.length <= LIMITS.link ? token : null;
}

export type Shared = { ok: true; note: Note } | { ok: false };

/** Reads a link token. Every field is checked; a broken or edited link gives { ok: false }. */
export function decodeNote(token: string | null | undefined): Shared {
  if (!token || token.length > LIMITS.link) return { ok: false };
  const bytes = fromB64url(token);
  if (!bytes) return { ok: false };
  let v: unknown;
  try {
    v = JSON.parse(new TextDecoder('utf-8', { fatal: true }).decode(bytes));
  } catch {
    return { ok: false };
  }
  if (!v || typeof v !== 'object') return { ok: false };
  const { v: version, t, b } = v as { v?: unknown; t?: unknown; b?: unknown };
  if (version !== 1 || typeof t !== 'string' || typeof b !== 'string') return { ok: false };
  if (t.length > LIMITS.title || b.length > LIMITS.body) return { ok: false };
  return { ok: true, note: { title: t, body: b } };
}
