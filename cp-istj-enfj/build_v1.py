# [v2 12/20] 1번 장면 새 내레이션(3문장) → audio/v1.mp3 + CAPT[0]. 방식은 build_voice.py와 같음(가장 조용한 지점에서 자르기, 쉼 0.2초, 1.15배속)
import json, subprocess, numpy as np
SR=48000
B=[0.0,5.52,10.56]; E=[5.44,10.4,11.92]
def load(f): return np.frombuffer(subprocess.check_output(['ffmpeg','-loglevel','error','-i',f,'-ac','1','-ar',str(SR),'-f','f32le','-']),np.float32).copy()
def en(x): h=480; return np.array([np.sqrt((x[i:i+h]**2).mean()) for i in range(0,len(x)-h,h)])
def mean(f): v=subprocess.run(['ffmpeg','-i',f,'-af','volumedetect','-f','null','-'],capture_output=True,text=True).stderr; return float(v.split('mean_volume:')[1].split('dB')[0])
x=load('raw/nar_s1_v2.mp3'); e=en(x)
def quiet(a,b): i0,i1=max(0,int(a*100)),min(len(e)-1,int(b*100)); return (i0+int(np.argmin(e[i0:i1])))/100+0.005
CUT=[0.0]+[quiet(E[k]-0.3,B[k+1]+0.3) for k in range(2)]+[len(x)/SR-0.01]
segs=[];sus=[]
for k in range(3):
    i0,i1=int(CUT[k]*100),min(len(e)-1,int(CUT[k+1]*100)); idx=np.where(e[i0:i1]>0.004)[0]
    a=max(CUT[k],(i0+idx[0])/100-0.025); b=min(CUT[k+1],(i0+idx[-1])/100+0.01+0.15); L=round(b-a,3); p=f'parts/n1_{k}.wav'
    subprocess.run(['ffmpeg','-y','-loglevel','error','-ss',f'{a:.3f}','-t',f'{L:.3f}','-i','raw/nar_s1_v2.mp3','-af',f'afade=t=in:d=0.02,afade=t=out:st={L-0.05:.3f}:d=0.05','-ar',str(SR),'-ac','1',p],check=True)
    y=load(p)
    for nm,s in (('head',y[:int(0.03*SR)]),('tail',y[-int(0.08*SR):-int(0.05*SR)])):
        db=20*np.log10(np.sqrt((s**2).mean())+1e-9)
        if db>-38: sus.append((k,nm,round(db,1)))
    segs.append(y*10**((-20-mean(p))/20))
out=[];st=[];t=0
for j,y in enumerate(segs):
    if j: out.append(np.zeros(int(0.2*SR))); t+=0.2
    st.append(t); out.append(y); t+=len(y)/SR
y=np.clip(np.concatenate(out).astype(np.float32),-0.95,0.95)
subprocess.run(['ffmpeg','-y','-loglevel','error','-f','f32le','-ar',str(SR),'-ac','1','-i','-','-af','atempo=1.15','-b:a','192k','audio/v1.mp3'],input=y.tobytes(),check=True)
d=float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0','audio/v1.mp3'],capture_output=True,text=True).stdout)
V=json.load(open('voice.json')); V[0]=round(d,3); json.dump(V,open('voice.json','w'))
C=json.load(open('capt.json')); C[0]=[round(s/1.15,2) for s in st]; json.dump(C,open('capt.json','w'))
print('v1',d,C[0],'잘림 의심',sus)
