# 크리스마스 매칭 홍보 14편(단톡방 알림 폭탄): 내레이션 + 동작 효과음 + 징글벨(1857, 저작권 만료) 오르골 BGM → voice.m4a
import numpy as np, subprocess, json
from fx_base import SR, env, tone, bp, click, swoosh, ping, sparkle, steps, thud, rs
T=json.load(open('timing.json'));V,D,LEAD=T['V'],T['D'],T['LEAD'];MK={int(k):v for k,v in T['MK'].items()}
st=np.concatenate([[0],np.cumsum(D)[:-1]]);TOT=float(sum(D))
out=np.zeros(int((TOT+0.5)*SR));voice=np.zeros_like(out);bgm=np.zeros_like(out)
def put(x,t,buf=out):
    i=int(t*SR);n=min(len(x),len(buf)-i)
    if n>0: buf[i:i+n]+=x[:n]
def load(p): return np.frombuffer(subprocess.check_output(['ffmpeg','-loglevel','error','-i',p,'-f','f32le','-ac','1','-ar',str(SR),'-']),np.float32).copy()
for k in range(len(V)): put(load('raw/v%d.wav'%k),st[k]+LEAD,voice)
def pop_(vol=0.2): n=int(0.12*SR);t=np.arange(n)/SR;return np.sin(2*np.pi*(500+900*t/0.12)*t)*env(n,0.002,0.04)*vol
def notif(vol=0.12): return tone(1568,0.18,0.06,vol)+np.pad(tone(2093,0.18,0.06,vol),(int(0.08*SR),0))[:int(0.18*SR)]
def tick(vol=0.12): n=int(0.03*SR);return bp(rs.standard_normal(n),2000,6000)*env(n,0.0005,0.004)*vol*3
def stamp(vol=0.35): n=int(0.12*SR);return bp(rs.standard_normal(n),100,1500)*env(n,0.001,0.03)*vol*3+thud(vol*0.8)[:n]
def cheer(d=1.6,vol=0.05):
    n=int(d*SR);x=bp(rs.standard_normal(n),400,3000);t=np.arange(n)/SR
    am=1+0.5*np.sin(2*np.pi*7*t+rs.random()*6);e=np.minimum(1,t/0.12)*np.exp(-np.maximum(0,t-0.3)*2.2);return x*am*e*vol*3
def bell(f,d,vol):
    n=int(d*SR);t=np.arange(n)/SR
    x=np.sin(2*np.pi*f*t)+0.5*np.sin(2*np.pi*f*2.76*t)*np.exp(-t*6)+0.25*np.sin(2*np.pi*f*5.4*t)*np.exp(-t*10)
    return x*env(n,0.002,d*0.35)*vol
F={'C':523.3,'D':587.3,'E':659.3,'F':698.5,'G':784.0,'c':261.6,'f':349.2,'g':392.0}
JB=[('E',1),('E',1),('E',2),('E',1),('E',1),('E',2),('E',1),('G',1),('C',1.5),('D',.5),('E',4),('F',1),('F',1),('F',1.5),('F',.5),('F',1),('E',1),('E',1),('E',.5),('E',.5),('E',1),('D',1),('D',1),('E',1),('D',2),('G',2)]
def jingle(d,vol,bpm=126):
    n=int(d*SR);x=np.zeros(n);e8=30/bpm;t=0.0;k=0;bar=0
    while t<d:
        nt,l=JB[k%len(JB)];i=int(t*SR);m=bell(F[nt],1.0,vol);x[i:i+len(m)]+=m[:max(0,n-i)];t+=l*e8;k+=1
    t=0.0;ch=['c','c','f','g']
    while t<d:
        i=int(t*SR);m=bell(F[ch[bar%4]]/2,1.6,vol*0.55);x[i:i+len(m)]+=m[:max(0,n-i)];t+=8*e8;bar+=1
    f=int(0.3*SR);x[:f]*=np.linspace(0,1,f);x[-f:]*=np.linspace(1,0,f);return x
