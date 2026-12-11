import { cx } from './util.js';
import { IconButton } from './actions.jsx';

/* A small, safe evaluator — no eval(). Numbers, + − × ÷ mod ^, !, ( ), π, e, and named functions. */
const FN = {
  sin: (x, d) => Math.sin(d ? (x * Math.PI) / 180 : x), cos: (x, d) => Math.cos(d ? (x * Math.PI) / 180 : x), tan: (x, d) => Math.tan(d ? (x * Math.PI) / 180 : x),
  asin: (x, d) => (d ? (Math.asin(x) * 180) / Math.PI : Math.asin(x)), acos: (x, d) => (d ? (Math.acos(x) * 180) / Math.PI : Math.acos(x)), atan: (x, d) => (d ? (Math.atan(x) * 180) / Math.PI : Math.atan(x)),
  log: (x) => Math.log10(x), ln: (x) => Math.log(x), sqrt: (x) => Math.sqrt(x), cbrt: (x) => Math.cbrt(x), abs: (x) => Math.abs(x),
};
function fact(n) { if (n < 0 || !Number.isInteger(n) || n > 170) return NaN; let r = 1; for (let i = 2; i <= n; i++) r *= i; return r; }
export function evaluate(src, deg = true) {
  const s = src.replace(/\s+/g, ''); let i = 0;
  const peek = () => s[i];
  const eat = (t) => { if (s.startsWith(t, i)) { i += t.length; return true; } return false; };
  function expr() { let v = term(); for (;;) { if (eat('+')) v += term(); else if (eat('-')) v -= term(); else return v; } }
  function term() { let v = unary(); for (;;) { if (eat('*')) v *= unary(); else if (eat('/')) v /= unary(); else if (eat('mod')) v %= unary(); else return v; } }
  function unary() { if (eat('-')) return -unary(); if (eat('+')) return unary(); return power(); }
  function power() { const b = post(); if (eat('^')) return Math.pow(b, unary()); return b; }
  function post() { let v = prim(); while (eat('!')) v = fact(v); return v; }
  function prim() {
    if (eat('(')) { const v = expr(); eat(')'); return v; }
    if (eat('pi')) return Math.PI;
    for (const f of Object.keys(FN).sort((a, b) => b.length - a.length)) if (s.startsWith(f + '(', i)) { i += f.length + 1; const v = expr(); eat(')'); return FN[f](v, deg); }
    if (eat('e')) return Math.E;
    const m = /^\d*\.?\d+(?:E[+-]?\d+)?|^\d+\./.exec(s.slice(i));
    if (m) { i += m[0].length; return parseFloat(m[0]); }
    throw new Error('syntax');
  }
  const v = expr(); if (i < s.length) throw new Error('syntax'); return v;
}
export function fmtCalc(v) {
  if (!Number.isFinite(v)) return 'Math error';
  if (Math.abs(v) < 1e-12) return '0';
  const a = Math.abs(v);
  if (a >= 1e15 || a < 1e-9) return v.toExponential(9).replace(/\.?0+e/, 'e');
  return String(parseFloat(v.toPrecision(14)));
}

/* Basic: immediate execution, like the TCS iON calculator used in CAT-style exams. */
function useBasic() {
  const [st, set] = React.useState({ cur: '0', acc: null, op: null, wait: false, mem: 0, line: '' });
  const ap = (a, op, b) => (op === '+' ? a + b : op === '-' ? a - b : op === '*' ? a * b : a / b);
  const sym = { '+': '+', '-': '−', '*': '×', '/': '÷' };
  const press = (k) => set((s) => {
    const n = parseFloat(s.cur);
    if (s.cur === 'Math error' && k !== 'C') return s;
    if (/^\d$/.test(k)) return s.wait || s.cur === '0' ? { ...s, cur: k, wait: false } : s.cur.replace(/[-.]/g, '').length >= 15 ? s : { ...s, cur: s.cur + k };
    if (k === '.') return s.wait ? { ...s, cur: '0.', wait: false } : s.cur.includes('.') ? s : { ...s, cur: s.cur + '.' };
    if (k === 'back') return s.wait ? s : { ...s, cur: s.cur.length > 1 && !(s.cur.length === 2 && s.cur[0] === '-') ? s.cur.slice(0, -1) : '0' };
    if (k === 'C') return { ...s, cur: '0', acc: null, op: null, wait: false, line: '' };
    if (k === 'neg') return { ...s, cur: s.cur === '0' ? '0' : s.cur.startsWith('-') ? s.cur.slice(1) : '-' + s.cur };
    if (k === 'sqrt') return { ...s, cur: fmtCalc(Math.sqrt(n)), wait: true };
    if (k === 'inv') return { ...s, cur: fmtCalc(1 / n), wait: true };
    if (k === '%') return { ...s, cur: fmtCalc(s.acc != null ? (s.acc * n) / 100 : n / 100), wait: true };
    if (k in sym) {
      const acc = s.acc != null && s.op && !s.wait ? ap(s.acc, s.op, n) : s.acc != null && s.wait ? s.acc : n;
      return { ...s, acc, op: k, wait: true, cur: fmtCalc(acc), line: `${fmtCalc(acc)} ${sym[k]}` };
    }
    if (k === '=') {
      if (!s.op) return { ...s, wait: true };
      const r = ap(s.acc, s.op, n);
      return { ...s, cur: fmtCalc(r), acc: null, op: null, wait: true, line: `${fmtCalc(s.acc)} ${sym[s.op]} ${fmtCalc(n)} =` };
    }
    if (k === 'MC') return { ...s, mem: 0 };
    if (k === 'MR') return { ...s, cur: fmtCalc(s.mem), wait: true };
    if (k === 'MS') return { ...s, mem: n, wait: true };
    if (k === 'M+') return { ...s, mem: s.mem + n, wait: true };
    if (k === 'M-') return { ...s, mem: s.mem - n, wait: true };
    return s;
  });
  return { value: st.cur, line: st.line, mem: st.mem !== 0, press };
}

