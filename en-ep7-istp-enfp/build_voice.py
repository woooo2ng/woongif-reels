# EN ISTPxENFP: 내레이션 1테이크 → 장면별로 자름(-ss/-t는 -i 앞) → audio/v1..v10.mp3, voice.json
import json,subprocess,numpy as np,os
SR=48000
# 생성 응답 단어 시각(초): 장면별 (첫 단어 시작, 마지막 단어 끝)
SC=[(0,3.64),(3.92,8.8),(9.12,15.52),(15.6,22.56),(22.64,28.24),(28.32,33.68),(33.76,38.24),(38.32,44.4),(44.48,50.4),(50.48,53.6)]
def load(f):
    r=subprocess.check_output(['ffmpeg','-loglevel','error','-i',f,'-ac','1','-ar',str(SR),'-f','f32le','-'])
    return np.frombuffer(r,np.float32).copy()
x=load('raw/nar.mp3');rms=np.array([np.sqrt((x[i:i+480]**2).mean()) for i in range(0,len(x)-480,48)])
def quiet(lo,hi):
    i0,i1=max(0,int(lo*1000)),min(len(rms)-1,int(hi*1000));seg=rms[i0:i1+1];m=seg.min();c=np.where(seg<=m*1.5+1e-4)[0];return (i0+c[len(c)//2])/1000
def mean(f):
    v=subprocess.run(['ffmpeg','-i',f,'-af','volumedetect','-f','null','-'],capture_output=True,text=True).stderr
    return float(v.split('mean_volume:')[1].split('dB')[0])
os.makedirs('audio',exist_ok=True);os.makedirs('parts',exist_ok=True)
V=[]
for i,(s,e) in enumerate(SC):
    a=max(0,s-0.06) if i==0 else quiet(SC[i-1][1]-0.05,s+0.05)
    b=len(x)/SR-0.01 if i==len(SC)-1 else quiet(e-0.05,SC[i+1][0]+0.05)
    L=round(b-a,3);p=f'parts/p{i}.wav'
    subprocess.run(['ffmpeg','-y','-loglevel','error','-ss',f'{a:.3f}','-t',f'{L:.3f}','-i','raw/nar.mp3','-af',f'afade=t=in:d=0.02,afade=t=out:st={L-0.05:.3f}:d=0.05','-ar',str(SR),'-ac','1',p],check=True)
    m=mean(p);assert m>-35,(i,m)
    y=np.clip(load(p)*10**((-20-m)/20),-0.95,0.95)
    subprocess.run(['ffmpeg','-y','-loglevel','error','-f','f32le','-ar',str(SR),'-ac','1','-i','-','-b:a','192k',f'audio/v{i+1}.mp3'],input=y.astype(np.float32).tobytes(),check=True)
    d=float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f'audio/v{i+1}.mp3'],capture_output=True,text=True).stdout)
    V.append(round(d,3));print(i,round(a,2),round(b,2),round(d,2),round(mean(f'audio/v{i+1}.mp3'),1))
json.dump(V,open('voice.json','w'));print(V)
