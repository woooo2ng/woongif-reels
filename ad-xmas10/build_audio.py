# 크리스마스 매칭 홍보 7편: 내레이션 + 동작 효과음 + 징글벨(1857, 저작권 만료) 오르골 BGM → voice.m4a
import numpy as np, subprocess, json
from fx_base import SR, env, tone, bp, click, swoosh, ping, sparkle, steps, thud, rs
T=json.load(open('timing.json'));V,D,LEAD=T['V'],T['D'],T['LEAD']
st=np.concatenate([[0],np.cumsum(D)[:-1]]);TOT=float(sum(D))
out=np.zeros(int((TOT+0.5)*SR));voice=np.zeros_like(out);bgm=np.zeros_like(out)
def put(x,t,buf=out):
    i=int(t*SR);n=min(len(x),len(buf)-i)
    if n>0: buf[i:i+n]+=x[:n]
def load(p): return np.frombuffer(subprocess.check_output(['ffmpeg','-loglevel','error','-i',p,'-f','f32le','-ac','1','-ar',str(SR),'-']),np.float32).copy()
for k in range(5): put(load('raw/v%d.wav'%k),st[k]+LEAD,voice)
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
MK=T['MK']
def tap(t): put(tick(0.14),t);put(pop_(0.13),t+0.03)
# --- 0: 달리기 발소리, 시계 째깍(3번), 문 끼익→쾅, 부딪힘, '신청 마감' 도장
s=st[0];m=MK['0'];TC=LEAD+m['close'];TB=TC+0.12
for i in range(int(TB/0.15)): put(steps(1,0.1,0.13),s+i*0.15)
for i in range(3): put(tick(0.16),s+0.02+i*TC/3);put(tone(1760,0.06,0.03,0.05),s+0.02+i*TC/3)
put(swoosh(0.09,0.35,300,1500),s+TC-0.35)
put(boom(0.5),s+TC);put(stamp(0.3),s+TC+0.02)
put(thud(0.3),s+TB);put(pop_(0.2),s+TB+0.02)
put(stamp(0.38),s+TC+0.06)
# --- 1: 되감기(지지직 + 거꾸로 징글벨) → D-3 도장
s=st[1];m=MK['1'];RW=0.85
n=int(RW*SR);tt=np.arange(n)/SR
rw=bp(rs.standard_normal(n),1500,6000)*0.05*(0.6+0.4*np.sin(tt*60))+np.sin(2*np.pi*np.cumsum(800+1600*tt/RW)/SR)*0.04*(np.sin(tt*45)>0)
rw*=env(n,0.01,0.05);put(rw,s)
jr=jingle(1.6,0.08,bpm=160)[::-1][:n];put(jr*np.linspace(0.6,1,n),s,bgm)
put(pop_(0.2),s+RW);put(sparkle(0.06),s+RW)
put(stamp(0.38),s+LEAD+m['d3']);put(sparkle(0.1),s+LEAD+m['d3']+0.04)
# --- 2: 문 안으로 휙, 카운터 째깍, 2,000+ 쾅 + 환호
s=st[2];m=MK['2'];END=LEAD+m['boom']
put(swoosh(0.1,0.7,500,3000),s+0.1)
for i in range(int((END-0.1)/0.08)): put(tick(0.07),s+0.1+i*0.08)
put(boom(0.42),s+END);put(sparkle(0.12),s+END+0.02);put(pop_(0.26),s+END)
nn=int(1.4*SR);ch=bp(rs.standard_normal(nn),400,2500)*env(nn,0.08,0.7)*0.09;put(ch,s+END+0.05)
# --- 3: 하트 2번, 나이 +, 지역, 페이지 넘김, 입금, 신청 완료 도장, 6시 알림
s=st[3];m=MK['3']
for a_ in [0.8,1.05]: tap(s+a_);put(sparkle(0.05),s+a_+0.05)
tA=max(1.2,LEAD+m['age']);tR=LEAD+m['reg']+0.12;tP=LEAD+m['pay']-0.1;tD=LEAD+m['done'];tS=LEAD+m['res']-0.12
put(swoosh(0.05,0.25,1200,5000),s+tA-0.15);tap(s+tA+0.12);tap(s+tR)
put(swoosh(0.05,0.25,1200,5000),s+tP-0.05)
tap(s+tD-0.18);put(stamp(0.36),s+tD);put(sparkle(0.08),s+tD+0.05)
put(swoosh(0.06,0.3,800,3500),s+tS);put(notif(0.16),s+tS+0.3);put(sparkle(0.08),s+tS+0.35)
# --- 4: 마감 카드 팝, 말풍선 팝, 링크 팝, 문이 천천히 끼익
s=st[4];m=MK['4']
put(swoosh(0.06,0.3,800,3500),s+0.05);put(pop_(0.22),s+0.12)
for i in range(4): put(pop_(0.12),s+0.17+i*0.07)
nc=int(2.5*SR);cr=bp(rs.standard_normal(nc),150,700)*0.025*np.sin(np.linspace(0,np.pi,nc));put(cr,s+0.8)
put(pop_(0.22),s+LEAD+m['link']);put(sparkle(0.07),s+LEAD+m['link']+0.05)
# --- BGM: 징글벨 오르골, 문 쾅 순간 뚝 끊고 되감기 끝나면 다시
J=jingle(TOT,0.06)
cut0=st[0]+LEAD+MK['0']['close'];res=st[1]+0.85
J[int(cut0*SR):int(res*SR)]=0;f=int(0.3*SR);J[int(res*SR):int(res*SR)+f]*=np.linspace(0,1,f)
put(J,0,bgm)
mix=(voice+out+bgm)[:int(TOT*SR)]
mix.astype(np.float32).tofile('/tmp/mix10.f32')
subprocess.run(['ffmpeg','-y','-loglevel','error','-f','f32le','-ar',str(SR),'-ac','1','-i','/tmp/mix10.f32','-af',f'loudnorm=I=-14:TP=-1.5:LRA=11,afade=t=out:st={TOT-0.4:.3f}:d=0.4','-ac','2','-c:a','aac','-b:a','192k','-ar','48000','voice.m4a'],check=True)
rms=lambda x:20*np.log10(np.sqrt(np.mean(x**2))+1e-9)
print('voice',round(rms(voice),1),'bgm',round(rms(bgm),1),'fx',round(rms(out),1),'TOT',round(TOT,2))
for k in range(4):
    e=st[k]+D[k];w=voice[int((e-0.05)*SR):int(e*SR)];print('scene end',k,round(rms(w),1))
