# [ENFJ×ISFP] 내레이션 1테이크(문장마다 문단) → Scribe 단어 시각(B 시작, E 끝)을 대략 위치로 쓰고,
# 실제 자르는 지점은 두 문장 사이 가장 조용한 10ms 지점. 장면별로 문장 사이 쉼 0.2초 + 1.15배속.
import json, subprocess, numpy as np, os
SR = 48000
B = [0.0,3.92,8.8,11.0,13.84,16.72,23.2,28.48,35.6,38.72,43.2,45.48,48.96,53.92,59.44,61.76,66.0]
E = [3.76,8.72,10.96,13.76,16.64,23.12,28.4,35.52,38.64,43.12,45.44,48.88,53.84,59.2,61.68,65.84,67.36]
PER = [4,2,2,4,4,2]   # 장면별 문장 수 (고양이 장면 뺌)
# v2(지웅): 4번 마지막 문장 → '붕어빵을 사 들고 현관문 앞에', 5번 첫 문장 → '연락이 안 왔어요. …다들 바쁜가?' (raw/p2.mp3 1테이크)
B2=[0.0,5.28,10.4];E2=[5.12,10.32,11.68]
def load(f):
    r = subprocess.check_output(['ffmpeg','-loglevel','error','-i',f,'-ac','1','-ar',str(SR),'-f','f32le','-'])
    return np.frombuffer(r, np.float32).copy()
x = load('raw/nar.mp3'); h10 = 480
e10 = np.array([np.sqrt((x[i:i+h10]**2).mean()) for i in range(0, len(x)-h10, h10)])
def quiet(a, b):
    i0, i1 = max(0, int(a*100)), min(len(e10)-1, int(b*100)); return (i0+int(np.argmin(e10[i0:i1])))/100+0.005
N = len(B)
CUT = [0.0]+[quiet(E[k]-0.3, B[k+1]+0.3) for k in range(N-1)]+[len(x)/SR-0.01]
x2 = load('raw/p2.mp3'); e2 = np.array([np.sqrt((x2[i:i+h10]**2).mean()) for i in range(0, len(x2)-h10, h10)])
def q2(a,b): i0,i1=max(0,int(a*100)),min(len(e2)-1,int(b*100));return (i0+int(np.argmin(e2[i0:i1])))/100+0.005
CUT2=[0.0]+[q2(E2[k]-0.3,B2[k+1]+0.3) for k in range(2)]+[len(x2)/SR-0.01]
def bounds(k):
    if isinstance(k,str): j=int(k[1]); c0,c1=CUT2[j],CUT2[j+1]; ee=e2
    else: c0, c1 = CUT[k], CUT[k+1]; ee=e10
    i0, i1 = int(c0*100), min(len(ee)-1, int(c1*100))
    idx = np.where(ee[i0:i1] > 0.004)[0]
    return max(c0, (i0+idx[0])/100-0.025), min(c1, (i0+idx[-1])/100+0.01+0.15)
os.makedirs('audio', exist_ok=True); os.makedirs('parts', exist_ok=True)
def mean(f):
    v = subprocess.run(['ffmpeg','-i',f,'-af','volumedetect','-f','null','-'], capture_output=True, text=True).stderr
    return float(v.split('mean_volume:')[1].split('dB')[0])
ORDER=[0,1,2,3,4,5,6,7,8,9,10,'q0','q1','q2',13,14,15,16]
V = []; CAPT = []; GAP = 0.2; oi = 0; sus = []
for si, n in enumerate(PER):
    segs = []
    for j in range(n):
        k = ORDER[oi]; oi += 1; src = 'raw/p2.mp3' if isinstance(k,str) else 'raw/nar.mp3'
        a, b = bounds(k); L = round(b-a, 3); p = f'parts/p{k}.wav'
        subprocess.run(['ffmpeg','-y','-loglevel','error','-ss',f'{a:.3f}','-t',f'{L:.3f}','-i',src,'-af',f'afade=t=in:d=0.02,afade=t=out:st={L-0.05:.3f}:d=0.05','-ar',str(SR),'-ac','1',p], check=True)
        y = load(p)
        for nm, s in (('head', y[:int(0.03*SR)]), ('tail', y[-int(0.08*SR):-int(0.05*SR)])):
            db = 20*np.log10(np.sqrt((s**2).mean())+1e-9)
            if db > -38: sus.append((k, nm, round(db, 1)))
        g = -20-mean(p); segs.append(y*10**(g/20))
    out = []; st = []; t = 0
    for j, y in enumerate(segs):
        if j: out.append(np.zeros(int(GAP*SR))); t += GAP
        st.append(t); out.append(y); t += len(y)/SR
    y = np.clip(np.concatenate(out).astype(np.float32), -0.95, 0.95)
    subprocess.run(['ffmpeg','-y','-loglevel','error','-f','f32le','-ar',str(SR),'-ac','1','-i','-','-af','atempo=1.15','-b:a','192k',f'audio/v{si+1}.mp3'], input=y.tobytes(), check=True)
    d = float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f'audio/v{si+1}.mp3'], capture_output=True, text=True).stdout)
    V.append(round(d, 3)); CAPT.append([round(s/1.15, 2) for s in st])
    print(si, round(d, 2), CAPT[-1])
print('잘림 의심', sus)
json.dump(V, open('voice.json','w')); json.dump(CAPT, open('capt.json','w'))
print('total', round(sum(v+0.7 for v in V)+0.3, 2))