/* Scientific: type the whole expression, then =, like the GATE virtual calculator. */
const SCI_IN = {
  sin: ['sin(', 'sin('], cos: ['cos(', 'cos('], tan: ['tan(', 'tan('], asin: ['asin(', 'sin⁻¹('], acos: ['acos(', 'cos⁻¹('], atan: ['atan(', 'tan⁻¹('],
  log: ['log(', 'log('], ln: ['ln(', 'ln('], ten: ['10^(', '10^('], exp: ['e^(', 'e^('], sq: ['^2', '²'], pow: ['^', '^'], sqrt: ['sqrt(', '√('], cbrt: ['cbrt(', '∛('],
  fact: ['!', '!'], '(': ['(', '('], ')': [')', ')'], pi: ['pi', 'π'], e: ['e', 'e'], mod: ['mod', ' mod '], inv: ['^(-1)', '⁻¹'],
  '+': ['+', ' + '], '-': ['-', ' − '], '*': ['*', ' × '], '/': ['/', ' ÷ '], '.': ['.', '.'],
};
function useScientific() {
  const [st, set] = React.useState({ toks: [], result: '0', done: false, deg: true, mem: 0, line: '' });
  const value = (s) => { try { const open = s.toks.filter((t) => t[0].endsWith('(')).length - s.toks.filter((t) => t[0] === ')').length; return evaluate(s.toks.map((t) => t[0]).join('') + ')'.repeat(Math.max(0, open)), s.deg); } catch (e) { return NaN; } };
  const press = (k) => set((s) => {
    if (k === 'deg' || k === 'rad') return { ...s, deg: k === 'deg' };
    if (k === 'C') return { ...s, toks: [], result: '0', done: false, line: '' };
    if (k === 'back') return s.done ? s : { ...s, toks: s.toks.slice(0, -1) };
    if (k === 'MC') return { ...s, mem: 0 };
    const cur = s.done ? parseFloat(s.result) : value(s);
    if (k === 'MS' || k === 'M+' || k === 'M-') { if (!Number.isFinite(cur)) return s; return { ...s, mem: k === 'MS' ? cur : k === 'M+' ? s.mem + cur : s.mem - cur }; }
    if (k === 'MR') { const t = [fmtCalc(s.mem).replace('e', 'E'), fmtCalc(s.mem)]; return s.done ? { ...s, toks: [t], done: false, line: '' } : { ...s, toks: [...s.toks, t] }; }
    if (k === '=') { const v = value(s); const shown = s.toks.map((t) => t[1]).join(''); return { ...s, result: fmtCalc(v), done: true, line: shown ? `${shown} =` : '' }; }
    if (k === 'neg') { if (!s.toks.length) return { ...s, toks: [['-', '−']] }; return { ...s, toks: [['-(', '−('], ...s.toks, [')', ')']] }; }
    const isDigit = /^\d$/.test(k);
    const t = isDigit ? [k, k] : SCI_IN[k]; if (!t) return s;
    const continues = ['+', '-', '*', '/', 'mod', 'pow', 'sq', 'fact', 'inv'].includes(k);
    if (s.done) {
      const ans = s.result === 'Math error' ? [] : [[s.result.replace('e', 'E'), s.result]];
      return { ...s, toks: continues ? [...ans, t] : [t], done: false, line: '' };
    }
    return { ...s, toks: [...s.toks, t] };
  });
  const expr = st.toks.map((t) => t[1]).join('');
  return { value: st.done ? st.result : expr || '0', line: st.done ? st.line : '', mem: st.mem !== 0, deg: st.deg, press, typing: !st.done && !!expr };
}

