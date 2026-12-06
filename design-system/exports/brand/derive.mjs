// still. institutional theming — one brand colour in, every accent token out (light + dark).
// All maths in OKLCH; contrast is WCAG 2. This file is the single source of the formula.

const lin = (c) => (c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4));
const gam = (c) => (c <= 0.0031308 ? 12.92 * c : 1.055 * Math.pow(c, 1 / 2.4) - 0.055);
const hexToRgb = (h) => { h = h.replace('#', ''); if (h.length === 3) h = h.split('').map((x) => x + x).join(''); return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16) / 255); };
const rgbToHex = (c) => '#' + c.map((x) => Math.round(Math.max(0, Math.min(1, x)) * 255).toString(16).padStart(2, '0')).join('');

export function luminance(hex) { const [r, g, b] = hexToRgb(hex).map(lin); return 0.2126 * r + 0.7152 * g + 0.0722 * b; }
export function contrast(a, b) { const x = luminance(a), y = luminance(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); }

export function toOklch(hex) {
  const [r, g, b] = hexToRgb(hex).map(lin);
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  const L = 0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s;
  const A = 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s;
  const B = 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s;
  return [L, Math.hypot(A, B), ((Math.atan2(B, A) * 180) / Math.PI + 360) % 360];
}
function oklchToLinear(L, C, H) {
  const a = C * Math.cos((H * Math.PI) / 180), b = C * Math.sin((H * Math.PI) / 180);
  const l = Math.pow(L + 0.3963377774 * a + 0.2158037573 * b, 3);
  const m = Math.pow(L - 0.1055613458 * a - 0.0638541728 * b, 3);
  const s = Math.pow(L - 0.0894841775 * a - 1.291485548 * b, 3);
  return [4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s, -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s, -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s];
}
/** OKLCH → hex, reducing chroma until the colour fits in sRGB (hue and lightness kept). */
export function oklch(L, C, H) {
  let c = Math.max(0, C), rgb = oklchToLinear(L, c, H);
  while (c > 0 && rgb.some((x) => x < -1e-4 || x > 1 + 1e-4)) { c -= 0.002; rgb = oklchToLinear(L, c, H); }
  return rgbToHex(rgb.map((x) => gam(Math.max(0, Math.min(1, x)))));
}

// Fixed neutrals the formula is tested against (same in every institution).
export const NEUTRALS = {
  light: { surface: '#ffffff', surfaceSecondary: '#f3f5f8', inkTertiary: '#646e7e' },
  dark: { surface: '#0f1216', surfaceSecondary: '#1a1e24', inkTertiary: '#8e97a5' },
};

/**
 * Derive every accent token for one brand colour.
 * Returns { light: {token: hex}, dark: {token: hex} } using still.'s token names.
 */
