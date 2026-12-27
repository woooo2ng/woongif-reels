# EN: cut each role take into lines at the quietest point in the gap between TTS word times.
# -ss/-t BEFORE -i. Every clip mean volume must be > -35 dB.
import subprocess, os, numpy as np
os.makedirs('lines', exist_ok=True)
SR=48000
def rd(f):
    raw=subprocess.check_output(['ffmpeg','-loglevel','error','-i',f,'-f','f32le','-ac','1','-ar',str(SR),'-'])
    return np.frombuffer(raw,np.float32).copy()
R={
 'raw/nar2.mp3':[('n1',0,3.92),('n4',4.24,9.04)],
 'raw/nar.mp3':[('old1',0,3.6),('n2',4.16,7.12),('n3',7.28,12.24),('old4',12.36,17.12),('n5',17.28,20.32),('n6',20.52,22.64)],
 'raw/king.mp3':[('k1',0,4.08),('k2',4.4,6.24),('k3',6.72,7.56),('k4',7.84,9.2),('k5',9.6,10.48),('k6',10.72,12.48),('k7',12.96,13.76),('k8',14.16,15.44),('k9',16.0,18.96),('kc',19.44,21.6)],
 'raw/reb.mp3':[('r1',0,3.84),('r2',4.48,5.2),('r3',5.68,6.8),('rc',7.44,9.52)],
 'raw/ser.mp3':[('s1',0,2.56),('s2',2.88,4.04),('s3',4.32,6.52),('s4',6.8,8.56),('s5',8.6,10.08),('sc',10.32,12.4)],
}
fr=int(0.01*SR)
for f,L in R.items():
    x=rd(f);n=len(x)//fr;lv=np.array([np.sqrt(np.mean(x[i*fr:(i+1)*fr]**2)) for i in range(n)])
    cuts=[0.0]
    for (a,_,e),(b,s,_) in zip(L,L[1:]):
        lo=int(max(0,e-0.05)*100);hi=int(min(n-1,max(s+0.05,e))*100)
        w=lv[lo:hi+1];k=int(np.argmin(w));cuts.append((lo+k)/100+0.005)
    cuts.append(len(x)/SR)
    for k,(nm,_,_) in enumerate(L):
        a,b=cuts[k],cuts[k+1]
        subprocess.run(['ffmpeg','-y','-loglevel','error','-ss',f'{a:.3f}','-t',f'{b-a:.3f}','-i',f,'-ar','48000','-ac','1',f'lines/{nm}_raw.wav'],check=True)
        y=rd(f'lines/{nm}_raw.wav');act=y[np.abs(y)>0.01];m=20*np.log10(np.sqrt(np.mean(act**2))+1e-9);assert m>-35,(nm,m)
        subprocess.run(['ffmpeg','-y','-loglevel','error','-i',f'lines/{nm}_raw.wav','-af',f'volume={-17-m:.2f}dB,alimiter=limit=0.95','-ar','48000','-ac','1',f'lines/{nm}.wav'],check=True)
        v=subprocess.run(['ffmpeg','-i',f'lines/{nm}.wav','-af','volumedetect','-f','null','-'],capture_output=True,text=True).stderr
        print(nm,round(a,2),round(b,2),'mean',round(m,1),'->',v.split('mean_volume:')[1].split('dB')[0].strip())
