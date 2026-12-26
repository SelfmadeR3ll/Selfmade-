import numpy as np, soundfile as sf, subprocess, sys
sys.path.insert(0,'/tmp/claude-0/s/397408149683/scratchpad/my-shorts/audio')
from loudness import integrated, stereo
from scipy import signal
SR=48000; rng=np.random.default_rng(7)
voice,_=sf.read('voice_en.wav',dtype='float32'); N=len(voice)+int(SR*0.4); T=np.arange(N)/SR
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
cues=[(0.0,thud,-6),(17.54,click,-8),(17.8,slide,-10),(18.06,click,-8),(20.0,whoosh,-11),(22.63,rattle,-8),(23.3,clank,-9),(37.58,gong,-9),(53.34,clank,-9),(54.85,clank,-10),(56.4,whoosh,-9),(59.07,clank,-9),(63.0,thud,-8),(63.3,ding,-14)]
sfx=np.zeros(N,np.float32); vr=np.sqrt(np.mean(voice**2))
for t,fn,db in cues:
    x=fn().astype(np.float32); x=x/(np.sqrt(np.mean(x**2))+1e-9)*vr*10**(db/20)*0.6; i=int(t*SR); x=x[:N-i]; sfx[i:i+len(x)]+=x
# market chatter (low murmurs) 10-13 s and 29-31 s is skipped (no voices allowed in effects)
# music: dark pad, A minor-ish drone with slow tremolo, quiet
mus=np.zeros(N,np.float32)
for f,a in [(55,1),(82.4,0.7),(110,0.5),(130.8,0.35),(164.8,0.25)]:
    mus+=a*np.sin(2*np.pi*f*T+0.4*np.sin(2*np.pi*0.1*T))*(0.7+0.3*np.sin(2*np.pi*0.18*T+f))
mus*=np.minimum(T/1.5,1)*np.minimum((T[-1]-T)/1.5,1); mus=mus/np.sqrt(np.mean(mus**2))*vr*10**(-17/20)
v=np.pad(voice,(0,N-len(voice))); mix=v+sfx+mus
st=stereo(mix) if mix.ndim==1 else mix
L=integrated(stereo(mix),SR); g=10**((-14-L)/20); mix*=g
sf.write('mix_raw.wav',mix,SR,subtype='FLOAT')
subprocess.run(['ffmpeg','-v','error','-y','-i','mix_raw.wav','-af','alimiter=limit=0.89:level=disabled:attack=3:release=60','mix_final.wav'],check=True)
y,_=sf.read('mix_final.wav',dtype='float32'); print('mix LUFS',round(integrated(stereo(y),SR),1),'peak',round(float(np.abs(y).max()),3),'sec',round(len(y)/SR,2),'music under voice dB',-17,'voice untouched except 1 master gain',round(20*np.log10(g),1),'dB')
