# 역할별 음성을 대사 단위로 자름: 단어 경계 근처에서 가장 조용한 지점으로
import subprocess, os, numpy as np
os.makedirs('lines', exist_ok=True)
SR=48000
def rd(f):
    raw=subprocess.check_output(['ffmpeg','-loglevel','error','-i',f,'-f','f32le','-ac','1','-ar',str(SR),'-'])
    return np.frombuffer(raw,np.float32).copy()
R={
 'raw/nar.mp3':[('n1',0,2.64),('n2',2.72,7.76),('n3a',7.84,10.96),('n3b',11.04,14.24),('n4a',14.32,16.88),('n4b',16.96,20.48),
   ('n5a',20.56,22.08),('n5b',22.16,29.12),('n6',29.28,33.52),('n7',33.68,42.32),('n8',42.4,48.96),('n9',49.08,57.12),('n10',57.2,63.28)],
 'raw/entj.mp3':[('e1',0,1.5),('e2',1.98,2.4),('e3',2.8,3.66),('e4',4.14,5.35),('e5',6.04,9.4)],
 'raw/junho.mp3':[('j1',0,1.46),('j2',1.91,2.29),('j3',2.71,4.8)],
 'raw/kang.mp3':[('k1',0,1.35),('k2',2.03,6.3)],
 'raw/kkc.mp3':[('c1',0,1.6)],
 'raw/jy.mp3':[('f1',0,2.0),('f2',3.2,5.0)],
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
