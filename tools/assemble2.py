import json, subprocess, numpy as np
from PIL import Image
W,H=1080,1920; plan=json.load(open('out/plan.json')); bad=plan['bad']; tails=plan['tails']; nb=len(bad)
fixed={F:f'out/mapseq/element-{i:03d}.png' for i,F in enumerate(bad)}
tail={}   # F -> (png, k, n)
for j,t in enumerate(tails): tail[t['F']]=(f"out/mapseq/element-{nb+j:03d}.png",t['k'],t['n'])
src=subprocess.Popen(['ffmpeg','-v','error','-i','out/full2/pinhead_1080_silent.mp4','-f','rawvideo','-pix_fmt','rgb24','-'],stdout=subprocess.PIPE)
dst=subprocess.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','rgb24','-s',f'{W}x{H}','-r','30','-i','-','-i','../mix_loud.wav','-map','0:v','-map','1:a','-c:v','libx264','-crf','16','-preset','medium','-pix_fmt','yuv420p','-c:a','aac','-b:a','192k','-shortest','out/pinhead_short_v4_1080.mp4'],stdin=subprocess.PIPE)
spikes=set(json.load(open('out/spikes.json'))); win=[]; n=0; sz=W*H*3; nbl=0
def put(f): dst.stdin.write(np.ascontiguousarray(f).tobytes())
def flush(i):   # win holds frames i-1, i, i+1
    f=win[1]
    if i in spikes: f=((win[0].astype(np.float32)+win[2].astype(np.float32))/2).astype(np.uint8)
    put(f)
while True:
    b=src.stdout.read(sz)
    if len(b)<sz: break
    fr=np.frombuffer(b,np.uint8).reshape(H,W,3)
    if n in fixed: fr=np.asarray(Image.open(fixed[n]).convert('RGB'))
    if n in tail:
        p,k,m=tail[n]; a=(k+1)/(m+1); t=np.asarray(Image.open(p).convert('RGB')).astype(np.float32); fr=(t*(1-a)+fr.astype(np.float32)*a).astype(np.uint8); nbl+=1
    win.append(fr.copy()); n+=1
    if n==2: put(win[0])
    if n>=3: flush(n-2); win.pop(0)
put(win[-1]); dst.stdin.close(); dst.wait(); print('frames',n,'repaired',len(fixed),'blended',nbl,'spikes patched',sorted(spikes))
