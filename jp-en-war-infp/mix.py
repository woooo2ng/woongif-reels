# 일본어 대사 클립(voice.json) + 잔잔한 패드 BGM + 상황 효과음 → 영상과 합치기
import subprocess, json, numpy as np, wave
V=json.load(open('voice.json'));SR=48000;T=49.033;N=int(T*SR)
f=lambda m:440*2**((m-69)/12);t=np.arange(N)/SR
bgm=np.zeros(N)
CH=[[53,57,60,64],[52,55,59,62],[50,53,57,60],[48,52,55,59]]
bar=2.4
for bi in range(int(T/bar)+1):
    s0=int(bi*bar*SR);s1=min(N,int((bi+1)*bar*SR)+SR//4)
    if s0>=N:break
    tt=np.arange(s1-s0)/SR;ch=CH[bi%4]
    pad=sum(np.sin(2*np.pi*f(m)*tt)+0.3*np.sin(2*np.pi*f(m)*2*tt) for m in ch)/len(ch)
    pad*=np.minimum(1,tt/0.4)*np.minimum(1,(s1-s0)/SR-tt+0.05)
    bgm[s0:s1]+=0.10*pad
    for k,m in enumerate([ch[0]+12,ch[2]+12,ch[1]+12,ch[3]+12]):
        p0=s0+int(k*bar/4*SR);L=int(0.6*SR)
        if p0+L>N:continue
        pt=np.arange(L)/SR;bgm[p0:p0+L]+=0.06*np.sin(2*np.pi*f(m)*pt)*np.exp(-pt/0.18)
bgm*=np.minimum(1,t/1.0)*np.minimum(1,(T-t)/1.2)
sfx=np.zeros(N);rng=np.random.default_rng(5)
def add(at,sig,g=1.0):
    s=int(at*SR);e=min(N,s+len(sig));sfx[s:e]+=g*sig[:e-s]
def pop_(fr=900):
    L=int(0.09*SR);pt=np.arange(L)/SR;return np.sin(2*np.pi*(fr+700*np.exp(-pt/0.02))*pt)*np.exp(-pt/0.03)
def rustle(d=0.5):
    L=int(d*SR);nz=rng.standard_normal(L);nz=nz-np.convolve(nz,np.ones(8)/8,'same')
    return nz*np.sin(np.pi*np.arange(L)/L)**2*(0.6+0.4*np.sin(2*np.pi*9*np.arange(L)/SR))
def chime(fr=1320):
    L=int(0.6*SR);pt=np.arange(L)/SR;return (np.sin(2*np.pi*fr*pt)+0.5*np.sin(2*np.pi*fr*1.5*pt))*np.exp(-pt/0.18)
def drum():
    L=int(0.3*SR);pt=np.arange(L)/SR;return np.sin(2*np.pi*(60+80*np.exp(-pt/0.03))*pt)*np.exp(-pt/0.1)
# 타이틀: 작은 북 두 번
for k,a in enumerate([0.2,0.55,2.35]): add(a,drum(),0.35)
# 말풍선 팝
for a in [4.6,8.6,12.4,17.35,19.5,22.35,28.1,31.75,36.85,37.1]: add(a,pop_(),0.18)
# 편지 쓰기 / 도착 / 답장 고민
add(24.7,rustle(1.6),0.10);add(32.25,rustle(0.6),0.12);add(33.9,rustle(0.5),0.10)
for a in [38.2,40.6,42.9]: add(a,rustle(0.4),0.08)
# 엔딩 하트
add(44.9,chime(1046),0.12);add(46.5,chime(1318),0.10)
def wav(name,x):
    x=np.clip(x,-1,1);w=wave.open(name,'wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(SR);w.writeframes((x*32767).astype(np.int16).tobytes());w.close()
wav('bed.wav',0.45*bgm+sfx)
inp=[];fl=[]
for i,c in enumerate(V):
    inp+=['-i',f'audio/v{i:02d}.wav'];d=int(c['at']*1000)
    fl.append(f'[{i}:a]adelay={d},aresample=48000[a{i}]')
inp+=['-i','bed.wav'];bi=len(V)
fl.append(''.join(f'[a{i}]' for i in range(len(V)))+f'amix=inputs={len(V)}:normalize=0,apad,atrim=0:{T}[vo]')
fl.append(f'[{bi}:a]aresample=48000,volume=0.62[bd]')
fl.append(f'[vo][bd]amix=inputs=2:normalize=0,loudnorm=I=-14:TP=-1.5:LRA=11,afade=t=out:st={T-0.5:.3f}:d=0.5[out]')
subprocess.run(['ffmpeg','-y','-loglevel','error',*inp,'-filter_complex',';'.join(fl),'-map','[out]','-ac','2','-c:a','aac','-b:a','192k','-ar','48000','voice.m4a'],check=True)
subprocess.run(['ffmpeg','-y','-loglevel','error','-i','video_jp.mp4','-i','voice.m4a','-map','0:v','-map','1:a','-c:v','copy','-c:a','copy','-shortest','-movflags','+faststart','woongif_JP_003_INFP_war.mp4'],check=True)
# 목소리/BGM 비교용
for nm,flt in [('voice_only',f'[vo]anull[out]'),('bed_only','[bd]anull[out]')]:
    pass
print('ok')
