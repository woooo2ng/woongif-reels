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
 'raw/nar.mp3':[('n1',0,4.72),('n2',5.04,9.28),('n3',9.84,14.24),('n4',14.64,18.12),('n6',18.4,22.88),('n5',23.28,30.64)],
 'raw/eg.mp3':[('g1',0,3.84),('g2',4.32,7.92),('g3',8.16,10.8),('g4',11.28,14.28),('g5',14.48,17.08),('g6',17.36,20.8),('g7',20.96,22.0),('g12',22.24,25.72),('g11',26.0,27.6),('g9',27.84,30.12),('g10',30.32,32.08)],
 'raw/ig.mp3':[('k1',0.08,1.227),('k4',1.6,2.8)],
 'raw/es.mp3':[('s1',0,2.8),('s2',3.68,7.52),('p1',8.16,12.64)],
 'raw/is.mp3':[('f1',0,4.4),('f2',4.72,6.16),('f3',6.72,9.56),('f4',9.76,10.96),('r1',11.6,13.6)],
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
        mv=float(re.search(r'mean_volume: ([-\d.]+)',o).group(1));dd=dur(f'lines/{nm}.wav')
        ok=mv>-35 and abs(dd-Lc)<=0.1
        if not ok: bad.append(nm)
        print(nm,round(a,2),round(b,2),round(dd,2),mv,'OK' if ok else 'FAIL')
json.dump(CUTS,open('lines/cuts.json','w'))
print('FAILED',bad) if bad else print('all clips ok')
