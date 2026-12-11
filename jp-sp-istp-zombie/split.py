# 역할별 1테이크 음성을 silencedetect 중간점으로 대사 단위로 자름 (-ss/-t는 -i 앞)
import subprocess, os, re
os.makedirs('lines', exist_ok=True)
R = {
 'raw/nar.mp3': {'n1': (0, 4.50), 'n2': (4.50, 10.75), 'n3': (10.75, 16.03), 'n4': (16.03, 22.60), 'n5': (22.60, 27.83), 'n9': (27.83, 32.38), 'n7': (32.38, 37.57), 'n8': (37.57, 41.2)},
 'raw/sato.mp3': {'p1': (0, 2.07), 'h1': (2.07, 2.86), 'h2': (2.86, 3.90)},
 'raw/tetsu.mp3': {'b1': (0, 3.07), 'c3': (3.07, 7.13), 'c2': (7.13, 10.3)},
 'raw/mom.mp3': {'m1': (0, 0.95), 'm2': (0.95, 2.57), 'm3': (2.57, 3.75)},
 'raw/boss.mp3': {'t1': (0, 2.78), 't2': (2.78, 6.0)},
 'raw_ko/zom.mp3': {'z1': (0, 1.89), 'z2': (2.39, 2.97)},
}
for f, d in R.items():
    for k, (a, b) in d.items():
        out = f'lines/{k}.wav'; L = b - a
        subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-ss', f'{a:.3f}', '-t', f'{L:.3f}', '-i', f, '-af', f'afade=t=in:d=0.01,afade=t=out:st={max(0,L-0.04):.3f}:d=0.04', '-ar', '48000', '-ac', '1', out], check=True)
        o = subprocess.run(['ffmpeg', '-hide_banner', '-i', out, '-af', 'volumedetect', '-f', 'null', '-'], capture_output=True, text=True).stderr
        m = re.search(r'mean_volume: (-?[\d.]+) dB', o).group(1)
        print(k, round(L, 2), 'mean', m, 'WARN<-35' if float(m) < -35 else '')
