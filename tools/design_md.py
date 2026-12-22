"""Write design-system/DESIGN.md (Google's DESIGN.md format, version alpha).

Generated parts:
- the YAML front matter, from tokens.json
- the component and template lists between the <!-- generated:... --> markers,
  from each component's README.md

Everything else in DESIGN.md is hand-written prose and is kept as it is.
Spec: https://github.com/google-labs-code/design.md/blob/main/docs/spec.md
Check: npx @google/design.md lint design-system/DESIGN.md
"""
import json, re, pathlib

DS = pathlib.Path(__file__).resolve().parent.parent / 'design-system'
OUT = DS / 'DESIGN.md'
t = json.load(open(DS / 'tokens.json'))
THEMES = [th['id'] for th in t['color']['themes']]

# ---------- colours: resolve {references} per theme to literal values ----------
colors = {c['name']: c['value'] for c in t['color']['tokens']}

def colour(name, theme, seen=()):
    val = colors[name]
    raw = val.get(theme, val[THEMES[0]])
    m = re.fullmatch(r'\{(.+)\}', raw)
    if not m:
        return raw
    if name in seen:
        raise ValueError(f'reference loop at {name}')
    return colour(m.group(1), theme, seen + (name,))

def q(s):
    return '"' + str(s).replace('\\', '\\\\').replace('"', '\\"') + '"'

def key(k):
    return q(k) if re.search(r'[^A-Za-z0-9_-]', k) else k

L = ['---', 'version: alpha', 'name: still.',
     'description: ' + q('Mobile design system for Testpress white-labelled LMS apps. '
                         'Each institution supplies a brand colour; the accent tokens are derived from it.'),
     'colors:']
for th in THEMES:
    L.append(f'  {th}:')
    L.append(f'    primary: {q(colour("accent", th))}')
    L.append(f'    on-primary: {q(colour("on-accent", th))}')
    for name in colors:
        L.append(f'    {key(name)}: {q(colour(name, th))}')

# ---------- typography ----------
L.append('typography:')
fam = t['type']['families']
for g in t['type']['groups']:
    family = fam[g['family']].split(',')[0].strip()
    for s in g['styles']:
        L.append(f'  {key(s["name"])}:')
        L.append(f'    fontFamily: {family}')
        L.append(f'    fontSize: {s["fontSize"]}')
        L.append(f'    fontWeight: {s["fontWeight"]}')
        L.append(f'    lineHeight: {s["lineHeight"]}')
        if 'letterSpacing' in s:
            L.append(f'    letterSpacing: {s["letterSpacing"]}')

# ---------- radii, spacing ----------
L.append('rounded:')
for s in t['radius']['tokens']:
    L.append(f'  {key(s["name"])}: {s["value"]}')
L.append('spacing:')
for fam_ in ['spacing', 'layout']:
    for s in t[fam_]['tokens']:
        v = s['value']
        L.append(f'  {key(s["name"])}: {v if re.fullmatch(r"[0-9.]+(px|em|rem)?", v) else q(v)}')

# ---------- motion: purpose names, built from duration and easing tokens ----------
dur = {s['name']: s['value'] for s in t['duration']['tokens']}
ease = {s['name']: s['value'] for s in t['easing']['tokens']}
MOTION = [  # (name, duration token, easing token) as stated in the brand book's Motion section
    ('state-change', 'duration-short', 'ease-standard'),
    ('press', 'duration-instant', 'ease-standard'),
    ('release', 'duration-release', 'ease-standard'),
    ('surface-enter', 'duration-medium', 'ease-enter'),
    ('surface-exit', 'duration-exit', 'ease-exit'),
    ('screen-push', 'duration-long', 'ease-standard'),
]
L.append('motion:')
for name, d, e in MOTION:
    L += [f'  {name}:', f'    duration: {dur[d]}', '    delay: 0ms', f'    timingFunction: {q(ease[e])}']

