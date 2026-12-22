# 크리스마스 매칭 홍보 15편(하트 인파): 내레이션 + 동작 효과음 + 징글벨(1857, 저작권 만료) 오르골 BGM → voice.m4a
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
# --- 0: 우르르 발소리 + 하트 톡톡 → 1,200명+ 쾅
s=st[0];TB=LEAD+MK[0]['boom']+0.1;put(steps(16,0.15,0.16),s+0.03)
for i in range(12): put(ping(0.03+0.003*i),s+0.1+(TB-0.2)*((i+1)/12)**0.8)
put(thud(0.42),s+TB);put(pop_(0.26),s+TB);put(sparkle(0.1),s+TB+0.02);put(cheer(1.8,0.06),s+TB+0.05)
# --- 1: 폰 올라옴 → 탭 → 도장
s=st[1];put(swoosh(0.07,0.35,600,3500),s)
for m in ['mb','age','reg']: put(click(0.22),s+LEAD+MK[1][m]);put(pop_(0.12),s+LEAD+MK[1][m]+0.02)
tD=LEAD+MK[1]['done'];put(click(0.22),s+tD-0.3);put(stamp(0.4),s+tD);put(ping(0.12),s+tD+0.12)
# --- 2: 알림 → 카드 → 뒤집기
s=st[2];tF=max(1.2,LEAD+MK[2]['flip']);tC=tF-0.65
put(notif(0.16),s+0.15);put(swoosh(0.06,0.3,800,3500),s+tC);put(pop_(0.2),s+tC+0.05)
put(swoosh(0.07,0.35,1200,6000),s+tF);put(ping(0.12),s+tF+0.3);put(sparkle(0.1),s+tF+0.32);put(cheer(1.4,0.045),s+tF+0.3)
# --- 3: 째깍(음악 끊김) + 화들짝
s=st[3];k=0.0
while k<D[3]-0.05: put(tick(0.3),s+k);k+=0.42
put(swoosh(0.07,0.25,900,4500),s+LEAD+MK[3]['cd']);put(pop_(0.18),s+LEAD+MK[3]['cd']+0.15)
# --- 4: 불 켜짐 → 달려옴 → 하트 + CTA
s=st[4];put(sparkle(0.12),s+0.05);put(steps(5,0.16,0.18),s+0.05);put(ping(0.14),s+0.95);put(sparkle(0.1),s+1.0);put(cheer(1.8,0.045),s+0.95);put(pop_(0.24),s+LEAD+MK[4]['link'])
put(jingle(st[3],0.06),0,bgm);put(jingle(D[4],0.07),st[4],bgm)
mix=(voice+out+bgm)[:int(TOT*SR)]
mix.astype(np.float32).tofile('/tmp/mix20.f32')
subprocess.run(['ffmpeg','-y','-loglevel','error','-f','f32le','-ar',str(SR),'-ac','1','-i','/tmp/mix20.f32','-af',f'loudnorm=I=-14:TP=-1.5:LRA=11,afade=t=out:st={TOT-0.4:.3f}:d=0.4','-ac','2','-c:a','aac','-b:a','192k','-ar','48000','voice.m4a'],check=True)
rms=lambda x:20*np.log10(np.sqrt(np.mean(x**2))+1e-9)
print('voice',round(rms(voice),1),'bgm',round(rms(bgm),1),'fx',round(rms(out),1),'TOT',round(TOT,2))
for k in range(len(D)-1):
    e=st[k]+D[k];w=voice[int((e-0.05)*SR):int(e*SR)];print('scene end',k,round(rms(w),1))
