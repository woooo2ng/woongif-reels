# 역할별 음성 → 대사 단위: 두 대사 사이(lo~hi)에서 가장 조용한 지점에서 자름
import subprocess,numpy as np,os
SR=48000
R={'nar':(['n1','n2','n3','n4'],[(3.7,4.2),(7.1,7.6),(10.2,10.75)]),
 'kin':(['k1','k2','k3old','k4','k5','k6','k7','k8','k9','k10','k11','k12','k13','k14'],[(1.05,1.6),(2.1,2.65),(3.4,3.95),(6.2,6.95),(7.4,8.05),(8.5,8.95),(10.3,10.85),(11.95,12.55),(13.2,13.9),(15.6,16.15),(16.8,17.28),(17.9,18.3),(19.8,20.25)]),
 'jek':(['b1','e1','e2','e3','e4'],[(2.0,2.42),(4.1,4.9),(6.0,6.5),(7.2,7.78)]),
 'bon':(['w1','w1b'],[(1.6,2.2)]),'kin2':(['k3'],[]),'yep':(['w2'],[]),'jan':(['j1'],[])}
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

