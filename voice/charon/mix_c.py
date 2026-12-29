import numpy as np, soundfile as sf, subprocess, sys
sys.path.insert(0,'/tmp/claude-0/s/397408149683/scratchpad/my-shorts/audio')
from loudness import integrated, stereo
from scipy import signal
SR=48000; rng=np.random.default_rng(7)
voice,_vsr=sf.read('charon_voice.wav',dtype='float32'); voice=signal.resample_poly(voice,SR//_vsr,1).astype(np.float32) if _vsr!=SR else voice; N=len(voice)+int(SR*0.4); T=np.arange(N)/SR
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
T_=open('/tmp/claude-0/s/397408149683/scratchpad/my-shorts/shorts/charon/words.ts').read()
WORDS=json.loads(re.search(r'WORDS = (\[.*?\]);',T_).group(1)); SENT=json.loads(re.search(r'SENT: \[number, number\]\[\] = (\[.*?\]);',T_).group(1))
fs=lambda f:f/30.0
s0=lambda n:fs(SENT[n-1][0]); s1=lambda n:fs(SENT[n-1][1])
kw=lambda p:next(fs(w['f0']) for w in WORDS if w['t'].lower().startswith(p))
def plink(f):
    def g():
        n=int(SR*0.9); t=np.arange(n)/SR; return ((np.sin(2*np.pi*f*t)+0.3*np.sin(2*np.pi*f*2*t))*env(n,0.002,0.25)*0.5).astype(np.float32)
    return g
def shatter():
    n=int(SR*0.9); t=np.arange(n)/SR; return (hp(noise(n),2500)*env(n,0.0005,0.09)*0.8+0.5*bp(noise(n),800,6000)*env(n,0.002,0.25)*(0.5+0.5*np.sin(2*np.pi*40*t))).astype(np.float32)
OB=kw('obol'); HT=kw('beat'); BP=kw('bumps'); CH=kw('chains')
def oar(): n=int(SR*1.1); t=np.arange(n)/SR; return (bp(noise(n),150,900)*np.sin(np.pi*t/1.1)**2*0.8+0.4*np.sin(2*np.pi*(70+20*np.sin(2*np.pi*1.5*t))*t)*np.sin(np.pi*t/1.1)).astype(np.float32)
def water(): n=int(SR*2.2); t=np.arange(n)/SR; return (bp(noise(n),200,1400)*(0.5+0.5*np.sin(2*np.pi*0.9*t))*np.sin(np.pi*t/2.2)).astype(np.float32)*0.6
def coin(): n=int(SR*1.0); t=np.arange(n)/SR; return ((np.sin(2*np.pi*2400*t)+0.5*np.sin(2*np.pi*3600*t))*env(n,0.0005,0.18)*0.5).astype(np.float32)
def chainr():
    out=np.zeros(int(SR*1.3),np.float32)
    for i in range(9):
        c=clank(900+60*(i%3))*0.5*(0.85**i); o=int(SR*0.1*i); out[o:o+len(c)]+=c[:len(out)-o]
    return out
beats=[]; t=s0(16)
while t<s1(18):
    beats.append((t,lubdub,-12)); t+=max(0.4,0.9-0.5*(t-s0(16))/(s1(18)-s0(16)))
cues=[(0.0,thud,-4),(0.0,gong,-13),(0.0,whoosh,-16),(s0(3),water,-16),(s0(3)+0.3,oar,-17),(s0(5)+0.3,step,-15)]
cues+=[(s0(6),thud,-9),(OB-0.1,coin,-9),(OB,ding,-15),(s0(9),water,-15),(s0(9)+0.4,hiss,-17)]
cues+=[(s0(10),whoosh,-12),(HT-0.1,whoosh,-10),(HT,thud,-3),(HT+0.05,clank,-6),(HT+0.15,knock,-9)]
cues+=[(s0(11)+0.3,step,-14),(s0(11)+0.75,step,-14),(s0(11)+1.2,step,-14),(s0(12)-0.2,whoosh,-14),(s0(12),ding,-11),(s0(12)+0.3,growl,-15)]
cues+=[(CH,chainr,-8),(s0(13),water,-17),(BP-0.1,thud,-4),(BP,creak,-12),(BP+0.2,hiss,-14),(s0(15),shimmer,-14),(s0(16)-0.1,whoosh,-11),(s0(16),growl,-12),(s0(17),ping,-12),(s0(17)+0.2,grind,-13),(s1(18)-0.05,thud,-4),(s1(18),clank,-8)]+beats
sfx=np.zeros(N,np.float32); vr=np.sqrt(np.mean(voice**2))
for t,fn,db in cues:
    x=fn().astype(np.float32); x=x/(np.sqrt(np.mean(x**2))+1e-9)*vr*10**(db/20)*0.6; i=int(t*SR); x=x[:N-i]; sfx[i:i+len(x)]+=x
mus=np.zeros(N,np.float32)
for f,a in [(65.4,1),(98,0.7),(103.8,0.35),(130.8,0.4),(196,0.18)]:
    mus+=a*np.sin(2*np.pi*f*T+0.4*np.sin(2*np.pi*0.1*T))*(0.7+0.3*np.sin(2*np.pi*0.18*T+f))
mus*=np.minimum(T/1.5,1)*np.minimum((T[-1]-T)/1.5,1); mus=mus/np.sqrt(np.mean(mus**2))*vr*10**(-17/20)
v=np.pad(voice,(0,N-len(voice))); mix=v+sfx+mus
L=integrated(stereo(mix),SR); g=10**((-14-L)/20); mix*=g
sf.write('c_mix_raw.wav',mix,SR,subtype='FLOAT')
subprocess.run(['ffmpeg','-v','error','-y','-i','c_mix_raw.wav','-af','alimiter=limit=0.89:level=disabled:attack=3:release=60','c_mix_final.wav'],check=True)
subprocess.run(['ffmpeg','-v','error','-y','-i','c_mix_final.wav','-af','volume=4.5dB,alimiter=limit=0.85:level=disabled:attack=2:release=50','c_mix_loud.wav'],check=True)
y,_=sf.read('c_mix_loud.wav',dtype='float32'); print('mix LUFS',round(integrated(stereo(y),SR),1),'peak',round(float(np.abs(y).max()),3),'sec',round(len(y)/SR,2))
