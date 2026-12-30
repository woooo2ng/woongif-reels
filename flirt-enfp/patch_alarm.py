# "혹시, 알람맞춰 놨어요?" 한 줄만 새 테이크(raw/alarm.mp3)로 교체 → raw/nar_fix.wav, raw/scribe.json 시각도 이동
import json,subprocess,numpy as np
SR=48000
def ld(f): return np.frombuffer(subprocess.check_output(['ffmpeg','-loglevel','error','-i',f,'-ac','1','-ar',str(SR),'-f','f32le','-']),np.float32).copy()
x=ld('raw/nar.mp3');y=ld('raw/alarm.mp3');d=json.load(open('raw/scribe.json'));W=d['words']
i=[k for k,w in enumerate(W) if w['text']=='알람'][0]-1
assert abs(W[i]['start']-21.707)<0.01
a0,a1=21.50,23.77;b0,b1=2.62,4.74
rms=lambda s:np.sqrt((s[np.abs(s)>0.01]**2).mean())
s=y[int(b0*SR):int(b1*SR)];s=s*rms(x[int(a0*SR):int(a1*SR)])/rms(s);f=480;s[:f]*=np.linspace(0,1,f);s[-f:]*=np.linspace(1,0,f)
print('접합부 음량',[round(20*np.log10(np.sqrt((x[int(t*SR)-480:int(t*SR)+480]**2).mean())+1e-9)) for t in(a0,a1)])
out=np.concatenate([x[:int(a0*SR)],s,x[int(a1*SR):]]);dl=(b1-b0)-(a1-a0)
for (p,q),w in zip([(2.747,3.44),(3.48,3.80),(3.80,4.10),(4.12,4.60)],W[i:i+4]): w['start']=round(p-b0+a0,3);w['end']=round(q-b0+a0,3)
for w in W[i+4:]: w['start']=round(w['start']+dl,3);w['end']=round(w['end']+dl,3)
json.dump(d,open('raw/scribe.json','w'),ensure_ascii=False)
subprocess.run(['ffmpeg','-y','-loglevel','error','-f','f32le','-ar',str(SR),'-ac','1','-i','-','raw/nar_fix.wav'],input=out.astype(np.float32).tobytes(),check=True)
