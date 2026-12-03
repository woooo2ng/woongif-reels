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
 'raw/nar.mp3':[('n1',0.0,4.32),('n2',4.8,9.76),('n3',9.84,14.08),('n4',14.2,19.36),('n5',19.44,22.32),('n6',22.4,26.88),('n7',26.96,30.96),('n8',31.04,37.2)],
 'raw/gen.mp3':[('g1',0.0,2.92),('g2',3.2,3.76),('g3',4.0,8.16),('g4',8.4,9.52),('g5',9.76,11.04),('g6',11.28,14.36),('g7',14.64,15.28),('g8',15.76,16.64),('g9',16.88,19.44)],
 'raw/foeg.mp3':[('p1',0.0,2.88),('p2',3.36,4.8),('p3',5.44,7.2),('p4',7.4,8.24)],
 'raw/sol.mp3':[('s1',0.0,3.04),('s2',3.36,5.32),('s3',5.6,7.44)],
 'raw/foe.mp3':[('f1',0.0,2.16),('f2',2.64,4.88)],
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
