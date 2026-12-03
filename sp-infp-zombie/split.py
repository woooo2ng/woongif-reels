# 역할별 음성을 대사 단위로 자름 (silencedetect 무음 구간 가운데 기준, scribe 단어 시각으로 대사 확인)
import subprocess, os
os.makedirs('lines', exist_ok=True)
R = {
 'raw/nar.mp3': {'n2': (3.6, 8.09), 'n5': (17.9, 21.93), 'n6': (21.93, 27.79)},
 'raw/jh.mp3': {'h1': (0, 1.68), 'h4': (7.70, 10.5)},
 'raw/yh.mp3': {'y2': (2.98, 6.16), 'y3': (6.16, 8.82), 'y4': (8.82, 11.07), 'y5': (11.07, 15.07)},
 'raw/cand.mp3': {'n1': (8.4, 12.4), 'n4': (25.15, 31.2)},
 'raw/yh3.mp3': {'y1': (0, 2.0)},
 'raw/jh2.mp3': {'h2': (0, 3.52), 'h3': (3.52, 7.49), 's1': (9.23, 10.68)},
 'raw/yh2.mp3': {'s2': (0, 1.0), 's3': (1.0, 2.76)},
 'raw/nar5.mp3': {'n3': (0, 3.6)},
 'raw/jh3.mp3': {'h5': (0.45, 3.6)},
 'raw/kang.mp3': {'k1': (0, 3.0)},
 'raw/zom.mp3': {'z1': (0, 2.6), 'z2': (2.6, 4.48), 'z3': (5.26, 6.76)},
}
for f, d in R.items():
    for k, (a, b) in d.items():
        subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', f, '-ss', f'{a:.3f}', '-to', f'{b:.3f}', '-ar', '48000', '-ac', '1', f'lines/{k}.wav'], check=True)
print('ok')
