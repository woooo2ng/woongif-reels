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
 'raw/nar.mp3':[('n1',0.16,4.44),('n2',4.72,10.72),('n3',10.8,15.12),('n4',15.2,19.68),('n5',19.76,26.08),('n6',26.2,29.12),('n7',29.44,34.24)],
 'raw/gen.mp3':[('g1',0.08,0.76),('g2',1.21,1.96),('g3',2.16,7.04),('g4',7.36,9.4),('g5',10.32,11.96),('g6',12.24,14.04),('g7',14.32,15.36),('g8',15.68,16.24),('g9',16.47,17.68)],
 'raw/foeg.mp3':[('e1',0.08,0.76),('e2',1.12,2.12),('e3',2.48,3.8),('e4',4.14,6.16)],
 'raw/sol.mp3':[('s1',0.4,1.52),('s2',2.08,3.92),('s3',4.32,5.52)],
 'raw/foe.mp3':[('f1',0.08,6.08),('f2',6.32,9.04),('f3',9.36,11.2)],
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
