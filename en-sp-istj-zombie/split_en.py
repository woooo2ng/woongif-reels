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
# (이름, 시작 단어 시각, 끝 단어 시각)
R = {
 'raw_en/nar.mp3': [('n1', 0, 5.12), ('n2', 5.68, 10.84), ('n3', 11.12, 15.6), ('n4', 15.64, 19.48), ('n5', 19.92, 24.16)],
 'raw_en/jh.mp3': [('p1', 0, 1.68), ('p2', 2.08, 2.96), ('p3', 3.04, 4.48)],
 'raw_en/sk.mp3': [('a1', 0, 2.16), ('c1', 2.32, 5.44), ('c2', 5.84, 9.12), ('a2', 9.6, 12.88), ('c3', 12.92, 16.0)],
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
# 한국판 좀비 신음 재사용(언어 무관)
Z = {'z1': (0, 2.44), 'z2': (3.0, 3.42), 'z3': (4.17, 4.82), 'z4': (5.55, 6.11)}
for k, (a, b) in Z.items():
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-ss', f'{max(0, a - 0.03):.3f}', '-t', f'{b - a + 0.09:.3f}', '-i', 'raw/zom.mp3', '-ar', '48000', '-ac', '1', f'lines/{k}.wav'], check=True)
json.dump(rep, open('lines/report.json', 'w'))