export function derive(brand, opts = {}) {
  const [Lb, Cb, H] = toOklch(brand);

  // ---- Light ----
  // accent: the brand, darkened in lightness until it holds 4.5:1 on surface-secondary (and so on white, and under white text).
  let L = Lb, acc = oklch(L, Cb, H);
  while (contrast(acc, NEUTRALS.light.surfaceSecondary) < 4.5 && L > 0) { L -= 0.005; acc = oklch(L, Cb, H); }
  const [La, Ca] = toOklch(acc);
  const light = {
    accent: acc,
    'accent-pressed': oklch(La < 0.35 ? La + 0.07 : La - 0.07, Ca, H),
    'on-accent': '#ffffff',
    'surface-accent': oklch(0.965, Math.min(Ca, 0.025), H),
    'surface-accent-strong': oklch(0.925, Math.min(Ca, 0.05), H),
    'surface-accent-pressed': oklch(0.88, Math.min(Ca, 0.07), H),
    'accent-ink': oklch(Math.min(La - 0.06, 0.42), Ca, H),
    'chart-you': La < 0.45 ? oklch(0.45, Ca, H) : acc,
  };
  [0.95, 0.87, 0.77, 0.66, 0.55, 0.44, 0.34].forEach((l, i) => {
    const c = Math.min(Math.max(Cb, 0.08), 0.16) * (l > 0.9 ? 0.35 : l > 0.8 ? 0.7 : 1);
    light[`chart-seq-${(i + 1) * 100}`] = oklch(l, c, H);
  });

  // ---- Dark ----
  // A light, soft pastel fill with a deep same-hue label: glows on dark without vibrating.
  const cap = (x) => Math.min(Cb, x);
  let labelL = 0.27, fill = oklch(0.8, cap(0.1), H), label = oklch(labelL, cap(0.11), H);
  while (contrast(label, fill) < 7 && labelL > 0.12) { labelL -= 0.01; label = oklch(labelL, cap(0.11), H); }
  const dark = {
    accent: fill,
    'accent-pressed': oklch(0.71, cap(0.11), H),
    'on-accent': label,
    'surface-accent': oklch(0.3, cap(0.06), H),
    'surface-accent-strong': oklch(0.4, cap(0.085), H),
    'surface-accent-pressed': oklch(0.46, cap(0.095), H),
    'accent-ink': oklch(0.86, cap(0.08), H),
    'chart-you': oklch(0.68, Math.max(cap(0.14), Math.min(Cb, 0.1)), H),
  };
  [0.25, 0.33, 0.42, 0.52, 0.62, 0.73, 0.85].forEach((l, i) => {
    dark[`chart-seq-${(i + 1) * 100}`] = oklch(l, cap(0.14) * (l < 0.3 ? 0.6 : 1), H);
  });
  // ---- Highlight (marked for review, "come back to this") ----
  const hl = deriveHighlight(Lb, Cb, H, opts.highlight);
  Object.assign(light, hl.light);
  Object.assign(dark, hl.dark);
  return { light, dark };
}

/** Macaw yellow — the default highlight. Sits beside blue, purple, green, teal and most reds the way the hyacinth macaw's eye ring sits on its feathers. */
export const MACAW = '#f2c41a';
const MACAW_HUE = 92; // OKLCH hue of MACAW

/** Pick the darker or lighter label that reads on a fill (dark ink first). */
function labelFor(fill, H) {
  const darkInk = oklch(0.25, 0.04, H), light = '#ffffff';
  return contrast(darkInk, fill) >= contrast(light, fill) ? darkInk : light;
}

/**
 * Highlight for "marked for review".
 * 1. Default: macaw yellow with a dark icon.
 * 2. If the brand's own hue is within 45° of that yellow (orange, amber, gold, mustard, lime), yellow would vanish
 *    into the brand — use a deep shade of the brand instead (light) / a light tint of it (dark).
 * 3. An institution can pass its own `highlight` hex; the label colour is still calculated.
 */
export function deriveHighlight(Lb, Cb, H, override) {
  if (override) {
    const [Lo, Co, Ho] = toOklch(override);
    const lightFill = override, darkFill = Lo < 0.6 ? oklch(0.82, Math.min(Co, 0.12), Ho) : override;
    return { light: { highlight: lightFill, 'on-highlight': labelFor(lightFill, Ho) }, dark: { highlight: darkFill, 'on-highlight': labelFor(darkFill, Ho) } };
  }
  const d = Math.abs(((H - MACAW_HUE + 540) % 360) - 180);
  if (Cb < 0.04 || d >= 45) {
    return { light: { highlight: MACAW, 'on-highlight': labelFor(MACAW, MACAW_HUE) }, dark: { highlight: MACAW, 'on-highlight': labelFor(MACAW, MACAW_HUE) } };
  }
  const lightFill = oklch(0.4, Math.min(Math.max(Cb, 0.09), 0.14), H);
  const darkFill = oklch(0.86, Math.min(Cb, 0.1), H);
  return { light: { highlight: lightFill, 'on-highlight': labelFor(lightFill, H) }, dark: { highlight: darkFill, 'on-highlight': labelFor(darkFill, H) } };
}