const BASIC = [
  [['MC', 'MC', 'Clear memory'], ['MR', 'MR', 'Recall memory'], ['MS', 'MS', 'Store in memory'], ['M+', 'M+', 'Add to memory'], ['M-', 'M−', 'Subtract from memory']],
  [['back', '←', 'Backspace', 2], ['C', 'C', 'Clear'], ['neg', '±', 'Change sign'], ['sqrt', '√', 'Square root']],
  [['7'], ['8'], ['9'], ['/', '÷', 'Divide'], ['%', '%', 'Percent']],
  [['4'], ['5'], ['6'], ['*', '×', 'Multiply'], ['inv', '1/x', 'Reciprocal']],
  [['1'], ['2'], ['3'], ['-', '−', 'Minus'], ['=', '=', 'Equals', 1, 2]],
  [['0', '0', '0', 2], ['.', '.', 'Point'], ['+', '+', 'Plus']],
];
const SCI = [
  [['MC', 'MC', 'Clear memory'], ['MR', 'MR', 'Recall memory'], ['MS', 'MS', 'Store in memory'], ['M+', 'M+', 'Add to memory'], ['M-', 'M−', 'Subtract from memory']],
  [['sin', 'sin', 'Sine'], ['cos', 'cos', 'Cosine'], ['tan', 'tan', 'Tangent'], ['log', 'log', 'Log base 10'], ['ln', 'ln', 'Natural log']],
  [['asin', 'sin⁻¹', 'Inverse sine'], ['acos', 'cos⁻¹', 'Inverse cosine'], ['atan', 'tan⁻¹', 'Inverse tangent'], ['ten', '10ˣ', '10 to the power'], ['exp', 'eˣ', 'e to the power']],
  [['sq', 'x²', 'Square'], ['pow', 'xʸ', 'Power'], ['sqrt', '√', 'Square root'], ['cbrt', '∛', 'Cube root'], ['fact', 'n!', 'Factorial']],
  [['(', '(', 'Open bracket'], [')', ')', 'Close bracket'], ['pi', 'π', 'Pi'], ['e', 'e', 'e'], ['mod', 'mod', 'Remainder']],
  [['7'], ['8'], ['9'], ['back', '←', 'Backspace'], ['C', 'C', 'Clear']],
  [['4'], ['5'], ['6'], ['/', '÷', 'Divide'], ['*', '×', 'Multiply']],
  [['1'], ['2'], ['3'], ['-', '−', 'Minus'], ['+', '+', 'Plus']],
  [['0'], ['.', '.', 'Point'], ['neg', '±', 'Change sign'], ['inv', '1/x', 'Reciprocal'], ['=', '=', 'Equals']],
];
const KEYMAP = { Enter: '=', '=': '=', Backspace: 'back', Escape: 'C', Delete: 'C', '+': '+', '-': '-', '*': '*', x: '*', '/': '/', '.': '.', '%': '%', '(': '(', ')': ')', '^': 'pow', '!': 'fact' };

/**
 * The on-screen calculator some exams give: `basic` is the TCS iON one used in CAT-style exams
 * (it works out each step as you press it); `scientific` is the GATE-style one (type the whole sum, then =).
 * Only show it in a test whose real exam has one. Keys follow the real layout — don't rearrange them.
 */
export function ExamCalculator({ kind = 'basic', onClose, title = 'Calculator', className }) {
  const basic = useBasic(); const sci = useScientific();
  const c = kind === 'scientific' ? sci : basic;
  const rows = kind === 'scientific' ? SCI : BASIC;
  const onKey = (e) => {
    const k = /^\d$/.test(e.key) ? e.key : KEYMAP[e.key];
    if (k && (kind === 'scientific' || !['(', ')', 'pow', 'fact'].includes(k))) { e.preventDefault(); c.press(k); }
  };
  return (
    <div className={cx('st-calc', `st-calc--${kind}`, className)} role="group" aria-label={title} tabIndex={-1} onKeyDown={onKey}>
      {onClose || kind === 'scientific' ? (
        <div className="st-calc__head">
          {kind === 'scientific' ? (
            <div className="st-calc__angle" role="radiogroup" aria-label="Angle unit">
              {['deg', 'rad'].map((u) => (
                <button key={u} type="button" role="radio" aria-checked={(u === 'deg') === sci.deg} className={cx('label-s', (u === 'deg') === sci.deg && 'is-on')} onClick={() => sci.press(u)}>{u === 'deg' ? 'Deg' : 'Rad'}</button>
              ))}
            </div>
          ) : <span className="label">{title}</span>}
          {onClose ? <IconButton icon="x" label="Close calculator" onClick={onClose} /> : null}
        </div>
      ) : null}
      <div className="st-calc__display" aria-live="polite">
        <span className="st-calc__line body-s">{c.mem ? <b className="st-calc__m" title="Memory holds a number">M</b> : null}<span>{c.line}</span></span>
        <output className={cx('st-calc__value', c.typing ? 'title-s' : 'title-l', c.value === 'Math error' && 'is-error')}>{c.value}</output>
      </div>
      <div className="st-calc__keys">
        {rows.flat().map(([k, label = k, aria, cs = 1, rs = 1]) => (
          <button key={k} type="button" aria-label={aria || label} onClick={() => c.press(k)}
            className={cx('st-calc__key', /^\d$/.test(k) || k === '.' ? 'is-num title-s' : k === '=' ? 'is-eq title-m' : /^M/.test(k) ? 'is-mem label-s' : 'is-fn label-l')}
            style={cs > 1 || rs > 1 ? { gridColumn: `span ${cs}`, gridRow: `span ${rs}` } : undefined}>{label}</button>
        ))}
      </div>
    </div>
  );
}
