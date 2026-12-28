"""Renders the site's artwork (grayscale + alpha) from signed distance shapes.
The browser turns these into line engravings. Run: python3 tools/art.py"""
import numpy as np
from PIL import Image
OUT='assets/art/'
def L(v): return np.sqrt((v*v).sum(-1))
def V(*a): return np.array(a,np.float32)
def sph(p,c,r): return L(p-V(*c))-r
def cap(p,a,b,r1,r2=None):
    a,b=V(*a),V(*b);pa=p-a;ba=b-a
    h=np.clip((pa@ba)/(ba@ba),0,1);r=r1 if r2 is None else r1+(r2-r1)*h
    return L(pa-ba*h[:,None])-r
def ell(p,c,r,ang=0):
    q=p-V(*c);co,si=np.cos(ang),np.sin(ang)
    q=np.stack([co*q[:,0]+si*q[:,1],-si*q[:,0]+co*q[:,1],q[:,2]],1);r=V(*r)
    k0=L(q/r);k1=L(q/(r*r));return k0*(k0-1)/(k1+1e-6)
def box(p,c,h,r=.02):
    q=np.abs(p-V(*c))-V(*h)+r
    return L(np.maximum(q,0))+np.minimum(q.max(1),0)-r
def ring(p,c,R,r):
    q=p-V(*c);a=np.sqrt(q[:,0]**2+q[:,1]**2)-R;return np.sqrt(a*a+q[:,2]**2)-r
def U(*d): return np.minimum.reduce(d)

def render(name,scene,w,h,view=1.0,light=(-.6,.7,.55)):
    xs=(np.arange(w)+.5)/w*2-1; ys=1-(np.arange(h)+.5)/h*2
    X,Y=np.meshgrid(xs*view,ys*view*h/w)
    o=np.stack([X.ravel(),Y.ravel(),np.full(w*h,2.0)],1).astype(np.float32)
    t=np.zeros(w*h,np.float32);hit=np.zeros(w*h,bool);idx=np.arange(w*h)
    for _ in range(110):
        p=o[idx].copy();p[:,2]-=t[idx];d=scene(p)
        t[idx]+=d*.8;done=d<.002;hit[idx[done]]=True
        idx=idx[(~done)&(t[idx]<4)]
        if not len(idx):break
    img=np.zeros(w*h,np.float32);i=np.where(hit)[0];p=o[i].copy();p[:,2]-=t[i]
    e=.003
    n=np.stack([scene(p+V(*k))-scene(p-V(*k)) for k in ((e,0,0),(0,e,0),(0,0,e))],1)
    n/=L(n)[:,None]+1e-9
    l=V(*light);l/=L(l)
    ao=np.clip(scene(p+n*.08)/.08,0,1)
    dif=np.clip(n@l,0,1);rim=(1-np.clip(n[:,2],0,1))**3
    img[i]=np.clip((.1+.85*dif+.35*rim)*(.45+.55*ao),0,1)
    g=Image.fromarray((img.reshape(h,w)*255).astype(np.uint8))
    a=Image.fromarray((hit.reshape(h,w)*255).astype(np.uint8))
    Image.merge('LA',(g,a)).save(OUT+name+'.png',optimize=True);print(name)

