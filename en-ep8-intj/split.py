# 영어 내레이션 1테이크(raw/nar.mp3, eleven_v4 Liam) → 단어 시각 기준으로 장면별 자르기. -ss/-t는 -i 앞. 1.08배속
import subprocess, json, re, numpy as np
SP = 1.08
BND = [(6.32,6.56),(11.24,11.44),(19.44,19.52),(27.6,27.68),(34.16,34.24),(39.12,39.2),(46.08,46.32),(50.88,50.96)]
CAPW = [[0.0,2.48,4.0],[6.56,7.76,9.44],[11.44,13.16,15.52,17.36],[19.52,21.92,23.92,25.48],[27.68,29.32,32.4],[34.24,37.0],[39.2,41.44,42.92,45.28],[46.32,47.6,49.64],[50.96]]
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
cuts = [0.0] + [quiet(pe-0.05, ns+0.02) for pe, ns in BND] + [tot]
print('cuts', [round(c,2) for c in cuts])
V = []; capt = {}; bad = []
for i, (a, b) in enumerate(zip(cuts[:-1], cuts[1:])):
    L = b - a; out = f'audio/a{i+1}.mp3'
    subprocess.run(['ffmpeg','-y','-loglevel','error','-ss',f'{a:.3f}','-t',f'{L:.3f}','-i','raw/nar.mp3',
        '-af',f'afade=t=in:d=0.01,afade=t=out:st={max(0,L-0.04):.3f}:d=0.04,atempo={SP}','-ar','48000','-ac','1','-b:a','192k',out],check=True)
    o = subprocess.run(['ffmpeg','-i',out,'-af','volumedetect','-f','null','-'],capture_output=True,text=True).stderr
    mv = float(re.search(r'mean_volume: ([-\d.]+)', o).group(1))
    d = float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',out]))
    V.append(round(d,3)); capt[str(i)] = [round(max(0,(w-a)/SP),2) for w in CAPW[i]]
    ok = mv > -35 and abs(d - L/SP) < 0.15
    if not ok: bad.append(i+1)
    print(f'a{i+1}', f'{a:.2f}-{b:.2f}', f'dur {d:.2f}', f'mean {mv} dB', 'OK' if ok else 'FAIL')
json.dump(V, open('voice.json','w')); print(V, round(sum(V),1), 'FAILED' if bad else 'all ok', bad)
capt.pop('8',None)
s = open('top.js').read()
s = re.sub(r'/\*CAPT\*/.*?/\*END\*/', lambda m:'/*CAPT*/'+json.dumps(capt)+'/*END*/', s); open('top.js','w').write(s)