/** Contrast report for a derived theme — every pair the formula promises. */
export function check(t) {
  const N = NEUTRALS, r = [];
  const add = (name, a, b, min) => r.push({ name, ratio: +contrast(a, b).toFixed(2), min, pass: contrast(a, b) >= min });
  add('light: accent on surface-secondary', t.light.accent, N.light.surfaceSecondary, 4.5);
  add('light: on-accent on accent', t.light['on-accent'], t.light.accent, 4.5);
  add('light: accent-ink on surface-accent-strong', t.light['accent-ink'], t.light['surface-accent-strong'], 4.5);
  add('light: accent-ink on surface-accent-pressed', t.light['accent-ink'], t.light['surface-accent-pressed'], 4.5);
  add('light: ink-tertiary on surface-accent', N.light.inkTertiary, t.light['surface-accent'], 4.5);
  add('dark: on-accent on accent', t.dark['on-accent'], t.dark.accent, 4.5);
  add('dark: accent on surface', t.dark.accent, N.dark.surface, 4.5);
  add('dark: accent-pressed (ledge) on surface', t.dark['accent-pressed'], N.dark.surface, 3);
  add('dark: accent-ink on surface-accent-strong', t.dark['accent-ink'], t.dark['surface-accent-strong'], 4.5);
  add('dark: accent-ink on surface-accent-pressed', t.dark['accent-ink'], t.dark['surface-accent-pressed'], 4.5);
  add('dark: ink-tertiary on surface-accent', N.dark.inkTertiary, t.dark['surface-accent'], 4.5);
  add('light: on-highlight on highlight', t.light['on-highlight'], t.light.highlight, 4.5);
  add('dark: on-highlight on highlight', t.dark['on-highlight'], t.dark.highlight, 4.5);
  add('dark: highlight on surface', t.dark.highlight, N.dark.surface, 3);
  return r;
}

/**
 * Apply an institution's brand colour at runtime: writes the derived tokens as CSS custom
 * properties for both themes. `scope` is a CSS selector (default: the whole document).
 */
export function apply(brand, scope = ':root', opts = {}) {
  const t = derive(brand, opts);
  const block = (sel, o) => `${sel}{${Object.entries(o).map(([k, v]) => `--${k}:${v}`).join(';')}}`;
  const css = block(`${scope}, ${scope}[data-theme="light"], [data-theme="light"] ${scope === ':root' ? '' : scope}`.trim(), t.light) +
    block(`[data-theme="dark"]${scope === ':root' ? '' : ' ' + scope}, ${scope}[data-theme="dark"]`, t.dark);
  let el = document.getElementById('still-theme');
  if (!el) { el = document.createElement('style'); el.id = 'still-theme'; document.head.appendChild(el); }
  el.textContent = css;
  return t;
}


// ---- CLI: node derive.mjs "#1d6b5f" [--highlight "#hex"] > brand.json ----
if (typeof process !== 'undefined' && process.argv && import.meta.url === `file://${process.argv[1]}`) {
  const args = process.argv.slice(2);
  const brand = args[0];
  if (!brand || !/^#?[0-9a-f]{6}$/i.test(brand)) { console.error('Usage: node derive.mjs "#1d6b5f" [--highlight "#f2c41a"]'); process.exit(1); }
  const hi = args.indexOf('--highlight');
  const opts = hi > -1 ? { highlight: args[hi + 1] } : {};
  const tokens = derive(brand.startsWith('#') ? brand : '#' + brand, opts);
  const report = check(tokens);
  const failed = report.filter((r) => !r.pass);
  console.log(JSON.stringify({ brand, light: tokens.light, dark: tokens.dark, contrast: { pass: failed.length === 0, failed } }, null, 2));
  if (failed.length) process.exitCode = 2;
}
