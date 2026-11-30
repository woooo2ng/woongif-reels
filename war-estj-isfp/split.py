# 역할별 음성을 대사 단위로 자름: Scribe 단어 경계 근처에서 가장 조용한 지점으로 맞춤
import subprocess, os, numpy as np
os.makedirs('lines', exist_ok=True)
SR=48000
def rd(f):
    raw=subprocess.check_output(['ffmpeg','-loglevel','error','-i',f,'-f','f32le','-ac','1','-ar',str(SR),'-'])
    return np.frombuffer(raw,np.float32).copy()
# 이름: (첫 단어 시작, 마지막 단어 끝) — Scribe 기준
R={
 'raw/nar.mp3':[('n1',0,4.48),('n2',4.56,8.4),('n3',8.48,12.64),('n4',12.8,15.92),('n5',16.08,22.88)],
 'raw/eg.mp3':[('g1',0,3.04),('g2',3.12,6.0),('g3',6.04,8.32),('g4',8.4,10.8),('g5',10.88,13.04),('g6',13.12,16.08),('g7',16.16,17.2),('g8',17.68,18.64),('g9',18.68,20.8),('g10',20.96,22.64)],
 'raw/ig.mp3':[('k1',0.16,1.28),('k2',1.68,3.84),('k3',4.08,6.4),('k4',6.88,7.76)],
 'raw/is.mp3':[('f1_old',0,4.72),('f2',5.44,7.36),('f3',7.48,9.76),('f4',9.84,11.12)],
 'raw/es.mp3':[('s1',0,2.56),('s2',2.68,5.12),('s3_old',5.28,6.64)],
}
fr=int(0.01*SR)
for f,L in R.items():
    x=rd(f);n=len(x)//fr;lv=np.array([np.sqrt(np.mean(x[i*fr:(i+1)*fr]**2)) for i in range(n)])
    cuts=[0.0]
    for (a,_,e),(b,s,_) in zip(L,L[1:]):
        lo=int(max(0,(e-0.25))*100);hi=int(min(n-1,(s+0.15)*100))
        # 가장 조용한 구간의 가운데
        w=lv[lo:hi+1];m=w.min();idx=np.where(w<=m*1.5+1e-5)[0]
        # 가장 긴 연속 조용 구간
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
        print(nm,round(a,2),round(b,2))

# 2026-11-30 '무드' 대사로 바꿨다가 지웅 요청으로 원래 컵 대사로 되돌림
import shutil
shutil.copy('lines/f1_old.wav','lines/f1.wav');shutil.copy('lines/s3_old.wav','lines/s3.wav')
# 2026-11-30 5번 장면 교체(일과표 종이접기): 새 대사 4줄
for nm in ['p1','g11','r1','n6']:
    subprocess.run(['ffmpeg','-y','-loglevel','error','-i',f'raw/{nm}.mp3','-ar','48000','-ac','1',f'lines/{nm}.wav'],check=True);print(nm,'new')
# 2026-11-30 취조실 대사 수정: '너네 전쟁 작전 계획 말해…' + 새 대사 '아니, 전쟁 계획을 말하라고. 꽃 말고.'
for f,nm in [('raw/g6b.mp3','g6'),('raw/g12.mp3','g12')]:
    subprocess.run(['ffmpeg','-y','-loglevel','error','-i',f,'-ar','48000','-ac','1',f'lines/{nm}.wav'],check=True);print(nm,'new')
# 2026-11-30 ESTJ가 ISTJ처럼 들려서 내레이션 3줄을 '이, 에스티제이'로 다시 뽑음
for f,nm in [('raw/n1b.mp3','n1'),('raw/n3b.mp3','n3'),('raw/n5b.mp3','n5')]:
    subprocess.run(['ffmpeg','-y','-loglevel','error','-i',f,'-ar','48000','-ac','1',f'lines/{nm}.wav'],check=True);print(nm,'new')
