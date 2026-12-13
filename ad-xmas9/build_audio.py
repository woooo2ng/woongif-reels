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
# --- 0: 사람들 달려옴, 카운터 째깍, 2,000+ 쾅 + 꽃가루, D-3 도장
s=st[0];put(pop_(0.18),s+0.02);put(swoosh(0.07,0.6,800,4000),s+0.05)
for i in range(10): put(steps(4,0.08,0.1),s+0.1+i*0.18)
END=LEAD+MK['0']['boom']
for i in range(int((END-0.1)/0.1)): put(tick(0.08),s+0.1+i*0.1)
put(boom(0.42),s+END);put(sparkle(0.1),s+END+0.02);put(pop_(0.26),s+END);put(swoosh(0.06,0.5,2000,7000),s+END+0.05)
put(stamp(0.38),s+LEAD+MK['0']['d3'])
def stepin(s): put(boom(0.3),s+0.02);put(pop_(0.24),s+0.02);put(swoosh(0.06,0.35,900,4500),s+0.56);put(swoosh(0.06,0.3,600,3000),s+0.45)
# --- 1: 하나 배지, 링크·매칭·신청하기 탭
s=st[1];stepin(s);m=MK['1']
tL=max(0.8,LEAD+m['link']);tX=LEAD+m['xm']
for a_ in [tL,tX,tX+0.85]: tap(s+a_)
# --- 2: 둘 배지, 내 MBTI·원하는 MBTI 3개·나이 +2·지역 2
s=st[2];stepin(s);m=MK['2']
tM=max(0.85,LEAD+m['me']);tW=LEAD+m['w'];tA=LEAD+m['age'];tR=LEAD+m['reg']
tap(s+tM)
for k_ in range(3): tap(s+tW+k_*0.25);put(sparkle(0.05),s+tW+k_*0.25+0.05)
put(swoosh(0.05,0.25,1200,5000),s+tA-0.15)
for a_ in [tA+0.1,tA+0.4,tR,tR+0.3]: tap(s+a_)
# --- 3: 셋 배지, 타자, 신청 버튼, 입금, 신청 완료 도장
s=st[3];stepin(s);m=MK['3']
tS=max(1.7,LEAD+m['pay']-0.35);tD=LEAD+m['done']
for i in range(10): put(tick(0.07),s+0.7+i*0.08)
tap(s+tS);put(swoosh(0.05,0.25,1200,5000),s+tS+0.2)
tap(s+tD-0.15);put(stamp(0.36),s+tD);put(sparkle(0.08),s+tD+0.05)
# --- 4: 카드 뒤집기, 좋아요, 서로 좋아요, 마감 카드·링크
s=st[4];m=MK['4'];tR=LEAD+m['reveal']-0.3;tL=tR+0.75;tDL=LEAD+m['dl']-0.15
put(swoosh(0.06,0.3,800,3500),s+tR);put(sparkle(0.08),s+tR+0.3)
tap(s+tL);put(notif(0.13),s+tL+0.3);put(sparkle(0.09),s+tL+0.32)
put(swoosh(0.06,0.3,800,3500),s+tDL);put(pop_(0.22),s+tDL+0.05);put(pop_(0.2),s+tDL+0.6);put(sparkle(0.07),s+tDL+0.65)
# --- BGM: 징글벨 오르골, INFP 고민 장면은 낮춤, ISFP 장면도 살짝 낮춤
put(jingle(TOT,0.06),0,bgm)
duck=np.ones_like(bgm)
def dk(a,b,g):
    i,j=int(a*SR),int(b*SR);r=int(0.15*SR);duck[i:j]=g;duck[i-r:i]=np.linspace(1,g,r);duck[j:j+r]=np.linspace(g,1,r)
bgm*=duck
mix=(voice+out+bgm)[:int(TOT*SR)]
mix.astype(np.float32).tofile('/tmp/mix9.f32')
subprocess.run(['ffmpeg','-y','-loglevel','error','-f','f32le','-ar',str(SR),'-ac','1','-i','/tmp/mix9.f32','-af',f'loudnorm=I=-14:TP=-1.5:LRA=11,afade=t=out:st={TOT-0.4:.3f}:d=0.4','-ac','2','-c:a','aac','-b:a','192k','-ar','48000','voice.m4a'],check=True)
rms=lambda x:20*np.log10(np.sqrt(np.mean(x**2))+1e-9)
print('voice',round(rms(voice),1),'bgm',round(rms(bgm),1),'fx',round(rms(out),1),'TOT',round(TOT,2))
for k in range(4):
    e=st[k]+D[k];w=voice[int((e-0.05)*SR):int(e*SR)];print('scene end',k,round(rms(w),1))
