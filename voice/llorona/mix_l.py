import numpy as np, soundfile as sf, subprocess, sys
sys.path.insert(0,'/tmp/claude-0/s/397408149683/scratchpad/my-shorts/audio')
from loudness import integrated, stereo
from scipy import signal
SR=48000; rng=np.random.default_rng(7)
voice,_vsr=sf.read('llorona_voice.wav',dtype='float32'); voice=signal.resample_poly(voice,SR//_vsr,1).astype(np.float32) if _vsr!=SR else voice; N=len(voice)+int(SR*0.4); T=np.arange(N)/SR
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
import re, json
T_=open('/tmp/claude-0/s/397408149683/scratchpad/my-shorts/shorts/llorona/storywords.ts').read()
WORDS=json.loads(re.search(r'WORDS = (\[.*?\]);',T_).group(1)); SENT=json.loads(re.search(r'SENT: \[number, number\]\[\] = (\[.*?\]);',T_).group(1))
fs=lambda f:f/30.0
s0=lambda n:fs(SENT[n-1][0]); s1=lambda n:fs(SENT[n-1][1])
def kw(p,mn=0): return next(fs(w['f0']) for w in WORDS if fs(w['f0'])>=mn and re.sub('[^a-z]','',w['t'].lower()).startswith(p))
def gallop(): 
    out=np.zeros(int(SR*2.4),np.float32)
    for i in range(14):
        c=(thud()*0.6 if i%2==0 else thud()*0.4)[:int(SR*0.3)]; o=int(SR*0.16*i); out[o:o+len(c)]+=c[:len(out)-o]*(0.6+0.4*i/14)
    return out
def stomp(): n=int(SR*0.5); t=np.arange(n)/SR; return (np.sin(2*np.pi*(70+40*np.exp(-t*25))*t)*env(n,0.002,0.08)+0.4*bp(noise(n),100,500)*env(n,0.001,0.04)).astype(np.float32)
def S0_(n): return s0(n)
def wailv(d=2.4): n=int(SR*d); t=np.arange(n)/SR; f=520-70*t/d+18*np.sin(2*np.pi*5.5*t); ph=2*np.pi*np.cumsum(f)/SR; x=(np.sin(ph)+0.4*np.sin(2*ph)+0.2*np.sin(3*ph))*np.sin(np.pi*t/d)**1.3; return (x*0.7+0.15*bp(noise(n),600,2400)*np.sin(np.pi*t/d)).astype(np.float32)
def drip(): n=int(SR*0.5); t=np.arange(n)/SR; return (np.sin(2*np.pi*(900-500*t)*t)*env(n,0.001,0.08)*0.8).astype(np.float32)
CHILD=kw('children',s0(3)); FREEZE=kw('freezes',s0(2)); ONE=kw('one',s0(9)); TWO=kw('two',ONE+0.1); ICE=kw('ice',s0(11)); KNEES=kw('knees',s0(11)); HOME=kw('home',s0(12))
cues=[(0.0,thud,-4),(0.0,whoosh,-14),(0.2,wailv,-24),(s0(2),whoosh,-16),(FREEZE-0.05,thud,-6),(s0(3)-0.05,wailv,-11),(CHILD,shimmer,-15)]
cues+=[(s0(4),whoosh,-14),(s0(4)+0.4,knock,-14),(s0(5),whoosh,-14),(s0(5)+0.3,creak,-14),(s0(5)+3.0,step,-12),(s0(5)+3.35,step,-12),(s0(5)+3.7,step,-12)]
cues+=[(s0(6),whoosh,-14),(s0(6)+0.6,drip,-14),(s0(6)+1.4,drip,-16),(s0(6)+2.6,drip,-18),(s0(6)+1.0,shimmer,-18)]
cues+=[(s0(7),whoosh,-13)]+[(s0(7)+0.35*i+0.2,step,-12) for i in range(5)]+[(s0(7)+1.0,wailv,-17)]
cues+=[(s0(8)-0.1,lubdub,-8),(s0(8),whoosh,-13),(s0(8)+0.3,hiss,-18),(ONE,ding,-13),(TWO,ding,-13),(s0(10),whoosh,-13),(s0(10)+0.1,growl,-12),(s0(10)+0.2,shimmer,-16)]
cues+=[(s0(11),whoosh,-12),(s0(11)+0.5,grind,-14),(s0(11)+0.8,shimmer,-12),(ICE,ping,-14),(ICE+0.05,hiss,-16),(KNEES-0.2,drip,-9),(KNEES,whoosh,-12)]
cues+=[(s0(12),whoosh,-12),(s0(12)+0.1,wailv,-8)]+[(s0(12)+0.3+0.32*i,step,-9) for i in range(8)]+[(s0(12)+2.0,lubdub,-9)]
cues+=[(s0(13),whoosh,-14),(s0(13)+0.3,wailv,-15),(s0(14),whoosh,-14),(s0(14)+0.2,gong,-17),(s0(15),whoosh,-14),(s0(15)+0.4,knock,-14),(s0(16),lubdub,-10),(s0(16)+0.3,wailv,-18),(s1(16)-0.5,ding,-12)]
sfx=np.zeros(N,np.float32); vr=np.sqrt(np.mean(voice**2))
for t,fn,db in cues:
    x=fn().astype(np.float32); x=x/(np.sqrt(np.mean(x**2))+1e-9)*vr*10**(db/20)*0.6; i=int(t*SR); x=x[:N-i]; sfx[i:i+len(x)]+=x
mus=np.zeros(N,np.float32)
for f,a in [(65.4,1),(98,0.7),(103.8,0.35),(130.8,0.4),(196,0.18)]:
    mus+=a*np.sin(2*np.pi*f*T+0.4*np.sin(2*np.pi*0.1*T))*(0.7+0.3*np.sin(2*np.pi*0.18*T+f))
mus*=np.minimum(T/1.5,1)*np.minimum((T[-1]-T)/1.5,1); mus=mus/np.sqrt(np.mean(mus**2))*vr*10**(-17/20)
v=np.pad(voice,(0,N-len(voice))); mix=v+sfx+mus
L=integrated(stereo(mix),SR); g=10**((-14-L)/20); mix*=g
sf.write('l_mix_raw.wav',mix,SR,subtype='FLOAT')
subprocess.run(['ffmpeg','-v','error','-y','-i','l_mix_raw.wav','-af','alimiter=limit=0.89:level=disabled:attack=3:release=60','l_mix_final.wav'],check=True)
subprocess.run(['ffmpeg','-v','error','-y','-i','l_mix_final.wav','-af','volume=1.5dB,alimiter=limit=0.85:level=disabled:attack=2:release=50','l_mix_loud.wav'],check=True)
y,_=sf.read('l_mix_loud.wav',dtype='float32'); print('mix LUFS',round(integrated(stereo(y),SR),1),'peak',round(float(np.abs(y).max()),3),'sec',round(len(y)/SR,2))