# ---------- components: values taken from components/bundle.css (light theme) ----------
# Transparent fills are given as `surface`, the background they sit on, so contrast checks are meaningful.
C = 'colors.light.'
COMPONENTS = {
    'button-primary': dict(backgroundColor=C + 'accent', textColor=C + 'on-accent', typography='typography.label-l',
                           rounded='rounded.radius-md', height='button-height', padding='28px'),
    'button-primary-pressed': dict(backgroundColor=C + 'accent-pressed'),
    'button-tonal': dict(backgroundColor=C + 'surface-accent-strong', textColor=C + 'accent-ink',
                         typography='typography.label-l', rounded='rounded.radius-md', height='button-height'),
    'button-tonal-pressed': dict(backgroundColor=C + 'surface-accent-pressed'),
    'button-secondary': dict(backgroundColor=C + 'surface', textColor=C + 'ink-button',
                             typography='typography.label-l', rounded='rounded.radius-md', height='button-height'),
    'button-text': dict(backgroundColor=C + 'surface', textColor=C + 'accent', typography='typography.label-l',
                        rounded='rounded.radius-md', padding='spacing.space-3'),
    'button-danger': dict(backgroundColor=C + 'danger', textColor=C + 'on-danger', rounded='rounded.radius-md'),
    'chip': dict(backgroundColor=C + 'surface', textColor=C + 'ink', typography='typography.label',
                 rounded='rounded.radius-full', height='36px', padding='spacing.space-4'),
    'chip-selected': dict(backgroundColor=C + 'surface-accent-strong', textColor=C + 'accent-ink'),
    'text-field': dict(backgroundColor=C + 'surface', textColor=C + 'ink', rounded='rounded.radius-md',
                       height='button-height', padding='spacing.space-4'),
    'search-field': dict(backgroundColor=C + 'surface-secondary', textColor=C + 'ink-secondary',
                         rounded='rounded.radius-full', height='48px'),
    'list-row': dict(textColor=C + 'ink', typography='typography.item', height='56px'),
    'quick-action-tile': dict(backgroundColor=C + 'surface-accent', textColor=C + 'accent-ink',
                              rounded='rounded.radius-lg', size='64px'),
    'status-pill': dict(typography='typography.body-s', rounded='rounded.radius-full', height='28px',
                        padding='spacing.space-3'),
    'card': dict(rounded='rounded.radius-lg'),
    'bottom-sheet': dict(backgroundColor=C + 'surface-raised', rounded='rounded.radius-xl'),
    'dialog': dict(backgroundColor=C + 'surface-raised', rounded='rounded.radius-xl', padding='spacing.space-6',
                   width='320px'),
    'snackbar': dict(backgroundColor=C + 'surface-inverse', textColor=C + 'ink-inverse', height='48px'),
}
sizes = {s['name']: s['value'] for s in t['size']['tokens']}
L.append('components:')
for comp, props in COMPONENTS.items():
    L.append(f'  {comp}:')
    for p, v in props.items():
        if v in sizes:
            v = sizes[v]
        elif re.match(r'(colors|typography|rounded|spacing)\.', v):
            parts = v.split('.')
            v = '{' + '.'.join(parts[:-1] + [parts[-1]]) + '}'
        L.append(f'    {p}: {q(v)}')
L.append('---')
front = '\n'.join(L) + '\n'

# ---------- component and template lists ----------
src = (DS / 'components/src/index.jsx').read_text()
exported = set(re.findall(r'\b([A-Z]\w+)\b', re.search(r'window\.Still\s*=\s*\{(.*?)\};', src, re.S).group(1)))

def first_line(name):
    p = DS / 'components' / name / 'README.md'
    if not p.exists():
        return ''
    for line in p.read_text().splitlines():
        line = line.strip()
        if line and not line.startswith('#'):
            return line
    return ''

def entry(name):
    desc = first_line(name)
    desc = re.sub(r'^\*\*[^*]+ template:\*\*\s*', '', desc)
    desc = desc[:1].upper() + desc[1:]
    return f'- `{name}` → `@components/{name}/README.md`' + (f': {desc}' if desc else '')

names = sorted(p.name for p in (DS / 'components').iterdir() if p.is_dir() and p.name != 'src')
comps = [entry(n) for n in names if n in exported]
temps = [entry(n) for n in names if n.startswith('Template')]

def fill(body, tag, lines):
    pat = re.compile(rf'(<!-- generated:{tag} -->\n).*?(<!-- /generated:{tag} -->)', re.S)
    if not pat.search(body):
        raise SystemExit(f'DESIGN.md: missing <!-- generated:{tag} --> markers')
    return pat.sub(lambda m: m.group(1) + '\n'.join(lines) + '\n' + m.group(2), body)

text = OUT.read_text()
body = re.sub(r'\A---\n.*?\n---\n', '', text, count=1, flags=re.S)
body = fill(body, 'components', comps)
body = fill(body, 'templates', temps)
OUT.write_text(front + body)
print(f'DESIGN.md — {len(comps)} components, {len(temps)} templates')
