import numpy as np,soundfile as sf
SR=44100
y,sr=sf.read('orig.wav')
D=lambda k:0.8345+1.6*k-0.02
segs=[(0,29),(19,29),(19,29),(29,47),(39,47),(39,47),(47,None)]
X=int(0.06*SR);out=None
for a,b in segs:
    e=int(D(b)*SR) if b else len(y)
    if out is None: out=y[0:e].copy();continue
    s0=int(D(a)*SR)-X
    seg=y[s0:e].copy();t=np.linspace(0,1,X)[:,None]
    out[-X:]=out[-X:]*np.cos(t*np.pi/2)+seg[:X]*np.sin(t*np.pi/2)
    out=np.concatenate([out,seg[X:]])
print(len(out)/SR);sf.write('music_ext.wav',out,SR)
