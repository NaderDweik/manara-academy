// Graph plotter: reads a typed function of x (no eval), samples it, finds roots, and works out pan and zoom. Pure functions only.

export type Fn = (x: number) => number;
export type ParseResult = { ok: true; fn: Fn } | { ok: false; error: ParseError };
export type ParseError = 'empty' | 'char' | 'syntax' | 'paren' | 'name' | 'noBrackets';

type Node =
  | { k: 'num'; v: number }
  | { k: 'x' }
  | { k: 'neg'; a: Node }
  | { k: 'bin'; op: '+' | '-' | '*' | '/' | '^'; a: Node; b: Node }
  | { k: 'call'; name: string; a: Node };

type Tok = { t: 'num'; v: number } | { t: 'id'; v: string } | { t: 'op'; v: string } | { t: '(' } | { t: ')' };

const FUNCS: Record<string, (v: number) => number> = {
  sin: Math.sin,
  cos: Math.cos,
  tan: Math.tan,
  sqrt: Math.sqrt,
  abs: Math.abs,
  ln: Math.log,
  log: Math.log10,
  exp: Math.exp,
};
const CONSTS: Record<string, number> = { pi: Math.PI, e: Math.E };

/** Arabic-Indic digits and the usual symbols are mapped to the ones the parser knows. */
export function normalise(input: string): string {
  return input
    .replace(/[٠-٩]/g, (d) => String(d.charCodeAt(0) - 0x0660))
    .replace(/[×·⋅]/g, '*')
    .replace(/[÷]/g, '/')
    .replace(/[−–]/g, '-')
    .replace(/π/g, 'pi')
    .toLowerCase();
}

function tokenise(src: string): Tok[] | ParseError {
  const out: Tok[] = [];
  let i = 0;
  while (i < src.length) {
    const c = src[i];
    if (c === ' ') {
      i++;
    } else if (/[0-9.]/.test(c)) {
      const m = /^(\d+\.?\d*|\.\d+)/.exec(src.slice(i));
      if (!m || src[i + m[0].length] === '.') return 'syntax'; // a lone dot, or 1.2.3
      out.push({ t: 'num', v: Number(m[0]) });
      i += m[0].length;
    } else if (/[a-z]/.test(c)) {
      const m = /^[a-z]+/.exec(src.slice(i))![0];
      out.push({ t: 'id', v: m });
      i += m.length;
    } else if ('+-*/^'.includes(c)) {
      out.push({ t: 'op', v: c });
      i++;
    } else if (c === '(') {
      out.push({ t: '(' });
      i++;
    } else if (c === ')') {
      out.push({ t: ')' });
      i++;
    } else return 'char';
  }
  return out;
}

class Parser {
  private p = 0;
  constructor(private toks: Tok[]) {}
  private peek(): Tok | undefined {
    return this.toks[this.p];
  }
  private isOp(v: string) {
    const t = this.peek();
    return t?.t === 'op' && t.v === v;
  }

