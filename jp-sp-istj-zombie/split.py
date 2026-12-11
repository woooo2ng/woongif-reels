# 역할별 한 번에 뽑은 일본어 음성을 대사 단위로 자름. 구간은 silencedetect(-38dB) 무음 구간의 중간점.
# ffmpeg -ss/-t 는 반드시 -i 앞. Scribe 단어 시각은 0.3~0.5초 어긋나므로 쓰지 않음.
import subprocess, os
os.makedirs('lines', exist_ok=True)
R = {
 'raw/nar.mp3': {'n1': (0, 4.60), 'n2': (4.60, 9.78), 'n3': (9.78, 16.0), 'n4': (16.0, 19.6), 'n5': (19.6, 25.3127)},
 'raw/p.mp3': {'p1': (0, 2.84), 'p2': (2.84, 4.96), 'p3': (4.96, 6.2694)},
 'raw/c.mp3': {'a1': (0, 3.76), 'c1': (3.76, 10.08), 'c2': (10.08, 14.36), 'a2': (14.36, 19.08), 'c3': (19.08, 24.0327)},
 # 좀비 신음은 한국판 클립 재사용
 'raw_ko/zom.mp3': {'z1': (0, 2.44), 'z2': (3.0, 3.42), 'z3': (4.17, 4.82), 'z4': (5.55, 6.11)},
}
for f, d in R.items():
    for k, (a, b) in d.items():
        subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-ss', f'{a:.3f}', '-t', f'{b - a:.3f}', '-i', f,
                        '-af', 'afade=t=in:d=0.01,afade=t=out:st=%.3f:d=0.04' % max(0, b - a - 0.04),
                        '-ar', '48000', '-ac', '1', f'lines/{k}.wav'], check=True)
        out = subprocess.run(['ffmpeg', '-i', f'lines/{k}.wav', '-af', 'volumedetect', '-f', 'null', '-'], capture_output=True, text=True).stderr
        mv = [l for l in out.split('\n') if 'mean_volume' in l][0].split(':')[1].strip()
        print(k, round(b - a, 2), mv)
