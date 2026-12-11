# Builds the Ideas patterns (generative, periodic): ripple, blocks, pixels, network. Run: python3 concepts.py → ideas.json.
"""still. — Ideas patterns, v2. Generative, seamless (periodic) tiles. Deterministic seeds."""
import math, random, json
S='fill="none" stroke="#000" stroke-linecap="round" stroke-linejoin="round"'
f=lambda v: f'{v:.1f}'.rstrip('0').rstrip('.')
out={}

def wraps(x, y, r, T):
    """offsets at which a shape of radius r centred at (x,y) touches the tile [0,T)"""
    xs=[0]+([T] if x-r<0 else [])+([-T] if x+r>T else [])
    ys=[0]+([T] if y-r<0 else [])+([-T] if y+r>T else [])
    return [(dx,dy) for dx in xs for dy in ys]

# ---------- Ripple: raindrops on still water ----------
T=360; rnd=random.Random(4)
src=[(70,80),(250,50),(175,205),(325,265),(40,300),(300,155)]
radii=[4,11,20,31,44,59]
p=''
for (x,y) in src:
    for i,r in enumerate(radii):
        o=max(.22,1-i*.14); w=1.25-i*.07
        for dx,dy in wraps(x,y,r,T):
            p+=f'<circle cx="{f(x+dx)}" cy="{f(y+dy)}" r="{r}" stroke-opacity="{o:.2f}" stroke-width="{w:.2f}"/>'
out['ripple']=(T,T,'Ripple',f'<g {S}>{p}</g>')

# ---------- Building blocks: isometric cubes, a few clusters built up ----------
s=16; cw=2*s*math.cos(math.pi/6); ch=3*s   # tumbling blocks cell: one cube per (cw x ch), offset rows
cols,rows=8,4; TW=cw*cols; TH=ch*rows*1.0
def noise(u,v):  # periodic 0..1
    return (math.sin(2*math.pi*u)*math.cos(2*math.pi*v)+math.sin(2*math.pi*(2*u+v)+1.3)*.6+math.cos(2*math.pi*(u-2*v)+.4)*.5+2.1)/4.2
lines=''; tops=''
for r in range(rows*2):
    for c in range(cols):
        cx=c*cw+(cw/2 if r%2 else 0); cy=r*ch/2
        # cube: top vertex at (cx,cy-s), hexagon around centre (cx,cy)
        pts=[(cx,cy-s),(cx+cw/2,cy-s/2),(cx+cw/2,cy+s/2),(cx,cy+s),(cx-cw/2,cy+s/2),(cx-cw/2,cy-s/2)]
        n=noise(cx/TW,cy/TH)
        for dx,dy in wraps(cx,cy,s+1,TW) if False else [(0,0),(TW,0),(-TW,0),(0,TH),(0,-TH),(TW,TH),(-TW,-TH),(TW,-TH),(-TW,TH)]:
            P=[(a+dx,b+dy) for a,b in pts]; C=(cx+dx,cy+dy)
            if not(-s*2<C[0]<TW+s*2 and -s*2<C[1]<TH+s*2): continue
            d='M'+'L'.join(f'{f(a)} {f(b)}' for a,b in P)+'Z'
            inner=f'M{f(C[0])} {f(C[1])}L{f(P[1][0])} {f(P[1][1])}M{f(C[0])} {f(C[1])}L{f(P[5][0])} {f(P[5][1])}M{f(C[0])} {f(C[1])}L{f(P[3][0])} {f(P[3][1])}'
            built=n>.62
            lines+=f'<path d="{d}{inner}" stroke-opacity="{.95 if built else .22}" stroke-width="{1 if built else .8}"/>'
            if built:
                top=f'M{f(P[0][0])} {f(P[0][1])}L{f(P[1][0])} {f(P[1][1])}L{f(C[0])} {f(C[1])}L{f(P[5][0])} {f(P[5][1])}Z'
                tops+=f'<path d="{top}" fill="#000" fill-opacity=".38" stroke="none"/>'
                left=f'M{f(P[5][0])} {f(P[5][1])}L{f(C[0])} {f(C[1])}L{f(P[3][0])} {f(P[3][1])}L{f(P[4][0])} {f(P[4][1])}Z'
                tops+=f'<path d="{left}" fill="#000" fill-opacity=".16" stroke="none"/>'