  parse(): Node {
    const n = this.expr();
    if (this.p < this.toks.length) throw this.toks[this.p].t === ')' ? 'paren' : 'syntax';
    return n;
  }
  private expr(): Node {
    let a = this.term();
    while (this.isOp('+') || this.isOp('-')) {
      const op = (this.toks[this.p++] as { v: '+' | '-' }).v;
      a = { k: 'bin', op, a, b: this.term() };
    }
    return a;
  }
  private term(): Node {
    let a = this.unary();
    for (;;) {
      if (this.isOp('*') || this.isOp('/')) {
        const op = (this.toks[this.p++] as { v: '*' | '/' }).v;
        a = { k: 'bin', op, a, b: this.unary() };
      } else if (this.startsOperand()) {
        a = { k: 'bin', op: '*', a, b: this.unary() }; // implicit multiplication: 2x, 3(x+1), (x)(x)
      } else return a;
    }
  }
  private startsOperand(): boolean {
    const t = this.peek();
    return !!t && (t.t === 'num' || t.t === 'id' || t.t === '(');
  }
  private unary(): Node {
    if (this.isOp('-')) {
      this.p++;
      return { k: 'neg', a: this.unary() };
    }
    if (this.isOp('+')) {
      this.p++;
      return this.unary();
    }
    return this.power();
  }
  private power(): Node {
    const base = this.primary();
    if (this.isOp('^')) {
      this.p++;
      return { k: 'bin', op: '^', a: base, b: this.unary() }; // right-associative, and binds tighter than unary minus
    }
    return base;
  }
  private primary(): Node {
    const t = this.peek();
    if (!t) throw 'syntax' as ParseError;
    if (t.t === 'num') {
      this.p++;
      return { k: 'num', v: t.v };
    }
    if (t.t === '(') {
      this.p++;
      const n = this.expr();
      if (this.peek()?.t !== ')') throw 'paren' as ParseError;
      this.p++;
      return n;
    }
    if (t.t === 'id') {
      this.p++;
      if (t.v === 'x') return { k: 'x' };
      if (t.v in CONSTS) return { k: 'num', v: CONSTS[t.v] };
      if (t.v in FUNCS) {
        if (this.peek()?.t !== '(') throw 'noBrackets' as ParseError;
        this.p++;
        const a = this.expr();
        if (this.peek()?.t !== ')') throw 'paren' as ParseError;
        this.p++;
        return { k: 'call', name: t.v, a };
      }
      throw 'name' as ParseError;
    }
    throw 'syntax' as ParseError;
  }
}

function evaluate(n: Node, x: number): number {
  switch (n.k) {
    case 'num': return n.v;
    case 'x': return x;
    case 'neg': return -evaluate(n.a, x);
    case 'call': return FUNCS[n.name](evaluate(n.a, x));
    case 'bin': {
      const a = evaluate(n.a, x);
      const b = evaluate(n.b, x);
      switch (n.op) {
        case '+': return a + b;
        case '-': return a - b;
        case '*': return a * b;
        case '/': return a / b;
        case '^': return a ** b;
      }
    }
  }
}

/** Turns a typed formula in x into a function. Errors are keys for the page to translate. */
export function parseFunction(input: string): ParseResult {
  const src = normalise(input).trim();
  if (src === '') return { ok: false, error: 'empty' };
  const toks = tokenise(src);
  if (typeof toks === 'string') return { ok: false, error: toks };
  try {
    const tree = new Parser(toks).parse();
    return { ok: true, fn: (x) => evaluate(tree, x) };
  } catch (e) {
    return { ok: false, error: typeof e === 'string' ? (e as ParseError) : 'syntax' };
  }
}

/** The view: the centre of the plot in units, and how many pixels one unit is. */
export interface View {
  cx: number;
  cy: number;
  scale: number;
}
export const DEFAULT_VIEW: View = { cx: 0, cy: 0, scale: 40 };
export const MIN_SCALE = 4;
export const MAX_SCALE = 2000;

/** Zooms by a factor, keeping the point under the pointer (px, py in pixels) where it is. */
export function zoomAt(view: View, factor: number, px: number, py: number, w: number, h: number): View {
  const scale = Math.min(MAX_SCALE, Math.max(MIN_SCALE, view.scale * factor));
  const wx = view.cx + (px - w / 2) / view.scale;
  const wy = view.cy - (py - h / 2) / view.scale;
  return { scale, cx: wx - (px - w / 2) / scale, cy: wy + (py - h / 2) / scale };
}

/** Moves the view by a number of pixels (positive dx moves the picture right, dy moves it down). */
export function pan(view: View, dx: number, dy: number): View {
  return { ...view, cx: view.cx - dx / view.scale, cy: view.cy + dy / view.scale };
}

/** The visible x and y range. */
export function bounds(view: View, w: number, h: number) {
  return {
    xmin: view.cx - w / 2 / view.scale,
    xmax: view.cx + w / 2 / view.scale,
    ymin: view.cy - h / 2 / view.scale,
    ymax: view.cy + h / 2 / view.scale,
  };
}

