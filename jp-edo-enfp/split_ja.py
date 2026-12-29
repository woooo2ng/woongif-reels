# 일본어판: 역할별 1테이크(raw_ja/*.mp3)를 실제 무음 구간(silencedetect) 중앙에서 잘라 lines/*.wav
import subprocess,numpy as np,os
SR=48000
R={'nar':(['n1','n2','n3','n4','n5','n6'],[4.26,7.57,12.56,16.32,20.62]),
 'kin':(['k1','k2','k3','k4','k5','k6','k7','k8','k9'],[1.72,5.10,6.39,7.98,11.2,12.83,15.05,18.56]),
 'jag':(['a1','a2','a3','a4','a5','a6','a7'],[2.64,4.63,6.82,10.18,12.22,14.15]),
 'dae':(['d1','d2','d3','d4'],[3.48,5.86,7.75])}
os.makedirs('lines',exist_ok=True)
db=lambda v:20*np.log10(v+1e-9)
for f,(N,G) in R.items():
    x=np.frombuffer(subprocess.check_output(['ffmpeg','-loglevel','error','-i',f'raw_ja/{f}.mp3','-f','f32le','-ac','1','-ar',str(SR),'-']),np.float32)
    cut=[0.0]+list(G)+[len(x)/SR]
    for n,a,b in zip(N,cut,cut[1:]):
        s=x[int(a*SR):int(b*SR)].copy()
        subprocess.run(['ffmpeg','-y','-loglevel','error','-f','f32le','-ar',str(SR),'-ac','1','-i','-',f'lines/{n}.wav'],input=s.tobytes(),check=True)
        ac=np.where(np.abs(s)>0.006)[0]
        print(n,round(a,2),round(b,2),'voice',round((ac[-1]-ac[0])/SR,2),'edge dB',round(db(np.sqrt(np.mean(s[:960]**2)))),round(db(np.sqrt(np.mean(s[-960:]**2)))),'peak',round(float(np.abs(s).max()),2))
