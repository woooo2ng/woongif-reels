# 영어 음성: 역할별 1테이크(eleven_v4, flow cT7jsOYnW2uQtFRwavS5)를 Scribe 단어 사이 '가장 조용한 10ms 지점'에서 자름
# 주의: -ss/-t는 반드시 -i 앞에 (뒤에 두면 afade 시점이 원본 기준이 되어 무음 클립이 됨)
import subprocess, os, re, numpy as np
os.makedirs('lines', exist_ok=True)
B = {
 'raw/nar.mp3': (['n1','n2','n3','n4','n8'], [(4.32,4.4),(7.68,7.8),(11.12,11.2),(15.44,15.52)]),
 'raw/sol.mp3': (['s1','s2','s3','s4','q1'], [(1.36,2.057),(3.12,3.52),(5.6,6.08),(10.36,10.5)]),
 'raw/anc.mp3': (['a1'], []),
}
# 좀비 신음은 언어와 무관 → 한국판 INTP 좀비편 클립(같은 구간) 재사용
KO = {'raw_ko/zom.mp3': {'z1': (0, 1.43), 'z2': (1.86, 2.43), 'z3': (2.98, 6.67), 'z4': (6.95, 9.14)}, 'raw_ko/zom3.mp3': {'zs': (0, 3.34)}}
GAIN = {'s2': 9, 's1': 3}
def pcm(f):
    raw = subprocess.check_output(['ffmpeg','-loglevel','error','-i',f,'-f','f32le','-ac','1','-ar','48000','-'])
    return np.frombuffer(raw, np.float32)
def quiet(x, a, b):
    s, e = int(max(0, a) * 48000), int(min(len(x) / 48000, b) * 48000); w = 480
    best, bi = 1e9, s
    for i in range(s, max(s + 1, e - w), 120):
        v = float(np.mean(x[i:i + w] ** 2))
        if v < best: best, bi = v, i
    return (bi + w / 2) / 48000
def cut(f, k, a, L, x=None, tot=None, b=None):
    subprocess.run(['ffmpeg','-y','-loglevel','error','-ss',f'{a:.3f}','-t',f'{L:.3f}','-i',f,
                    '-af',(f'volume={GAIN[k]}dB,' if k in GAIN else '')+f'afade=t=in:d=0.01,afade=t=out:st={max(0,L-0.03):.3f}:d=0.03','-ar','48000','-ac','1',f'lines/{k}.wav'],check=True)
    o = subprocess.run(['ffmpeg','-i',f'lines/{k}.wav','-af','volumedetect','-f','null','-'],capture_output=True,text=True).stderr
    mv = float(re.search(r'mean_volume: ([-\d.]+)', o).group(1))
    dur = len(pcm(f'lines/{k}.wav')) / 48000
    ok = mv > -35 and abs(dur - L) <= 0.1
    warn = ''
    if x is not None:
        db = lambda s: 20 * np.log10(np.sqrt(np.mean(s ** 2)) + 1e-9)
        head, tail = db(x[int(a*48000):int(a*48000)+1440]), db(x[max(0,int(b*48000)-1440):int(b*48000)])
        warn = (' EDGE?' if (a > 0 and head > -38) or (b < tot - 0.01 and tail > -38) else '')
    print(k, f'{a:.2f}+{L:.2f}', mv, ('OK' if ok else 'FAIL') + warn)
    return ok
bad = []
for f, (names, bnd) in B.items():
    x = pcm(f); tot = len(x) / 48000
    cuts = [0.0] + [quiet(x, max(pe - 0.05, (pe + ns) / 2 - 0.3), min(ns + 0.05, (pe + ns) / 2 + 0.3)) if ns - pe < 0.6 else quiet(x, pe, ns) for pe, ns in bnd] + [tot]
    for k, a, b in zip(names, cuts[:-1], cuts[1:]):
        if not cut(f, k, a, b - a, x, tot, b): bad.append(k)
for f, d in KO.items():
    for k, (a, b) in d.items():
        a = max(0, a - 0.03)
        if not cut(f, k, a, b + 0.06 - a): bad.append(k)
print('FAILED', bad) if bad else print('all clips ok')
