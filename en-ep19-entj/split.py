# 역할별 음성을 대사 단위로 자름: 단어 경계 근처에서 가장 조용한 지점으로
import subprocess, os, numpy as np
os.makedirs('lines', exist_ok=True)
SR=48000
def rd(f):
    raw=subprocess.check_output(['ffmpeg','-loglevel','error','-i',f,'-f','f32le','-ac','1','-ar',str(SR),'-'])
    return np.frombuffer(raw,np.float32).copy()
R={
 'raw/nar.mp3':[('n1',0,2.08),('n2',2.56,8.0),('n3a',8.08,11.44),('n3b',11.48,15.2),('n5a',15.28,17.28),('n5b',17.36,23.68),('n6',23.72,28.48),('n7',28.56,36.88),('n8',37.0,44.4),('n9',44.44,51.84),('n10',51.92,54.08)],
 'raw/entj.mp3':[('e1',0,1.84),('e3',2.16,3.44),('e4',3.76,5.52),('e5',5.6,8.0)],
 'raw/nelson.mp3':[('j1',0,1.68),('j3',2.16,4.8)],
 'raw/adam.mp3':[('k1',0,1.76),('k2',2.08,6.24)],
 'raw/lip.mp3':[('c1',0,2.0)],
 'raw/kate.mp3':[('f1',0,2.56),('f2',2.6,5.04)],
}
fr=int(0.01*SR)
for f,L in R.items():
    x=rd(f);n=len(x)//fr;lv=np.array([np.sqrt(np.mean(x[i*fr:(i+1)*fr]**2)) for i in range(n)])
    cuts=[0.0]
    for (a,_,e),(b,s,_) in zip(L,L[1:]):
        lo=int(max(0,(e-0.3))*100);hi=int(min(n-1,(s+0.3)*100))
        w=lv[lo:hi+1];m=w.min();idx=np.where(w<=m*1.5+1e-5)[0]
        best=(0,idx[0],idx[0]);st=idx[0];pv=idx[0]
        for i in list(idx[1:])+[None]:
            if i is not None and i==pv+1: pv=i;continue
            if pv-st>best[0]: best=(pv-st,st,pv)
            if i is not None: st=pv=i
        cuts.append((lo+(best[1]+best[2])/2)/100)
    cuts.append(len(x)/SR)
    for k,(nm,_,_) in enumerate(L):
        a,b=cuts[k],cuts[k+1]
        subprocess.run(['ffmpeg','-y','-loglevel','error','-ss',f'{a:.3f}','-t',f'{b-a:.3f}','-i',f,'-ar','48000','-ac','1',f'lines/{nm}.wav'],check=True)
        y=rd(f'lines/{nm}.wav');e0=20*np.log10(np.sqrt(np.mean(y[:int(0.03*SR)]**2))+1e-9);e1=20*np.log10(np.sqrt(np.mean(y[-int(0.03*SR):]**2))+1e-9)
        print(nm,round(a,2),round(b,2),'edge dB',round(e0),round(e1),'!!' if max(e0,e1)>-38 else '')
