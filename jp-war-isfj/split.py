# 일본어 음성: 역할별 1테이크(eleven_v4)를 silencedetect(-38dB) 무음 구간 안 '가장 조용한 10ms 지점'에서 자름
# 주의: -ss/-t는 반드시 -i 앞에
import subprocess, os, re, json, numpy as np
os.makedirs('lines', exist_ok=True)
B = {
 'raw/nar.mp3': (['n1','n2','n3','n4','n5','n7'], [(3.82,4.68),(9.14,10.02),(14.90,15.71),(21.96,22.82),(27.39,28.12)]),
 'raw/gen.mp3': (['g1','g2','g3','g4','g5','g6','g7','g8','g9','g10'], [(3.11,3.96),(6.22,7.02),(8.67,9.12),(9.84,10.45),(11.70,12.20),(13.9,14.1),(15.49,16.23),(19.13,20.07),(20.36,20.99)]),
 'raw/foeg.mp3': (['e1','e2','e3','e4','e5'], [(3.53,4.06),(10.16,11.11),(15.55,16.50),(18.72,19.78)]),
 'raw/sol.mp3': (['s1','s2','s3','s4','s5','s6'], [(4.19,4.98),(14.39,15.12),(17.82,18.50),(21.21,21.81),(26.84,27.42)]),
 'raw/foe.mp3': (['f1','f2','f3'], [(1.87,2.34),(4.1,4.5)]),
}
GAIN = {'s2': 10, 's3': 12, 's6': 14}
def pcm(f):
    raw = subprocess.check_output(['ffmpeg','-loglevel','error','-i',f,'-f','f32le','-ac','1','-ar','48000','-'])
    return np.frombuffer(raw, np.float32)
def quiet(x, a, b):
    s, e = int(a*48000), int(min(len(x)/48000, b)*48000); w = 480
    best, bi = 1e9, s
    for i in range(s, max(s+1, e-w), 120):
        v = float(np.mean(x[i:i+w]**2))
        if v < best: best, bi = v, i
    return (bi + w/2)/48000
bad = []; CUTS = {}
for f, (names, bnd) in B.items():
    x = pcm(f); tot = len(x)/48000
    cuts = [0.0] + [quiet(x, a, b) for a, b in bnd] + [tot]
    for k, a, b in zip(names, cuts[:-1], cuts[1:]):
        L = b - a; CUTS[k] = [round(a,3), round(b,3)]
        subprocess.run(['ffmpeg','-y','-loglevel','error','-ss',f'{a:.3f}','-t',f'{L:.3f}','-i',f,
            '-af',(f'volume={GAIN[k]}dB,' if k in GAIN else '')+("volume=12dB:enable='gte(t,1.5)'," if k=='s1' else '')+f'afade=t=in:d=0.01,afade=t=out:st={max(0,L-0.03):.3f}:d=0.03','-ar','48000','-ac','1',f'lines/{k}.wav'],check=True)
        o = subprocess.run(['ffmpeg','-i',f'lines/{k}.wav','-af','volumedetect','-f','null','-'],capture_output=True,text=True).stderr
        mv = float(re.search(r'mean_volume: ([-\d.]+)', o).group(1))
        y = pcm(f'lines/{k}.wav'); dur = len(y)/48000
        ok = mv > -35 and abs(dur - L) <= 0.1
        if not ok: bad.append(k)
        print(k, f'{a:.2f}-{b:.2f}', round(L,2), mv, 'OK' if ok else 'FAIL')
json.dump(CUTS, open('lines/cuts.json','w'))
print('FAILED', bad) if bad else print('all clips ok')
