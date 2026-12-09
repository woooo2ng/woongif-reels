# 크리스마스 매칭 홍보 3편: 내레이션 + 동작 효과음 + 징글벨(1857, 저작권 만료) 오르골 BGM → voice.m4a
import numpy as np, subprocess, json
from fx_base import SR, env, tone, bp, click, swoosh, ping, sparkle, steps, thud, rs
T=json.load(open('timing.json'));V,D,LEAD=T['V'],T['D'],T['LEAD']
st=np.concatenate([[0],np.cumsum(D)[:-1]]);TOT=float(sum(D))
out=np.zeros(int((TOT+0.5)*SR));voice=np.zeros_like(out);bgm=np.zeros_like(out)
def put(x,t,buf=out):
    i=int(t*SR);n=min(len(x),len(buf)-i)
    if n>0: buf[i:i+n]+=x[:n]
def load(p): return np.frombuffer(subprocess.check_output(['ffmpeg','-loglevel','error','-i',p,'-f','f32le','-ac','1','-ar',str(SR),'-']),np.float32).copy()
for k in range(7): put(load('raw/v%d.wav'%k),st[k]+LEAD,voice)
def pop_(vol=0.2): n=int(0.12*SR);t=np.arange(n)/SR;return np.sin(2*np.pi*(500+900*t/0.12)*t)*env(n,0.002,0.04)*vol
def notif(vol=0.12): return tone(1568,0.18,0.06,vol)+np.pad(tone(2093,0.18,0.06,vol),(int(0.08*SR),0))[:int(0.18*SR)]
def tick(vol=0.12): n=int(0.03*SR);return bp(rs.standard_normal(n),2000,6000)*env(n,0.0005,0.004)*vol*3
def boom(vol=0.35): return thud(vol)*1.0
def stamp(vol=0.35): n=int(0.12*SR);return bp(rs.standard_normal(n),100,1500)*env(n,0.001,0.03)*vol*3+thud(vol*0.8)[:n]
def marker(d=0.5,vol=0.06): n=int(d*SR);return bp(rs.standard_normal(n),2500,7000)*np.sin(np.linspace(0,np.pi,n))*vol*3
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
# --- 0: 편지 날아들고 카운터 380+ 쾅
s=st[0];put(pop_(0.18),s+0.02)
for i in range(46): put(swoosh(0.025,0.2,1500,5000),s+0.1+i*0.05) if i%3==0 else None
for a in [0.45,0.9,1.35]: put(notif(0.12),s+a)
for i in range(22): put(tick(0.08),s+0.1+i*0.1)
put(boom(0.4),s+2.4);put(sparkle(0.09),s+2.42);put(pop_(0.25),s+2.4)
# --- 1: 줌아웃, 폰 드는 소리, 칩
s=st[1];put(swoosh(0.07,0.8,400,2000),s+0.2);put(ping(0.12),s+1.2)
# --- 2: ENFP 외침 → 친구 달려옴 → 완료 팝 연타
s=st[2];put(pop_(0.22),s+0.05)
for i in range(5): put(steps(5,0.09,0.12),s+0.35+i*0.13)
for i in range(5): put(notif(0.1),s+1.35+i*0.2)
# --- 3: INFP 시계 째깍 → 꾹 → 도장
s=st[3];put(pop_(0.15),s+0.15)
for i in range(26): put(tick(0.1),s+0.2+i*0.11)
put(click(0.4),s+3.05);put(stamp(0.4),s+3.1)
# --- 4: 종이 펼침, 형광펜 쓱, 확인 팝
s=st[4];put(swoosh(0.06,0.3,800,4000),s+0.02);put(marker(0.5,0.08),s+1.5);put(ping(0.13),s+3.2)
# --- 5: 이불 부스럭, 톡, 완료, Zz
s=st[5];put(swoosh(0.05,0.35,300,1500),s+1.6);put(click(0.45),s+1.95);put(notif(0.12),s+2.1);put(swoosh(0.05,0.35,300,1500),s+2.55)
# --- 6: 하트 손 흔들기, 카드, 버튼
s=st[6];put(sparkle(0.07),s+0.05);put(pop_(0.22),s+2.95);put(ping(0.12),s+3.65)
# --- BGM: 징글벨 오르골, INFP 고민 장면은 낮춤, ISFP 장면도 살짝 낮춤
put(jingle(TOT,0.06),0,bgm)
duck=np.ones_like(bgm)
def dk(a,b,g):
    i,j=int(a*SR),int(b*SR);r=int(0.15*SR);duck[i:j]=g;duck[i-r:i]=np.linspace(1,g,r);duck[j:j+r]=np.linspace(g,1,r)
dk(st[3],st[3]+D[3]-0.1,0.35);dk(st[5],st[5]+D[5],0.6)
bgm*=duck
mix=(voice+out+bgm)[:int(TOT*SR)]
mix.astype(np.float32).tofile('/tmp/mix3.f32')
subprocess.run(['ffmpeg','-y','-loglevel','error','-f','f32le','-ar',str(SR),'-ac','1','-i','/tmp/mix3.f32','-af',f'loudnorm=I=-14:TP=-1.5:LRA=11,afade=t=out:st={TOT-0.4:.3f}:d=0.4','-ac','2','-c:a','aac','-b:a','192k','-ar','48000','voice.m4a'],check=True)
rms=lambda x:20*np.log10(np.sqrt(np.mean(x**2))+1e-9)
print('voice',round(rms(voice),1),'bgm',round(rms(bgm),1),'fx',round(rms(out),1),'TOT',round(TOT,2))
for k in range(7):
    e=st[k]+D[k];w=voice[int((e-0.05)*SR):int(e*SR)];print('scene end',k,round(rms(w),1))
