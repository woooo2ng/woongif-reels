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
 'raw/nar.mp3':[('n1',0,3.88),('n2',4.16,8.16),('n3',8.24,13.84),('n4',13.92,18.64),('n5',18.72,22.56),('n6',22.64,28.72),('n7',28.84,33.04),('n8',33.12,40.32)],
 'raw/g.mp3':[('g1',0.08,2.68),('g2',2.96,4.52),('g3',4.8,7.68),('g4',7.92,9.0),('g5',9.28,11.16),('g6',11.44,13.48),('g7',14.18,15.36),('g8',15.6,18.8),('g9',19.11,21.84)],
 'raw/e.mp3':[('e1',0.16,3.68),('e2',3.76,6.64),('e3',7.04,10.16)],
 'raw/s.mp3':[('s1',0.07,2.16),('s2',2.46,3.68),('s3',4.56,6.0),('s4',6.24,6.84),('s5',7.2,15.04),('s6',15.12,17.84),('s7',17.97,21.04),('c1',21.16,21.92)],
 'raw/x.mp3':[('x1',0.26,1.8),('x2',2.75,4.36),('x3',4.72,7.0),('x4',7.97,9.04),('x5',9.36,11.56),('c2',12.0,12.72)],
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