/** Roots of f in [a, b]: sign changes, refined by bisection. Asymptotes (1/x) are not roots. */
export function findRoots(fn: Fn, a: number, b: number, steps = 600): number[] {
  const roots: number[] = [];
  const h = (b - a) / steps;
  let x0 = a;
  let y0 = fn(x0);
  let ym = NaN; // the value one step before x0, for roots where the graph only touches the axis
  for (let i = 1; i <= steps; i++) {
    const x1 = a + i * h;
    const y1 = fn(x1);
    if (Number.isFinite(ym) && Number.isFinite(y0) && Number.isFinite(y1) && y0 !== 0 && ym * y0 > 0 && y0 * y1 > 0 && Math.abs(y0) <= Math.abs(ym) && Math.abs(y0) <= Math.abs(y1)) {
      // A touching root, like x^2 or (x-1)^2: the graph dips towards zero and turns back without changing sign.
      let lo = x0 - h;
      let hi = x1;
      for (let k = 0; k < 100; k++) {
        const m1 = lo + (hi - lo) / 3;
        const m2 = hi - (hi - lo) / 3;
        if (Math.abs(fn(m1)) < Math.abs(fn(m2))) hi = m2;
        else lo = m1;
      }
      const r = (lo + hi) / 2;
      if (Math.abs(fn(r)) < 1e-9 && !roots.some((q) => Math.abs(q - r) < 1e-4)) roots.push(r);
    }
    if (y0 === 0) roots.push(x0);
    else if (Number.isFinite(y0) && Number.isFinite(y1) && y0 * y1 < 0) {
      let lo = x0;
      let hi = x1;
      let flo = y0;
      for (let k = 0; k < 80; k++) {
        const m = (lo + hi) / 2;
        const fm = fn(m);
        if (fm === 0) {
          lo = hi = m;
          break;
        }
        if (flo * fm < 0) hi = m;
        else {
          lo = m;
          flo = fm;
        }
      }
      const r = (lo + hi) / 2;
      if (Math.abs(fn(r)) < 1e-6 && !roots.some((q) => Math.abs(q - r) < 1e-7)) roots.push(r);
    }
    ym = y0;
    x0 = x1;
    y0 = y1;
  }
  if (y0 === 0 && !roots.some((q) => Math.abs(q - x0) < 1e-9)) roots.push(x0);
  return roots.sort((p, q) => p - q);
}

/** Round numbers for the labels on the axes: a step of 1, 2 or 5 times a power of ten, about 6 to 12 marks. */
export function niceStep(span: number): number {
  const raw = span / 8;
  const pow = 10 ** Math.floor(Math.log10(raw));
  const f = raw / pow;
  return (f < 1.5 ? 1 : f < 3.5 ? 2 : f < 7.5 ? 5 : 10) * pow;
}

/** Formats a coordinate with up to three decimals and no trailing zeros. */
export function fmt(n: number): string {
  if (Math.abs(n) < 5e-10) return '0';
  return String(Number(n.toFixed(3)));
}

/** SVG path for the curve across the visible width. Gaps are left where the function is undefined or jumps off the page. */
export function curvePath(fn: Fn, view: View, w: number, h: number, step = 1): string {
  const { ymin, ymax } = bounds(view, w, h);
  const span = ymax - ymin;
  let d = '';
  let pen = false;
  let prev = NaN;
  for (let px = 0; px <= w; px += step) {
    const x = view.cx + (px - w / 2) / view.scale;
    const y = fn(x);
    if (!Number.isFinite(y) || y < ymin - span || y > ymax + span) {
      pen = false;
      continue;
    }
    if (pen && Math.abs(y - prev) > span) pen = false; // a jump across an asymptote
    const py = h / 2 - (y - view.cy) * view.scale;
    d += `${pen ? 'L' : 'M'}${px.toFixed(1)} ${py.toFixed(1)}`;
    pen = true;
    prev = y;
  }
  return d;
}
