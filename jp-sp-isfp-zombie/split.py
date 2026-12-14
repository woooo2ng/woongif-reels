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
 'raw/nar.mp3':[('n1',0,4.16),('n2',5.04,10.50),('n3',11.21,14.37),('n4',14.88,20.41),('n5',20.99,26.92),('n6',27.51,36.81)],
 'raw/jh.mp3':[('h1',0,2.36),('h2',2.36,3.8),('h3',3.8,7.08),('h4',7.08,8.52),('h5',8.52,11.89),('h7',12.75,14.89)],
 'raw/kang.mp3':[('k1',0,5.9)],
 'raw/seul.mp3':[('m1',0,4.05)],
}
for f,L in R.items():
    x=rd(f);T=len(x)/SR;cuts=[0.0]
    for i in range(len(L)-1):
        cuts.append(quiet(x,L[i][2]-0.3,L[i+1][1]+0.3))
    cuts.append(quiet(x,L[-1][2]-0.05,min(T,L[-1][2]+0.6)) if L[-1][2]+0.1<T else T)
    for i,(n,_,_) in enumerate(L):
        save(x,cuts[i],cuts[i+1],n);print(n,round(cuts[i],3),round(cuts[i+1],3))
# 좀비 소리: 검증된 이전 편 음성 재사용
subprocess.run(['ffmpeg','-y','-loglevel','error','-i','raw/h6.mp3','-ar','48000','-ac','1','lines/h6.wav'],check=True)
# 좀비 소리: 검증된 이전 편 음성 재사용
shutil.copy('../sp-istp-zombie/lines/z1.wav','lines/z1.wav')  # 으어어어!!
shutil.copy('../sp-istp-zombie/lines/z2.wav','lines/z2.wav')  # …으어?
shutil.copy('../sp-istj-zombie/lines/z3.wav','lines/z3.wav')  # …으어.
shutil.copy('../sp-infp-zombie/lines/z2.wav','lines/z4.wav')  # …으어.

# 속삭이는 역(h)·그 외 대사: 말하는 구간 RMS를 -23dB로 맞춤(피크 -2dB 이하)
for nm in ['h1','h2','h3','h4','h5','h6','h7','n1','n2','n3','n4','n5','n6','k1','m1']:
    x=rd(f'lines/{nm}.wav') if False else None
import glob
for f in sorted(glob.glob('lines/[hnkm]*.wav')):
    x=rd(f); fr=x[:len(x)//480*480].reshape(-1,480); r=np.sqrt((fr**2).mean(1)); sp=fr[r>10**(-45/20)]
    rms=np.sqrt((sp**2).mean()); g=10**(-23/20)/rms; g=min(g,10**(-2/20)/np.abs(x).max())
    y=np.clip(x*g,-1,1)
    subprocess.run(['ffmpeg','-y','-loglevel','error','-f','f32le','-ar',str(SR),'-ac','1','-i','-',f],input=y.astype(np.float32).tobytes(),check=True)
    print(f,'gain',round(20*np.log10(g),1),'dB')
