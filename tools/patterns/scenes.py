# Builds the scene patterns: dense 400px tiles of scattered line drawings with fillers. Run: python3 scenes.py → scenes2.json; paste each into src/patterns.jsx.
import sys, os, math, random, json
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from icons import I as I32
from icons48 import I48, I48_FILL, FILLERS
from festivals import F, FILL
FEST=False  # moments.py turns this on: festival drawings win over same-named study icons
T=400
def icon(name):
    if FEST and name in F: return F[name], 48, FILL.get(name)
    if name in I48: return I48[name], 48, I48_FILL.get(name)
    return I32[name], 32, None
def pdist(a,b):
    dx=abs(a[0]-b[0]); dy=abs(a[1]-b[1]); return math.hypot(min(dx,T-dx),min(dy,T-dy))
def copies(x,y,r):
    for dx in (0,-T,T):
        for dy in (0,-T,T):
            X,Y=x+dx,y+dy
            if -r<X<T+r and -r<Y<T+r: yield X,Y
def build(names, seed, size=60, gap=64, fill_gap=21, n_fill=60, sw=1.7, defs=False):
    rnd=random.Random(seed); pts=[]; tries=0; ids={}; dfs=''
    while tries<6000:
        tries+=1; q=(rnd.uniform(0,T),rnd.uniform(0,T))
        if all(pdist(q,p)>gap for p in pts): pts.append(q)
    out=''; fills=''
    order=names[:]; rnd.shuffle(order)
    for k,(x,y) in enumerate(pts):
        d,base,filled=icon(order[k%len(order)])
        s=size/base*rnd.uniform(.92,1.08); a=rnd.uniform(-22,22); w=sw/s
        for X,Y in copies(x,y,size):
            tr=f'translate({X-base*s/2:.1f} {Y-base*s/2:.1f}) rotate({a:.0f} {base*s/2:.1f} {base*s/2:.1f}) scale({s:.3f})'
            if defs:
                if d not in ids:
                    ids[d]=chr(97+len(ids)); dfs+=f'<path id="{ids[d]}" d="{d}"/>'
                out+=f'<use href="#{ids[d]}" transform="{tr}" stroke-width="{w:.2f}"/>'
            else: out+=f'<path transform="{tr}" stroke-width="{w:.2f}" d="{d}"/>'
            if filled: fills+=f'<path transform="{tr}" d="{filled}"/>'
    # fillers in the gaps
    fp=[]; tries=0; kinds=list(FILLERS)
    while len(fp)<n_fill and tries<8000:
        tries+=1; q=(rnd.uniform(0,T),rnd.uniform(0,T))
        if all(pdist(q,p)>size*.5 for p in pts) and all(pdist(q,p)>fill_gap for p in fp): fp.append(q)
    small=''; dots=''
    for (x,y) in fp:
        kind=rnd.choice(kinds+['dot','dot'])
        a=rnd.uniform(0,180)
        for X,Y in copies(x,y,10):
            if kind=='dot': dots+=f'<circle cx="{X:.1f}" cy="{Y:.1f}" r="1.4"/>'
            else: small+=f'<path transform="translate({X:.1f} {Y:.1f}) rotate({a:.0f})" d="{FILLERS[kind]}"/>'
    pre=f'<defs>{dfs}</defs>' if defs else ''
    return (pre+f'<g fill="none" stroke="#000" stroke-linecap="round" stroke-linejoin="round">{out}</g>'
            f'<g fill="#000">{fills}{dots}</g>'
            f'<g fill="none" stroke="#000" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" stroke-opacity=".75">{small}</g>')
SCENES={
 'study': (['backpack','alarm','openbook','book','pencil','scissors','magnifier','ruler','notebook','eraser','paperclip','glasses','calculator','plane','bulb'],3),
 'science': (['atom','flask','tube','magnifier','globe','dna','molecule','magnet','beaker','planet','leaf','bulb'],7),
 'maths': (['calculator','compass','setsquare','ruler','protractor','numbers','pi','sigma','sqrt','percent','infinity','pencil'],11),
 'campus': (['cap','globe','backpack','books','trophy','medal','scroll','alarm','plane','palette','letters','apple'],5),
 'exam': (['stopwatch','check','pencil','question','omr','flag','clipboard','eraser','alarm','calculator'],13),
}
if __name__ == '__main__':
  res={k:build(v,s) for k,(v,s) in SCENES.items()}
  allicons=sorted(set(sum((v for v,_ in SCENES.values()),[])))
  res["doodles"]=build(allicons,21,size=46,gap=49,fill_gap=19,n_fill=80,sw=1.55)
  json.dump(res,open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'scenes2.json'),'w'))
  print({k:len(v) for k,v in res.items()})
