# [JP #010] 내레이션 1테이크(문장마다 문단) → Scribe 문장 경계 + 실제 소리 구간으로 문장별로 자르고,
# 장면별로 문장 사이 쉼을 0.2초로 줄여 이어 붙인 뒤 1.2배속 → audio/v{n}.mp3, voice.json, capt.json(자막 시작 시각)
# -ss/-t는 -i 앞에. 문장 클립 음량 -20dB로 맞춤.
import json, subprocess, numpy as np, os
SR = 48000
B = [0,4.8,8.56,14.16,16.16,19.64,21.44,25.2,28.72,31.707,34.24,38.32,42.96,46.16,49.6,52.56,57.12,61.947,66.48,69.44,72.88,76.56,80,83.84,87.36,91.04,93.64,96.4,101.28,104.8,109.44,110.88]
PER = [6,6,3,3,4,3,4,2]
# 일본어 검토(2026-12-02)로 다시 뽑은 문장: 13 「でも→しかも」, 27 「何気なく言った→ぽろっと欲しがってた」 (raw/fix.mp3, 구간은 seg.py로 확인)
PATCH = {13:('raw/fix.mp3',0.0,3.76),27:('raw/fix.mp3',4.18,9.57)}
def load(f):
    r = subprocess.check_output(['ffmpeg','-loglevel','error','-i',f,'-ac','1','-ar',str(SR),'-f','f32le','-'])
    return np.frombuffer(r, np.float32).copy()
x = load('raw/nar.mp3'); hop = 480
e = np.array([np.sqrt((x[i:i+hop]**2).mean()) for i in range(0, len(x)-hop, hop)]); act = e > 0.012
def bounds(a, b):  # [a,b] Scribe 구간 안의 실제 소리 시작·끝
    i0, i1 = int(a*100), min(len(act)-1, int(b*100))
    idx = np.where(act[i0:i1])[0]
    return (i0+idx[0])/100 - 0.06, (i0+idx[-1])/100 + 0.12
os.makedirs('audio', exist_ok=True); os.makedirs('parts', exist_ok=True)
def mean(f):
    v = subprocess.run(['ffmpeg','-i',f,'-af','volumedetect','-f','null','-'],capture_output=True,text=True).stderr
    return float(v.split('mean_volume:')[1].split('dB')[0])
k = 0; V = []; CAPT = []; GAP = 0.2
for si, n in enumerate(PER):
    segs = []
    for j in range(n):
        src = 'raw/nar.mp3'
        if k in PATCH: src, a, b = PATCH[k]
        else: a, b = bounds(B[k], B[k+1])
        L = round(b-a, 3)
        p = f'parts/p{k}.wav'
        subprocess.run(['ffmpeg','-y','-loglevel','error','-ss',f'{a:.3f}','-t',f'{L:.3f}','-i',src,'-af',f'afade=t=in:d=0.02,afade=t=out:st={L-0.05:.3f}:d=0.05','-ar',str(SR),'-ac','1',p],check=True)
        g = -20 - mean(p); y = load(p) * 10**(g/20); segs.append(y); k += 1
    out = []; st = []; t = 0
    for j, y in enumerate(segs):
        if j: out.append(np.zeros(int(GAP*SR))); t += GAP
        st.append(t); out.append(y); t += len(y)/SR
    y = np.concatenate(out).astype(np.float32); y = np.clip(y, -0.95, 0.95)
    subprocess.run(['ffmpeg','-y','-loglevel','error','-f','f32le','-ar',str(SR),'-ac','1','-i','-','-af','atempo=1.2','-b:a','192k',f'audio/v{si+1}.mp3'],input=y.tobytes(),check=True)
    d = float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f'audio/v{si+1}.mp3'],capture_output=True,text=True).stdout)
    V.append(round(d, 3)); CAPT.append([round(s/1.2, 2) for s in st])
    print(si, round(d,2), CAPT[-1], round(mean(f'audio/v{si+1}.mp3'),1))
json.dump(V, open('voice.json','w')); json.dump(CAPT, open('capt.json','w'))
print('total', round(sum(v+0.7 for v in V)+0.3, 2))
