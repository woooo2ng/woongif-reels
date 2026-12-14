# 단어 타임스탬프로 대략 위치 → 문장 사이 가장 조용한 10ms 지점에서 자름
import numpy as np, subprocess, os
SR=48000
def load(f): return np.frombuffer(subprocess.check_output(['ffmpeg','-loglevel','error','-i',f,'-ac','1','-ar',str(SR),'-f','f32le','-']),np.float32).copy()
def save(x,p): subprocess.run(['ffmpeg','-y','-loglevel','error','-f','f32le','-ar',str(SR),'-ac','1','-i','-',p],input=x.astype(np.float32).tobytes(),check=True)
def quiet(x,a,b):
    a=max(0,int(a*SR));b=min(len(x),int(b*SR));w=int(0.01*SR)
    best=a;bv=9
    for i in range(a,max(a+1,b-w),w//2):
        v=np.sqrt(np.mean(x[i:i+w]**2))
        if v<bv: bv=v;best=i+w//2
    return best/SR
# 파일: [(이름, 시작, 끝)]  (단어 시각 기준)
R={'nar':[('n1',0.0,4.08),('n2',4.16,8.24),('n3',8.32,12.88),('n4',12.96,17.36),('n5',17.44,20.48),('n6',20.56,25.76)],
   'yubi':[('h1',0.0,1.36),('c1',2.24,4.24),('h3',4.28,7.52),('h4',7.6,8.48),('h5',8.56,11.44),('h6',11.52,15.28),('h7',15.36,18.32)],
   'jh':[('c2',0.0,1.68),('j1',1.76,3.12)],
   'kang':[('c3',0.0,1.84),('k1',1.92,7.12)],
   'seul':[('s1',0.0,4.8)],
   'lon':[('c4',0.0,1.76)],
   'zom':[('z3',0.0,0.76),('z4',0.96,1.72),('z5',1.92,3.6)]}
os.makedirs('lines',exist_ok=True)
for f,L in R.items():
    x=load(f'raw/{f}.mp3');T=len(x)/SR;cuts=[]
    for i,(n,s,e) in enumerate(L):
        if i==0: a=0
        else: a=cuts[-1][1]
        if i==len(L)-1: b=quiet(x,e-0.1,min(T,e+0.6)) if e+0.1<T else T
        else: b=quiet(x,e-0.3,L[i+1][1]+0.3)
        cuts.append((a,b))
    for (n,_,_),(a,b) in zip(L,cuts):
        y=x[int(a*SR):int(b*SR)];save(y,f'lines/{n}.wav')
        w=int(0.03*SR)
        for side,seg in (('앞',y[:w]),('뒤',y[-w:])):
            db=20*np.log10(np.sqrt(np.mean(seg**2))+1e-9)
            if db>-38: print('잘림 의심',f,n,side,round(db,1))
        print(f,n,round(a,2),round(b,2))