def buzz(vol=0.1): n=int(0.16*SR);t=np.arange(n)/SR;return np.sign(np.sin(2*np.pi*150*t))*env(n,0.005,0.05)*vol*0.5
def msgpop(vol=0.16): n=int(0.07*SR);t=np.arange(n)/SR;return np.sin(2*np.pi*(1300-500*t/0.07)*t)*env(n,0.001,0.025)*vol
def tap(t): put(tick(0.14),t);put(pop_(0.13),t+0.03)
# --- 0: 알림 폭탄 (알림음+진동 연타) → 3,000명 쾅
s=st[0];TN=[i*0.3+(0.1 if i>3 else 0) for i in range(14)]
for i,a_ in enumerate(TN):
    if a_<D[0]: put(notif(0.11 if i%2 else 0.13),s+a_);put(buzz(0.09),s+a_)
TB=LEAD+MK[0]['num'];put(thud(0.42),s+TB);put(pop_(0.26),s+TB);put(sparkle(0.1),s+TB+0.02);put(cheer(1.6,0.05),s+TB+0.05)
# --- 1: 단톡방 메시지 톡톡
s=st[1];m=MK[1];put(swoosh(0.05,0.3,900,4500),s)
for a_ in [0.12,LEAD+m['mbti']-0.1,LEAD+m['mbti']+0.25,LEAD+m['age'],LEAD+m['reg'],LEAD+T['CAPT']['1'][1]]: put(msgpop(),s+a_)
# --- 2: 타자 → 지우기 → ㄱㄱ 연타 → 링크·매칭·신청 탭 → 도장
s=st[2];m=MK[2];tD=LEAD+m['done'];tX=LEAD+m['xm']
for i in range(6): put(tick(0.08),s+0.06+i*0.05)
for i in range(6): put(tick(0.06),s+0.44+i*0.06)
for a_ in [0.3,0.45,0.6]: put(msgpop(0.15),s+a_);put(buzz(0.07),s+a_)
for a_ in [0.85,1.25,min(tD-0.6,1.75)]: put(swoosh(0.05,0.25,1200,5000),s+a_)
for a_ in [1.0,max(1.4,tX),tD-0.18]: tap(s+a_)
put(stamp(0.36),s+tD);put(sparkle(0.08),s+tD+0.05)
# --- 3: 결과 알림 → 단톡방 축하 → 마감 카드
s=st[3];tC=1.0;tDL=LEAD+MK[3]['dl']-0.15
put(notif(0.16),s+0.3);put(buzz(0.09),s+0.3);put(swoosh(0.05,0.3,900,4500),s+tC)
for a_ in [tC+0.15,tC+0.4,tC+0.65,tC+0.9]: put(msgpop(),s+a_)
put(cheer(1.4,0.045),s+tC+0.6);put(sparkle(0.08),s+tC+0.65)
put(swoosh(0.06,0.3,800,3500),s+tDL);put(pop_(0.22),s+tDL+0.05);put(pop_(0.2),s+tDL+0.5);put(sparkle(0.07),s+tDL+0.55)
put(jingle(TOT,0.06),0,bgm)
mix=(voice+out+bgm)[:int(TOT*SR)]
mix.astype(np.float32).tofile('/tmp/mix14.f32')
subprocess.run(['ffmpeg','-y','-loglevel','error','-f','f32le','-ar',str(SR),'-ac','1','-i','/tmp/mix14.f32','-af',f'loudnorm=I=-14:TP=-1.5:LRA=11,afade=t=out:st={TOT-0.4:.3f}:d=0.4','-ac','2','-c:a','aac','-b:a','192k','-ar','48000','voice.m4a'],check=True)
rms=lambda x:20*np.log10(np.sqrt(np.mean(x**2))+1e-9)
print('voice',round(rms(voice),1),'bgm',round(rms(bgm),1),'fx',round(rms(out),1),'TOT',round(TOT,2))
for k in range(len(D)-1):
    e=st[k]+D[k];w=voice[int((e-0.05)*SR):int(e*SR)];print('scene end',k,round(rms(w),1))
