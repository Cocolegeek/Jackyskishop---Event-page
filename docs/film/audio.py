# Sound design synthétisé, calé sur les cues vidéo, mixé avec la musique fournie
import numpy as np, json, soundfile as sf, subprocess, sys
from scipy.signal import butter, sosfilt, fftconvolve
SR=44100; D=84.77; N=int(SR*D)
C=json.load(open('cues.json')); rng=np.random.default_rng(7)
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
# --- placement
A=lambda x,t,g,p=0:add(x,t,g,p)
# ouverture
A(impact(3.2,60),C['open_hit'],.55);A(whoosh(.9,True,200,5000),C['open_hit']-.7,.35,-.2)
for i,t in enumerate(C['stabs']): A(tick(1100+i*140,.09),t,.35,(-.5,.5)[i%2])
A(impact(2.5,55),C['title_push'],.45)
A(whoosh(1.4,True,300,8000),3.0,.3)
# chiffres
for i,t in enumerate(C['nums']):A(impact(1.6,60+10*i),t,.35);A(chime(660*(1.25**i),1.4),t,.12,(-.3,0,.3)[i])
A(whoosh(.8,False),4.2,.22)
for t in C['funnel_rings']:A(whoosh(.9,True,300,4000),t-.5,.2,.3);A(tick(900,.08),t,.25)
A(riser(5.8,200,8000),9.4,.28)
A(impact(3.0,50),C['burst'],.6);A(whoosh(1.2,False,500,9000),C['burst'],.3)
for t in C['stream_nodes'][1:]:A(chime(980,.9),t,.14,np.random.default_rng(int(t*100)).uniform(-.6,.6))
A(riser(2.5,300,9000),19.2,.2)
A(impact(2.2,65),C['portal'],.4);A(whoosh(1.0,True,400,6000),C['portal']-.8,.3)
# téléphone / saisie
for i,t in enumerate(C['type']):A(key(),t,.32,.1*(-1)**i)
A(tick(1600,.07),C['tick'],.35);A(beep(900,.1),C['press'],.3)
A(ding(1568,2.2),C['ok'],.5);A(impact(2.5,75),C['ok'],.45)
A(whoosh(.9,True,300,7000),C['ok']-.4,.3)
# Brevo
for i,t in enumerate(C['brevo_inc']):A(beep(1500+60*i,.06),t,.18,(-.5,.5)[i%2])
A(riser(2.0,300,9000),29.0,.3)
# timeline
for i,t in enumerate(C['timeline'][:4]):A(chime(784*(1.122**i),1.0),t,.2,(-.5,-.15,.15,.5)[i])
for t in C['mail']:A(swoosh_short(),t-.12,.28,(-.4,.4)[t>30.6])
# jour J
A(impact(4.0,45),C['jourJ'],.9);A(whoosh(1.6,True,200,6000),C['jourJ']-1.2,.4)
# boutique: ambiance
t=tt(16.5);amb=lp(rng.standard_normal(len(t)),700)*.03+bp(rng.standard_normal(len(t)),300,2500)*.015
amb*=np.minimum(t/1,1)*np.minimum((16.5-t)/1.5,1);add(amb,31.4,1.0)
for i,t0 in enumerate(np.arange(32.0,47.0,.52)):A(tick(300+20*(i%5),.04),t0,.05,np.sin(i)*.7)
for t0 in C['zones']:A(whoosh(.7,True,500,5000),t0-.45,.2,.3);A(chime(1046,.9),t0,.12,.2)
A(beep(1800,.12),C['scan']-.1,.25);A(beep(2400,.18),C['scan']+.05,.22)
A(grind(1.8),39.5,.14,-.6)
A(register(1.4),C['sale'],.45,.4);A(ding(1760,1.8),C['sale']+.08,.3)
A(whoosh(.9,True),C['pullup']-.6,.3)
# bon
A(whoosh(1.0,False,400,6000),C['bon']-.5,.3);A(chime(1318,1.8),C['bon'],.28);A(impact(2.2,70),C['bon']+.0,.3)
# studio
A(impact(3.2,55),C['re'],.8);A(riser(1.6,300,9000),C['re']-1.3,.35)
for t in C['towers'][1:]:A(impact(2.0,60),t,.45);A(whoosh(.7,True),t-.4,.22)
for t in C['instr']:A(chime(740,1.1),t,.16,np.random.default_rng(int(t*10)).uniform(-.6,.6));A(swoosh_short(),t-.15,.22)
for t in C['limits']:A(tick(500,.1),t,.35);A(impact(1.3,45),t,.3)
for i,t in enumerate(C['steps']):A(impact(2.6,55+8*i),t,.5);A(chime(587*(1.26**i),1.8),t,.22)
A(riser(2.0,300,10000),C['final_burst']-1.7,.35);A(impact(3.4,45),C['final_burst'],.9)
for i,t in enumerate(C['tag']):A(impact(1.6,70),t,.45);A(tick(1800,.06),t,.25)
A(impact(4.5,38),C['logo'],1.0);A(whoosh(1.6,False,300,8000),C['logo'],.35)
# reverb (IR synthétique) sur les SFX
def ir(d=1.8):
    t=tt(d);n=rng.standard_normal((2,len(t)))*np.exp(-t*3.2);n=lp(n,7000)
    return n
I=ir();Lw=fftconvolve(L,I[0])[:N];Rw=fftconvolve(R,I[1])[:N]
fxL=L*.8+Lw*.045;fxR=R*.8+Rw*.045
# musique
subprocess.run(['ffmpeg','-y','-loglevel','error','-i','track.mp3','-ar',str(SR),'-ac','2','-f','f32le','mus.raw'],check=True)
m=np.fromfile('mus.raw',dtype=np.float32).reshape(-1,2);mm=np.zeros((N,2));k=min(N,len(m));mm[:k]=m[:k]
# sidechain léger : la musique baisse 1.5 dB sous les gros impacts
mixL=mm[:,0]*.9+fxL*1.0;mixR=mm[:,1]*.9+fxR*1.0
fade=np.ones(N);fo=int(2.0*SR);fade[-fo:]=np.linspace(1,0,fo)
out=np.stack([mixL*fade,mixR*fade],1)
out/=max(1e-9,np.abs(out).max())*1.0
sf.write('mix_raw.wav',out*.89,SR,subtype='PCM_24')
subprocess.run(['ffmpeg','-y','-loglevel','error','-i','mix_raw.wav','-af','loudnorm=I=-14:TP=-1.2:LRA=9,alimiter=limit=0.89','-ar','48000','audio.wav'],check=True)
print('ok')
