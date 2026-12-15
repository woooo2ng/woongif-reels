# [ISTJ×ENFJ] 내레이션 1테이크(Taehyung) → TTS 단어 시각(B 시작, E 끝)을 대략 위치로 쓰고,
# 실제 자르는 지점은 두 문장 사이 가장 조용한 10ms 지점. 장면별 문장 사이 쉼 0.2초 + 1.15배속.
# 장면 6(index 5) 끝에 ISTJ 대사(JunHo, raw/istj.mp3) 1줄을 0.55초 쉬고 붙임(배속 없음).
import json, subprocess, numpy as np, os
SR = 48000
B = [0.0,3.84,7.6,11.6,16.96,18.56,20.88,23.6,26.64,31.12,34.32,37.12,41.04,42.88,45.92,48.8,50.96,53.92,57.12,60.8,65.68,68.56,72.88,74.8,78.88]
E = [3.56,7.52,11.44,16.8,18.48,20.8,23.52,26.56,31.04,34.16,37.04,40.88,42.8,45.76,48.72,50.8,53.84,57.04,60.64,65.6,68.48,72.72,74.72,78.72,80.16]
PER = [5,4,4,4,3,3,2]
def load(f):
    r = subprocess.check_output(['ffmpeg','-loglevel','error','-i',f,'-ac','1','-ar',str(SR),'-f','f32le','-'])
    return np.frombuffer(r, np.float32).copy()
def en(x): h=480; return np.array([np.sqrt((x[i:i+h]**2).mean()) for i in range(0, len(x)-h, h)])
x = load('raw/nar.mp3'); e10 = en(x)
def quiet(a, b):
    i0, i1 = max(0, int(a*100)), min(len(e10)-1, int(b*100)); return (i0+int(np.argmin(e10[i0:i1])))/100+0.005
N = len(B)
CUT = [0.0]+[quiet(E[k]-0.3, B[k+1]+0.3) for k in range(N-1)]+[len(x)/SR-0.01]
def trim_bounds(ee, c0, c1):
    i0, i1 = int(c0*100), min(len(ee)-1, int(c1*100))
    idx = np.where(ee[i0:i1] > 0.004)[0]
    return max(c0, (i0+idx[0])/100-0.025), min(c1, (i0+idx[-1])/100+0.01+0.15)
os.makedirs('audio', exist_ok=True); os.makedirs('parts', exist_ok=True)
def mean(f):
    v = subprocess.run(['ffmpeg','-i',f,'-af','volumedetect','-f','null','-'], capture_output=True, text=True).stderr
    return float(v.split('mean_volume:')[1].split('dB')[0])
def cut(src, a, b, p):
    L = round(b-a, 3)
    subprocess.run(['ffmpeg','-y','-loglevel','error','-ss',f'{a:.3f}','-t',f'{L:.3f}','-i',src,'-af',f'afade=t=in:d=0.02,afade=t=out:st={L-0.05:.3f}:d=0.05','-ar',str(SR),'-ac','1',p], check=True)
    return load(p)
V = []; CAPT = []; GAP = 0.2; k = 0; sus = []
xi = load('raw/istj.mp3'); ei = en(xi)
a, b = trim_bounds(ei, 0.2, len(xi)/SR-0.01); yi = cut('raw/istj.mp3', a, b, 'parts/istj.wav'); yi = yi*10**((-19-mean('parts/istj.wav'))/20)
for si, n in enumerate(PER):
    segs = []
    for j in range(n):
        a, b = trim_bounds(e10, CUT[k], CUT[k+1]); p = f'parts/p{k}.wav'; y = cut('raw/nar.mp3', a, b, p)
        for nm, s in (('head', y[:int(0.03*SR)]), ('tail', y[-int(0.08*SR):-int(0.05*SR)])):
            db = 20*np.log10(np.sqrt((s**2).mean())+1e-9)
            if db > -38: sus.append((k, nm, round(db, 1)))
        segs.append(y*10**((-20-mean(p))/20)); k += 1
    out = []; st = []; t = 0
    for j, y in enumerate(segs):
        if j: out.append(np.zeros(int(GAP*SR))); t += GAP
        st.append(t); out.append(y); t += len(y)/SR
    y = np.clip(np.concatenate(out).astype(np.float32), -0.95, 0.95)
    tmp = f'parts/s{si}.wav'
    subprocess.run(['ffmpeg','-y','-loglevel','error','-f','f32le','-ar',str(SR),'-ac','1','-i','-','-af','atempo=1.15',tmp], input=y.tobytes(), check=True)
    ys = load(tmp); cst = [round(s/1.15, 2) for s in st]
    if si == 5:
        cst.append(round(len(ys)/SR+0.55, 2))
        ys = np.concatenate([ys, np.zeros(int(0.55*SR)), np.clip(yi,-0.95,0.95).astype(np.float32)])
    subprocess.run(['ffmpeg','-y','-loglevel','error','-f','f32le','-ar',str(SR),'-ac','1','-i','-','-b:a','192k',f'audio/v{si+1}.mp3'], input=ys.astype(np.float32).tobytes(), check=True)
    d = float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f'audio/v{si+1}.mp3'], capture_output=True, text=True).stdout)
    V.append(round(d, 3)); CAPT.append(cst)
    print(si, round(d, 2), cst)
print('잘림 의심', sus)
json.dump(V, open('voice.json','w')); json.dump(CAPT, open('capt.json','w'))
print('total', round(sum(v+0.7 for v in V)+0.3, 2))
