# EN: cut each role take into lines at the quietest point in the gap between TTS word times.
# -ss/-t BEFORE -i. Checks mean volume of every clip (> -35 dB) and normalizes clips to -20 dB mean.
import subprocess, os, numpy as np
os.makedirs('lines', exist_ok=True)
SR=48000
def rd(f):
    raw=subprocess.check_output(['ffmpeg','-loglevel','error','-i',f,'-f','f32le','-ac','1','-ar',str(SR),'-'])
    return np.frombuffer(raw,np.float32).copy()
R={
 'raw/nar.mp3':[('n1',0,3.92),('n2',4.4,10.16),('n3b',10.64,15.68),('n8',16.16,19.48),('n6',19.68,25.6),('n7',26.16,34.08)],
 'raw/gen.mp3':[('g1',0,4.56),('g2',5.12,7.44),('g3',7.84,11.76),('g4b',12.32,16.44),('g5',16.72,18.48),('g11',18.96,22.96),('g8',23.52,26.32),('g9',26.88,29.52),('g10',29.72,34.0)],
 'raw/foe.mp3':[('e1',0,6.6),('e2',6.88,7.6)],
}
fr=int(0.01*SR)
def mean(f):
    v=subprocess.run(['ffmpeg','-i',f,'-af','volumedetect','-f','null','-'],capture_output=True,text=True).stderr
    return float(v.split('mean_volume:')[1].split('dB')[0])
for f,L in R.items():
    x=rd(f);n=len(x)//fr;lv=np.array([np.sqrt(np.mean(x[i*fr:(i+1)*fr]**2)) for i in range(n)])
    cuts=[0.0]
    for (a,_,e),(b,s,_) in zip(L,L[1:]):
        lo=int(max(0,e-0.05)*100);hi=int(min(n-1,s+0.05)*100)
        w=lv[lo:hi+1];k=int(np.argmin(w));cuts.append((lo+k)/100+0.005)
    cuts.append(len(x)/SR)
    for k,(nm,_,_) in enumerate(L):
        a,b=cuts[k],cuts[k+1]
        subprocess.run(['ffmpeg','-y','-loglevel','error','-ss',f'{a:.3f}','-t',f'{b-a:.3f}','-i',f,'-ar','48000','-ac','1',f'lines/{nm}_raw.wav'],check=True)
        y=rd(f'lines/{nm}_raw.wav');act=y[np.abs(y)>0.01];m=20*np.log10(np.sqrt(np.mean(act**2))+1e-9);assert m>-35,(nm,m)
        subprocess.run(['ffmpeg','-y','-loglevel','error','-i',f'lines/{nm}_raw.wav','-af',f'volume={-17-m:.2f}dB,alimiter=limit=0.95','-ar','48000','-ac','1',f'lines/{nm}.wav'],check=True)
        print(nm,round(a,2),round(b,2),'mean',m)
