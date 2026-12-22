# [EN ENFP x INTJ] narration 1 take (Liam eleven_v4, 21 paragraphs, generations_count 1, 551 credits). Paragraph boundaries from Scribe word times (words.json),
# cut at the quietest 10ms between paragraphs; -ss/-t BEFORE -i; no speed-up; 0.2s gap between sentences inside a scene.
import json, subprocess, numpy as np, os
SR = 48000
B = [0.0,5.16,9.44,12.72,17.64,22.853,25.76,27.6,31.387,33.467,37.2,39.08,44.427,48.907,52.48,55.32,57.84,60.827,65.6,69.573,72.48]
E = [5.12,9.36,12.64,17.6,22.827,25.68,27.52,31.253,33.413,37.16,39.04,44.373,48.853,52.44,55.28,57.8,60.773,65.52,69.547,72.44,73.68]
PER = [4,3,4,2,3,3,2]
def load(f):
    r = subprocess.check_output(['ffmpeg','-loglevel','error','-i',f,'-ac','1','-ar',str(SR),'-f','f32le','-'])
    return np.frombuffer(r, np.float32).copy()
x = load('raw/nar.mp3'); h10 = 480
e10 = np.array([np.sqrt((x[i:i+h10]**2).mean()) for i in range(0, len(x)-h10, h10)])
def quiet(a, b):
    i0, i1 = max(0, int(a*100)), min(len(e10)-1, int(b*100)); return (i0+int(np.argmin(e10[i0:i1])))/100+0.005
N = len(B)
CUT = [0.0]+[quiet(E[k]-0.15, B[k+1]+0.15) for k in range(N-1)]+[len(x)/SR-0.01]
def bounds(k):
    c0, c1 = CUT[k], CUT[k+1]; i0, i1 = int(c0*100), min(len(e10)-1, int(c1*100))
    idx = np.where(e10[i0:i1] > 0.004)[0]
    return max(c0, (i0+idx[0])/100-0.025), min(c1, (i0+idx[-1])/100+0.01+0.15)
os.makedirs('audio', exist_ok=True); os.makedirs('parts', exist_ok=True)
def mean(f):
    v = subprocess.run(['ffmpeg','-i',f,'-af','volumedetect','-f','null','-'], capture_output=True, text=True).stderr
    return float(v.split('mean_volume:')[1].split('dB')[0])
V = []; CAPT = []; GAP = 0.2; k = 0; sus = []
for si, n in enumerate(PER):
    segs = []
    for j in range(n):
        a, b = bounds(k); L = round(b-a, 3); p = f'parts/p{k}.wav'
        subprocess.run(['ffmpeg','-y','-loglevel','error','-ss',f'{a:.3f}','-t',f'{L:.3f}','-i','raw/nar.mp3','-af',f'afade=t=in:d=0.02,afade=t=out:st={L-0.05:.3f}:d=0.05','-ar',str(SR),'-ac','1',p], check=True)
        y = load(p)
        for nm, s in (('head', y[:int(0.03*SR)]), ('tail', y[-int(0.08*SR):-int(0.05*SR)])):
            db = 20*np.log10(np.sqrt((s**2).mean())+1e-9)
            if db > -38: sus.append((k, nm, round(db, 1)))
        m = mean(p); print('clip', k, round(a,2), round(b,2), 'mean', m); assert m > -35, (k, m)
        g = -20-m; segs.append(y*10**(g/20)); k += 1
    out = []; st = []; t = 0
    for j, y in enumerate(segs):
        if j: out.append(np.zeros(int(GAP*SR))); t += GAP
        st.append(t); out.append(y); t += len(y)/SR
    y = np.clip(np.concatenate(out).astype(np.float32), -0.95, 0.95)
    subprocess.run(['ffmpeg','-y','-loglevel','error','-f','f32le','-ar',str(SR),'-ac','1','-i','-','-b:a','192k',f'audio/v{si+1}.mp3'], input=y.tobytes(), check=True)
    d = float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f'audio/v{si+1}.mp3'], capture_output=True, text=True).stdout)
    V.append(round(d, 3)); CAPT.append([round(s, 2) for s in st]); print(si, round(d, 2), CAPT[-1])
print('cut-suspect', sus)
json.dump(V, open('voice.json','w')); json.dump(CAPT, open('capt.json','w'))
print('total', round(sum(v+0.7 for v in V)+0.3, 2))
