# JP: cut each role take into lines at silent gaps (-ss/-t BEFORE -i). Every clip volume-checked (> -35 dB) and normalized.
# -ss/-t BEFORE -i. Every clip is volume-checked (> -35 dB mean) and normalized to -17 dB active mean.
import subprocess, os, numpy as np
os.makedirs('lines', exist_ok=True)
SR=48000
def rd(f):
    raw=subprocess.check_output(['ffmpeg','-loglevel','error','-i',f,'-f','f32le','-ac','1','-ar',str(SR),'-'])
    return np.frombuffer(raw,np.float32).copy()
R={  # JP: explicit cut points (midpoints of silencedetect gaps, checked against TTS word times)
 'raw/nar.mp3':[('n1',0,4.29),('n2',4.29,9.12),('n3',9.12,12.35),('n4',12.35,None)],
 'raw/gen.mp3':[('g1',0,1.83),('g2',1.83,5.41),('g3',5.41,13.97),('g4',13.97,19.48),('g5',19.48,22.9),('g6',22.9,24.4),('g7',24.4,26.83),('g8',26.83,None)],
 'raw/sol.mp3':[('s1',0,4.5),('s2',4.5,12.05),('c1',12.05,17.76),('c2',17.76,20.52),('s3',20.52,None)],
 'raw/foe.mp3':[('e1',0,0.83),('e2',0.83,3.55),('e3',3.55,5.03),('e4',5.03,None)],
 'raw/sev.mp3':[('f1',0,None)],
 'raw/gf.mp3':[('w1',0,None)],
}
fr=int(0.01*SR)
def norm(src,dst):
    y=rd(src);act=y[np.abs(y)>0.01];m=20*np.log10(np.sqrt(np.mean(act**2))+1e-9);assert m>-35,(src,m)
    subprocess.run(['ffmpeg','-y','-loglevel','error','-i',src,'-af',f'volume={-17-m:.2f}dB,alimiter=limit=0.95','-ar','48000','-ac','1',dst],check=True)
    return m
for f,L in R.items():
    x=rd(f)
    for nm,a,b in L:
        b=len(x)/SR if b is None else b
        subprocess.run(['ffmpeg','-y','-loglevel','error','-ss',f'{a:.3f}','-t',f'{b-a:.3f}','-i',f,'-ar','48000','-ac','1',f'lines/{nm}_raw.wav'],check=True)
        m=norm(f'lines/{nm}_raw.wav',f'lines/{nm}.wav');print(nm,round(a,2),round(b,2),'mean',round(m,1))
# shouts (language-free) reused from the Korean version, same normalization
for nm in ['gA','sA','eA','fA']:
    subprocess.run(['cp',f'../war-enfj/lines/{nm}.wav',f'lines/{nm}_raw.wav'],check=True)
    print(nm,'mean',round(norm(f'lines/{nm}_raw.wav',f'lines/{nm}.wav'),1))
