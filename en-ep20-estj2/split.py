# 역할별 음성을 대사 단위로 자름: scribe 단어 경계 근처에서 가장 조용한 지점으로 (앞뒤 대사가 경계 공유)
import subprocess, os, numpy as np
os.makedirs('lines', exist_ok=True)
SR = 48000
def rd(f):
    raw = subprocess.check_output(['ffmpeg', '-loglevel', 'error', '-i', f, '-f', 'f32le', '-ac', '1', '-ar', str(SR), '-'])
    return np.frombuffer(raw, np.float32).copy()
# (이름, 시작, 끝) — ElevenLabs 단어 시각 기준
R = {
 'raw/nar.mp3': [('n1a', 0, 2.16), ('n1b', 2.64, 5.32), ('n2', 5.52, 9.68), ('n3', 10.08, 12.64), ('n4', 12.72, 18.08),
                 ('n5', 18.2, 21.92), ('n6', 22.04, 28.72), ('n7', 28.8, 33.44)],
 'raw/kkc.mp3': [('g1', 0.0, 1.04), ('c_press', 1.44, 2.96)],
 'raw/kang.mp3': [('k1', 0.0, 2.08), ('k_line', 2.16, 3.68)],
 'raw/junho.mp3': [('j1', 0.0, 2.4), ('j_left', 2.52, 3.68)],
 'raw/jy.mp3': [('y1', 0.0, 2.88)],
}
fr = int(0.01 * SR)
def quiet(lv, lo, hi):
    w = lv[lo:hi + 1]; m = w.min(); idx = np.where(w <= m * 1.5 + 1e-5)[0]
    best = (0, idx[0], idx[0]); st = pv = idx[0]
    for i in list(idx[1:]) + [None]:
        if i is not None and i == pv + 1: pv = i; continue
        if pv - st > best[0]: best = (pv - st, st, pv)
        if i is not None: st = pv = i
    return (lo + (best[1] + best[2]) / 2) / 100
for f, L in R.items():
    x = rd(f); n = len(x) // fr; lv = np.array([np.sqrt(np.mean(x[i * fr:(i + 1) * fr] ** 2)) for i in range(n)])
    cuts = [0.0]
    for (a, _, e), (b, s, _) in zip(L, L[1:]):
        cuts.append(quiet(lv, int(max(0, e - 0.3) * 100), int(min(n - 1, (s + 0.3) * 100))))
    e = L[-1][2]; cuts.append(quiet(lv, int(e * 100), min(n - 1, int((e + 0.6) * 100))) if e + 0.1 < len(x) / SR else len(x) / SR)
    for k, (nm, _, _) in enumerate(L):
        a, b = cuts[k], cuts[k + 1]
        subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-ss', f'{a:.3f}', '-t', f'{b - a:.3f}', '-i', f, '-ar', '48000', '-ac', '1', f'lines/{nm}.wav'], check=True)
        y = rd(f'lines/{nm}.wav'); e0 = 20 * np.log10(np.sqrt(np.mean(y[:int(0.03 * SR)] ** 2)) + 1e-9); e1 = 20 * np.log10(np.sqrt(np.mean(y[-int(0.03 * SR):] ** 2)) + 1e-9)
        print(nm, round(a, 2), round(b, 2), 'edge dB', round(e0), round(e1), '!!' if max(e0, e1) > -38 else '')
