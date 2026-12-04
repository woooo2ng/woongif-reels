# [INTJ×ISFP] 내레이션 1테이크(문장마다 문단) → Scribe 문장 경계 + 실제 소리 구간으로 문장별로 자르고,
# 장면별로 문장 사이 쉼을 0.2초로 줄여 이어 붙인 뒤 1.2배속 → audio/v{n}.mp3, voice.json, capt.json(자막 시작 시각)
# -ss/-t는 -i 앞에. 문장 클립 음량 -20dB로 맞춤.
import json, subprocess, numpy as np, os
SR = 48000
B = [0, 3.84, 7.76, 12.0, 15.28, 18.64, 21.12, 24.88, 27.52, 31.84, 36.48, 41.76, 45.68, 49.52, 51.52, 54.64, 59.2, 62.32, 65.84, 70.24, 74.36, 75.68]
PER = [4,3,3,3,3,3,2]
PATCH = {6: ('raw/p6.mp3', 0.0, 3.6)}  # 지웅 수정: "그렇군." → "좋네." 줄만 다시 뽑음
def load(f):
    r = subprocess.check_output(['ffmpeg','-loglevel','error','-i',f,'-ac','1','-ar',str(SR),'-f','f32le','-'])
    return np.frombuffer(r, np.float32).copy()
x = load('raw/nar.mp3'); hop = 480
e = np.array([np.sqrt((x[i:i+hop]**2).mean()) for i in range(0, len(x)-hop, hop)]); act = e > 0.012
E = [3.36,7.68,11.92,15.2,18.56,21.04,24.8,27.44,31.76,36.4,41.6,45.6,49.44,51.36,54.56,59.04,62.24,65.76,70.16,74.24,75.76]
h10=480
e10=np.array([np.sqrt((x[i:i+h10]**2).mean()) for i in range(0,len(x)-h10,h10)])
def quiet(a,b):
    i0,i1=max(0,int(a*100)),min(len(e10)-1,int(b*100));return (i0+int(np.argmin(e10[i0:i1])))/100+0.005
CUT=[0.0]+[quiet(E[k]-0.3,B[k+1]+0.3) for k in range(20)]+[len(x)/SR-0.01]
def bounds(a, b):  # 문장 k: 가장 조용한 경계 사이에서 무음 트림(임계 0.004, 앞 0.025 뒤 0.15)
    k=B.index(a);c0,c1=CUT[k],CUT[k+1]
    i0,i1=int(c0*100),min(len(e10)-1,int(c1*100))
    idx=np.where(e10[i0:i1]>0.004)[0]
    return max(c0,(i0+idx[0])/100-0.025), min(c1,(i0+idx[-1])/100+0.01+0.15)
os.makedirs('audio', exist_ok=True); os.makedirs('parts', exist_ok=True)
def mean(f):
    v = subprocess.run(['ffmpeg','-i',f,'-af','volumedetect','-f','null','-'],capture_output=True,text=True).stderr
    return float(v.split('mean_volume:')[1].split('dB')[0])
# v1.3(지웅 선택): 2번·6번 내레이션 교체 → raw/p2.mp3(문장 3개, 1테이크)에서 잘라 씀
x2 = load('raw/p2.mp3')
e2 = np.array([np.sqrt((x2[i:i+480]**2).mean()) for i in range(0,len(x2)-480,480)])
def q2(a,b): i0,i1=int(a*100),int(b*100);return (i0+int(np.argmin(e2[i0:i1])))/100+0.005
C2 = [0.0, q2(5.22,5.9), q2(9.3,9.98), len(x2)/SR-0.01]
def b2(n):
    c0,c1=C2[n],C2[n+1];i0,i1=int(c0*100),min(len(e2)-1,int(c1*100));idx=np.where(e2[i0:i1]>0.004)[0]
    return max(c0,(i0+idx[0])/100-0.025), min(c1,(i0+idx[-1])/100+0.16)
ORDER = [0,1,2,3, 'n0', 7,8,9, 10,11,12, 13,14,15, 'n1','n2', 19,20]
PER = [4,1,3,3,3,2,2]
V = []; CAPT = []; GAP = 0.2; oi = 0
for si, n in enumerate(PER):
    segs = []
    for j in range(n):
        k = ORDER[oi]; oi += 1
        if isinstance(k,str): src='raw/p2.mp3'; a,b=b2(int(k[1]))
        else: src='raw/nar.mp3'; a,b=bounds(B[k],B[k+1])
        L = round(b-a, 3)
        p = f'parts/p{k}.wav'
        subprocess.run(['ffmpeg','-y','-loglevel','error','-ss',f'{a:.3f}','-t',f'{L:.3f}','-i',src,'-af',f'afade=t=in:d=0.02,afade=t=out:st={L-0.05:.3f}:d=0.05','-ar',str(SR),'-ac','1',p],check=True)
        g = -20 - mean(p); y = load(p) * 10**(g/20); segs.append(y)
    out = []; st = []; t = 0
    for j, y in enumerate(segs):
        if j: out.append(np.zeros(int(GAP*SR))); t += GAP
        st.append(t); out.append(y); t += len(y)/SR
    y = np.concatenate(out).astype(np.float32); y = np.clip(y, -0.95, 0.95)
    subprocess.run(['ffmpeg','-y','-loglevel','error','-f','f32le','-ar',str(SR),'-ac','1','-i','-','-af','atempo=1.15','-b:a','192k',f'audio/v{si+1}.mp3'],input=y.tobytes(),check=True)
    d = float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f'audio/v{si+1}.mp3'],capture_output=True,text=True).stdout)
    V.append(round(d, 3)); CAPT.append([round(s/1.15, 2) for s in st])
    print(si, round(d,2), CAPT[-1], round(mean(f'audio/v{si+1}.mp3'),1))
json.dump(V, open('voice.json','w')); json.dump(CAPT, open('capt.json','w'))
print('total', round(sum(v+0.7 for v in V)+0.3, 2))
