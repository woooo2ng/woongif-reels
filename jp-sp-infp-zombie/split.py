# 역할별 한 번에 뽑은 일본어 음성을 대사 단위로 자름. 구간은 silencedetect(-38dB) 무음 구간의 중간점.
# ffmpeg -ss/-t 는 반드시 -i 앞. Scribe 단어 시각은 0.3~0.5초 어긋나므로 쓰지 않음.
import subprocess, os
os.makedirs('lines', exist_ok=True)
R = {
 'raw/nar.mp3': {'n1': (0, 4.33), 'n2': (4.33, 13.26), 'n3': (13.26, 17.18), 'n4': (17.18, 24.74), 'n5': (24.74, 29.60), 'n6': (29.60, 33.567)},
 'raw/h.mp3': {'h1': (0, 0.53), 'h2': (0.53, 3.81), 'h3': (3.81, 8.36), 'h4': (8.36, 10.53), 'h5': (10.53, 15.15)},
 'raw/y.mp3': {'y1': (0, 2.42), 'y2': (2.42, 7.15), 'y3': (7.15, 10.21), 'y4': (10.21, 12.64), 'y5': (12.64, 19.147)},
 'raw/k.mp3': {'k1': (0, 4.754)},
 'raw/scr.mp3': {'s1': (0, 1.46), 's2': (1.46, 2.43), 's3': (2.43, 3.92)},
 # 좀비 신음은 한국판 클립 재사용
 'raw_ko/zom.mp3': {'z1': (0, 0.83), 'z2': (1.29, 2.16), 'z3': (2.35, 3.21)},
}
for f, d in R.items():
    for k, (a, b) in d.items():
        subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-ss', f'{a:.3f}', '-t', f'{b - a:.3f}', '-i', f,
                        '-af', 'afade=t=in:d=0.01,afade=t=out:st=%.3f:d=0.04' % max(0, b - a - 0.04),
                        '-ar', '48000', '-ac', '1', f'lines/{k}.wav'], check=True)
        out = subprocess.run(['ffmpeg', '-i', f'lines/{k}.wav', '-af', 'volumedetect', '-f', 'null', '-'], capture_output=True, text=True).stderr
        mv = [l for l in out.split('\n') if 'mean_volume' in l][0].split(':')[1].strip()
        print(k, round(b - a, 2), mv)
