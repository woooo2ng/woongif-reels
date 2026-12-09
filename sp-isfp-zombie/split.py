# 역할별 음성을 대사 단위로 자름: 단어 시각은 대략 위치, 실제 경계는 두 문장 사이 가장 조용한 10ms 지점
import numpy as np, subprocess, os, shutil
SR=48000
os.makedirs('lines',exist_ok=True)
def rd(f):
    raw=subprocess.check_output(['ffmpeg','-loglevel','error','-i',f,'-f','f32le','-ac','1','-ar',str(SR),'-'])
    return np.frombuffer(raw,np.float32).copy()
def quiet(x,a,b):
    a=max(0,int(a*SR));b=min(len(x),int(b*SR));w=int(0.01*SR)
    best=a;bv=9
    for i in range(a,b-w,w//2):
        v=np.sqrt(np.mean(x[i:i+w]**2))
        if v<bv:bv=v;best=i+w//2
    return best/SR
def save(x,a,b,name):
    y=x[int(a*SR):int(b*SR)]
    subprocess.run(['ffmpeg','-y','-loglevel','error','-f','f32le','-ar',str(SR),'-ac','1','-i','-',f'lines/{name}.wav'],input=y.astype(np.float32).tobytes(),check=True)
# (이름, 대략 시작, 대략 끝) — TTS 단어 시각
R={
 'raw/nar.mp3':[('n1',0,4.16),('n2',4.24,8.8),('n3',8.88,14.56),('n4',14.64,19.36),('n5',19.44,25.2),('n6',25.32,32.08)],
 'raw/jh.mp3':[('h1',0,1.76),('h2',1.84,2.96),('h3',3.08,5.52),('h4',5.6,6.64),('h5',6.68,8.48),('h6',8.56,9.6),('s1',9.68,10.4)],
 'raw/kang.mp3':[('k1',0,4.4)],
 'raw/seul.mp3':[('m1',0,4.24),('s2',4.4,5.28)],
 'raw/yh.mp3':[('s3',0,1.04)],
}
for f,L in R.items():
    x=rd(f);T=len(x)/SR;cuts=[0.0]
    for i in range(len(L)-1):
        cuts.append(quiet(x,L[i][2]-0.3,L[i+1][1]+0.3))
    cuts.append(quiet(x,L[-1][2]-0.05,min(T,L[-1][2]+0.6)) if L[-1][2]+0.1<T else T)
    for i,(n,_,_) in enumerate(L):
        save(x,cuts[i],cuts[i+1],n);print(n,round(cuts[i],3),round(cuts[i+1],3))
# 좀비 소리: 검증된 이전 편 음성 재사용
subprocess.run(['ffmpeg','-y','-loglevel','error','-i','raw/jh2.mp3','-ar','48000','-ac','1','lines/h7.wav'],check=True)  # …내일 학교 가기 싫은데. (추가)
shutil.copy('../sp-istp-zombie/lines/z1.wav','lines/z1.wav')  # 으어어어!!
shutil.copy('../sp-istp-zombie/lines/z2.wav','lines/z2.wav')  # …으어?
shutil.copy('../sp-istj-zombie/lines/z3.wav','lines/z3.wav')  # …으어.
shutil.copy('../sp-infp-zombie/lines/z2.wav','lines/z4.wav')  # …으어.
