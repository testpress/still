"""Generate native token files (Flutter, Jetpack Compose, SwiftUI) from tokens.json."""
import json, re, os
import pathlib
ROOT = str(pathlib.Path(__file__).resolve().parent.parent / 'design-system')
t = json.load(open(f'{ROOT}/tokens.json'))
OUT = f'{ROOT}/exports'
for d in ['flutter', 'compose', 'swiftui', 'brand']:
    os.makedirs(f'{OUT}/{d}', exist_ok=True)

colors = {c['name']: c['value'] for c in t['color']['tokens']}
THEMES = [th['id'] for th in t['color']['themes']]

def resolve(name, th, depth=0):
    v = colors[name].get(th, colors[name][THEMES[0]])
    m = re.fullmatch(r'\{(.+)\}', v)
    return resolve(m.group(1), th, depth + 1) if m else v

def rgba(v):
    """-> (r,g,b,a) 0-255 ints and alpha float"""
    if v.startswith('#'):
        h = v[1:]
        return int(h[0:2], 16), int(h[2:4], 16), int(h[4:6], 16), 1.0
    m = re.fullmatch(r'rgba\(\s*(\d+),\s*(\d+),\s*(\d+),\s*([\d.]+)\s*\)', v)
    return int(m[1]), int(m[2]), int(m[3]), float(m[4])

def argb_hex(v):
    r, g, b, a = rgba(v)
    return f'0x{round(a * 255):02X}{r:02X}{g:02X}{b:02X}'

def camel(n):
    n = n.replace('.', '_')
    parts = re.split(r'[-_]', n)
    out = parts[0] + ''.join(p[:1].upper() + p[1:] for p in parts[1:])
    if out[0].isdigit():
        out = 'x' + out
    return out

px = lambda s: float(str(s).replace('px', ''))
ms = lambda s: int(str(s).replace('ms', ''))
def bez(s):
    return [float(x) for x in re.findall(r'[\d.]+', s)]
def shadow_layers(s):
    if s == 'none':
        return []
    out = []
    for part in re.split(r',\s*(?=\d)', s):
        m = re.match(r'(-?[\d.]+)(?:px)?\s+(-?[\d.]+)(?:px)?\s+([\d.]+)(?:px)?\s+(rgba\([^)]+\))', part.strip())
        if m:
            out.append((float(m[1]), float(m[2]), float(m[3]), m[4]))
    return out

def fam(name):
    return [(s['name'], s['value']) for s in t[name]['tokens']]

styles = [s for g in t['type']['groups'] for s in g['styles']]
def ls_px(s):
    l = s.get('letterSpacing')
    if not l:
        return 0.0
    return round(float(l.replace('em', '')) * px(s['fontSize']), 3)

HEADER = 'still. design tokens — generated from tokens.json. Do not edit by hand; regenerate.'

# ---------------- Flutter ----------------
F = [f'// {HEADER}', "import 'package:flutter/material.dart';", '', '/// Colours for one theme. Use StillColors.light / StillColors.dark, then override the accent set per institute with [withBrand].',
     '@immutable', 'class StillColors extends ThemeExtension<StillColors> {']
names = list(colors)
F.append('  const StillColors({' + ', '.join(f'required this.{camel(n)}' for n in names) + '});')
for n in names:
    F.append(f'  final Color {camel(n)};')
for th in THEMES:
    F.append(f'  static const {th} = StillColors(')
    for n in names:
        F.append(f'    {camel(n)}: Color({argb_hex(resolve(n, th))}),')
    F.append('  );')
F.append('  /// Apply an institute brand: a map of token name -> hex, from brand.json (see exports/brand).')
F.append('  StillColors withBrand(Map<String, String> b) {')
F.append('    Color c(String k, Color d) => b[k] == null ? d : Color(int.parse(\'FF\' + b[k]!.substring(1), radix: 16));')
F.append('    return StillColors(' + ', '.join(f"{camel(n)}: c('{n}', {camel(n)})" for n in names) + ');')
F.append('  }')
F.append('  @override StillColors copyWith() => this;')
F.append('  @override StillColors lerp(StillColors? other, double t) => t < 0.5 ? this : (other ?? this);')
F.append('}')
F.append('')
def dart_class(cls, items, fmt, doc=''):
    L = [f'/// {doc}' if doc else None, f'abstract final class {cls} {{']
    for n, v in items:
        L.append(f'  static const {camel(n)} = {fmt(v)};')
    L.append('}')
    return [x for x in L if x is not None]
