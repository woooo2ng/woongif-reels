# EN: cut each role take into lines at the quietest point between TTS word times.
# -ss/-t BEFORE -i. Every clip is volume-checked (> -35 dB mean) and normalized to -17 dB active mean.
import subprocess, os, numpy as np
os.makedirs('lines', exist_ok=True)
SR=48000
def rd(f):
    raw=subprocess.check_output(['ffmpeg','-loglevel','error','-i',f,'-f','f32le','-ac','1','-ar',str(SR),'-'])
    return np.frombuffer(raw,np.float32).copy()
R={
 'raw/nar.mp3':[('n1',0,4.28),('n2',4.56,8.32),('n3',8.68,10.64),('n4',10.72,18.32)],
 'raw/gen.mp3':[('g1',0,1.88),('g2',2.16,5.32),('g3',5.60,12.40),('g4',12.96,17.72),('g5',18.00,20.40),('g6',20.88,21.76),('g7',22.00,23.20),('g8',23.44,24.32)],
 'raw/sol.mp3':[('s1',0,4.16),('s2',4.80,10.80),('c1',10.88,14.48),('c2',14.56,16.80),('s3',17.00,19.52)],
 'raw/foe.mp3':[('e1',0,0.64),('e2',1.04,2.96),('e3',3.28,4.52),('e4',4.80,6.08)],
 'raw/sev.mp3':[('f1',0,4.08)],
 'raw/gf.mp3':[('w1',0,4.48)],
}
fr=int(0.01*SR)
def norm(src,dst):
    y=rd(src);act=y[np.abs(y)>0.01];m=20*np.log10(np.sqrt(np.mean(act**2))+1e-9);assert m>-35,(src,m)
    subprocess.run(['ffmpeg','-y','-loglevel','error','-i',src,'-af',f'volume={-17-m:.2f}dB,alimiter=limit=0.95','-ar','48000','-ac','1',dst],check=True)
    return m
for f,L in R.items():
    x=rd(f);n=len(x)//fr;lv=np.array([20*np.log10(np.sqrt(np.mean(x[i*fr:(i+1)*fr]**2))+1e-9) for i in range(n)])
    # silent runs (< -45 dB, >= 0.08 s) = true gaps in the audio; TTS word times can drift by ~0.2 s
    gaps=[];i=0
    while i<n:
        if lv[i]<-45:
            j=i
            while j<n and lv[j]<-45:j+=1
            if j-i>=8: gaps.append((i/100,j/100))
            i=j
        else:i+=1
    cuts=[0.0]
    for (a,_,e),(b,s_,_) in zip(L,L[1:]):
        cand=[g for g in gaps if g[1]>e-0.5 and g[0]<s_+0.5]
        assert cand,(f,e,s_)
        g=max(cand,key=lambda g:g[1]-g[0]);cuts.append(round((g[0]+g[1])/2,3));print('  cut',f,round(e,2),round(s_,2),'-> gap',g)
    cuts.append(len(x)/SR)
    for k,(nm,_,_) in enumerate(L):
        a,b=cuts[k],cuts[k+1]
        subprocess.run(['ffmpeg','-y','-loglevel','error','-ss',f'{a:.3f}','-t',f'{b-a:.3f}','-i',f,'-ar','48000','-ac','1',f'lines/{nm}_raw.wav'],check=True)
        m=norm(f'lines/{nm}_raw.wav',f'lines/{nm}.wav');print(nm,round(a,2),round(b,2),'mean',round(m,1))
# shouts (language-free) reused from the Korean version, same normalization
for nm in ['gA','sA','eA','fA']:
    subprocess.run(['cp',f'../war-enfj/lines/{nm}.wav',f'lines/{nm}_raw.wav'],check=True)
    print(nm,'mean',round(norm(f'lines/{nm}_raw.wav',f'lines/{nm}.wav'),1))
