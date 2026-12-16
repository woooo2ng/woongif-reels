# 역할별 음성을 대사 단위로 자름: 정렬 단어 경계 근처에서 가장 조용한 지점으로 맞춤
import subprocess, os, numpy as np
os.makedirs('lines', exist_ok=True)
SR=48000
def rd(f):
    raw=subprocess.check_output(['ffmpeg','-loglevel','error','-i',f,'-f','f32le','-ac','1','-ar',str(SR),'-'])
    return np.frombuffer(raw,np.float32).copy()
R={
 'raw/nar.mp3':[('n1',0,3.68),('n2',3.72,7.92),('n3',8.08,10.72),('n4',10.96,16.48)],
 'raw/gen.mp3':[('g1',0,1.84),('g2',2.0,5.16),('g3',5.6,12.32),('g4',12.4,16.44),('g5',16.88,19.36),('g6',20.24,21.28),('g7',21.44,22.81),('gA',23.12,24.96),('g8',25.12,26.16)],
 'raw/sol.mp3':[('s1',0,4.4),('s2',4.48,9.84),('c1',9.92,14.24),('c2',14.32,16.72),('sA',16.93,18.08),('s3',18.16,20.32)],
 'raw/foeg.mp3':[('e1',0,0.72),('e2',0.96,2.44),('e3',2.72,3.44),('e4',3.68,4.88),('eA',5.25,6.4)],
 'raw/foes.mp3':[('f1',0,2.56),('fA',2.66,4.15)],
 'raw/gf.mp3':[('w1',0,3.1)],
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
        c=(lo+(best[1]+best[2])/2)/100;cuts.append(c)
    cuts.append(len(x)/SR)
    for k,(nm,_,_) in enumerate(L):
        a,b=cuts[k],cuts[k+1]
        subprocess.run(['ffmpeg','-y','-loglevel','error','-ss',f'{a:.3f}','-t',f'{b-a:.3f}','-i',f,'-ar','48000','-ac','1',f'lines/{nm}.wav'],check=True)
        y=rd(f'lines/{nm}.wav');h=int(0.03*SR)
        db=lambda z:20*np.log10(np.sqrt(np.mean(z**2))+1e-9)
        print(nm,round(a,2),round(b,2),'head',round(db(y[:h]),1),'tail',round(db(y[-h:]),1))
