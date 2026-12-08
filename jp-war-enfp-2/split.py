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
 'raw/nar.mp3': [('n1',0.02,4.74),('n2',5.69,11.13),('n3b',12.19,19.81),('n8',20.76,23.61),('n6',24.54,31.76),('n7',32.72,41.27)],
 'raw/gen.mp3': [('g1',0.19,4.41),('g2',5.24,7.12),('g3',7.65,10.92),('g4b',11.6,16.28),('g5',17.02,18.89),('g11',19.52,23.38),('g8',24.08,29.32),('g9',30.09,32.52),('g10',33.4,38.23)],
 'raw/foe.mp3': [('e1',0.39,11.1),('e2',11.22,11.68)],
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
