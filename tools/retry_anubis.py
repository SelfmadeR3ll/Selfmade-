import json, subprocess, glob, shutil, os, numpy as np
from PIL import Image
base='out/amapseq'; items=json.load(open('out/amap.json'))['map']
def isbad(f):
    a=np.asarray(Image.open(f).convert('L').resize((135,240)),dtype=np.float32).reshape(5,48,135)
    return np.mean([np.abs(a[j]-a[j+1]).mean() for j in range(4)])<10
bad=json.load(open('out/amapseq_bad.json'))
for it in range(1,8):
    if not bad: break
    sub=[items[i] for i in bad]; json.dump({"map":sub},open('out/asubmap.json','w')); d=f'out/aretry{it}'; shutil.rmtree(d,ignore_errors=True)
    subprocess.run(['npx','remotion','render','shorts/anubis/index.ts','AnubisMap',d,'--sequence','--image-format=png','--props=out/asubmap.json','--gl=swangle','--concurrency=3','--timeout=240000','--browser-executable=/opt/pw-browsers/chromium'],stdout=open('../aretry.log','a'),stderr=subprocess.STDOUT)
    fs=sorted(glob.glob(d+'/element-*.png')); nb=[]
    for k,i in enumerate(bad):
        if isbad(fs[k]): nb.append(i)
        else: shutil.copy(fs[k],f'{base}/element-{i:03d}.png')
    print('iteration',it,'rendered',len(bad),'still bad',len(nb),flush=True); bad=nb
print('FINAL bad',bad)
