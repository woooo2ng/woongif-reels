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
def rewind(d,vol=0.12):
    n=int(d*SR);t=np.arange(n)/SR;f=700+900*(t/d)+260*np.sign(np.sin(2*np.pi*19*t));x=np.sin(2*np.pi*np.cumsum(f)/SR)*0.5+bp(rs.standard_normal(n),1500,7000)*0.7
    e=np.minimum(1,t/0.03)*np.minimum(1,(d-t)/0.03);return x*e*vol*(0.75+0.25*np.sin(2*np.pi*26*t))
def spot(vol=0.5): return thud(vol)+np.pad(click(vol*0.8),(0,max(0,len(thud(vol))-len(click(vol)))))[:len(thud(vol))]
def room(d,vol=0.006): return bp(rs.standard_normal(int(d*SR)),80,400)*vol*3
# --- 0: 조용한 방 → 조명 탁
s=st[0];put(room(st[2]),0);put(tick(0.18),s+0.5);put(tick(0.18),s+1.0);tH=LEAD+MK[0]['hit']
put(spot(0.45),s+tH);put(pop_(0.2),s+tH+0.4)
# --- 1: 알림 3개 + 째깍
s=st[1]
for i in range(3): put(notif(0.13),s+0.25+i*0.42)
for k in (1.7,2.2,2.7): put(tick(0.16),s+k)
put(pop_(0.1),s+D[1]*0.62)
# --- 2: 정지 → 되감기 → 22일 쾅
s=st[2];tR=LEAD+MK[2]['rw']-0.35;tE=LEAD+MK[2]['d22'];put(stamp(0.25),s);put(rewind(tE-tR,0.12),s+tR)
put(thud(0.42),s+tE);put(ping(0.16),s+tE+0.03);put(sparkle(0.11),s+tE+0.05);put(pop_(0.2),s+tE+0.1)
# --- 3: 폰
s=st[3];put(swoosh(0.07,0.35,600,3500),s)
for m in ['mb','age','reg']: put(click(0.22),s+LEAD+MK[3][m]);put(pop_(0.12),s+LEAD+MK[3][m]+0.02)
tD=LEAD+MK[3]['done'];put(click(0.22),s+tD-0.3);put(stamp(0.4),s+tD);put(ping(0.12),s+tD+0.12);put(pop_(0.24),s+LEAD+MK[3]['six']);put(sparkle(0.09),s+LEAD+MK[3]['six']+0.05)
# --- 4: 상대 도착 → 마감 쾅 → 버튼
s=st[4];tH=LEAD+MK[4]['hit'];put(steps(3,0.14,0.18),s+0.03);put(ping(0.14),s+0.6);put(sparkle(0.1),s+0.62);put(cheer(1.6,0.045),s+0.6);put(thud(0.38),s+tH);put(pop_(0.24),s+tH+0.75)
t0=st[2]+tE;put(jingle(TOT-t0,0.065),t0,bgm)
mix=(voice+out+bgm)[:int(TOT*SR)]
mix.astype(np.float32).tofile('/tmp/mix21.f32')
subprocess.run(['ffmpeg','-y','-loglevel','error','-f','f32le','-ar',str(SR),'-ac','1','-i','/tmp/mix21.f32','-af',f'loudnorm=I=-14:TP=-1.5:LRA=11,afade=t=out:st={TOT-0.4:.3f}:d=0.4','-ac','2','-c:a','aac','-b:a','192k','-ar','48000','voice.m4a'],check=True)
rms=lambda x:20*np.log10(np.sqrt(np.mean(x**2))+1e-9)
print('voice',round(rms(voice),1),'bgm',round(rms(bgm),1),'fx',round(rms(out),1),'TOT',round(TOT,2))
for k in range(len(D)-1):
    e=st[k]+D[k];w=voice[int((e-0.05)*SR):int(e*SR)];print('scene end',k,round(rms(w),1))
