# 역할별 음성을 대사 단위로 자름 (silencedetect 무음 구간 가운데 기준)
import subprocess, os, shutil
os.makedirs('lines', exist_ok=True)
R = {
 'raw/nar.mp3': {'n1': (0, 3.53), 'n2': (4.04, 7.29), 'n3': (7.79, 11.53), 'n4': (11.99, 15.66), 'n5': (16.13, 18.53),
                 'n6': (19.02, 22.54), 'n7': (23.0, 27.24)},
 'raw/jh.mp3': {'h1': (0, 1.25), 'h2': (2.04, 5.08), 'h3': (5.61, 6.12), 'h4': (6.65, 8.36), 'h5': (8.98, 10.55),
                'h6': (11.09, 13.8), 'h7': (14.19, 16.59), 'h8': (17.03, 17.6)},
 'raw/seul.mp3': {'a1': (0, 3.07), 'k2': (3.73, 5.70)},
 'raw/seul2.mp3': {'a2': (0, 3.68)},
 'raw/lon.mp3': {'k3': (0, 2.63)},
 'raw/yh.mp3': {'k4': (0, 2.65)},
 'raw/zom.mp3': {'z4': (5.81, 7.0)},
}
for f, d in R.items():
    for k, (a, b) in d.items():
        subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', f, '-ss', f'{max(0, a - 0.05):.3f}', '-to', f'{b + 0.12:.3f}', '-ar', '48000', '-ac', '1', f'lines/{k}.wav'], check=True)
# 좀비 기본 대사는 검증된 이전 편 음성 재사용
shutil.copy('../sp-istp-zombie/lines/z1.wav', 'lines/z1.wav')   # 으어어어!!
shutil.copy('../sp-istp-zombie/lines/z2.wav', 'lines/z2.wav')   # …으어?
shutil.copy('../sp-istj-zombie/lines/z2.wav', 'lines/z3.wav')   # …으어?
# 합창 JunHo 버전: h1 대신 별도로 없음 → JunHo는 k1로 h? 없음
print('ok')
