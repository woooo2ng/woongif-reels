# 업로드 전 소리 검사: 대사 구간 1초 창 음량(dB), -27dB 이하 2연속이면 FAIL
import json, subprocess, numpy as np, sys
F = sys.argv[1]
subprocess.run(['ffmpeg','-y','-loglevel','error','-i',F,'-vn','-ac','1','-ar','16000','-f','s16le','a.raw'],check=True)
a = np.frombuffer(open('a.raw','rb').read(), np.int16).astype(float)/32768
T = json.load(open('audio/timing.json')); V = T['voice']; st = json.load(open('audio/scene_starts.json'))['starts']
fail = 0; allv = []
for si, v in enumerate(V):
    t0 = st[si] + 0.25; seg = a[int(t0*16000):int((t0+v)*16000)]
    W = 16000
    db = [20*np.log10(np.sqrt(np.mean(seg[j:j+W]**2))+1e-9) for j in range(0, max(1, len(seg)-W+1), W)]
    bad = any(db[i] <= -27 and db[i+1] <= -27 for i in range(len(db)-1)) or (len(db) == 1 and db[0] <= -27)
    fail += bad; allv += db
    print(si, [round(x) for x in db], 'FAIL' if bad else '')
print('voice windows min/max', round(min(allv)), round(max(allv)), 'FAIL', fail)
