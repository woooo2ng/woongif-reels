# 영어 음성(역할별 1테이크)을 생성 단어 시각 기준으로 대사별로 자름. -ss/-t는 -i 앞.
import subprocess, os, numpy as np, json
os.makedirs('lines', exist_ok=True)
# (start_of_first_word, end_of_last_word) per line
R = {
 'raw/nar.mp3': {'n1': (0, 4.24), 'n2': (4.36, 8.56), 'n3': (8.68, 11.52), 'n4': (11.6, 17.6), 'n5': (17.68, 21.04), 'n6': (21.12, 25.6)},
 'raw/bro.mp3': {'h1': (0, 1.12), 'h2': (1.6, 4.96), 'h3': (5.52, 8.4), 'h4': (8.48, 10.64), 'h5': (10.72, 13.68)},
 'raw/kate.mp3': {'y1': (0, 2.08), 'y2': (2.2, 5.08), 'y3': (5.12, 7.04), 'y4': (7.08, 8.64), 'y5': (8.88, 13.6)},
 'raw/jerry.mp3': {'k1': (0, 3.04)},
}
SR = 48000
def quiet(x, lo, hi):  # [lo,hi] 초 구간에서 10ms RMS 가장 낮은 지점
    best, bt = 9, (lo + hi) / 2
    t = lo
    while t < hi:
        seg = x[int(t * SR):int((t + 0.01) * SR)]
        if len(seg):
            r = np.sqrt(np.mean(seg ** 2))
            if r < best: best, bt = r, t + 0.005
        t += 0.005
    return bt
for f, d in R.items():
    raw = subprocess.check_output(['ffmpeg', '-loglevel', 'error', '-i', f, '-f', 'f32le', '-ac', '1', '-ar', str(SR), '-'])
    x = np.frombuffer(raw, np.float32); total = len(x) / SR
    names = list(d); cuts = []
    for i, k in enumerate(names):
        a, b = d[k]
        s = 0.0 if i == 0 else cuts[i - 1][1]
        if i + 1 < len(names):
            e = quiet(x, b - 0.03, d[names[i + 1]][0] + 0.03) if d[names[i + 1]][0] - b > 0.0 else b
        else:
            e = quiet(x, b, min(total - 0.01, b + 0.6))
        cuts.append((s, e))
    for k, (s, e) in zip(names, cuts):
        dur = e - s
        subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-ss', f'{s:.3f}', '-t', f'{dur:.3f}', '-i', f, '-af', f'afade=t=in:d=0.01,afade=t=out:st={max(0, dur - 0.04):.3f}:d=0.04', '-ar', '48000', '-ac', '1', f'lines/{k}.wav'], check=True)
        out = subprocess.run(['ffmpeg', '-i', f'lines/{k}.wav', '-af', 'volumedetect', '-f', 'null', '-'], capture_output=True, text=True).stderr
        mv = [l for l in out.split('\n') if 'mean_volume' in l][0].split(':')[1].strip()
        print(k, round(s, 2), round(e, 2), round(dur, 2), mv)