# Astraea: winged figure holding a balance
def astraea(p):
    q=p.copy();y=q[:,1]
    ang=np.arctan2(q[:,2],q[:,0]+.02)
    rad=np.interp(y,[-1.3,-.9,-.4,0,.12],[.56,.4,.21,.11,.12]).astype(np.float32)
    fold=np.sin(ang*13+y*4)*.035*np.clip(-y*1.6+.2,0,1)
    robe=np.maximum(np.sqrt(q[:,0]**2+(q[:,2]*1.3)**2)-rad-fold,np.maximum(y-.14,-1.32-y))*.6
    body=U(robe,cap(p,(0,.05,0),(0,.36,0),.12,.17),cap(p,(0,.42,0),(.01,.52,0),.05),
      ell(p,(.02,.64,.02),(.1,.125,.11),-.15),ell(p,(-.04,.66,-.05),(.14,.15,.12),.4),sph(p,(-.14,.62,-.06),.075),
      cap(p,(.14,.36,0),(.42,.38,.08),.062,.045),cap(p,(.42,.38,.08),(.55,.64,.12),.045,.03),
      cap(p,(-.14,.36,0),(-.31,.1,.1),.062,.042),cap(p,(-.31,.1,.1),(-.19,-.12,.22),.042,.028),
      cap(p,(-.19,-.12,.22),(-.3,-1.15,.34),.016))
    scales=U(cap(p,(.55,.5,.14),(.55,.72,.14),.016),cap(p,(.31,.69,.14),(.79,.69,.14),.014),sph(p,(.55,.74,.14),.035))
    for x in (.31,.79):
        scales=U(scales,cap(p,(x,.69,.14),(x-.09,.38,.14),.005),cap(p,(x,.69,.14),(x+.09,.38,.14),.005),
          np.maximum(ell(p,(x,.38,.14),(.11,.06,.09)),p[:,1]-.385))
    wings=np.full(len(p),9,np.float32)
    for s in (-1,1):
        for k in range(11):
            a=1.3-k*.19; ln=.68-abs(k-3)*.035
            base=(s*(.09+k*.008),.36-k*.025,-.14-k*.006)
            mid=(base[0]+s*np.cos(a)*ln*.6,base[1]+np.sin(a)*ln*.6+.05,-.2)
            tip=(base[0]+s*np.cos(a)*ln,base[1]+np.sin(a)*ln-.02,-.2)
            wings=U(wings,cap(p,base,mid,.035,.062),cap(p,mid,tip,.062,.01))
    halo=U(*[sph(p,(np.cos(a)*.24,.7+np.sin(a)*.24,-.15),.018) for a in np.linspace(.15,2.99,7)])
    return U(body,scales,wings,halo)

def butterfly(p):
    d=U(cap(p,(0,-.45,0),(0,.3,0),.05),sph(p,(0,.38,0),.08))
    for s in (-1,1):
        d=U(d,ell(p,(s*.42,.22,0),(.46,.27,.07),s*.5),ell(p,(s*.3,-.28,0),(.3,.25,.07),-s*.6),
          cap(p,(s*.03,.42,0),(s*.25,.72,0),.012),sph(p,(s*.25,.72,0),.035))
        for k in range(5):
            a=.05+k*.2
            d=np.maximum(d,-cap(p,(s*.12,.08,.09),(s*(.12+np.cos(a)*.62),.08+np.sin(a)*.62,.09),.012))
    return d
def amphora(p):
    y=p[:,1];r=np.interp(y,[-.82,-.7,-.3,.05,.3,.45,.66,.74],[.22,.16,.44,.5,.3,.14,.15,.25]).astype(np.float32)
    body=np.maximum(np.sqrt(p[:,0]**2+p[:,2]**2)-r-.012*np.sin(y*55)*(np.abs(y+.1)<.2),np.maximum(y-.74,-.82-y))*.6
    d=U(body,box(p,(0,-.85,0),(.28,.04,.2)))
    for s in (-1,1): d=U(d,np.maximum(ring(p,(s*.3,.38,0),.21,.04),-s*p[:,0]+.12))
    return d
def chest(p):
    co,si=np.cos(.45),np.sin(.45);x,y,z=p[:,0],p[:,1],p[:,2]
    q=np.stack([co*x-si*z,y,si*x+co*z],1)
    cb,sb=np.cos(.3),np.sin(.3);q=np.stack([q[:,0],cb*q[:,1]-sb*q[:,2],sb*q[:,1]+cb*q[:,2]],1)
    d=box(q,(0,0,0),(.6,.55,.34),.04)
    for j,yy in enumerate((.34,0,-.34)):
        for xx in (-.29,.29):
            out=.22 if (j==2 and xx>0) or (j==1 and xx<0) else 0
            d=np.maximum(d,-box(q,(xx,yy,.34),(.27,.15,.05)))
            d=U(d,box(q,(xx,yy,.3+out),(.245,.13,.06)),ring(q,(xx,yy-.015,.38+out),.055,.016))
    return d
