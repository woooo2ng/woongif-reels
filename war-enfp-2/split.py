# 역할별 음성을 대사 단위로 자름: 정렬 단어 경계 근처에서 가장 조용한 지점으로 맞춤
import subprocess, os, numpy as np
os.makedirs('lines', exist_ok=True)
SR=48000
def rd(f):
    raw=subprocess.check_output(['ffmpeg','-loglevel','error','-i',f,'-f','f32le','-ac','1','-ar',str(SR),'-'])
    return np.frombuffer(raw,np.float32).copy()
R={
 'raw/nar.mp3':[('n1',0,4.08),('n2',4.16,9.6),('n3',9.68,14.88),('n4',15.04,19.04),('n5',19.12,24.24),('n6',24.4,30.24),('n7',30.4,37.2)],
 'raw/gen.mp3':[('g1',0.24,3.04),('g2',3.52,5.04),('g3',5.52,8.907),('g4',9.189,12.133),('g5',12.48,13.76),('g6',14.16,16.72),('g7',16.88,19.867),('g8',20.16,24.04),('g9',24.56,26.16),('g10',26.64,29.2)],
 'raw/foeg.mp3':[('e1',0.16,4.16),('e2',4.48,5.28)],
 'raw/sol.mp3':[('s1',0.16,2.56)],
 'raw/foes.mp3':[('f1',0.16,4.48)],
 'raw/gen2.mp3':[('g4b',0.24,3.88),('g11',4.8,8.08)],
 'raw/nar2.mp3':[('n3b',0.0,6.08),('n8',6.16,8.96)],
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
# 2026-12-07 지웅 요청: n2 '이유는, 키읔 한 개였습니다'로 다시 뽑음
subprocess.run(['ffmpeg','-y','-loglevel','error','-i','raw/n2b.mp3','-ar','48000','-ac','1','lines/n2.wav'],check=True);print('n2 new')
# 2026-12-07 지웅 요청: n7 '키읔은 다섯 개 이상'으로 다시 뽑음
subprocess.run(['ffmpeg','-y','-loglevel','error','-i','raw/n7b.mp3','-ar','48000','-ac','1','lines/n7.wav'],check=True);print('n7 new')
# 2026-12-07 지웅 선택: 적장 대사를 '친한 친구 스토리에 나만 빼놨잖아. 초록색 동그라미… 나만 없었어.'로 교체
subprocess.run(['ffmpeg','-y','-loglevel','error','-i','raw/e1b.mp3','-ar','48000','-ac','1','lines/e1.wav'],check=True);print('e1 new')
