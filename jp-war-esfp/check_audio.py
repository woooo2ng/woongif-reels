# 업로드 전 소리 검사: 대사 구간 1초 창 음량(dB), -27dB 이하 2연속이면 FAIL
import json, subprocess, numpy as np, sys
F = sys.argv[1]
subprocess.run(['ffmpeg','-y','-loglevel','error','-i',F,'-vn','-ac','1','-ar','16000','-f','s16le','/tmp/a.raw'],check=True)
a = np.frombuffer(open('/tmp/a.raw','rb').read(), np.int16).astype(float) / 32768
TM0 = json.load(open('audio/timing.json')); V0 = json.load(open('voice.json'))
IDX = [i for i in range(len(V0)) if i != 1]  # v2: NG 장면 뺌
TM = [TM0[i] for i in IDX]; V = [V0[i] for i in IDX]
n = [round((v + 0.7 + (0.3 if i == len(V) - 1 else 0)) * 30) for i, v in enumerate(V)]
st = []; acc = 0
for k in n: st.append(acc / 30); acc += k
fail = 0; allv = []
for si, sc in enumerate(TM):
    for nm, s, d in sc['lines']:
        if nm in ('shutter', 'ding'): continue
        t0 = st[si] + 0.25 + s; seg = a[int(t0*16000):int((t0+d)*16000)]
        W = 16000 if len(seg) >= 16000 else len(seg)
        db = [20*np.log10(np.sqrt(np.mean(seg[j:j+W]**2))+1e-9) for j in range(0, max(1, len(seg)-W+1), W)]
        bad = any(db[i] <= -27 and db[i+1] <= -27 for i in range(len(db)-1)) or (len(db) == 1 and db[0] <= -27)
        fail += bad; allv += db
        print(si, nm, [round(x) for x in db], 'FAIL' if bad else '')
# BGM만 있는 구간(대사 없는 곳) 평균
print('voice windows min/max', round(min(allv)), round(max(allv)), 'FAIL', fail)
