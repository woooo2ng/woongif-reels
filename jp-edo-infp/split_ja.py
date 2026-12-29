# 일본어판: 역할별 1테이크(raw_ja/*.mp3)를 TTS 단어 시각 기준 문장 경계(±0.06초 안 가장 조용한 지점)에서 잘라 lines/*.wav
import subprocess,numpy as np,os
SR=48000
R={'nar':(['n1','n2','n3','n4','n5'],[4.44,11.79,16.13,19.18]),
 'sat':(['s1','s2','s3','s4','s5'],[2.29,4.17,6.9,9.5]),
 'poj':(['j1','j2','j3','j4','j5'],[1.42,2.65,4.75,7.37]),
 'pri':(['p1','p2','p3','p4'],[2.40,2.87,5.59]),
 'gra':(['g1','g2'],[2.27])}
os.makedirs('lines',exist_ok=True)
db=lambda v:20*np.log10(v+1e-9)
for f,(N,G) in R.items():
    x=np.frombuffer(subprocess.check_output(['ffmpeg','-loglevel','error','-i',f'raw_ja/{f}.mp3','-f','f32le','-ac','1','-ar',str(SR),'-']),np.float32)
    h=480;r=np.array([np.sqrt(np.mean(x[i*h:(i+1)*h]**2)) for i in range(len(x)//h)])
    cut=[0.0]
    for g in G:
        cut.append(g)
    cut.append(len(x)/SR)
    for n,a,b in zip(N,cut,cut[1:]):
        s=x[int(a*SR):int(b*SR)].copy()
        subprocess.run(['ffmpeg','-y','-loglevel','error','-f','f32le','-ar',str(SR),'-ac','1','-i','-',f'lines/{n}.wav'],input=s.tobytes(),check=True)
        ac=np.where(np.abs(s)>0.006)[0]
        print(n,round(a,2),round(b,2),'voice',round((ac[-1]-ac[0])/SR,2),'edge dB',round(db(np.sqrt(np.mean(s[:960]**2)))),round(db(np.sqrt(np.mean(s[-960:]**2)))),'peak',round(float(np.abs(s).max()),2))
