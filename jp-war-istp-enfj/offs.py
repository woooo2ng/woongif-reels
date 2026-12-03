# 처리된 대사(1.1배속·쉼 압축 후)에서 소리 덩어리 시작 시각 → 자막 오프셋 정하기용
import sys,io,contextlib,numpy as np
src=open('build_audio.py').read().split('info = []')[0]
g={};exec(src,g)
for nm in sys.argv[1:]:
    x=g['loadv'](nm);SR=g['SR'];hop=int(0.01*SR)
    e=np.array([np.sqrt((x[i:i+hop]**2).mean()) for i in range(0,len(x)-hop,hop)])>0.01
    segs=[];s=None;last=0
    for i,v in enumerate(e):
        if v:
            if s is not None and (i-last)>18: segs.append((s/100,last/100));s=None
            if s is None:s=i
            last=i
    if s is not None:segs.append((s/100,last/100))
    print(nm,round(len(x)/SR,2),segs)
