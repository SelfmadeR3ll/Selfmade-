import numpy as np, soundfile as sf, subprocess, sys
sys.path.insert(0,'/tmp/claude-0/s/397408149683/scratchpad/my-shorts/audio')
from loudness import integrated, stereo
from scipy import signal
SR=48000; rng=np.random.default_rng(7)
voice,_vsr=sf.read('medusa_voice.wav',dtype='float32'); voice=signal.resample_poly(voice,SR//_vsr,1).astype(np.float32) if _vsr!=SR else voice; N=len(voice)+int(SR*0.4); T=np.arange(N)/SR
def env(n,a,d): t=np.arange(n)/SR; return np.minimum(t/a,1)*np.exp(-t/d)
def noise(n): return rng.standard_normal(n).astype(np.float32)
def hp(x,f): b,a=signal.butter(2,f/(SR/2),'high'); return signal.lfilter(b,a,x)
def bp(x,f0,f1): b,a=signal.butter(2,[f0/(SR/2),f1/(SR/2)],'band'); return signal.lfilter(b,a,x)
def thud(): n=int(SR*0.9); t=np.arange(n)/SR; return np.sin(2*np.pi*(55+90*np.exp(-t*18))*t)*env(n,0.002,0.18)+0.25*bp(noise(n),80,400)*env(n,0.001,0.05)
def click(): n=int(SR*0.12); return hp(noise(n),2500)*env(n,0.0005,0.012)+0.4*np.sin(2*np.pi*1800*np.arange(n)/SR)*env(n,0.0005,0.01)
def whoosh(d=0.7): n=int(SR*d); t=np.arange(n)/SR; x=noise(n); sw=np.sin(np.pi*t/d)**2; return bp(x,300,3500)*sw*0.6
def slide(): n=int(SR*0.45); t=np.arange(n)/SR; return bp(noise(n),200,1800)*np.sin(np.pi*t/0.45)*0.5+0.2*np.sin(2*np.pi*(180+200*t)*t)*np.sin(np.pi*t/0.45)
def clank(f=620): n=int(SR*0.8); t=np.arange(n)/SR; x=sum(a*np.sin(2*np.pi*f*r*t) for r,a in [(1,1),(2.76,0.6),(5.4,0.35),(8.9,0.2)])*env(n,0.001,0.16); return x*0.5+0.3*hp(noise(n),3000)*env(n,0.0005,0.02)
def gong(): n=int(SR*2.6); t=np.arange(n)/SR; return sum(a*np.sin(2*np.pi*f*t) for f,a in [(110,1),(166,0.5),(231,0.4),(342,0.25)])*env(n,0.01,0.9)*0.7
def ding(): n=int(SR*1.4); t=np.arange(n)/SR; return (np.sin(2*np.pi*1318*t)+0.4*np.sin(2*np.pi*2637*t))*env(n,0.002,0.35)*0.5
def rattle():
    out=np.zeros(int(SR*1.2),np.float32)
    for i in range(6):
        c=clank(500+90*i)*(0.7**i); o=int(SR*0.07*i); out[o:o+len(c)]+=c[:len(out)-o]
    return out

def knock(): n=int(SR*0.35); t=np.arange(n)/SR; return (np.sin(2*np.pi*(150+60*np.exp(-t*40))*t)*env(n,0.001,0.05)+0.5*bp(noise(n),300,1200)*env(n,0.0008,0.03))*1.0
def creak():
    n=int(SR*2.0); t=np.arange(n)/SR; f=170+90*np.sin(np.pi*t/2.0)+8*np.sin(2*np.pi*23*t); ph=2*np.pi*np.cumsum(f)/SR
    saw=sum(np.sin(k*ph)/k for k in range(1,9)); return (bp(saw.astype(np.float32),250,1400)*0.6+0.35*bp(noise(n),600,2500)*np.sin(np.pi*t/2.0)**2)*np.sin(np.pi*t/2.0)**0.7
def step(): n=int(SR*0.3); t=np.arange(n)/SR; return (np.sin(2*np.pi*(90+40*np.exp(-t*30))*t)*env(n,0.002,0.06)+0.4*bp(noise(n),150,700)*env(n,0.001,0.04))
def shimmer(): n=int(SR*2.2); t=np.arange(n)/SR; return sum(a*np.sin(2*np.pi*f*t+0.3*np.sin(2*np.pi*5*t)) for f,a in [(880,1),(1320,0.6),(1760,0.4),(2640,0.25)])*np.sin(np.pi*t/2.2)**2*0.4
def pfft(): n=int(SR*0.7); t=np.arange(n)/SR; return bp(noise(n),400,4000)*env(n,0.004,0.12)*0.8+0.6*np.sin(2*np.pi*70*t)*env(n,0.003,0.25)

def lubdub(): n=int(SR*0.6); t=np.arange(n)/SR; a=np.sin(2*np.pi*(62+30*np.exp(-t*40))*t)*env(n,0.003,0.07); b=np.zeros(n); o=int(SR*0.2); m=n-o; tt=np.arange(m)/SR; b[o:]=0.7*np.sin(2*np.pi*(54+20*np.exp(-tt*40))*tt)*env(m,0.003,0.06); return (a+b).astype(np.float32)
def scratch(): n=int(SR*0.18); return (hp(noise(n),3500)*np.sin(np.pi*np.arange(n)/n)).astype(np.float32)*0.6
def growl(): n=int(SR*1.6); t=np.arange(n)/SR; f=60+12*np.sin(2*np.pi*7*t); ph=2*np.pi*np.cumsum(f)/SR; x=sum(np.sin(k*ph)/k for k in range(1,6)); return (x*np.sin(np.pi*t/1.6)**0.8+0.3*bp(noise(n),100,500)*np.sin(np.pi*t/1.6)).astype(np.float32)
def ping(): n=int(SR*1.2); t=np.arange(n)/SR; return (sum(a*np.sin(2*np.pi*f*t) for f,a in [(1568,1),(2349,0.5),(3136,0.3)])*env(n,0.001,0.25)*0.6).astype(np.float32)
def hiss(): n=int(SR*1.4); t=np.arange(n)/SR; return (hp(noise(n),3000)*np.sin(np.pi*t/1.4)**1.5*0.7).astype(np.float32)
def grind(): n=int(SR*2.0); t=np.arange(n)/SR; return (bp(noise(n),80,700)*(0.5+0.5*np.sin(2*np.pi*9*t))*np.sin(np.pi*t/2.0)).astype(np.float32)
beats=[]; t=20.2
while t<38.9:
    beats.append((t,lubdub,-12)); t+=max(0.38,0.9-0.55*(t-20.2)/18.7)
cues=[(0.0,thud,-6),(0.0,gong,-14),(3.7,whoosh,-14),(11.4,hiss,-14),(23.4,ping,-9),(23.4,shimmer,-14),(23.45,pfft,-12),(28.0,step,-14),(31.0,step,-14),(34.0,step,-14),(37.4,whoosh,-9),(38.3,whoosh,-6),(38.95,thud,-4),(38.95,clank,-8),(39.2,shimmer,-12)]
cues+=[(40.9,whoosh,-9),(41.5,thud,-6),(42.2,whoosh,-12),(45.1,hiss,-8),(45.2,rattle,-11),(46.8,pfft,-8)]+[(49.1+0.35*i,step,-10) for i in range(6)]+[(51.6,shimmer,-9),(52.0,grind,-10),(53.2,creak,-12),(54.9,ping,-10),(55.0,shimmer,-14),(59.4,thud,-5)]+beats
sfx=np.zeros(N,np.float32); vr=np.sqrt(np.mean(voice**2))
for t,fn,db in cues:
    x=fn().astype(np.float32); x=x/(np.sqrt(np.mean(x**2))+1e-9)*vr*10**(db/20)*0.6; i=int(t*SR); x=x[:N-i]; sfx[i:i+len(x)]+=x
# market chatter (low murmurs) 10-13 s and 29-31 s is skipped (no voices allowed in effects)
# music: dark pad, A minor-ish drone with slow tremolo, quiet
mus=np.zeros(N,np.float32)
for f,a in [(73.4,1),(110,0.7),(116.5,0.35),(146.8,0.4),(220,0.18)]:
    mus+=a*np.sin(2*np.pi*f*T+0.4*np.sin(2*np.pi*0.1*T))*(0.7+0.3*np.sin(2*np.pi*0.18*T+f))
mus*=np.minimum(T/1.5,1)*np.minimum((T[-1]-T)/1.5,1); mus=mus/np.sqrt(np.mean(mus**2))*vr*10**(-17/20)
v=np.pad(voice,(0,N-len(voice))); mix=v+sfx+mus
st=stereo(mix) if mix.ndim==1 else mix
L=integrated(stereo(mix),SR); g=10**((-14-L)/20); mix*=g
sf.write('m_mix_raw.wav',mix,SR,subtype='FLOAT')
subprocess.run(['ffmpeg','-v','error','-y','-i','m_mix_raw.wav','-af','alimiter=limit=0.89:level=disabled:attack=3:release=60','m_mix_final.wav'],check=True)
y,_=sf.read('m_mix_final.wav',dtype='float32'); print('mix LUFS',round(integrated(stereo(y),SR),1),'peak',round(float(np.abs(y).max()),3),'sec',round(len(y)/SR,2),'music under voice dB',-17,'voice untouched except 1 master gain',round(20*np.log10(g),1),'dB')