F += dart_class('StillSpace', fam('spacing'), lambda v: f'{px(v)}', '4-point grid.')
F += dart_class('StillRadius', fam('radius'), lambda v: f'{px(v)}')
F += dart_class('StillStroke', fam('stroke'), lambda v: f'{px(v)}')
F += dart_class('StillSize', fam('size'), lambda v: f'{px(v)}')
F += dart_class('StillIcon', fam('icon'), lambda v: f'{px(v)}')
F += dart_class('StillDuration', fam('duration'), lambda v: f'Duration(milliseconds: {ms(v)})')
F += dart_class('StillEasing', fam('easing'), lambda v: 'Cubic(' + ', '.join(str(x) for x in bez(v)) + ')')
F += ['/// Type scale. Satoshi for Latin; Noto Sans for Indian scripts (set as fontFamilyFallback).', 'abstract final class StillType {',
      "  static const _fallback = ['Noto Sans Devanagari', 'Noto Sans Tamil', 'Noto Sans Telugu', 'Noto Sans Kannada', 'Noto Sans Malayalam', 'Noto Sans Bengali', 'Noto Sans Gujarati', 'Noto Sans Gurmukhi', 'Noto Sans Oriya'];"]
for s in styles:
    F.append(f"  static const {camel(s['name'])} = TextStyle(fontFamily: 'Satoshi', fontFamilyFallback: _fallback, fontSize: {px(s['fontSize'])}, height: {round(px(s['lineHeight']) / px(s['fontSize']), 4)}, fontWeight: FontWeight.w{s['fontWeight']}, letterSpacing: {ls_px(s)});")
F.append('}')
F.append('')
F.append('/// Elevation as BoxShadow lists, per theme.')
F.append('abstract final class StillElevation {')
for s in t['shadow']['tokens']:
    for th in THEMES:
        v = s['value'] if isinstance(s['value'], str) else s['value'].get(th, list(s['value'].values())[0])
        layers = shadow_layers(v)
        F.append(f"  static const {camel(s['name'])}{th.capitalize()} = <BoxShadow>[" + ', '.join(f'BoxShadow(offset: Offset({x}, {y}), blurRadius: {b}, color: Color({argb_hex(c)}))' for x, y, b, c in layers) + '];')
F.append('}')
open(f'{OUT}/flutter/still_tokens.dart', 'w').write('\n'.join(F) + '\n')

# ---------------- Compose ----------------
K = [f'// {HEADER}', 'package still.tokens', '', 'import androidx.compose.animation.core.CubicBezierEasing', 'import androidx.compose.runtime.Immutable',
     'import androidx.compose.ui.graphics.Color', 'import androidx.compose.ui.text.TextStyle', 'import androidx.compose.ui.text.font.FontWeight',
     'import androidx.compose.ui.unit.dp', 'import androidx.compose.ui.unit.sp', '',
     '/** Colours for one theme. Provide via a CompositionLocal; override the accent set per institute with withBrand(). */', '@Immutable', 'data class StillColors(']
K += [f'    val {camel(n)}: Color,' for n in names]
K.append(') {')
K.append('    /** Apply an institute brand: token name -> hex, from brand.json (see exports/brand). */')
K.append('    fun withBrand(b: Map<String, String>): StillColors {')
K.append('        fun c(k: String, d: Color) = b[k]?.let { Color(android.graphics.Color.parseColor(it)) } ?: d')
K.append('        return StillColors(' + ', '.join(f'c("{n}", {camel(n)})' for n in names) + ')')
K.append('    }')
K.append('    companion object {')
for th in THEMES:
    K.append(f'        val {th.capitalize()} = StillColors(')
    K += [f'            {camel(n)} = Color({argb_hex(resolve(n, th))}),' for n in names]
    K.append('        )')
K.append('    }')
K.append('}')
K.append('')
K.append('val LocalStillColors = androidx.compose.runtime.staticCompositionLocalOf { StillColors.Light }')
K.append('')
def kt_obj(cls, items, fmt):
    return [f'object {cls} {{'] + [f'    val {camel(n)} = {fmt(v)}' for n, v in items] + ['}', '']
num = lambda v: (f'{int(px(v))}' if px(v).is_integer() else f'{px(v)}f')
K += kt_obj('StillSpace', fam('spacing'), lambda v: f'{num(v)}.dp')
K += kt_obj('StillRadius', fam('radius'), lambda v: f'{num(v)}.dp')
K += kt_obj('StillStroke', fam('stroke'), lambda v: f'{num(v)}.dp')
K += kt_obj('StillSize', fam('size'), lambda v: f'{num(v)}.dp')
K += kt_obj('StillIcon', fam('icon'), lambda v: f'{num(v)}.dp')
K += kt_obj('StillDuration', fam('duration'), lambda v: f'{ms(v)}')
K += kt_obj('StillEasing', fam('easing'), lambda v: 'CubicBezierEasing(' + ', '.join(f'{x}f' for x in bez(v)) + ')')
K.append('/** Type scale. Set fontFamily to Satoshi (with Noto Sans fallbacks for Indian scripts) in your FontFamily. */')
K.append('object StillType {')
for s in styles:
    K.append(f"    val {camel(s['name'])} = TextStyle(fontSize = {num(s['fontSize'])}.sp, lineHeight = {num(s['lineHeight'])}.sp, fontWeight = FontWeight.W{s['fontWeight']}, letterSpacing = {ls_px(s)}.sp)")
