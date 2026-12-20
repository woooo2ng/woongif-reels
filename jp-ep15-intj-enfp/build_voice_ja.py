# [JP INTJ x ENFP] narration 1 take (Sun-taro, 31 sentences). Sentence boundaries = silencedetect gaps (idx list from Scribe-verified text),
# cut at quietest 10ms in the gap; -ss/-t BEFORE -i; atempo 1.2. Output audio/v1..v8.mp3, voice.json, capt.json
import json, subprocess, numpy as np, os, re
SR = 48000; TEMPO = 1.2; GAP = 0.2
BIDX=[0,1,2,3,4,5,6,8,9,10,12,13,16,17,18,19,20,21,22,23,24,25,26,28,29,30,32,33,34,35]
PER=[5,3,5,5,4,4,3,2]
def load(f):
    r = subprocess.check_output(['ffmpeg','-loglevel','error','-i',f,'-ac','1','-ar',str(SR),'-f','f32le','-'])
    return np.frombuffer(r, np.float32).copy()
x = load('raw/nar.mp3'); h10 = 480
e10 = np.array([np.sqrt((x[i:i+h10]**2).mean()) for i in range(0, len(x)-h10, h10)])
r = subprocess.run(['ffmpeg','-i','raw/nar.mp3','-af','silencedetect=noise=-38dB:d=0.25','-f','null','-'],capture_output=True,text=True).stderr
st=[float(v) for v in re.findall(r'silence_start: ([\d.]+)',r)];en=[float(v) for v in re.findall(r'silence_end: ([\d.]+)',r)]
gaps=list(zip(st,en))
def quiet(a,b):
    i0,i1=max(0,int(a*100)),min(len(e10)-1,int(b*100)); return (i0+int(np.argmin(e10[i0:i1])))/100+0.005
CUT=[0.0]+[quiet(gaps[i][0]+0.05,gaps[i][1]-0.05) for i in BIDX]+[len(x)/SR-0.01]
assert len(CUT)==32, len(CUT)
def bounds(k):
    c0,c1=CUT[k],CUT[k+1]; i0,i1=int(c0*100),min(len(e10)-1,int(c1*100))
    idx=np.where(e10[i0:i1]>0.004)[0]
    return max(c0,(i0+idx[0])/100-0.025), min(c1,(i0+idx[-1])/100+0.01+0.15)
os.makedirs('audio',exist_ok=True); os.makedirs('parts',exist_ok=True)
def mean(f):
    v=subprocess.run(['ffmpeg','-i',f,'-af','volumedetect','-f','null','-'],capture_output=True,text=True).stderr
    return float(v.split('mean_volume:')[1].split('dB')[0])
V=[];CAPT=[];k=0;sus=[]
for si,n in enumerate(PER):
    segs=[]
    for j in range(n):
        a,b=bounds(k); L=round(b-a,3); p=f'parts/p{k}.wav'
        subprocess.run(['ffmpeg','-y','-loglevel','error','-ss',f'{a:.3f}','-t',f'{L:.3f}','-i','raw/nar.mp3','-af',f'atempo={TEMPO},afade=t=in:d=0.02,afade=t=out:st={(L/TEMPO)-0.05:.3f}:d=0.05','-ar',str(SR),'-ac','1',p],check=True)
        y=load(p)
        for nm,s in (('head',y[:int(0.03*SR)]),('tail',y[-int(0.08*SR):-int(0.05*SR)])):
            db=20*np.log10(np.sqrt((s**2).mean())+1e-9)
            if db>-38: sus.append((k,nm,round(db,1)))
        m=mean(p); assert m>-35,(k,m)
        segs.append(y*10**((-20-m)/20)); k+=1
    out=[];t=0;sts=[]
    for j,y in enumerate(segs):
        if j: out.append(np.zeros(int(GAP*SR))); t+=GAP
        sts.append(t); out.append(y); t+=len(y)/SR
    y=np.clip(np.concatenate(out).astype(np.float32),-0.95,0.95)
    subprocess.run(['ffmpeg','-y','-loglevel','error','-f','f32le','-ar',str(SR),'-ac','1','-i','-','-b:a','192k',f'audio/v{si+1}.mp3'],input=y.tobytes(),check=True)
    d=float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f'audio/v{si+1}.mp3'],capture_output=True,text=True).stdout)
    V.append(round(d,3)); CAPT.append([round(s,2) for s in sts]); print(si,round(d,2),CAPT[-1],round(mean(f'audio/v{si+1}.mp3'),1))
print('cut-suspect',sus)
json.dump(V,open('voice.json','w')); json.dump(CAPT,open('capt.json','w'))
print('total',round(sum(v+0.7 for v in V)+0.3,2))
