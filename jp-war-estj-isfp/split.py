# [JP ESTJ vs ISFP 나라 대결편] 역할별 1테이크를 무음 구간(seg.py) 중간점에서 대사별로 자른다.
# -ss/-t는 반드시 -i 앞. 클립마다 volumedetect(-35dB 초과)·길이 검사. lines/cuts.json에 자른 위치 기록.
import subprocess, os, re, json
os.makedirs('lines', exist_ok=True)
# 이름: (잘라낸 시작, 끝(None=파일 끝), 첫 소리 시작 s0)
R = {
 'raw/nar.mp3': [('n1',0.0,5.19,0.02),('n2',5.19,9.96,5.65),('n3',9.96,15.545,10.42),('n4',15.545,19.07,16.0),('n6',19.07,23.66,19.54),('n5',23.66,None,24.04)],
 'raw/eg.mp3':  [('g1',0.0,4.255,0.01),('g2',4.255,8.17,4.6),('g3',8.17,11.275,8.67),('g4',11.275,15.575,11.64),('g5',15.575,17.79,15.91),('g6',17.79,22.035,18.23),('g7',22.035,23.545,22.33),('g12',23.545,28.495,23.85),('g11',28.495,31.32,29.05),('g9',31.32,34.145,31.8),('g10',34.145,None,34.55)],
 'raw/ig.mp3':  [('k1',0.0,1.54,0.34),('k4',1.54,None,2.1)],
 'raw/es.mp3':  [('s1',0.0,1.88,0.07),('s2',1.88,6.59,2.46),('p1',6.59,None,7.04)],
 'raw/is.mp3':  [('f1',0.0,5.57,0.02),('f2',5.57,7.985,6.02),('f3',7.985,11.11,8.35),('f4',11.11,13.175,11.43),('r1',13.175,None,13.5)],
}
def dur(f): return float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f]))
CUTS = {}; bad = []
for f, L in R.items():
    D = dur(f)
    for nm, a, b, s0 in L:
        b = D if b is None else b; Lc = b - a; CUTS[nm] = [round(a,3), round(s0,3)]
        subprocess.run(['ffmpeg','-y','-loglevel','error','-ss',f'{a:.3f}','-t',f'{Lc:.3f}','-i',f,
            '-af',f'afade=t=in:d=0.02,afade=t=out:st={max(0,Lc-0.04):.3f}:d=0.04','-ar','48000','-ac','1',f'lines/{nm}.wav'],check=True)
        o = subprocess.run(['ffmpeg','-i',f'lines/{nm}.wav','-af','volumedetect','-f','null','-'],capture_output=True,text=True).stderr
        mv = float(re.search(r'mean_volume: ([-\d.]+)',o).group(1)); dd = dur(f'lines/{nm}.wav')
        ok = mv > -35 and abs(dd - Lc) <= 0.1
        if not ok: bad.append(nm)
        print(nm, round(a,2), round(b,2), round(dd,2), mv, 'OK' if ok else 'FAIL')
json.dump(CUTS, open('lines/cuts.json','w'))
print('FAILED', bad) if bad else print('all clips ok')
