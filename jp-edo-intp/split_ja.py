# 일본어판: 역할별 1테이크(raw_ja/*.mp3)를 실제 무음 구간(silencedetect) 중앙에서 잘라 lines/*.wav
import subprocess,numpy as np,os
SR=48000
R={'nar':(['n1','n2'],[4.39]),
 'sat':(['s1','s2','s3','s4','so','s5','s6','s7','s8','sA','sB'],[2.71,3.92,4.68,7.77,8.73,11.97,12.81,14.06,15.74,19.15]),
 'poj':(['j1','j2','jo','j3','jA','jB'],[2.67,5.37,6.60,10.68,13.98]),
 'pri':(['p1','p2','po','p3','p4','p5','p6','pA','pB'],[2.83,4.47,5.61,7.67,9.48,11.35,14.64,18.15]),
 'kin':(['k1','k2','k3','k4'],[3.12,5.04,7.82]),
 'iba':(['b1','b2'],[3.60])}
os.makedirs('lines',exist_ok=True)
db=lambda v:20*np.log10(v+1e-9)
for f,(N,G) in R.items():
    x=np.frombuffer(subprocess.check_output(['ffmpeg','-loglevel','error','-i',f'raw_ja/{f}.mp3','-f','f32le','-ac','1','-ar',str(SR),'-']),np.float32)
    cut=[0.0]+list(G)+[len(x)/SR]
    for n,a,b in zip(N,cut,cut[1:]):
        s=x[int(a*SR):int(b*SR)].copy()
        subprocess.run(['ffmpeg','-y','-loglevel','error','-f','f32le','-ar',str(SR),'-ac','1','-i','-',f'lines/{n}.wav'],input=s.tobytes(),check=True)
        ac=np.where(np.abs(s)>0.006)[0]
        print(n,round(a,2),round(b,2),'voice',round((ac[-1]-ac[0])/SR,2),'@',round(ac[0]/SR,2),'edge dB',round(db(np.sqrt(np.mean(s[:960]**2)))),round(db(np.sqrt(np.mean(s[-960:]**2)))),'peak',round(float(np.abs(s).max()),2))
