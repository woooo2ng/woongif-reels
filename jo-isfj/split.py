# 역할별 음성 → 대사 단위: 두 대사 사이(lo~hi)에서 가장 조용한 지점에서 자름
import subprocess,numpy as np,os
SR=48000
R={'nar':(['n1','n2','n3','n4'],[(4.2,4.5),(8.5,8.8),(11.8,12.15)]),
 'dod':(['d1','d2','d3','d4','d5','d6','d7','dz'],[(2.2,3.0),(5.2,5.8),(6.6,6.85),(8.8,9.25),(10.6,11.45),(13.9,14.5),(16.7,17.2)]),
 'jib':(['h1','h2','h3','h4','h5','h6','hz'],[(2.4,3.3),(4.9,5.7),(8.45,9.05),(10.95,11.2),(12.35,12.85),(15.1,15.7)]),
 'dae':(['c1','c2','c3'],[(2.0,2.4),(4.25,5.1)]),
 'mb1':(['m1','mz1'],[(1.75,2.1)]),'mb2':(['m2','mz2'],[(2.15,2.5)])}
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

