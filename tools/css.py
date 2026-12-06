import json,re,pathlib
DS=pathlib.Path(__file__).resolve().parent.parent/'design-system'
t=json.load(open(DS/'tokens.json'))
esc=lambda n:n.replace('.','\\.')
def v(x):
    m=re.fullmatch(r'\{(.+)\}',x);return f'var(--{esc(m.group(1))})' if m else x
L=['/* still. — generated from tokens.json */']
for f in t['type']['fonts']:
    L.append(f"@font-face {{ font-family: \"{f['family']}\"; src: url(\"{f['file']}\") format(\"woff2\"); font-weight: {f['weight']}; font-style: normal; font-display: swap; }}")
th=t['color']['themes'][0]['id']
L.append(f':root, [data-theme="{th}"] {{')
sv=lambda x,th: x if isinstance(x,str) else x.get(th, x[list(x)[0]])
for c in t['color']['tokens']: L.append(f"  --{esc(c['name'])}: {v(c['value'][th])};")
for s in t['shadow']['tokens']: L.append(f"  --{esc(s['name'])}: {sv(s['value'],th)};")
L.append('}')
for T in t['color']['themes'][1:]:
    tid=T['id']; L.append(f'[data-theme="{tid}"] {{')
    for c in t['color']['tokens']:
        val=c['value'].get(tid, c['value'][th])
        L.append(f"  --{esc(c['name'])}: {v(val)};")
    for s in t['shadow']['tokens']:
        if not isinstance(s['value'],str): L.append(f"  --{esc(s['name'])}: {sv(s['value'],tid)};")
    L.append('}')
L.append(':root {')
for fam in ['spacing','radius','size','stroke','icon','layer','layout','content','duration','easing']:
    for s in t[fam]['tokens']: L.append(f"  --{esc(s['name'])}: {s['value']};")
for k,s in t['type']['families'].items(): L.append(f"  --font-{k}: {s};")
L.append('}')
for g in t['type']['groups']:
    for s in g['styles']:
        L.append(f".{s['name']} {{ font-family: var(--font-{g['family']}); font-size: {s['fontSize']}; line-height: {s['lineHeight']}; font-weight: {s['fontWeight']};"+(f" letter-spacing: {s['letterSpacing']};" if 'letterSpacing' in s else '')+" }")
open(DS/'tokens.css','w').write('\n'.join(L)+'\n')
