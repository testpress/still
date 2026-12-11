# Builds the scene patterns (240px tiles of scattered line drawings). Run: python3 scenes.py → scenes.json; paste each into src/patterns.jsx.
import sys, json, math, random
import os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from icons import I
W=H=240
def place(icons, seed, cols=3, rows=4, scale=1.45, jitter=6, rot=14):
    rnd=random.Random(seed); cw=W/cols; rh=H/rows; out=[]; k=0
    for r in range(rows):
        for c in range(cols):
            name=icons[k%len(icons)]; k+=1
            x=c*cw+cw/2+(cw/2 if r%2 else 0)+rnd.uniform(-jitter,jitter)
            y=r*rh+rh/2+rnd.uniform(-jitter,jitter)
            a=rnd.uniform(-rot,rot)
            for dx in (0,-W,W):
                for dy in (0,-H,H):
                    X,Y=x+dx,y+dy
                    if -24<X<W+24 and -24<Y<H+24:
                        out.append(f'<path transform="translate({X-16*scale:.1f} {Y-16*scale:.1f}) rotate({a:.0f} {16*scale:.1f} {16*scale:.1f}) scale({scale})" d="{I[name]}"/>')
    return out
SCENES={
 'study': (['book','pencil','ruler','notebook','bulb','paperclip','calculator','apple','clock','backpack','books','pencil'],3),
 'science': (['atom','flask','dna','magnet','tube','molecule','leaf','planet','beaker','atom','flask','dna'],7),
 'maths': (['pi','sigma','protractor','sqrt','compass','infinity','setsquare','percent','divide','xsquared','calculator','sigma'],11),
 'campus': (['cap','globe','books','scroll','backpack','trophy','bulb','medal','notebook','cap','apple','clock'],5),
 'exam': (['stopwatch','check','pencil','question','bubbles','flag','clipboard','check','stopwatch','question','pencil','bubbles'],13),
}
res={}
for name,(icons,seed) in SCENES.items():
    paths=place(icons,seed)
    res[name]='<g fill="none" stroke="#000" stroke-width="1.15" stroke-linecap="round" stroke-linejoin="round">'+''.join(paths)+'</g>'
# doodles: denser, smaller, everything mixed
allicons=['book','pencil','atom','pi','cap','bulb','flask','ruler','globe','dna','sigma','clock','apple','compass','magnet','notebook','check','leaf','paperclip','protractor']
res['doodles']='<g fill="none" stroke="#000" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round">'+''.join(place(allicons,21,cols=4,rows=5,scale=1.0,jitter=5,rot=25))+'</g>'
json.dump(res, open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'scenes.json'), 'w'), indent=1)
for k,v in res.items(): print(k,len(v))
