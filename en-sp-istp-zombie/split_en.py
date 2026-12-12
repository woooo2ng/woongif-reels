# 영어 TTS(역할별 1테이크)를 대사 단위로 자름: 단어 시각(생성 응답) 기준, 문장 사이 가장 조용한 지점. -ss/-t는 -i 앞.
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
R = {
 'raw_en/nar.mp3': [('n1', 0, 3.84), ('n2', 4.4, 7.68), ('n3', 8.08, 12.48), ('n4', 12.96, 18.4), ('n5', 18.8, 22.88), ('n9', 23.28, 26.8), ('n7', 27.36, 31.04), ('n8', 31.44, 33.6)],
 'raw_en/jh.mp3': [('p1', 0, 1.84), ('h1', 2.32, 2.64), ('h2', 3.12, 3.76)],
 'raw_en/jay.mp3': [('b1', 0, 3.08), ('c3', 3.28, 6.8), ('c2', 7.44, 10.0)],
 'raw_en/mom.mp3': [('m1', 0, 0.92), ('m2', 1.12, 1.84), ('m3', 2.32, 2.96)],
 'raw_en/boss.mp3': [('t1', 0, 2.36), ('t2', 2.64, 4.96)],
}
os.makedirs('lines', exist_ok=True)
for f, L in R.items():
    x = load(f); dur = len(x) / SR
    cuts = [0.0]
    for (n, s, e), (n2, s2, e2) in zip(L, L[1:]):
        cuts.append(quiet(x, e - 0.05, s2 + 0.02))
    cuts.append(dur)
    for i, (n, s, e) in enumerate(L):
        a, b = cuts[i], cuts[i + 1]; d = b - a
        subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-ss', f'{a:.3f}', '-t', f'{d:.3f}', '-i', f, '-af', f'afade=t=in:d=0.01,afade=t=out:st={max(0, d - 0.03):.3f}:d=0.03', '-ar', '48000', '-ac', '1', f'lines/{n}.wav'], check=True)
        out = subprocess.run(['ffmpeg', '-i', f'lines/{n}.wav', '-af', 'volumedetect', '-f', 'null', '-'], capture_output=True, text=True).stderr
        mv = [l for l in out.split('\n') if 'mean_volume' in l][0].split(':')[1].strip()
        print(n, round(a, 2), round(b, 2), round(d, 2), mv, 'WARN<-35' if float(mv.split()[0]) < -35 else '')
