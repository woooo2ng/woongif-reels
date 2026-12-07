# 역할별 음성을 대사 단위로 자름 (silencedetect -38dB 무음 구간 중간점 기준). -ss/-t 는 반드시 -i 앞.
import subprocess, os
os.makedirs('lines', exist_ok=True)
R = {
 'raw/nar.mp3': {'n1': (0, 4.61), 'n2': (4.61, 9.80), 'n3': (9.80, 14.39), 'n4': (14.39, 20.07), 'n5': (20.07, 23.86), 'n6': (23.86, 29.34), 'n7': (29.34, 36.0)},
 'raw/jh.mp3': {'h2': (0, 4.81), 'h3': (5.08, 5.45), 'h5': (6.0, 9.075), 'h6': (9.075, 12.81), 'h7': (12.81, 16.2), 'h8': (16.2, 17.99), 'h1': (17.99, 19.85), 'h4': (19.85, 23.1)},
 'raw/ann.mp3': {'a2': (0, 5.3)},
 'raw/k2.mp3': {'k2': (0, 2.6)},
 'raw/k3.mp3': {'k3': (0, 2.5)},
 'raw/k4.mp3': {'k4': (0, 2.75)},
}
for f, d in R.items():
    for k, (a, b) in d.items():
        subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-ss', f'{a:.3f}', '-t', f'{b - a:.3f}', '-i', f, '-af', 'volume=6dB' if k == 'h3' else 'anull', '-ar', '48000', '-ac', '1', f'lines/{k}.wav'], check=True)
print('ok')
