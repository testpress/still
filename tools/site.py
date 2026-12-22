# Builds a static site of every preview and guideline, for GitHub Pages.
# Run: python3 tools/site.py  →  site/  (open site/index.html, or serve the folder).
# Needs: Python 3.9+, and `pip install markdown` for the guidelines (falls back to plain text without it).
import html, json, pathlib, re, shutil

ROOT = pathlib.Path(__file__).resolve().parent.parent
DS = ROOT / 'design-system'
OUT = ROOT / 'site'
try:
    import markdown
    md = lambda s: markdown.markdown(s, extensions=['tables', 'fenced_code'])
except ImportError:
    md = lambda s: f'<pre>{html.escape(s)}</pre>'

REACT = ('https://unpkg.com/react@18.3.1/umd/react.production.min.js', 'https://unpkg.com/react-dom@18.3.1/umd/react-dom.production.min.js')
# Satoshi isn't in the repo (licence) — the site loads it from Fontshare's own CSS API instead.
FONT = 'https://api.fontshare.com/v2/css?f[]=satoshi@400,500&display=swap'
ORDER = ['Start here', 'Foundations', 'Templates', 'Actions', 'Navigation', 'Content', 'Inputs', 'Learning', 'Live', 'Feedback', 'Overlays', 'Commerce', 'AI']
SKIP = {'Cover'}
# Human-readable page titles. Component names stay visible on each component page.
TITLES = {
    'GettingStarted': 'Getting started', 'Charts': 'Charts', 'Corners': 'Corner radii', 'Icon': 'Icons', 'Layout': 'Layout across window sizes',
    'PatternSurface': 'Patterns', 'ScienceContent': 'Maths and science', 'Scripts': 'Indian scripts', 'SpacingRhythm': 'Spacing',
    'Theming': 'Institutional theming', 'Transitions': 'Motion and transitions', 'TypeHierarchy': 'Type hierarchy',
    'BottomNav': 'Bottom navigation', 'NavRail': 'Navigation rail', 'TemplateLive': 'Live class template',
    'AiAnswer': 'AI answer', 'AiMark': 'AI mark', 'AiComposer': 'AI composer', 'OtpField': 'OTP field', 'KeyMoments': 'Key moments',
    'TemplateAi': 'AI template', 'TemplateMockTest': 'Mock test template', 'TemplateCourseDetails': 'Course details template',
    'TemplateSignIn': 'Sign-in template', 'TemplateStates': 'App states template', 'TemplateProfile': 'Profile and settings template',
    'TemplateCheckout': 'Buying a course template', 'TemplateCourses': 'Course listing template', 'TemplateReview': 'Solutions review template', 'TemplateRevise': 'Mistakes and saved questions template',
}

def title_for(name):
    if name in TITLES: return TITLES[name]
    words = re.sub(r'(?<!^)([A-Z])', r' \1', name[8:] if name.startswith('Template') else name).split()
    t = ' '.join([words[0]] + [w.lower() for w in words[1:]])
    return t + ' template' if name.startswith('Template') else t

BRANDS = [('#1f5fd1', 'Blue'), ('#0b7a55', 'Green'), ('#d9480f', 'Orange'), ('#6a3fb5', 'Purple'), ('#b3122e', 'Maroon')]

def head(title, depth):
    up = '../' * depth
    return f'''<!doctype html><html lang="en" data-theme="light"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1"><title>{html.escape(title)} — still.</title>
<script>(function(){{var q=new URLSearchParams(location.search),t=q.get('theme')||localStorage.getItem('still-theme')||'light';document.documentElement.setAttribute('data-theme',t);}})();</script>
<link rel="stylesheet" href="{FONT}"><link rel="stylesheet" href="{up}ds/tokens.css"><link rel="stylesheet" href="{up}ds/components/bundle.css"><link rel="stylesheet" href="{up}site.css">
<script src="{REACT[0]}" crossorigin></script><script src="{REACT[1]}" crossorigin></script><script src="{up}ds/components/bundle.js"></script>
<script>(function(){{var b=new URLSearchParams(location.search).get('brand')||localStorage.getItem('still-brand');if(b&&window.Still)Still.theme.apply(b);}})();</script>
</head><body>'''

def bar(depth, crumb=''):
    up = '../' * depth
    opts = ''.join(f'<option value="{h}">{n}</option>' for h, n in BRANDS)
    return f'''<header class="sx-bar"><a class="sx-logo title-m" href="{up}index.html">still.</a>{crumb}
<span class="sx-sp"></span>
<label class="sx-ctl body-s">Institute colour <select id="sx-brand">{opts}</select></label>
<button class="sx-ctl sx-theme body-s" id="sx-theme" type="button">Dark</button></header>
<script>(function(){{var r=document.documentElement,b=document.getElementById('sx-theme'),s=document.getElementById('sx-brand');
function lab(){{b.textContent=r.getAttribute('data-theme')==='dark'?'Light':'Dark';}}lab();
s.value=localStorage.getItem('still-brand')||'#1f5fd1';
b.onclick=function(){{var t=r.getAttribute('data-theme')==='dark'?'light':'dark';localStorage.setItem('still-theme',t);location.reload();}};
s.onchange=function(){{localStorage.setItem('still-brand',s.value);location.reload();}};}})();</script>'''

