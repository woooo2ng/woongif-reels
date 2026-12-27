# 첫 줄 "INFJ가 사랑에 빠지면?" (raw/hook.mp3) 을 1번 장면 맨 앞에 1.25배속으로 붙인다. build_voice.py 다음에 한 번만 실행
import json,subprocess,numpy as np
SR=48000;SP=1.25;GAP=0.1
def ld(f,af='anull'): return np.frombuffer(subprocess.check_output(['ffmpeg','-loglevel','error','-i',f,'-af',af,'-ac','1','-ar',str(SR),'-f','f32le','-']),np.float32).copy()
x=ld('raw/hook.mp3');W=[["'INFJ가",0.0],['사랑에',1.36],['빠지면?',1.84]]
def feat(t0):
    s=x[int(t0*SR):int((t0+0.14)*SR)];F=np.abs(np.fft.rfft(s*np.hanning(len(s)),16384))**2;f=np.fft.rfftfreq(16384,1/SR);return round(float(10*np.log10(F[(f>600)&(f<1100)].sum()/F[(f>200)&(f<450)].sum())),1)
e=np.array([np.sqrt((x[i:i+480]**2).mean()) for i in range(0,len(x)-480,480)]);i=np.where(e>0.004)[0];a=max(0,i[0]/100-0.025);b=min(len(x)/SR,i[-1]/100+0.1)
print('첫소리',[feat(a+0.025+o) for o in(0,0.04,0.08)],'앞뒤',a,b,len(x)/SR)
y=ld('raw/hook.mp3',f'atrim={a}:{b},asetpts=PTS-STARTPTS,atempo={SP}');y*=0.1/np.sqrt((y[np.abs(y)>0.01]**2).mean());y=np.clip(y,-.95,.95);y[:480]*=np.linspace(0,1,480);y[-960:]*=np.linspace(1,0,960)
v=ld('audio/v1.wav');d=len(y)/SR+GAP;z=np.concatenate([y,np.zeros(int(GAP*SR),np.float32),v]).astype(np.float32)
subprocess.run(['ffmpeg','-y','-loglevel','error','-f','f32le','-ar',str(SR),'-ac','1','-i','-','audio/v1.wav'],input=z.tobytes(),check=True)
V=json.load(open('voice.json'));C=json.load(open('capt.json'));M=json.load(open('marks.json'));V[0]=round(len(z)/SR,3)
C[0]=[0.0]+[round(q+d,2) for q in C[0]];M[0]=[[w,round(max(0,t-a)/SP,2)] for w,t in W]+[[w,round(t+d,2)] for w,t in M[0]]
json.dump(V,open('voice.json','w'));json.dump(C,open('capt.json','w'));json.dump(M,open('marks.json','w'),ensure_ascii=False);print('훅',round(d-GAP,2),'초',V,C[0])