out['blocks']=(round(TW,3),TH,'Building blocks',f'{tops}<g {S} stroke-width="1">{lines}</g>')

# ---------- Pixels: halftone islands that grow from nothing ----------
T=320; g=10; n=T//g; px=''
def field(u,v):
    a=math.sin(2*math.pi*(u+.13))*math.sin(2*math.pi*(v+.31))
    b=math.sin(2*math.pi*(2*u-v)+.7)*.7
    c=math.cos(2*math.pi*(u+3*v)+2.1)*.45
    return (a+b+c+2.15)/4.3
for i in range(n):
    for j in range(n):
        v=field(i/n,j/n)
        k=max(0,min(1,(v-.42)/.42))
        size=round(k*7)       # 0..7 px
        if size<1: continue
        o=.35+.65*k
        off=(g-size)/2
        px+=f'<rect x="{f(i*g+off)}" y="{f(j*g+off)}" width="{size}" height="{size}" rx="{.6 if size>2 else 0}" fill-opacity="{o:.2f}"/>'
out['pixels']=(T,T,'Pixels',f'<g fill="#000">{px}</g>')

# ---------- Knowledge network: a constellation of ideas ----------
T=360; rnd=random.Random(9); pts=[]
def pd(a,b):
    dx=abs(a[0]-b[0]); dy=abs(a[1]-b[1]); dx=min(dx,T-dx); dy=min(dy,T-dy); return math.hypot(dx,dy)
tries=0
while tries<4000:
    tries+=1; q=(rnd.uniform(0,T),rnd.uniform(0,T))
    if all(pd(q,p)>36 for p in pts): pts.append(q)
edges=set()
for i,a in enumerate(pts):
    near=sorted(((pd(a,b),j) for j,b in enumerate(pts) if j!=i))[:3]
    for dist,j in near[: (3 if rnd.random()<.6 else 2)]:
        if dist<80: edges.add(tuple(sorted((i,j))))
deg=[0]*len(pts)
for i,j in edges: deg[i]+=1; deg[j]+=1
L=''
for i,j in edges:
    a,b=pts[i],pts[j]
    bx,by=b
    if bx-a[0]>T/2: bx-=T
    if a[0]-bx>T/2: bx+=T
    if by-a[1]>T/2: by-=T
    if a[1]-by>T/2: by+=T
    for dx in (-T,0,T):
        for dy in (-T,0,T):
            x1,y1,x2,y2=a[0]+dx,a[1]+dy,bx+dx,by+dy
            if max(x1,x2)<-2 or min(x1,x2)>T+2 or max(y1,y2)<-2 or min(y1,y2)>T+2: continue
            L+=f'M{f(x1)} {f(y1)}L{f(x2)} {f(y2)}'
N=''
for i,(x,y) in enumerate(pts):
    hub=deg[i]>=5; r=[1.6,2.2,2.8,3.6][min(3,max(0,deg[i]-2))] if not hub else 5.2
    o=.55+.15*min(3,deg[i]-1)
    for dx,dy in wraps(x,y,9,T):
        N+=f'<circle cx="{f(x+dx)}" cy="{f(y+dy)}" r="{r}" fill="#000" fill-opacity="{min(1,o):.2f}"/>'
        if deg[i]>=4: N+=f'<circle cx="{f(x+dx)}" cy="{f(y+dy)}" r="{r+4.5:.1f}" {S} stroke-width=".9" stroke-opacity=".6"/>'
out['network']=(T,T,'Knowledge network',f'<path d="{L}" {S} stroke-width=".8" stroke-opacity=".55"/>{N}')

import os; json.dump(out, open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'ideas.json'), 'w'), indent=1)
print({k:(round(v[0],1),v[1],len(v[3])) for k,v in out.items()})
