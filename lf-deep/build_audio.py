import json,subprocess,numpy as np
SR=48000
TM=json.load(open('timing.json'));K={s['key']:s for s in TM}
T=sum(s['dur'] for s in TM);N=int(T*SR)+SR
def load(f):
    raw=subprocess.run(['ffmpeg','-v','error','-i',f,'-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout
    return np.frombuffer(raw,dtype=np.float32).copy()
voice=np.zeros(N,np.float32);fx=np.zeros(N,np.float32);amb=np.zeros(N,np.float32)
def put(buf,x,t,g=1.0):
    i=int(t*SR);j=min(N,i+len(x));buf[i:j]+=x[:j-i]*g
AT=lambda k:K[k]['start']+list(K[k]['lines'].values())[0][0]
AEND=lambda k:AT(k)+list(K[k]['lines'].values())[0][1]
ST=lambda k:K[k]['start']
for s in TM:
    for ln,(st,d) in s['lines'].items():put(voice,load(f'lines/{ln}.wav'),s['start']+st)
rng=np.random.default_rng(3)
def env(n,a,d):
    t=np.arange(n)/SR;return np.minimum(1,t/max(a,1e-4))*np.exp(-t/d)
def lp(x,c):  # 1-pole lowpass
    a=np.exp(-2*np.pi*c/SR);y=np.zeros_like(x);acc=0.0
    import scipy.signal as ss
    return ss.lfilter([1-a],[1,-a],x).astype(np.float32)
def noise(n):return rng.standard_normal(n).astype(np.float32)
def thud(dur=1.2,f=55,g=1.0):
    n=int(dur*SR);t=np.arange(n)/SR;s=np.sin(2*np.pi*f*t*(1-0.3*t))*env(n,0.003,0.25)+lp(noise(n),300)*env(n,0.002,0.12)*2
    return (s*g).astype(np.float32)
def bang():
    n=int(3*SR);t=np.arange(n)/SR;s=lp(noise(n),900)*env(n,0.001,0.35)*3+np.sin(2*np.pi*38*t)*env(n,0.002,0.8)+lp(noise(n),3000)*env(n,0.001,0.05)*1.5
    # 금속 울림
    for f in [310,467,733]:s+=0.25*np.sin(2*np.pi*f*t)*env(n,0.001,0.9)
    return s.astype(np.float32)
def ping():
    n=int(2.5*SR);t=np.arange(n)/SR;s=np.sin(2*np.pi*1250*t)*env(n,0.004,0.45);
    d=int(0.32*SR);s[d:]+=0.35*s[:-d];return (0.35*s).astype(np.float32)
def click():
    n=int(0.08*SR);return (lp(noise(n),2500)*env(n,0.0005,0.012)*2).astype(np.float32)
def bubbles(dur=2.5,g=0.5):
    n=int(dur*SR);s=np.zeros(n,np.float32)
    for _ in range(int(dur*14)):
        i=rng.integers(0,n-SR//5);f=rng.uniform(400,1100);m=int(0.06*SR);tt=np.arange(m)/SR
        s[i:i+m]+=np.sin(2*np.pi*f*(1+6*tt)*tt)*np.exp(-tt/0.02)*0.5
    fade=np.minimum(1,np.arange(n)/(0.2*SR))*np.minimum(1,(n-np.arange(n))/(0.6*SR));return (s*fade*g).astype(np.float32)
def creak(dur=1.6,g=0.4):
    n=int(dur*SR);t=np.arange(n)/SR;f=70+20*np.sin(2*np.pi*0.7*t);ph=np.cumsum(f)/SR
    s=np.sign(np.sin(2*np.pi*ph))*lp(noise(n),600)*0.3+np.sin(2*np.pi*ph*3)*0.3;w=np.sin(np.pi*t/dur)**2
    return (lp(s.astype(np.float32),900)*w*g).astype(np.float32)
def swell(dur=1.6,g=0.3):
    n=int(dur*SR);t=np.arange(n)/SR;s=sum(np.sin(2*np.pi*f*t) for f in [220,277,330,440]);w=(t/dur)**2*np.exp(-np.maximum(0,t-dur*0.8)/0.2)
    return (s*w*g*0.25).astype(np.float32)
def splash():
    n=int(1.8*SR);return (lp(noise(n),2500)*env(n,0.01,0.4)*0.9).astype(np.float32)
def projector(dur):
    n=int(dur*SR);s=np.zeros(n,np.float32);c=click()
    for i in range(0,n-len(c),int(SR/18)):s[i:i+len(c)]+=c*0.25
    return (s+lp(noise(n),180)*0.15).astype(np.float32)
# 효과음 배치
put(fx,thud(0.6,140,0.5),ST('o5')+0.9)            # 해치 닫힘
put(fx,bubbles(3,0.5),ST('o5')+1.3)
put(fx,bubbles(2.5,0.35),ST('j6')+K['j6']['dur']-2.5)
for k in ['a1','b1','c1','d1','e1','f1','g1','i1']:put(fx,ping(),ST(k)+0.15,0.8)
put(fx,click(),ST('a3')+0.5,0.8);put(fx,click(),ST('b2')+0.2,0.8)
put(fx,creak(1.8,0.35),ST('f3')+1.0);put(fx,creak(1.4,0.3),ST('b1')+2.0);put(fx,creak(1.6,0.3),ST('h4')+0.6)
e5land=AT('e5')+(AEND('e5')-AT('e5'))*0.75;put(fx,thud(1.5,45,1.2),e5land)
put(fx,bang(),AT('h5')+0.25,0.9)
put(fx,thud(1.2,50,0.8),ST('i1')+list(K['i1']['lines'].values())[0][0]+3.0)
put(fx,thud(0.8,80,0.9),AT('i3')+2.7)
put(fx,swell(1.4,0.35),ST('i5')+0.1)
put(fx,splash(),ST('j6')+K['j6']['dur']-1.0,0.6)
h0=ST('h1');h1=ST('h10')+K['h10']['dur'];put(fx,projector(h1-h0),h0,0.5)
# 앰비언트: 낮은 패드 + 물 웅웅거림, 수심에 따라 어두워짐
DEP={'o':10,'a':200,'b':1000,'c':2250,'d':3800,'e':4000,'f':6000,'g':8300,'h':9400,'i':10900,'j':5000,'e':4000}
t=np.arange(N)/SR
dk=np.zeros(N,np.float32)
for s in TM:
    i=int(s['start']*SR);j=min(N,int((s['start']+s['dur'])*SR));d=DEP.get(s['key'][0],10)
    if s['key'][0]=='j':d=np.linspace(10900 if s['key']=='j1' else 6000,0 if s['key']=='j6' else 3000,j-i)
    dk[i:j]=np.clip(np.log10(np.maximum(d,10))/4.05,0,1) if np.ndim(d) else min(1,np.log10(max(d,10))/4.05)
dk=lp(dk,0.3)
rumble=lp(lp(noise(N),90),90)*6
f0=110*(1-0.35*dk)
ph=np.cumsum(f0)/SR
pad=(np.sin(2*np.pi*ph)+0.6*np.sin(2*np.pi*ph*1.5)+0.4*np.sin(2*np.pi*ph*2.01))*(0.6+0.4*np.sin(2*np.pi*t/9))
amb=(rumble*0.8+pad*0.08*(1-0.5*dk)).astype(np.float32)
# 1960 구간은 앰비언트를 낮춤, 비닐봉지 직후 정적
def duck(a,b,g):
    i=int(a*SR);j=int(b*SR);amb[i:j]*=g
duck(ST('i12'),ST('i12')+K['i12']['dur'],0.35)
def rms(x):return np.sqrt(np.mean(x**2))+1e-9
v=voice[voice!=0];ar=rms(amb);vr=rms(v)
amb*=(vr/ar)*10**(-17/20)
fi=int(1.5*SR);amb[:fi]*=np.linspace(0,1,fi)
vp=np.abs(voice).max();fx=(vp*0.95*np.tanh(fx/(vp*0.95))).astype(np.float32)
mix=voice+amb+fx*0.9
fo=int(1.0*SR);mix[int(T*SR)-fo:int(T*SR)]*=np.linspace(1,0,fo);mix=mix[:int(T*SR)]
mix.astype(np.float32).tofile('/tmp/mix.f32')
subprocess.run(['ffmpeg','-y','-v','error','-f','f32le','-ar',str(SR),'-ac','1','-i','/tmp/mix.f32','-af','loudnorm=I=-14:TP=-1.5:LRA=11','-ac','2','-c:a','aac','-b:a','192k','mix.m4a'],check=True)
print('T',round(T,2),'voice rms dB',round(20*np.log10(vr),1),'amb',round(20*np.log10(rms(amb)),1),'fx peak',round(20*np.log10(np.abs(fx).max()+1e-9),1))
