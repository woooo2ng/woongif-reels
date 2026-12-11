# 영어 음성: 역할별 한 번에 뽑은 파일(eleven_v4, 1테이크)을 Scribe 단어 타임스탬프 사이의 가장 조용한 지점에서 자름
# 주의: -ss/-t는 반드시 -i 앞에 (뒤에 두면 afade 시점이 원본 기준이 되어 무음 클립이 됨)
import subprocess, os, re, json, numpy as np
os.makedirs('lines', exist_ok=True)
SR=48000
def rd(f):
    raw=subprocess.check_output(['ffmpeg','-loglevel','error','-i',f,'-f','f32le','-ac','1','-ar',str(SR),'-'])
    return np.frombuffer(raw,np.float32).copy()
def dur(f): return float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f]))
# 이름: (첫 단어 시작, 마지막 단어 끝) — Scribe 기준
R={
 'raw/nar.mp3':[('n1',0.0,4.0),('n2',4.64,9.28),('n3',9.36,13.36),('n4',13.4,19.68),('n5',19.84,22.4),('n6',22.88,25.36),('n7',25.6,31.36)],
 'raw/gen.mp3':[('g1',0.0,2.68),('g2',2.96,5.6),('g3',6.08,8.16),('g4',8.4,9.44),('g5',9.68,10.56),('g6',10.96,13.12),('g7',13.28,15.6),('g8',15.92,20.68),('g9',20.96,21.6),('g10',21.84,22.72)],
 'raw/foeg.mp3':[('e1',0.0,3.92),('e2',4.8,9.64),('e3',9.92,13.76),('e4',14.4,16.16),('e5',16.8,18.88)],
 'raw/sol.mp3':[('s1',0.0,3.04),('s2',3.6,11.04),('s3',11.52,13.76),('s4',14.24,18.4),('s5',18.96,22.8),('s6',23.28,25.6)],
 'raw/foe.mp3':[('f1',0.0,1.84),('f2',2.4,4.08),('f3',4.56,8.48)],
}
fr=int(0.01*SR);bad=[];CUTS={}
for f,L in R.items():
    x=rd(f);n=len(x)//fr;lv=np.array([np.sqrt(np.mean(x[i*fr:(i+1)*fr]**2)) for i in range(n)])
    cuts=[0.0]
    for (a,_,e),(b,s,_) in zip(L,L[1:]):
        lo=int(max(0,e-0.05)*100);hi=int(min(n-1,(s+0.03)*100))
        w=lv[lo:hi+1];m=w.min();idx=np.where(w<=m*1.5+1e-5)[0]
        best=(0,idx[0],idx[0]);st=idx[0];pv=idx[0]
        for i in list(idx[1:])+[None]:
            if i is not None and i==pv+1: pv=i;continue
            if pv-st>=best[0]: best=(pv-st,st,pv)
            if i is not None: st=pv=i
        cuts.append((lo+(best[1]+best[2])/2)/100)
    cuts.append(dur(f))
    for k,(nm,s0,_) in enumerate(L):
        a,b=cuts[k],cuts[k+1];Lc=b-a;CUTS[nm]=[round(a,3),round(s0,3)]
        subprocess.run(['ffmpeg','-y','-loglevel','error','-ss',f'{a:.3f}','-t',f'{Lc:.3f}','-i',f,
                        '-af',f'afade=t=in:d=0.02,afade=t=out:st={max(0,Lc-0.04):.3f}:d=0.04','-ar','48000','-ac','1',f'lines/{nm}.wav'],check=True)
        o=subprocess.run(['ffmpeg','-i',f'lines/{nm}.wav','-af','volumedetect','-f','null','-'],capture_output=True,text=True).stderr
        mv=float(re.search(r'mean_volume: ([-\d.]+)',o).group(1));mx=float(re.search(r'max_volume: ([-\d.]+)',o).group(1))
        if mv<=-35 and mx>-25:  # 작게 말한 대사(지친 톤 등): 말소리가 있으면 음량을 올려 다시 저장
            g=-26-mv;subprocess.run(['ffmpeg','-y','-loglevel','error','-ss',f'{a:.3f}','-t',f'{Lc:.3f}','-i',f,'-af',f'volume={g:.1f}dB,afade=t=in:d=0.02,afade=t=out:st={max(0,Lc-0.04):.3f}:d=0.04','-ar','48000','-ac','1',f'lines/{nm}.wav'],check=True)
            o=subprocess.run(['ffmpeg','-i',f'lines/{nm}.wav','-af','volumedetect','-f','null','-'],capture_output=True,text=True).stderr
            mv=float(re.search(r'mean_volume: ([-\d.]+)',o).group(1));print(nm,'quiet line boosted',round(g,1),'dB')
        dd=dur(f'lines/{nm}.wav')
        ok=mv>-35 and abs(dd-Lc)<=0.1
        if not ok: bad.append(nm)
        print(nm,round(a,2),round(b,2),round(dd,2),mv,'OK' if ok else 'FAIL')
json.dump(CUTS,open('lines/cuts.json','w'))
print('FAILED',bad) if bad else print('all clips ok')
