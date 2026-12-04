# 역할별 음성의 소리 구간(무음으로 나뉜 덩어리)을 찾는다
import numpy as np,subprocess,sys
def load(f,sr=16000):
    r=subprocess.check_output(['ffmpeg','-loglevel','error','-i',f,'-ac','1','-ar',str(sr),'-f','f32le','-']);return np.frombuffer(r,np.float32)
def segs(f,th=0.015,mingap=0.35):
    x=load(f);hop=160;e=np.array([np.sqrt((x[i:i+hop]**2).mean()) for i in range(0,len(x)-hop,hop)])
    out=[];s=None;last=0
    for i,v in enumerate(e>th):
        if v:
            if s is not None and (i-last)*0.01>mingap: out.append((s,last));s=None
            if s is None: s=i
            last=i
    if s is not None: out.append((s,last))
    return [(round(a*0.01,2),round((b+1)*0.01,2)) for a,b in out if b-a>4], len(x)/16000
for n in sys.argv[1:] or ['nar','gen','foeg','sol','foe']:
    s,L=segs(f'raw/{n}.mp3');print(n,round(L,2),s)
