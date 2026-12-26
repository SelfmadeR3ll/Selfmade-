import sys, json, glob, numpy as np
from PIL import Image
d=sys.argv[1]; fs=sorted(glob.glob(d+'/element-*.png')); bad=[]
for i,f in enumerate(fs):
    a=np.asarray(Image.open(f).convert('L').resize((135,240)),dtype=np.float32); b=a.reshape(5,48,135)
    v=np.mean([np.abs(b[j]-b[j+1]).mean() for j in range(4)])
    if v<10: bad.append(i)
print(len(fs),'frames, still bad:',len(bad),bad)
json.dump(bad,open(d+'_bad.json','w'))
