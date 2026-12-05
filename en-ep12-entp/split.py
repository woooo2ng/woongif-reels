# 영어 내레이션 1테이크(raw/nar.mp3, eleven_v4 Liam) → Scribe 단어 시각 기준으로 장면별 자르기
# 주의: -ss/-t는 반드시 -i 앞에. 1.08배속. 자막 시작 = 해당 단어 시작(장면 시작 대비)
import subprocess, json, re, numpy as np
SP = 1.08
BND = [(9.92,10.0),(18.4,18.48),(28.0,28.08),(39.6,39.72),(46.4,46.64),(54.96,55.04)]
# 장면별 자막 시작 단어의 Scribe 시작 시각(원본 초)
CAPW = [[0.0,2.48,4.32,6.64,8.16],[10.0,11.72,14.6,16.4],[18.48,21.68,23.96,25.36],[28.08,32.68,37.2],[39.72,43.8],[46.64,48.36,51.4,52.76],[55.04,57.12]]
def pcm(f):
    raw = subprocess.check_output(['ffmpeg','-loglevel','error','-i',f,'-f','f32le','-ac','1','-ar','48000','-'])
    return np.frombuffer(raw, np.float32)
x = pcm('raw/nar.mp3'); tot = len(x)/48000
def quiet(a, b):
    s, e = int(a*48000), int(b*48000); w = 480; best, bi = 1e9, s
    for i in range(s, max(s+1, e-w), 120):
        v = float(np.mean(x[i:i+w]**2))
        if v < best: best, bi = v, i
    return (bi + w/2)/48000
cuts = [0.0] + [quiet(pe-0.3, ns+0.04) for pe, ns in BND] + [tot]
print('cuts', [round(c,2) for c in cuts])
V = []; capt = {}; bad = []
for i, (a, b) in enumerate(zip(cuts[:-1], cuts[1:])):
    L = b - a; out = f'audio/v{i+1}.mp3'
    subprocess.run(['ffmpeg','-y','-loglevel','error','-ss',f'{a:.3f}','-t',f'{L:.3f}','-i','raw/nar.mp3',
        '-af',f'afade=t=in:d=0.01,afade=t=out:st={max(0,L-0.04):.3f}:d=0.04,atempo={SP}','-ar','48000','-ac','1','-b:a','192k',out],check=True)
    o = subprocess.run(['ffmpeg','-i',out,'-af','volumedetect','-f','null','-'],capture_output=True,text=True).stderr
    mv = float(re.search(r'mean_volume: ([-\d.]+)', o).group(1))
    d = float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',out]))
    V.append(round(d,3)); capt[str(i)] = [round((w-a)/SP,2) for w in CAPW[i]]
    ok = mv > -35 and abs(d - L/SP) < 0.15
    if not ok: bad.append(i+1)
    print(f'v{i+1}', f'{a:.2f}-{b:.2f}', f'dur {d:.2f}', f'mean {mv} dB', 'OK' if ok else 'FAIL')
json.dump(V, open('voice.json','w')); print(V, sum(V), 'FAILED' if bad else 'all ok', bad)
s = open('top.js').read()
s = re.sub(r'/\*CAPT\*/.*?/\*END\*/', '/*CAPT*/'+json.dumps(capt)+'/*END*/', s); open('top.js','w').write(s)
print(capt)
