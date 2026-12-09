# [JP ENFP 戦争編2] 역할별 1테이크를 대사별로 자른다: 문장 사이 가장 조용한 지점에서 자름.
# -ss/-t는 반드시 -i 앞. 클립마다 volumedetect(-35dB 초과)·길이 검사.
import subprocess, os, re, numpy as np
os.makedirs('lines', exist_ok=True)
SR = 48000
def rd(f):
    raw = subprocess.check_output(['ffmpeg','-loglevel','error','-i',f,'-f','f32le','-ac','1','-ar',str(SR),'-'])
    return np.frombuffer(raw, np.float32).copy()
# (이름, 소리 시작, 소리 끝) — 실제 소리 구간(silencedetect / Scribe 단어 시각)
R = {
 'raw/nar.mp3': [('n1',0.01,3.89),('n2',4.71,9.37),('n3',10.17,14.32),('n4',15.18,18.71),('n5',19.45,24.8),('n6',25.56,28.9),('n7',29.66,33.94),('n8',34.63,41.42)],
 'raw/gen.mp3': [('g1',0.01,1.78),('g3',2.37,4.17),('g4',4.68,7.71),('g5',8.11,9.91),('g6',10.38,11.66),('g7',12.11,14.58),('g8',15.0,15.6)],
 'raw/foe.mp3': [('f1',0.03,2.68),('f2',3.24,5.59)],
 'raw/al.mp3': [('a1',0.03,1.23),('a2',1.62,4.07),('a3',4.57,8.07),('a4',8.53,11.41),('a5',12.11,14.76),('a6',15.34,16.65),('a7',17.06,17.54)],
 'raw/fs.mp3': [('b1',0.03,0.95),('b2',1.42,3.35),('b3',3.72,4.82),('b4',5.25,6.26)],
}
def dur(f): return float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f]))
fr = int(0.01 * SR); bad = []
for f, L in R.items():
    x = rd(f); n = len(x) // fr
    lv = np.array([np.sqrt(np.mean(x[i*fr:(i+1)*fr]**2)) for i in range(n)])
    cuts = [0.0]
    for (_,_,e),(_,s,_) in zip(L, L[1:]):
        lo = int(max(0, e-0.15)*100); hi = int(min(n-1, s+0.15)*100)
        w = lv[lo:hi+1]; m = w.min(); idx = np.where(w <= m*1.5+1e-5)[0]
        best = (0, idx[0], idx[0]); st = pv = idx[0]
        for i in list(idx[1:]) + [None]:
            if i is not None and i == pv+1: pv = i; continue
            if pv-st > best[0]: best = (pv-st, st, pv)
            if i is not None: st = pv = i
        cuts.append((lo + (best[1]+best[2])/2)/100)
    cuts.append(dur(f))
    for k,(nm,s0,e0) in enumerate(L):
        a, b = cuts[k], cuts[k+1]; Lc = b - a
        subprocess.run(['ffmpeg','-y','-loglevel','error','-ss',f'{a:.3f}','-t',f'{Lc:.3f}','-i',f,'-af',f'afade=t=in:d=0.01,afade=t=out:st={max(0,Lc-0.03):.3f}:d=0.03','-ar','48000','-ac','1',f'lines/{nm}.wav'],check=True)
        o = subprocess.run(['ffmpeg','-i',f'lines/{nm}.wav','-af','volumedetect','-f','null','-'],capture_output=True,text=True).stderr
        mv = float(re.search(r'mean_volume: ([-\d.]+)',o).group(1)); dd = dur(f'lines/{nm}.wav')
        y = rd(f'lines/{nm}.wav'); h = int(0.03*SR); db = lambda z: 20*np.log10(np.sqrt(np.mean(z**2))+1e-9)
        ok = mv > -35 and abs(dd-Lc) <= 0.1 and a <= s0+0.05 and b >= e0-0.05
        if not ok: bad.append(nm)
        print(nm, round(a,2), round(b,2), 'len', round(dd,2), 'mean', mv, 'head', round(db(y[:h]),1), 'tail', round(db(y[-h:]),1), 'OK' if ok else 'FAIL')
print('FAILED', bad) if bad else print('all clips ok')
