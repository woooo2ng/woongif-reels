import subprocess, json, numpy as np, wave
J=json.load(open('voice.json'));V=J['VOICE'];CAPT={int(k):v for k,v in J['CAPT'].items()}
LEAD=0.25;SR=48000
n=[round((v+0.7+(1.5 if i==len(V)-1 else 0))*30) for i,v in enumerate(V)]
starts=[];acc=0
for k in n: starts.append(acc/30); acc+=k
T=acc/30;N=int(T*SR)
cs=lambda si,i: LEAD+CAPT[si][i]
VEN=[2.508,5.642,4.519,3.239,2.508,2.586,6.034,4.911,5.329,6.426,4.911]
VOICE_EN_SCALE=lambda si: V[si]/VEN[si]

def env(t,a,d):return np.minimum(1,t/a)*np.exp(-t/d)
# ---- BGM: soft pad + plucks (lofi-ish, quiet) ----
bgm=np.zeros(N);t=np.arange(N)/SR
CH=[[53,57,60,64],[52,55,59,62],[50,53,57,60],[48,52,55,59]]  # Fmaj7 Em7 Dm7 Cmaj7
f=lambda m:440*2**((m-69)/12)
bar=2.4
for bi in range(int(T/bar)+1):
    s0=int(bi*bar*SR);s1=min(N,int((bi+1)*bar*SR)+SR//4)
    if s0>=N:break
    tt=np.arange(s1-s0)/SR;ch=CH[bi%4]
    pad=sum(np.sin(2*np.pi*f(m)*tt)+0.3*np.sin(2*np.pi*f(m)*2*tt) for m in ch)/len(ch)
    pad*=np.minimum(1,tt/0.4)*np.minimum(1,(s1-s0)/SR-tt+0.05)/1
    bgm[s0:s1]+=0.10*pad
    for k,m in enumerate([ch[0]+12,ch[2]+12,ch[1]+12,ch[3]+12]):
        p0=s0+int(k*bar/4*SR);L=int(0.6*SR)
        if p0+L>N:continue
        pt=np.arange(L)/SR
        bgm[p0:p0+L]+=0.07*np.sin(2*np.pi*f(m)*pt)*np.exp(-pt/0.18)
    # soft kick on beats 1,3
    for k in [0,2]:
        p0=s0+int(k*bar/4*SR);L=int(0.25*SR)
        if p0+L>N:continue
        pt=np.arange(L)/SR
        bgm[p0:p0+L]+=0.10*np.sin(2*np.pi*(55+60*np.exp(-pt/0.03))*pt)*np.exp(-pt/0.08)
bgm*=np.minimum(1,t/1.0)*np.minimum(1,(T-t)/1.2)
# ---- SFX ----
sfx=np.zeros(N);rng=np.random.default_rng(3)
def add(at,sig,g=1.0):
    s=int(at*SR)
    if s<0 or s>=N:return
    e=min(N,s+len(sig));sfx[s:e]+=g*sig[:e-s]
def pop_(freq=900):
    L=int(0.09*SR);pt=np.arange(L)/SR
    return np.sin(2*np.pi*(freq+700*np.exp(-pt/0.02))*pt)*np.exp(-pt/0.03)
def shutter():
    L=int(0.18*SR);pt=np.arange(L)/SR;nz=rng.standard_normal(L)
    a=nz*np.exp(-pt/0.012);b=np.zeros(L);o=int(0.07*SR);b[o:]=nz[:L-o]*np.exp(-pt[:L-o]/0.02)
    return 0.6*a+0.5*b
def chime(freq=1320):
    L=int(0.5*SR);pt=np.arange(L)/SR
    return (np.sin(2*np.pi*freq*pt)+0.5*np.sin(2*np.pi*freq*1.5*pt))*np.exp(-pt/0.15)
def bonk():
    L=int(0.2*SR);pt=np.arange(L)/SR
    return np.sin(2*np.pi*(180+200*np.exp(-pt/0.02))*pt)*np.exp(-pt/0.06)
# S1 りょ replies pop in
for k in range(6):add(starts[1]+0.25+(VOICE_EN_SCALE(1))*2.3+k*0.12,pop_(950+k*60),0.2)
# S5 sizzle
L=int(min(V[5]+0.5,3)*SR);nz=rng.standard_normal(L);add(starts[5]+0.2,np.convolve(nz,np.ones(6)/6,'same')*0.5*np.minimum(1,np.arange(L)/SR/0.2),0.18)
# S7 popcorn crunches
for k in range(8):add(starts[7]+cs(7,1)+k*0.33,shutter(),0.08)
# S9 knock at door (soup)
for k in range(2):add(starts[9]+cs(9,2)+k*0.18,bonk(),0.3)
# end chime
add(starts[10]+0.1,chime(1046),0.15)
mix=0.45*bgm+sfx
def wav(name,x):
    x=np.clip(x,-1,1);w=wave.open(name,'wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(SR);w.writeframes((x*32767).astype(np.int16).tobytes());w.close()
wav('bed.wav',mix)
# ---- voice ----
inputs=[];filt=[]
for i in range(len(V)):
    inputs+=['-i',f'audio/v{i+1}.mp3'];d=int((starts[i]+LEAD)*1000)
    filt.append(f'[{i}:a]adelay={d}|{d},aresample=48000[a{i}]')
inputs+=['-i','bed.wav'];bi=len(V)
filt.append(''.join(f'[a{i}]' for i in range(len(V)))+f'amix=inputs={len(V)}:normalize=0,apad,atrim=0:{T:.3f}[vo]')
filt.append(f'[{bi}:a]aresample=48000,volume=0.55[bd]')
filt.append(f'[vo][bd]amix=inputs=2:normalize=0,loudnorm=I=-14:TP=-1.5:LRA=11,afade=t=out:st={T-0.5:.3f}:d=0.5[out]')
subprocess.run(['ffmpeg','-y','-loglevel','error',*inputs,'-filter_complex',';'.join(filt),'-map','[out]','-ac','2','-c:a','aac','-b:a','192k','-ar','48000','voice.m4a'],check=True)
open('list.txt','w').write(''.join(f"file 'out/scene_{i}.mp4'\n" for i in range(len(V))))
subprocess.run(['ffmpeg','-y','-loglevel','error','-f','concat','-safe','0','-i','list.txt','-c','copy','video.mp4'],check=True)
subprocess.run(['ffmpeg','-y','-loglevel','error','-i','video.mp4','-i','voice.m4a','-map','0:v','-map','1:a','-c:v','copy','-c:a','copy','-shortest','-movflags','+faststart','woongif_JP_002_ISTP.mp4'],check=True)
print('T',T)
