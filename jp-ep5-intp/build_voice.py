# [JP #30 INTP 본편] 내레이션 1테이크(raw/nar.mp3) → silencedetect 무음 중간점으로 19문장 컷 → 장면별 문장 사이 쉼 0.2초, 1.12배속
# -ss/-t는 반드시 -i 앞. 클립 -20dB 정규화 → audio/v{n}.mp3, voice.json, capt.json, capw.json
import json, subprocess, re, numpy as np, os
SR=48000; SPEED=1.12; GAP=0.2
def load(f):
    r=subprocess.check_output(['ffmpeg','-loglevel','error','-i',f,'-ac','1','-ar',str(SR),'-f','f32le','-'])
    return np.frombuffer(r,np.float32).copy()
x=load('raw/nar.mp3'); dur=len(x)/SR
o=subprocess.run(['ffmpeg','-i','raw/nar.mp3','-af','silencedetect=noise=-38dB:d=0.25','-f','null','-'],capture_output=True,text=True).stderr
ss=[float(v) for v in re.findall(r'silence_start: ([0-9.]+)',o)]; se=[float(v) for v in re.findall(r'silence_end: ([0-9.]+)',o)]
gaps=[(a+b)/2 for a,b in zip(ss,se) if a>0.3 and b<dur-0.2]
assert len(gaps)==18,len(gaps)
cuts=[0.0]+gaps+[dur]
UNITS=[[0],[1,2],[3,4],[5,6],[7,8],[9,10],[11,12],[13,14],[15,16],[17,18]]
os.makedirs('audio',exist_ok=True);os.makedirs('parts',exist_ok=True)
def mean(f):
    v=subprocess.run(['ffmpeg','-i',f,'-af','volumedetect','-f','null','-'],capture_output=True,text=True).stderr
    return float(v.split('mean_volume:')[1].split('dB')[0])
V=[];CAPT=[]
for si,units in enumerate(UNITS):
    segs=[]
    for k in units:
        a,b=cuts[k],cuts[k+1]; L=round(b-a,3); p=f'parts/p{k}.wav'
        subprocess.run(['ffmpeg','-y','-loglevel','error','-ss',f'{a:.3f}','-t',f'{L:.3f}','-i','raw/nar.mp3','-af',f'afade=t=in:d=0.02,afade=t=out:st={L-0.05:.3f}:d=0.05','-ar',str(SR),'-ac','1',p],check=True)
        m=mean(p); assert m>-35,(k,m)
        # 앞뒤 무음 트림: 0.12초만 남김
        y=load(p); e=np.array([np.sqrt((y[i:i+480]**2).mean()) for i in range(0,len(y)-480,480)]); act=np.where(e>0.01)[0]
        s0=max(0,act[0]*480-int(0.08*SR)); s1=min(len(y),(act[-1]+1)*480+int(0.15*SR)); y=y[s0:s1]
        y=y*10**((-20-mean(p))/20); segs.append(y)
    out=[];st=[];t=0
    for j,y in enumerate(segs):
        if j: out.append(np.zeros(int(GAP*SR)));t+=GAP
        st.append(t);out.append(y);t+=len(y)/SR
    y=np.clip(np.concatenate(out).astype(np.float32),-0.95,0.95)
    subprocess.run(['ffmpeg','-y','-loglevel','error','-f','f32le','-ar',str(SR),'-ac','1','-i','-','-af',f'atempo={SPEED}','-b:a','192k',f'audio/v{si+1}.mp3'],input=y.tobytes(),check=True)
    d=float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f'audio/v{si+1}.mp3'],capture_output=True,text=True).stdout)
    V.append(round(d,3));CAPT.append([round(s/SPEED,2) for s in st])
    print(si,round(d,2),CAPT[-1],round(mean(f'audio/v{si+1}.mp3'),1))
json.dump(V,open('voice.json','w'));json.dump(CAPT,open('capt.json','w'))
CW={}
for si,c in enumerate(CAPT):
    if len(c)>1: CW[si]=[round(b-a,2) for a,b in zip(c,c[1:]+[V[si]])]
json.dump(CW,open('capw.json','w'))
print('total',round(sum(v+0.7 for v in V)+0.3,2))
