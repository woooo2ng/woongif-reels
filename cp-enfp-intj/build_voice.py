# [ENFP×INTJ] 내레이션 1테이크 → 단어 시각(B 시작, E 끝)은 대략 위치, 실제 자르는 지점은 두 문장 사이 가장 조용한 10ms. 문장 사이 쉼 0.2초 + 1.15배속.
import json, subprocess, numpy as np, os
SR = 48000
B = [0.0,3.84,7.84,10.4,14.48,19.56,21.52,22.8,25.76,28.4,31.68,33.52,38.08,42.56,46.96,49.52,52.32,54.8,59.68,62.72,66.72]
E = [3.76,7.76,10.32,14.4,19.44,21.36,22.72,25.68,28.32,31.6,33.44,38.0,42.48,46.88,49.44,52.24,54.72,59.6,62.64,66.64,68.08]
PER = [4,3,4,2,3,3,2]   # v3(지웅): 첫 문장을 'ENFP, INTJ가 커플이라면?'(raw/p1.mp3 1테이크)으로 교체 — 원래 첫 문장(k=0)은 버림
SKIP = 1
def load(f):
    r = subprocess.check_output(['ffmpeg','-loglevel','error','-i',f,'-ac','1','-ar',str(SR),'-f','f32le','-'])
    return np.frombuffer(r, np.float32).copy()
x = load('raw/nar.mp3'); h10 = 480
e10 = np.array([np.sqrt((x[i:i+h10]**2).mean()) for i in range(0, len(x)-h10, h10)])
def quiet(a, b):
    i0, i1 = max(0, int(a*100)), min(len(e10)-1, int(b*100)); return (i0+int(np.argmin(e10[i0:i1])))/100+0.005
N = len(B)
CUT = [0.0]+[quiet(E[k]-0.3, B[k+1]+0.3) for k in range(N-1)]+[len(x)/SR-0.01]
# v6(지웅): 30·36초 INTJ가 또 '이엔티제이' → fix5 문장 전부 한 문장씩 따로 뽑음(fix6~9)
# v5(지웅): INTJ가 '이엔티제이'로 들린다고 해서, 지웅이 비교 듣기에서 고른 A 방식(v4·'아이엔티제이' 표기)으로 INTJ 문장 8개를 다시 뽑아 교체
SRCS={'fix6':([0.0],[4.64]),'fix7':([0.0],[2.08]),'fix8':([0.0],[5.6]),'fix9':([0.0],[5.28]),'fix2':([0.0,4.24,9.52,14.24],[4.16,9.44,14.16,16.88]),'fix5':([0.0,2.08,6.64,11.76],[2.0,6.56,11.68,16.0])}
FIX={1:('fix2',0),4:('fix2',1),13:('fix2',2),16:('fix2',3),10:('fix7',0),12:('fix6',0),17:('fix8',0),19:('fix9',0)}
FD={}
for nm,(fb,fe) in SRCS.items():
    xf=load(f'raw/{nm}.mp3');ef=np.array([np.sqrt((xf[i:i+h10]**2).mean()) for i in range(0,len(xf)-h10,h10)])
    def qf(a,b,ef=ef):
        i0,i1=max(0,int(a*100)),min(len(ef)-1,int(b*100));return (i0+int(np.argmin(ef[i0:i1])))/100+0.005
    cut=[0.0]+[qf(fe[j]-0.3,fb[j+1]+0.3) for j in range(len(fb)-1)]+[len(xf)/SR-0.01]
    FD[nm]=(ef,cut)
def fbounds(nm,j):
    ef,cut=FD[nm];c0,c1=cut[j],cut[j+1];i0,i1=int(c0*100),min(len(ef)-1,int(c1*100));idx=np.where(ef[i0:i1]>0.004)[0]
    return max(c0,(i0+idx[0])/100-0.025),min(c1,(i0+idx[-1])/100+0.01+0.15)
def bounds(k):
    c0, c1 = CUT[k], CUT[k+1]; i0, i1 = int(c0*100), min(len(e10)-1, int(c1*100))
    idx = np.where(e10[i0:i1] > 0.004)[0]
    return max(c0, (i0+idx[0])/100-0.025), min(c1, (i0+idx[-1])/100+0.01+0.15)
os.makedirs('audio', exist_ok=True); os.makedirs('parts', exist_ok=True)
def mean(f):
    v = subprocess.run(['ffmpeg','-i',f,'-af','volumedetect','-f','null','-'], capture_output=True, text=True).stderr
    return float(v.split('mean_volume:')[1].split('dB')[0])
V = []; CAPT = []; GAP = 0.2; k = SKIP; sus = []
for si, n in enumerate(PER):
    segs = []
    for j in range(n):
        if si == 0 and j == 0:
            x1 = load('raw/p1.mp3'); e1 = np.array([np.sqrt((x1[i:i+h10]**2).mean()) for i in range(0, len(x1)-h10, h10)])
            idx = np.where(e1 > 0.004)[0]; a, b = max(0, idx[0]/100-0.025), min(len(x1)/SR-0.01, idx[-1]/100+0.16)
            L = round(b-a, 3); p = 'parts/p_new0.wav'
            subprocess.run(['ffmpeg','-y','-loglevel','error','-ss',f'{a:.3f}','-t',f'{L:.3f}','-i','raw/p1.mp3','-af',f'afade=t=in:d=0.02,afade=t=out:st={L-0.05:.3f}:d=0.05','-ar',str(SR),'-ac','1',p], check=True)
            y = load(p); g = -20-mean(p); segs.append(y*10**(g/20)); continue
        src = 'raw/nar.mp3'
        if k in FIX: a, b = fbounds(*FIX[k]); src = f'raw/{FIX[k][0]}.mp3'
        else: a, b = bounds(k)
        L = round(b-a, 3); p = f'parts/p{k}.wav'
        subprocess.run(['ffmpeg','-y','-loglevel','error','-ss',f'{a:.3f}','-t',f'{L:.3f}','-i',src,'-af',f'afade=t=in:d=0.02,afade=t=out:st={L-0.05:.3f}:d=0.05','-ar',str(SR),'-ac','1',p], check=True)
        y = load(p)
        for nm, s in (('head', y[:int(0.03*SR)]), ('tail', y[-int(0.08*SR):-int(0.05*SR)])):
            db = 20*np.log10(np.sqrt((s**2).mean())+1e-9)
            if db > -38: sus.append((k, nm, round(db, 1)))
        g = -20-mean(p); segs.append(y*10**(g/20)); k += 1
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
