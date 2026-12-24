# 역할별 음성 → 대사 단위: 두 대사 사이(lo~hi)에서 가장 조용한 지점에서 자름
import subprocess,numpy as np
SR=48000
R={'nar':(['n1','n2','n3','n4','n5'],[(3.6,4.1),(9.0,9.5),(12.5,13.0),(15.5,16.1)]),
 'sat':(['s1','s2','s3','s4','s5'],[(1.6,2.5),(3.6,4.4),(6.4,7.6),(9.1,10.9)]),
 'poj':(['j1','j2','j3','j4','j5'],[(1.4,2.65),(3.2,4.55),(6.8,8.0),(9.4,10.4)]),
 'pri':(['p1','p2','p3','p4'],[(1.6,3.25),(3.5,4.05),(6.2,7.25)]),
 'gra':(['g1','g2'],[(3.1,3.7)])}
import os;os.makedirs('lines',exist_ok=True)
for f,(N,G) in R.items():
    x=np.frombuffer(subprocess.check_output(['ffmpeg','-loglevel','error','-i',f'raw/{f}.mp3','-f','f32le','-ac','1','-ar',str(SR),'-']),np.float32)
    h=480;r=np.array([np.sqrt(np.mean(x[i*h:(i+1)*h]**2)) for i in range(len(x)//h)]);rs=np.convolve(r,np.ones(5)/5,'same')
    cut=[0]
    for a,b in G: i=int(a*100)+int(np.argmin(rs[int(a*100):int(b*100)]));cut.append(i/100)
    cut.append(len(x)/SR);db=lambda v:20*np.log10(v+1e-9)
    for n,a,b in zip(N,cut,cut[1:]):
        s=x[int(a*SR):int(b*SR)];s=s.copy()
        subprocess.run(['ffmpeg','-y','-loglevel','error','-f','f32le','-ar',str(SR),'-ac','1','-i','-',f'lines/{n}.wav'],input=s.tobytes(),check=True)
        ac=np.where(np.abs(s)>0.006)[0]
        print(n,round(a,2),round(b,2),'voice',round((ac[-1]-ac[0])/SR,2),'@',round(ac[0]/SR,2),'edge dB',round(db(np.sqrt(np.mean(s[:1440]**2)))),round(db(np.sqrt(np.mean(s[-1440:]**2)))),'peak',round(float(np.abs(s).max()),2))
# p1 뒤에 딸려 나온 대본에 없는 짧은 소리 제거(1.6초 이후 무음 지점)
subprocess.run(['ffmpeg','-y','-loglevel','error','-i','lines/p1.wav','-t','1.88','lines/p1_.wav'],check=True);os.replace('lines/p1_.wav','lines/p1.wav')