def main():
    if OUT.exists(): shutil.rmtree(OUT)
    (OUT / 'c').mkdir(parents=True)
    # The system itself, as published (no fonts — see FONT).
    shutil.copytree(DS, OUT / 'ds', ignore=shutil.ignore_patterns('fonts', 'src', '*.md', 'exports'))
    (OUT / '.nojekyll').write_text('')
    (OUT / 'site.css').write_text(CSS)
    cards = []
    for d in sorted((DS / 'components').iterdir()):
        pv = d / 'preview.html'
        if not pv.exists(): continue
        src = pv.read_text()
        m = re.search(r'@dsCard group="([^"]+)" height=(\d+) width=(\d+)(?: subtitle="([^"]*)")?', src)
        group, h, w, sub = (m.group(1), int(m.group(2)), int(m.group(3)), m.group(4)) if m else ('Other', 600, 960, None)
        name = d.name
        if name in SKIP: continue
        nice = title_for(name)
        is_comp = not name.startswith('Template') and group not in ('Start here', 'Foundations')
        guide = (d / 'README.md').read_text() if (d / 'README.md').exists() else ''
        page = head(nice, 1) + bar(1, f'<span class="sx-crumb body">/ {html.escape(group)} / {html.escape(nice)}</span>')
        page += f'<main class="sx-main"><h1 class="headline">{html.escape(nice)}</h1>'
        if sub: page += f'<p class="body-l sx-sub">{html.escape(sub)}</p>'
        if is_comp: page += f'<p class="body-s sx-code">Component: <code>{name}</code></p>'
        page += f'<div class="sx-stage" style="width:{w}px;min-height:{h}px">{src}</div>'
        if guide: page += f'<article class="sx-guide body">{md(guide)}</article>'
        page += '</main></body></html>'
        (OUT / 'c' / f'{name}.html').write_text(page)
        cards.append((group, nice, name, sub))
    # Brand book
    book = head('Brand book', 0) + bar(0, '<span class="sx-crumb body">/ Brand book</span>') + f'<main class="sx-main"><article class="sx-guide sx-book body">{md((DS / "README.md").read_text())}</article></main></body></html>'
    (OUT / 'book.html').write_text(book)
    # Index
    groups = sorted({g for g, *_ in cards}, key=lambda g: (ORDER.index(g) if g in ORDER else 99, g))
    idx = head('Design system', 0) + bar(0) + '''<main class="sx-main"><h1 class="display">still.</h1>
<p class="body-l sx-sub">Clarity through restraint. The mobile design system for Testpress white-label learning apps.</p>
<p class="body sx-sub">Use the controls at the top to choose an institute colour and a light or dark theme. Every page uses your choice.</p>
<p class="body"><a class="sx-link" href="book.html">Read the brand book →</a></p>'''
    for g in groups:
        idx += f'<section class="sx-group"><h2 class="title-l">{html.escape(g)}</h2><ul class="sx-list">'
        for _, nice, name, sub in sorted([c for c in cards if c[0] == g], key=lambda c: c[1]):
            idx += f'<li><a href="c/{name}.html"><span class="item">{html.escape(nice)}</span>' + (f'<span class="body-s">{html.escape(sub)}</span>' if sub else '') + '</a></li>'
        idx += '</ul></section>'
    idx += '<footer class="sx-foot body-s">Icons: Phosphor (MIT). Typeface: Satoshi by Indian Type Foundry, via Fontshare. Built from github.com/testpress/still.</footer></main></body></html>'
    (OUT / 'index.html').write_text(idx)
    print(f'site/ — {len(cards)} pages')

CSS = '''
html,body{margin:0;background:var(--surface);color:var(--ink);font-family:var(--font-sans)}
.sx-bar{position:sticky;top:0;z-index:50;display:flex;align-items:center;gap:16px;padding:12px 32px;background:var(--surface);box-shadow:inset 0 -1px 0 var(--border-subtle)}
.sx-logo{color:var(--ink);text-decoration:none}
.sx-crumb{color:var(--ink-secondary)}
.sx-sp{flex:1}
.sx-ctl{display:inline-flex;align-items:center;gap:8px;color:var(--ink-secondary)}
.sx-ctl select,.sx-theme{font:inherit;color:var(--ink);background:var(--surface-secondary);border:0;border-radius:999px;padding:6px 12px;cursor:pointer}
.sx-main{padding:40px 32px 80px;max-width:2400px}
.sx-main h1{margin:0}
.sx-sub{color:var(--ink-secondary);margin:8px 0 24px;max-width:720px}\n.sx-code{color:var(--ink-tertiary);margin:-16px 0 24px}\n.sx-code code{font-size:.95em}
.sx-link{color:var(--accent)}
.sx-stage{position:relative;max-width:none;margin:8px 0 48px;padding:24px 20px;border-radius:16px;box-shadow:0 0 0 1px var(--border-subtle);overflow:auto}
.sx-stage #root{padding:0}
.sx-guide{max-width:760px;color:var(--ink-body)}
.sx-guide h1,.sx-guide h2,.sx-guide h3{color:var(--ink);font-weight:500}
.sx-guide code{font-size:.9em;background:var(--surface-secondary);padding:1px 5px;border-radius:6px}
.sx-guide pre{background:var(--surface-secondary);padding:12px 16px;border-radius:12px;overflow:auto}
.sx-guide table{border-collapse:collapse}.sx-guide th,.sx-guide td{padding:6px 12px 6px 0;text-align:left;box-shadow:inset 0 -1px 0 var(--border-subtle)}
.sx-guide a{color:var(--accent)}
.sx-group{margin-top:40px}
.sx-group h2{margin:0 0 12px}
.sx-list{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:8px}
.sx-list a{display:grid;gap:2px;padding:12px 16px;border-radius:12px;background:var(--surface-secondary);color:var(--ink);text-decoration:none;height:100%;box-sizing:border-box}
.sx-list a:hover{background:var(--surface-tertiary)}
.sx-list .body-s{color:var(--ink-secondary)}
.sx-foot{margin-top:64px;color:var(--ink-tertiary)}
'''

if __name__ == '__main__':
    main()
