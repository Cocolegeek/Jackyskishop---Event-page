# Sound design synthétisé, calé sur les cues vidéo, mixé avec la musique fournie
import numpy as np, json, soundfile as sf, subprocess, sys
from scipy.signal import butter, sosfilt, fftconvolve
SR=44100; D=113.53; N=int(SR*D)
CJ=json.load(open('cues.json'))['cues']; rng=np.random.default_rng(7)
T0=.8345; tb=lambda e:T0+1.6*e
L=np.zeros(N);R=np.zeros(N)
def bp(x,lo,hi,o=2):
    return sosfilt(butter(o,[lo,hi],'band',fs=SR,output='sos'),x)
def lp(x,f,o=2): return sosfilt(butter(o,f,'low',fs=SR,output='sos'),x)
def hp(x,f,o=2): return sosfilt(butter(o,f,'high',fs=SR,output='sos'),x)
def add(x,t,g=1.,pan=0.):
    i=int(t*SR)
    if i<0 or i>=N: return
    x=x[:N-i]; a=(pan+1)*np.pi/4
    L[i:i+len(x)]+=x*g*np.cos(a)*1.414; R[i:i+len(x)]+=x*g*np.sin(a)*1.414
def tt(d): return np.arange(int(d*SR))/SR
def env(d,a=.003,r=None):
    t=tt(d); r=r or d*.6
    return np.minimum(t/a,1)*np.exp(-t/r*4)
# --- sons
def impact(d=2.2,f0=70):
    t=tt(d); f=f0+90*np.exp(-t*14); ph=2*np.pi*np.cumsum(f)/SR
    sub=np.sin(ph)*np.exp(-t*2.2)
    n=hp(rng.standard_normal(len(t)),200)*np.exp(-t*9)*.5
    return (sub*1.0+n)*np.minimum(t/.002,1)
def whoosh(d=1.2,up=True,lo=300,hi=6000):
    t=tt(d); n=rng.standard_normal(len(t))
    out=np.zeros(len(t)); seg=8
    for k in range(seg):
        a,b=int(k*len(t)/seg),int((k+1)*len(t)/seg); u=k/(seg-1) if up else 1-k/(seg-1)
        c=lo*(hi/lo)**u; out[a:b]=bp(n,c*.7,min(c*1.4,SR*.45))[a:b]
    e=np.sin(np.pi*np.clip(t/d,0,1))**2
    return out*e
def riser(d=3.,lo=200,hi=7000):
    t=tt(d);n=rng.standard_normal(len(t));out=np.zeros(len(t));seg=24
    for k in range(seg):
        a,b=int(k*len(t)/seg),int((k+1)*len(t)/seg);c=lo*(hi/lo)**(k/seg)
        out[a:b]=bp(n,c*.8,min(c*1.3,SR*.45))[a:b]
    f=100*(6)**(t/d);ph=2*np.pi*np.cumsum(f)/SR
    return (out*.8+np.sin(ph)*.25)*(t/d)**2
def tick(f=2400,d=.05,g=1.):
    t=tt(d);return (np.sin(2*np.pi*f*t)*.6+bp(rng.standard_normal(len(t)),1500,7000)*.5)*np.exp(-t*90)
def key(d=.06):
    t=tt(d);return (bp(rng.standard_normal(len(t)),900,4500)*np.exp(-t*120)+np.sin(2*np.pi*180*t)*np.exp(-t*80)*.6)
def ding(f=1318,d=1.6):
    t=tt(d);x=sum(a*np.sin(2*np.pi*f*m*t+.0)*np.exp(-t*r) for m,a,r in [(1,1,3),(2.01,.45,5),(3.02,.2,8),(4.2,.1,12)])
    return x*np.minimum(t/.002,1)
def chime(f=880,d=1.2):
    t=tt(d);return (np.sin(2*np.pi*f*t)+.4*np.sin(2*np.pi*f*2.76*t)*np.exp(-t*4))*np.exp(-t*4)*np.minimum(t/.002,1)
def swoosh_short(): return whoosh(.45,True,800,9000)
def beep(f,d=.08):
    t=tt(d);return np.sin(2*np.pi*f*t)*np.exp(-t*30)*np.minimum(t/.002,1)
