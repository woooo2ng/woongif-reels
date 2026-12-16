# 역할별 음성을 대사 단위로 자름: 정렬 단어 경계 근처에서 가장 조용한 지점으로 맞춤 (war-enfj/split.py 방식)
import subprocess, os, numpy as np
os.makedirs('lines', exist_ok=True)
SR=48000
def rd(f):
    raw=subprocess.check_output(['ffmpeg','-loglevel','error','-i',f,'-f','f32le','-ac','1','-ar',str(SR),'-'])
    return np.frombuffer(raw,np.float32).copy()
# 'x_' 줄은 다시 뽑아서 안 쓰는 줄(MBTI 첫소리 검사 탈락)
R={
 'raw/nar.mp3':[('x_n1',0,4.16),('x_n2',4.24,9.36),('n3',9.52,12.64),('n4',12.88,18.0),('x_n5',18.16,22.4),('n6',22.48,24.72),('n7a',24.88,27.84),('x_n7b',27.92,32.56),('n7c',32.64,34.56)],
 'raw/gen.mp3':[('g1',0,4.16),('g2',4.64,5.08),('g4',5.76,7.6),('g5',7.84,9.72),('g6',10.08,11.12)],
 'raw/sol.mp3':[('s1',0.08,1.52),('s2',1.84,6.32)],
 'raw/kang.mp3':[('x_tag',0,1.24),('e1',1.36,2.92),('e2',3.253,12.0),('e3',12.32,16.04),('e4',16.507,20.56),('e5',21.2,24.16)],
}
WHOLE={'n2':'raw/n2.mp3','n5':'raw/n5.mp3','n7b':'raw/n7b.mp3'}
fr=int(0.01*SR)
db=lambda z:20*np.log10(np.sqrt(np.mean(z**2))+1e-9)
for f,L in R.items():
    x=rd(f);n=len(x)//fr;lv=np.array([np.sqrt(np.mean(x[i*fr:(i+1)*fr]**2)) for i in range(n)])
    cuts=[0.0]
    for (a,_,e),(b,s,_) in zip(L,L[1:]):
        lo=int(max(0,(e-0.3))*100);hi=int(min(n-1,(s+0.3)*100))
        w=lv[lo:hi+1];m=w.min();idx=np.where(w<=m*1.5+1e-5)[0]
        best=(0,idx[0],idx[0]);st=idx[0];pv=idx[0]
        for i in list(idx[1:])+[None]:
            if i is not None and i==pv+1: pv=i;continue
            if pv-st>best[0]: best=(pv-st,st,pv)
            if i is not None: st=pv=i
        c=(lo+(best[1]+best[2])/2)/100;cuts.append(c)
    cuts.append(len(x)/SR)
    for k,(nm,_,_) in enumerate(L):
        if nm.startswith('x_'): continue
        a,b=cuts[k],cuts[k+1]
        subprocess.run(['ffmpeg','-y','-loglevel','error','-ss',f'{a:.3f}','-t',f'{b-a:.3f}','-i',f,'-ar','48000','-ac','1',f'lines/{nm}.wav'],check=True)
        y=rd(f'lines/{nm}.wav');h=int(0.03*SR)
        print(nm,round(a,2),round(b,2),'head',round(db(y[:h]),1),'tail',round(db(y[-h:]),1))
for nm,f in WHOLE.items():
    subprocess.run(['ffmpeg','-y','-loglevel','error','-i',f,'-ar','48000','-ac','1',f'lines/{nm}.wav'],check=True);print(nm,'whole')
# n1: 문장 첫 '아이엔티제이'가 3번 뽑아도 첫소리 검사 탈락(+3 이하) → 통과한 n7b(+20)의 '아이엔티제이'를 n1d의 '나라와…' 앞에 붙임
a=rd('raw/n7b.mp3');b=rd('raw/n1d.mp3')
ca=int(0.675*SR);cb=int(0.535*SR);f=int(0.015*SR)
A=a[:ca+f].copy();B=b[cb:].copy()
A*=np.sqrt(np.mean(b[cb:cb+SR]**2))/np.sqrt(np.mean(a[int(0.42*SR):ca]**2))
y=np.concatenate([A[:-f],A[-f:]*np.linspace(1,0,f)+B[:f]*np.linspace(0,1,f),B[f:]]).astype(np.float32)
subprocess.run(['ffmpeg','-y','-loglevel','error','-f','f32le','-ar',str(SR),'-ac','1','-i','-','lines/n1.wav'],input=y.tobytes(),check=True);print('n1 spliced')
