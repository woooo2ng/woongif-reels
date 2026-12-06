# 영어 음성: 역할별 1테이크(eleven_v4)를 Scribe 단어 타임스탬프 사이 '가장 조용한 10ms 지점'에서 자름
# 주의: -ss/-t는 반드시 -i 앞에 (뒤에 두면 afade 시점이 원본 기준이 되어 무음 클립이 됨)
import subprocess, os, re, numpy as np
os.makedirs('lines', exist_ok=True)
# 대사별 (앞 대사 마지막 단어 끝, 다음 대사 첫 단어 시작) — Scribe words
B = {  # (앞 대사 뒤 무음 시작, 다음 대사 앞 무음 끝) — silencedetect(-38dB) 값. 역할별 raw는 ElevenLabs 1테이크
 'raw/nar.mp3': (['n1','n2','n3','n4','n5','n6','n7'], [(4.069,5.154),(8.901,9.669),(16.306,17.195),(21.557,22.323),(29.359,30.157),(39.348,39.992)]),
 'raw/gen.mp3': (['g1','g2','g3','g4','g5','g6','g7'], [(3.912,4.347),(7.741,8.403),(12.615,13.751),(14.567,15.382),(15.654,16.893),(19.932,20.565)]),
 'raw/ej.mp3':  (['e1','e2','e3','e4','e5','e6','e7'], [(4.131,4.728),(9.515,10.242),(15.958,16.792),(18.637,19.369),(20.117,20.616),(22.472,23.077)]),
 'raw/sol.mp3': (['s1','s2','s3','s4','a1'], [(0.769,1.100),(2.460,2.915),(4.034,4.411),(6.042,6.602)]),
 'raw/foe.mp3': (['f1'], []),
}
GAIN = {'g5': 12, 'g4': 6, 'a1': 6}  # 작게 말한 대사 → 클립 음량 올림
def pcm(f):
    raw = subprocess.check_output(['ffmpeg','-loglevel','error','-i',f,'-f','f32le','-ac','1','-ar','48000','-'])
    return np.frombuffer(raw, np.float32)
def quiet(x, a, b):  # a~b 구간(앞 문장 끝 -0.3 ~ 다음 시작 +0.3)에서 10ms 창 에너지 최소 지점
    s, e = int(max(0, a) * 48000), int(min(len(x) / 48000, b) * 48000); w = 480
    best, bi = 1e9, s
    for i in range(s, max(s + 1, e - w), 120):
        v = float(np.mean(x[i:i + w] ** 2))
        if v < best: best, bi = v, i
    return (bi + w / 2) / 48000
bad = []
for f, (names, bnd) in B.items():
    x = pcm(f); tot = len(x) / 48000
    cuts = [0.0] + [quiet(x, max(pe - 0.05, (pe + ns) / 2 - 0.3), min(ns + 0.05, (pe + ns) / 2 + 0.3)) if ns - pe < 0.6 else quiet(x, (pe + ns) / 2 - 0.25, (pe + ns) / 2 + 0.25) for pe, ns in bnd] + [tot]
    for k, a, b in zip(names, cuts[:-1], cuts[1:]):
        L = b - a
        subprocess.run(['ffmpeg','-y','-loglevel','error','-ss',f'{a:.3f}','-t',f'{L:.3f}','-i',f,
                        '-af',(f'volume={GAIN[k]}dB,' if k in GAIN else '')+f'afade=t=in:d=0.01,afade=t=out:st={max(0,L-0.03):.3f}:d=0.03','-ar','48000','-ac','1',f'lines/{k}.wav'],check=True)
        o = subprocess.run(['ffmpeg','-i',f'lines/{k}.wav','-af','volumedetect','-f','null','-'],capture_output=True,text=True).stderr
        mv = float(re.search(r'mean_volume: ([-\d.]+)', o).group(1))
        y = pcm(f'lines/{k}.wav'); dur = len(y) / 48000
        db = lambda s: 20 * np.log10(np.sqrt(np.mean(s ** 2)) + 1e-9)
        head, tail = db(x[int(a*48000):int(a*48000)+1440]), db(x[max(0,int(b*48000)-1440):int(b*48000)])
        ok = mv > -35 and abs(dur - L) <= 0.1
        warn = (' EDGE?' if (a > 0 and head > -38) or (b < tot - 0.01 and tail > -38) else '')
        if not ok: bad.append(k)
        print(k, f'{a:.2f}-{b:.2f}', round(L,2), mv, f'head{head:.0f} tail{tail:.0f}', ('OK' if ok else 'FAIL') + warn)
print('FAILED', bad) if bad else print('all clips ok')
