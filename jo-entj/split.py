# 역할별 음성 → 대사 단위: 두 대사 사이(lo~hi)에서 가장 조용한 지점에서 자름
import subprocess,numpy as np,os
SR=48000
R={'nar':(['n1','n2','n3','n4'],[(3.45,4.0),(7.5,8.1),(10.6,11.15)]),
 'kin':(['k1','k2','k3','k4','k5','k6','k7','k8'],[(2.7,3.2),(6.2,6.8),(7.6,8.35),(8.75,9.3),(10.7,11.25),(12.6,13.2),(15.35,15.9)]),
 'pri':(['p1','p2','p3','p4','p4b','p5','p6','p7'],[(1.95,2.5),(4.2,4.8),(5.45,5.95),(8.1,8.5),(10.85,11.4),(13.1,13.6),(16.4,17.0)]),
 'sol':(['s1','s2','s3','s4','s5'],[(2.1,2.7),(3.1,3.6),(4.7,5.35),(7.95,8.5)]),
 'clk':(['c1','c2'],[(1.4,1.95)]),'sin':(['d1'],[])}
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
