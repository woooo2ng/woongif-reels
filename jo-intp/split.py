# 역할별 음성 → 대사 단위: 두 대사 사이(lo~hi)에서 가장 조용한 지점에서 자름
import subprocess,numpy as np,os
SR=48000
R={'nar1':(['n1'],[]),'nar':(['n0','n2'],[(3.1,3.7)]),
 'sat':(['s1','s2','s3','s4','so','s5','s6','s7','s8','sA','sB'],[(1.9,2.45),(3.1,3.5),(4.0,4.5),(6.65,7.15),(7.65,8.02),(10.27,10.55),(11.05,11.32),(12.1,12.48),(13.87,14.3),(17.1,17.4)]),
 'poj':(['j1','j2','jo','j3','jA','jB'],[(1.8,2.25),(3.7,4.25),(4.75,5.5),(8.52,8.87),(11.66,11.93)]),
 'pri':(['p1','p2','po','p3','p4','p5','p6','pA','pB'],[(2.1,2.55),(3.55,3.95),(4.75,5.15),(5.75,6.17),(7.12,7.58),(8.3,8.75),(10.87,11.22),(13.95,14.14)]),
 'kin':(['k1','k2','k3','k4'],[(2.28,2.52),(3.72,3.95),(6.4,7.2)]),
 'iba':(['b1','b2'],[(2.25,2.9)])}
os.makedirs('lines',exist_ok=True)
db=lambda v:20*np.log10(v+1e-9)
for f,(N,G) in R.items():
    x=np.frombuffer(subprocess.check_output(['ffmpeg','-loglevel','error','-i',f'raw/{f}.mp3','-f','f32le','-ac','1','-ar',str(SR),'-']),np.float32)
    h=480;r=np.array([np.sqrt(np.mean(x[i*h:(i+1)*h]**2)) for i in range(len(x)//h)]);rs=np.convolve(r,np.ones(5)/5,'same')
    cut=[0]
    for a,b in G: i=int(a*100)+int(np.argmin(rs[int(a*100):int(b*100)]));cut.append(i/100)
    cut.append(len(x)/SR)
    for n,a,b in zip(N,cut,cut[1:]):
        s=x[int(a*SR):int(b*SR)].copy()
        subprocess.run(['ffmpeg','-y','-loglevel','error','-f','f32le','-ar',str(SR),'-ac','1','-i','-',f'lines/{n}.wav'],input=s.tobytes(),check=True)
        ac=np.where(np.abs(s)>0.006)[0]
        q=np.array([np.sqrt(np.mean(s[i*2400:(i+1)*2400]**2)) for i in range(len(s)//2400)])
        print(n,round(a,2),round(b,2),'voice',round((ac[-1]-ac[0])/SR,2),'@',round(ac[0]/SR,2),'edge',round(db(np.sqrt(np.mean(s[:1440]**2)))),round(db(np.sqrt(np.mean(s[-1440:]**2)))),'|',''.join(' .:-=+*#%@'[min(9,int(v/q.max()*9.99))] for v in q))

import runpy;runpy.run_path('n1fix.py')