def register(d=1.2):
    t=tt(d);cl=bp(rng.standard_normal(len(t)),2000,9000)*np.exp(-t*40)
    cl2=np.roll(cl,int(.07*SR))*.7
    return cl+cl2+ding(2093,d)*.5
def grind(d=2.0):
    t=tt(d);n=bp(rng.standard_normal(len(t)),1800,9000)*(.6+.4*np.sin(2*np.pi*23*t))
    return n*np.sin(np.pi*np.clip(t/d,0,1))**.5

def pop(f=1100,d=.09):
    t=tt(d);return (np.sin(2*np.pi*f*t*(1+.15*np.exp(-t*60)))*np.exp(-t*45))*np.minimum(t/.002,1)
A=lambda x,t,g,p=0:add(x,t,g,p)
for t0,k,g,pan in CJ:
    if k=='hit':   A(impact(3.0,55),t0,.5*g);A(whoosh(.9,True,200,5000),t0-.75,.2*g,-.2)
    elif k=='sc':  A(whoosh(.9,True,400,7000),t0-.7,.2*g)
    elif k=='num': A(impact(1.4,65),t0,.28*g,pan);A(chime(660,1.3),t0,.12*g,pan)
    elif k=='pop': A(pop(1100+60*(int(t0*10)%5)),t0,.28*g,pan)
    elif k=='tick':A(tick(1500+100*(int(t0*10)%4),.06),t0,.3*g,pan)
    elif k=='zone':A(chime(1046,.9),t0,.12*g,pan);A(whoosh(.6,True,600,5000),t0-.4,.12*g)
    elif k=='riser':A(riser(2.4,300,8000),t0-2.4,.3*g)
    elif k=='ok':  A(ding(1568,2.0),t0,.34*g);A(impact(1.8,75),t0,.25*g)
    elif k=='register':A(register(1.4),t0,.4*g,.4)
    elif k=='ding':A(ding(1760,1.6),t0,.3*g,.3)
# saisie du mail (scène 4) + clic bouton
EM=18
for i in range(EM):
    A(key(),tb(27.3)+(tb(28.6)-tb(27.3))*i/EM,.3,.1*(-1)**i)
A(tick(1500,.07),tb(28.8),.3);A(beep(900,.1),tb(29.2),.28)
# ambiance boutique (scènes 7-8) et meule
a0,a1=tb(36),tb(57);t=tt(a1-a0)
amb=lp(rng.standard_normal(len(t)),700)*.025+bp(rng.standard_normal(len(t)),300,2500)*.012
amb*=np.minimum(t/1.5,1)*np.minimum((a1-a0-t)/1.5,1);add(amb,a0,1.0)
A(grind(2.6),tb(41)+11.8,.12,-.6)
# fin : impact et résolution
A(impact(4.5,38),tb(65),.7);A(whoosh(1.6,False,300,8000),tb(65)-.1,.25)
# reverb sur les effets
I=np.stack([lp(rng.standard_normal(int(1.8*SR))*np.exp(-tt(1.8)*3.2),7000) for _ in range(2)])
Lw=fftconvolve(L,I[0])[:N];Rw=fftconvolve(R,I[1])[:N]
fxL=L*.8+Lw*.05;fxR=R*.8+Rw*.05
import soundfile as sf2
m,_=sf2.read('music_ext.wav');mm=np.zeros((N,2));k=min(N,len(m));mm[:k]=m[:k]
mixL=mm[:,0]*.9+fxL;mixR=mm[:,1]*.9+fxR
fade=np.ones(N);fo=int(2.5*SR);fade[-fo:]=np.linspace(1,0,fo)
out=np.stack([mixL*fade,mixR*fade],1);out/=np.abs(out).max()
sf.write('mix_raw.wav',out*.89,SR,subtype='PCM_24')
subprocess.run(['ffmpeg','-y','-loglevel','error','-i','mix_raw.wav','-af','loudnorm=I=-15:TP=-2:LRA=9,alimiter=limit=0.85:level=false','-ar','48000','audio.wav'],check=True)
print('ok')