def key(p):
    d=U(ring(p,(0,.5,0),.25,.075),ring(p,(0,.5,0),.1,.03),cap(p,(0,.26,0),(0,-.72,0),.07),
      sph(p,(0,.19,0),.11),sph(p,(0,.1,0),.095),box(p,(.17,-.55,0),(.15,.06,.05)),box(p,(.2,-.69,0),(.18,.045,.05)),sph(p,(0,.82,0),.06))
    for a in (0,2.1,4.2): d=U(d,sph(p,(np.sin(a+1.05)*.25,.5+np.cos(a+1.05)*.25,.04),.07))
    return d

render('astraea',astraea,760,900,view=1.0)
for n,f in (('butterfly',butterfly),('amphora',amphora),('chest',chest),('key',key)): render(n,f,520,520,view=1.0)

# 2D scenes painted with numpy
def save(n,a,alpha=None):
    g=Image.fromarray((np.clip(a,0,1)*255).astype(np.uint8))
    al=Image.fromarray((np.clip(np.ones_like(a) if alpha is None else alpha,0,1)*255).astype(np.uint8))
    Image.merge('LA',(g,al)).save(OUT+n+'.png',optimize=True);print(n)
rng=np.random.default_rng(7)
def noise(w,h,s):
    a=rng.random((h//s+2,w//s+2)).astype(np.float32)
    return np.asarray(Image.fromarray(a).resize((w,h),Image.BICUBIC))
def sky(w=900,h=1100,hz=.68):
    X,Y=np.meshgrid(np.linspace(0,1,w),np.linspace(0,1,h))
    cl=noise(w,h,160)*.6+noise(w,h,55)*.3+noise(w,h,20)*.1
    a=np.clip((cl-.45)*1.5,0,1)*.55*(Y<hz)
    moon=np.hypot((X-.2)*w,(Y-.3)*h);a=np.where(moon<w*.085,.95,a+np.exp(-moon/(w*.12))*.35)
    sea=Y>hz;wave=np.sin(Y*h*.16+noise(w,h,70)*9)*.5+.5
    a=np.where(sea,wave*(.16+.6*np.exp(-((X-.2)/(.03+(Y-hz)*.5))**2)),a)
    for _ in range(140):
        x,y=rng.integers(3,w-3),rng.integers(3,int(h*.5));a[y-2:y+3,x]=.9;a[y,x-2:x+3]=.9
    # rock under the figure
    ridge=.86-.07*np.exp(-((X-.55)/.22)**2)+(noise(w,h,40)-.5)*.05
    a=np.where(Y>ridge,.08+noise(w,h,26)*.45,a)
    save('sky',a)
sky()
def tunnel(w=900,h=1100):
    X,Y=np.meshgrid(np.linspace(-1,1,w),np.linspace(-1.22,1.22,h))
    r=np.hypot(X,np.minimum(Y,0)*1.0);wall=np.where(Y<0,r,np.maximum(np.abs(X),Y*.72))
    z=1/(wall+.04);ang=np.arctan2(-Y,X)
    ribs=(np.sin(z*11)>.55)*.45+.12+(np.sin(ang*34)>.7)*.2
    floor=Y>np.abs(X)*1.38
    ribs=np.where(floor,(np.sin(z*16)>0)*.4+(np.sin(X/(Y+.05)*14)>.9)*.35+.05,ribs)
    a=ribs*np.clip(wall*1.5,0,1)+np.exp(-np.hypot(X,Y)*9)*.9
    save('tunnel',a)
tunnel()
def waves(w=1200,h=520):
    X,Y=np.meshgrid(np.linspace(0,1,w),np.linspace(0,1,h))
    n=noise(w,h,130);m=noise(w,h,60)
    a=(np.sin(Y*16+n*16+np.sin(X*9+m*7)*2.2)*.5+.5)**2*(.25+.75*noise(w,h,90))
    save('waves',a*np.clip(Y*2.4,0,1))
waves()
