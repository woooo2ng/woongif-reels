# [JP ESTJ vs ISFP 나라 대결편] 역할별 1테이크를 무음 구간(seg.py) 중간점에서 대사별로 자른다.
# -ss/-t는 반드시 -i 앞. 클립마다 volumedetect(-35dB 초과)·길이 검사. lines/cuts.json에 자른 위치 기록.
import subprocess, os, re, json
os.makedirs('lines', exist_ok=True)
# 이름: (잘라낸 시작, 끝(None=파일 끝), 첫 소리 시작 s0)
R = {
 'raw/nar.mp3': [('n1',0.0,5.495,0.03),('n2',5.495,13.095,5.98),('n3',13.095,19.255,13.57),('n4',19.255,27.64,19.73),('n5',27.64,31.85,28.02),('n6',31.85,38.23,32.2),('n7',38.23,45.34,38.56),('n8',45.34,None,45.83)],
 'raw/gen.mp3': [('g1',0.0,4.895,0.02),('g2',4.895,7.095,5.31),('g3',7.095,12.405,7.42),('g4',12.405,15.16,12.85),('g5',15.16,17.33,15.58),('g6',17.33,22.155,17.64),('g7',22.155,23.54,22.6),('g8',23.54,24.475,23.84),('g9',24.475,None,24.83)],
 'raw/foeg.mp3': [('p1',0.0,2.86,0.06),('p2',2.86,5.85,3.14),('p3',5.85,8.125,6.11),('p4',8.125,None,8.39)],
 'raw/sol.mp3': [('s1',0.0,4.27,0.09),('s2',4.27,9.785,4.76),('s3',9.785,None,10.2)],
 'raw/foe.mp3': [('f1',0.0,1.97,0.04),('f2',1.97,None,2.2)],
}
def dur(f): return float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f]))
GAIN = {'s3': 'volume=10dB,'}  # 속삭임 대사 게인
CUTS = {}; bad = []
for f, L in R.items():
    D = dur(f)
    for nm, a, b, s0 in L:
        b = D if b is None else b; Lc = b - a; CUTS[nm] = [round(a,3), round(s0,3)]
        subprocess.run(['ffmpeg','-y','-loglevel','error','-ss',f'{a:.3f}','-t',f'{Lc:.3f}','-i',f,
            '-af',f'{GAIN.get(nm,"")}afade=t=in:d=0.02,afade=t=out:st={max(0,Lc-0.04):.3f}:d=0.04','-ar','48000','-ac','1',f'lines/{nm}.wav'],check=True)
        o = subprocess.run(['ffmpeg','-i',f'lines/{nm}.wav','-af','volumedetect','-f','null','-'],capture_output=True,text=True).stderr
        mv = float(re.search(r'mean_volume: ([-\d.]+)',o).group(1)); dd = dur(f'lines/{nm}.wav')
        ok = mv > -35 and abs(dd - Lc) <= 0.1
        if not ok: bad.append(nm)
        print(nm, round(a,2), round(b,2), round(dd,2), mv, 'OK' if ok else 'FAIL')
json.dump(CUTS, open('lines/cuts.json','w'))
print('FAILED', bad) if bad else print('all clips ok')
