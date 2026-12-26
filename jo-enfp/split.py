# 역할별 음성 → 대사 단위: 두 대사 사이(lo~hi)에서 가장 조용한 지점에서 자름
import subprocess,numpy as np,os
SR=48000
R={'nar':(['n1','n2','n3','n4','n5','n6'],[(3.1,3.9),(6.2,6.8),(9.7,10.35),(12.6,13.35),(17.8,18.4)]),
 'kin':(['k1','k2','k3','k4','k5','k6','k7','k8','k9'],[(1.5,1.97),(4.35,4.85),(5.5,6.05),(6.7,7.5),(9.2,9.9),(10.8,11.4),(12.5,13.0),(15.25,15.8)]),
 'jag':(['a1','a2','a3','a4','a5','a6','a7'],[(2.35,2.95),(3.2,3.9),(5.6,6.2),(8.0,8.5),(9.7,10.1),(11.35,11.8)]),
 'dae':(['d1','d2','d3','d4'],[(2.55,3.4),(4.1,5.15),(6.25,6.85)])}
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
# 자객 두 줄 교체(지웅 2026-12-26: '죽이러' → '암살')
for n,a,b in [('a3',0,2.6),('a6',2.6,4.32)]:
    subprocess.run(['ffmpeg','-y','-loglevel','error','-i','raw/jag2.mp3','-ss',str(a),'-to',str(b),'-ar',str(SR),'-ac','1',f'lines/{n}.wav'],check=True)
