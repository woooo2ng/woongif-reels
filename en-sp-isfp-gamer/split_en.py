# 영어 TTS(역할별 1테이크)를 대사 단위로 자름: 문장 사이 가장 조용한 지점에서 자르고, -ss/-t는 -i 앞에 둔다.
import subprocess, numpy as np, os, json
SR = 48000
def load(f):
    raw = subprocess.check_output(['ffmpeg', '-loglevel', 'error', '-i', f, '-f', 'f32le', '-ac', '1', '-ar', str(SR), '-'])
    return np.frombuffer(raw, np.float32)
def quiet(x, a, b):
    a = max(0, int(a * SR)); b = min(len(x), int(b * SR)); best, bi = 9, a
    for i in range(a, max(a + 1, b - 480), 240):
        r = np.sqrt(np.mean(x[i:i + 480] ** 2))
        if r < best: best, bi = r, i
    return (bi + 240) / SR
# (이름, 시작 단어 시각, 끝 단어 시각) — TTS 응답 단어 타임스탬프
R = {
 'raw_en/nar.mp3': [('n1',0,3.08),('n2',3.36,7.6),('n3',7.92,10.88),('n4',11.36,14.72)],
 'raw_en/isfp.mp3': [('y1',0,.72),('y2',.88,2.64),('y3',2.96,4.0),('y4',4.16,4.8),('y5',5.2,6.12),('y6',6.32,7.04),('y7',7.52,8.64),('y8',8.88,10.0),('y9',10.24,11.2),('y10',11.68,15.2),('y11',15.28,16.32),('y12',16.4,17.28)],
 'raw_en/isfp2.mp3': [('z1',0,10.24),('z2',11.2,12.8),('z3',13.28,18.12),('z4',18.16,19.4),('z5',19.44,21.12)],
 'raw_en/coach.mp3': [('c1',0,4.04),('c2',4.24,5.76)],
 'raw_en/sup.mp3': [('u1',0,2.88),('u2',3.36,4.88),('u3',5.12,5.44),('u4',5.84,8.32)],
 'raw_en/cast.mp3': [('d1',0,2.72)],
 'raw_en/joon.mp3': [('t1',0,1.12),('t2',1.6,2.8)],
 'raw_en/kang.mp3': [('k1',0,1.2),('k2',1.36,3.12)],
 'raw_en/rep.mp3': [('p1',0,1.76),('p2',2.24,5.04)],
}
rep = {}
for f, L in R.items():
    x = load(f); dur = len(x) / SR
    cuts = [0.0]
    for (n, s, e), (n2, s2, e2) in zip(L, L[1:]):
        cuts.append(quiet(x, e - 0.12, s2 + 0.02))
    cuts.append(quiet(x, L[-1][2], min(dur, L[-1][2] + 0.5)) if L[-1][2] < dur - 0.05 else dur)
    for i, (n, s, e) in enumerate(L):
        a, b = cuts[i], cuts[i + 1]; d = b - a
        subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-ss', f'{a:.3f}', '-t', f'{d:.3f}', '-i', f, '-af', f'afade=t=in:d=0.01,afade=t=out:st={max(0, d - 0.03):.3f}:d=0.03', '-ar', '48000', '-ac', '1', f'lines/{n}.wav'], check=True)
        out = subprocess.run(['ffmpeg', '-i', f'lines/{n}.wav', '-af', 'volumedetect', '-f', 'null', '-'], capture_output=True, text=True).stderr
        mv = [l for l in out.split('\n') if 'mean_volume' in l][0].split(':')[1].strip()
        # 가장자리 30ms 음량(말꼬리 잘림 의심)
        y = load(f'lines/{n}.wav'); ed = lambda z: 20 * np.log10(np.sqrt(np.mean(z ** 2)) + 1e-9)
        rep[n] = (round(a, 2), round(b, 2), round(d, 2), mv, round(ed(y[:1440])), round(ed(y[-1440:])))
        print(n, rep[n])
json.dump(rep, open('lines/report.json', 'w'))