K.append('}')
open(f'{OUT}/compose/StillTokens.kt', 'w').write('\n'.join(K) + '\n')

# ---------------- SwiftUI ----------------
S = [f'// {HEADER}', 'import SwiftUI', '',
     'private extension Color {', '    init(hex: UInt32, alpha: Double = 1) {',
     '        self.init(.sRGB, red: Double((hex >> 16) & 0xFF) / 255, green: Double((hex >> 8) & 0xFF) / 255, blue: Double(hex & 0xFF) / 255, opacity: alpha)', '    }', '}', '',
     '/// Colours for one theme. Inject via Environment; override the accent set per institute with withBrand(_:).',
     'struct StillColors {']
S += [f'    var {camel(n)}: Color' for n in names]
for th in THEMES:
    S.append(f'    static let {th} = StillColors(')
    rows = []
    for n in names:
        r, g, b, a = rgba(resolve(n, th))
        rows.append(f'        {camel(n)}: Color(hex: 0x{r:02X}{g:02X}{b:02X}' + (f', alpha: {a}' if a < 1 else '') + ')')
    S.append(',\n'.join(rows))
    S.append('    )')
S.append('    /// Apply an institute brand: token name -> hex, from brand.json (see exports/brand).')
S.append('    func withBrand(_ b: [String: String]) -> StillColors {')
S.append('        func c(_ k: String, _ d: Color) -> Color { guard let h = b[k], let v = UInt32(h.dropFirst(), radix: 16) else { return d }; return Color(hex: v) }')
S.append('        var o = self')
for n in names:
    S.append(f'        o.{camel(n)} = c("{n}", {camel(n)})')
S.append('        return o')
S.append('    }')
S.append('}')
S.append('')
S += ['private struct StillColorsKey: EnvironmentKey { static let defaultValue = StillColors.light }', 'extension EnvironmentValues {', '    var stillColors: StillColors {', '        get { self[StillColorsKey.self] }', '        set { self[StillColorsKey.self] = newValue }', '    }', '}', '']
def sw_enum(cls, items, fmt):
    return [f'enum {cls} {{'] + [f'    static let {camel(n)}: {fmt(v)[0]} = {fmt(v)[1]}' for n, v in items] + ['}', '']
S += sw_enum('StillSpace', fam('spacing'), lambda v: ('CGFloat', f'{px(v)}'))
S += sw_enum('StillRadius', fam('radius'), lambda v: ('CGFloat', f'{px(v)}'))
S += sw_enum('StillStroke', fam('stroke'), lambda v: ('CGFloat', f'{px(v)}'))
S += sw_enum('StillSize', fam('size'), lambda v: ('CGFloat', f'{px(v)}'))
S += sw_enum('StillIcon', fam('icon'), lambda v: ('CGFloat', f'{px(v)}'))
S += sw_enum('StillDuration', fam('duration'), lambda v: ('Double', f'{ms(v) / 1000}'))
S.append('enum StillEasing {')
for n, v in fam('easing'):
    a, b, c, d = bez(v)
    S.append(f'    static func {camel(n)}(_ duration: Double) -> Animation {{ .timingCurve({a}, {b}, {c}, {d}, duration: duration) }}')
S.append('}')
S.append('')
S.append('/// Type scale. Register Satoshi in Info.plist; iOS falls back to system fonts for Indian scripts.')
S.append('struct StillTextStyle { let size: CGFloat; let lineHeight: CGFloat; let weight: Font.Weight; let tracking: CGFloat')
S.append('    var font: Font { .custom("Satoshi", size: size).weight(weight) } }')
S.append('enum StillType {')
wmap = {400: '.regular', 500: '.medium', 600: '.semibold', 700: '.bold'}
for s in styles:
    S.append(f"    static let {camel(s['name'])} = StillTextStyle(size: {px(s['fontSize'])}, lineHeight: {px(s['lineHeight'])}, weight: {wmap[int(s['fontWeight'])]}, tracking: {ls_px(s)})")
S.append('}')
open(f'{OUT}/swiftui/StillTokens.swift', 'w').write('\n'.join(S) + '\n')

# ---------------- Brand CLI ----------------
theme = open(f'{ROOT}/components/src/theme.js').read()
cli = theme + r'''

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
'''
open(f'{OUT}/brand/derive.mjs', 'w').write(cli)
print('ok', len(names), 'colours,', len(styles), 'type styles')
