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
 'raw_en/nar.mp3': [('n1',0,3.28),('n2',3.84,6.60),('n3',6.88,9.72),('n4',10.0,13.92)],
 'raw_en/sgt.mp3': [('k1',0,1.04),('q1',1.20,2.00),('q2',2.72,5.32),('q3',5.52,8.40),('k4',8.88,9.56),('k5',9.68,10.48),('k6',10.96,12.16),('k7',12.56,14.36),('k12',14.56,16.72),('k8',16.96,18.40),('k9',18.64,21.00),('k10',21.28,22.40),('k13',22.80,25.76)],
 'raw_en/rec.mp3': [('h8',0,2.32),('h2',2.64,3.36),('t1',3.84,4.24),('h3',4.72,6.20),('h4',6.40,7.44),('h5',7.92,8.72),('y1',9.04,9.36),('y2',9.44,10.16),('h9',10.56,11.36),('t9',11.60,13.60)],
}
os.makedirs('lines',exist_ok=True)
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
