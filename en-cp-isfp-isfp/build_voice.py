# [EN ISFP×ISFP] 내레이션 1테이크(raw/nar.mp3) → 장면별로 자름(-ss/-t는 -i 앞) → audio/v1..v7.mp3, voice.json, capt.json
# 문장 시각 = Scribe 단어 시각(생성 음성 62.3초, 대본과 일치 확인). 클립 -20dB 정규화, 배속 없음.
import json,subprocess,numpy as np,os
SR=48000
# 장면별 문장 (시작,끝) 초
SENT=[[(0,4.8),(5.12,8.4),(8.56,10.88),(11.04,12.24),(12.4,13.92)],
 [(14.04,17.2),(17.32,21.6),(21.68,23.2)],
 [(23.24,26.72),(26.8,29.2),(29.28,32.04),(32.16,34.08)],
 [(34.16,37.84),(37.92,39.52),(39.64,42.16)],
 [(42.4,45.12),(45.24,47.44),(47.48,52.24)],
 [(52.32,54.96),(55.08,59.04)],
 [(59.12,61.12),(61.24,62.32)]]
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
V=[];CAPT=[]
for i,sc in enumerate(SENT):
    s=sc[0][0];e=sc[-1][1]
    a=max(0,s-0.06) if i==0 else quiet(SENT[i-1][-1][1]-0.05,s+0.05)
    b=len(x)/SR-0.01 if i==len(SENT)-1 else quiet(e-0.05,SENT[i+1][0][0]+0.05)
    L=round(b-a,3);p=f'parts/p{i}.wav'
    subprocess.run(['ffmpeg','-y','-loglevel','error','-ss',f'{a:.3f}','-t',f'{L:.3f}','-i','raw/nar.mp3','-af',f'afade=t=in:d=0.02,afade=t=out:st={L-0.05:.3f}:d=0.05','-ar',str(SR),'-ac','1',p],check=True)
    m=mean(p);assert m>-35,(i,m)
    y=np.clip(load(p)*10**((-20-m)/20),-0.95,0.95)
    subprocess.run(['ffmpeg','-y','-loglevel','error','-f','f32le','-ar',str(SR),'-ac','1','-i','-','-b:a','192k',f'audio/v{i+1}.mp3'],input=y.astype(np.float32).tobytes(),check=True)
    d=float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f'audio/v{i+1}.mp3'],capture_output=True,text=True).stdout)
    V.append(round(d,3));CAPT.append([round(max(0,t0-a-0.05),2) for t0,_ in sc]);print(i,round(a,2),round(b,2),round(d,2),CAPT[-1],round(mean(f'audio/v{i+1}.mp3'),1))
json.dump(V,open('voice.json','w'));json.dump(CAPT,open('capt.json','w'));print(V)
