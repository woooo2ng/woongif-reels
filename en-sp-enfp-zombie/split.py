# 영어 음성: 역할별 1테이크(eleven_v4, flow Yi2VFuiA3RHUnHiJLddm)를 Scribe 단어 사이 '가장 조용한 10ms 지점'에서 자름
# 주의: -ss/-t는 반드시 -i 앞에 (뒤에 두면 afade 시점이 원본 기준이 되어 무음 클립이 됨)
import subprocess, os, re, numpy as np
os.makedirs('lines', exist_ok=True)
B = {
 'raw/nar.mp3': (['n1','n2','n7','n5','n6'], [(3.92,4.48),(8.8,9.36),(13.28,13.76),(19.36,20.0)]),
 'raw/anc.mp3': (['a1'], []),
 'raw/bella.mp3': (['r1','e2','i1','i3','nw','g3','yc','yd','ya','e5','e6'], [(4.0,4.08),(7.12,7.2),(8.8,8.92),(11.36,11.44),(13.6,13.68),(15.36,15.68),(16.24,16.4),(17.36,17.44),(18.24,18.514),(19.28,19.349)]),
 'raw/brooks.mp3': (['r2','i2','i5','jc','jd','ja','j3'], [(3.28,3.36),(5.64,5.84),(8.72,9.0),(9.6,9.68),(10.96,11.04),(11.68,12.48)]),
}
# 좀비 신음은 언어와 무관 → 한국판 ENFP 좀비편 클립(같은 구간) 재사용
KO = {'raw_ko/zom.mp3': {'z1': (0, 0.80), 'z2': (1.32, 2.10), 'z3': (2.38, 3.15), 'z4': (3.55, 7.78)}}
GAIN = {}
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

# 'Yesss!!!' 끝과 비명 시작 사이에 쉼이 없어(-15dB 연속) 수동으로 자름: ya는 단어 끝(18.25)에서 페이드, e5는 18.40부터
for k, a, b in (('ya', 17.31, 18.27), ('e5', 18.40, 19.23)):
    L = b - a
    subprocess.run(['ffmpeg','-y','-loglevel','error','-ss',f'{a:.3f}','-t',f'{L:.3f}','-i','raw/bella.mp3','-af',f'afade=t=in:d=0.02,afade=t=out:st={L-0.08:.3f}:d=0.08','-ar','48000','-ac','1',f'lines/{k}.wav'],check=True)
    o = subprocess.run(['ffmpeg','-i',f'lines/{k}.wav','-af','volumedetect','-f','null','-'],capture_output=True,text=True).stderr
    print('manual', k, re.search(r'mean_volume: ([-\d.]+)', o).group(1))
