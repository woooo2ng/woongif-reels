# 일본어판: 역할별 1테이크(raw_ja/*.mp3)를 실제 무음 구간(silencedetect) 중앙에서 잘라 lines/*.wav
import subprocess,numpy as np,os
SR=48000
R={'nar':(['n1','n2','n3','n4'],[4.45,9.51,13.61]),
 'kin':(['k1','k2','k3','k4','k5','k6','k7','k8'],[3.33,6.93,8.51,9.65,11.25,13.5,16.5]),
 'pri':(['p1','p2','p3','p4','p4b','p5','p6','p7'],[2.44,4.95,6.54,9.46,12.38,14.86,18.63]),
 'sol':(['s1','s2','s3','s4','s5'],[2.42,3.51,5.62,8.28]),
 'clk':(['c1','c2'],[2.25]),'sin':(['d1'],[])}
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
