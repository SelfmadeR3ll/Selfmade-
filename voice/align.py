import json, re, numpy as np, soundfile as sf
y,sr=sf.read('voice_en.wav',dtype='float32'); 
w0=json.load(open('take_words.json')); lines=[l.strip() for l in open('script_lines.txt') if l.strip()]
hop=int(sr*0.01); env=np.sqrt(np.convolve(y**2,np.ones(hop*2)/(hop*2),mode='same'))[::hop]; thr=env.max()*0.03
def syl(w):
    w=re.sub(r'[^a-z]','',w.lower()); 
    if not w: return 1
    n=len(re.findall(r'[aeiouy]+',w)); 
    if w.endswith('e') and n>1 and not w.endswith('le'): n-=1
    return max(1,n)
out=[]; i=0
for line in lines:
    ws=line.split(); k=len(ws); seg=w0[i:i+k]; i+=k
    a=int(seg[0]['a']*100); b=int(seg[-1]['b']*100)+1
    # active spans inside the sentence
    act=env[a:b]>thr; spans=[]; s=None
    for j,v in enumerate(act):
        if v and s is None: s=j
        if (not v) and s is not None:
            spans.append([s,j]); s=None
    if s is not None: spans.append([s,len(act)])
    # merge gaps shorter than 6 frames (60ms)
    m=[]
    for sp in spans:
        if m and sp[0]-m[-1][1]<6: m[-1][1]=sp[1]
        else: m.append(sp)
    commas=[idx for idx,w in enumerate(ws[:-1]) if re.search(r'[,;:]$',w)]
    gaps=[(m[j+1][0]-m[j][1],j) for j in range(len(m)-1)]
    phr=[0]+[c+1 for c in commas]+[k]            # phrase word boundaries
    if len(m)-1>=len(commas) and commas:
        big=sorted(sorted(gaps,reverse=True)[:len(commas)],key=lambda x:x[1]); cuts=[j for _,j in big]
        sp_groups=[(m[0][0],m[cuts[0]][1])]+[(m[cuts[q]+1][0],m[cuts[q+1]][1]) for q in range(len(cuts)-1)]+[(m[cuts[-1]+1][0],m[-1][1])]
    else:
        phr=[0,k]; sp_groups=[(m[0][0],m[-1][1])]
    for g,(p0,p1) in enumerate(zip(phr[:-1],phr[1:])):
        t0,t1=(sp_groups[g][0]+a)/100,(sp_groups[g][1]+a)/100; ww=[syl(x)+0.3 for x in ws[p0:p1]]; tot=sum(ww); x=t0
        for word,q in zip(ws[p0:p1],ww):
            out.append({"w":word,"a":round(x,3),"b":round(x+(t1-t0)*q/tot,3)}); x+=(t1-t0)*q/tot
json.dump(out,open('words_aligned.json','w'))
print(len(out),'words; last end',out[-1]['b'],'; moved avg',round(float(np.mean([abs(p['a']-q['a']) for p,q in zip(out,w0)])),3),'s')
