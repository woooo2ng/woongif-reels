# 장면 코드의 효과음 이벤트(EV)를 읽어 합성·배치. 내레이션·BGM 없음
import json
from sfxlib import *
import sfxlib
from web import page,sync_playwright
with sync_playwright() as p:
    b,pg=page(p);D=pg.evaluate('DUR')
    for i in range(len(D)):pg.evaluate(f'renderFrame({i},0)')
    EV=pg.evaluate('getEV()');b.close()
st=[];a=0
for d in D:st.append(a/30);a+=round(d*30)
T=a/30;buf=np.zeros(int(T*SR)+SR)
def rip(v=0.34):
    n=noise(0.3);t=np.linspace(0,1,len(n));x=filt(n,'bandpass',[900,7000],2)*np.minimum(1,t*25)*(1-t)**1.3*(0.6+0.4*np.sign(np.sin(t*190)));return x/np.abs(x).max()*v
def cheer(d=1.3,v=0.3):
    out=np.zeros(int(d*SR));tt=np.arange(len(out))/SR
    for k in range(16):
        f0=150+rs.random()*210;f=f0*(1+0.18*np.minimum(1,tt/0.25)-0.1*tt/d)*(1+0.012*np.sin(2*np.pi*(5+rs.random()*2)*tt+k));ph=2*np.pi*np.cumsum(f)/SR
        s=sum(np.sin(ph*h)/h for h in range(1,14));out+=filt(s,'bandpass',[550,1150],2)*1.0+filt(s,'bandpass',[1900,3000],2)*0.5
    out+=filt(noise(d),'bandpass',[800,3500],2)*out.std()*0.6
    out*=np.minimum(1,tt/0.06)*np.clip((d-tt)/0.5,0,1);return out/np.abs(out).max()*v
def tada(v=0.3):
    x=np.zeros(int(1.3*SR))
    for t0,fs_,d in((0,[523,659,784],0.16),(0.15,[698,880,1046,1318],0.9)):
        for f in fs_:
            n=int(d*SR);tt=np.arange(n)/SR;s=sum(np.sin(2*np.pi*f*h*tt)/h**1.4 for h in range(1,6))*np.minimum(1,tt/0.01)*np.exp(-tt/(d*0.5));place(x,s*0.2,t0)
    return x/np.abs(x).max()*v
def drumr(d=0.45,v=0.25):
    x=np.zeros(int((d+0.2)*SR));t=0
    while t<d:place(x,filt(noise(0.06),'bandpass',[180,3000],2)*env(int(0.06*SR),0.001,0.02)*(0.4+0.6*t/d),t);t+=0.035
    return x/np.abs(x).max()*v
def bell(v=0.4):
    n=int(3*SR);t=np.arange(n)/SR;x=sum(a*np.sin(2*np.pi*f*t)*np.exp(-t/d) for f,a,d in((110,1,1.5),(221,0.7,1.2),(277,0.5,0.9),(355,0.35,0.6),(520,0.25,0.35),(840,0.12,0.15)));return x/np.abs(x).max()*v
def spark(v=0.13):
    x=np.zeros(int(0.7*SR))
    for i,f in enumerate((2093,2637,3136,4186)):place(x,sine(f,f,0.3,0.09)*0.5,i*0.07)
    return x*v
def write(v=0.09):
    x=np.zeros(int(0.5*SR))
    for i in range(5):place(x,filt(noise(0.07),'bandpass',[2500,7000],2)*np.hanning(int(0.07*SR)),i*0.09)
    return x/np.abs(x).max()*v
def keys(v=0.16):
    x=np.zeros(int(1.3*SR));t=0
    while t<1.1:place(x,tap(1)*v*(0.6+rs.random()*0.4)*3,t);t+=0.07+rs.random()*0.06
    return x
def sizz(v=0.06):
    n=noise(1.6);t=np.linspace(0,1,len(n));return filt(n,'highpass',3500)*(0.6+0.4*rs.random(len(n)))*np.minimum(1,t*8)*np.minimum(1,(1-t)*4)*v
def grum(v=0.26):
    c=cheer(1.5,1);r=filt(c,'lowpass',900);t=np.arange(len(r))/SR;r=r*(0.6+0.4*np.sin(2*np.pi*7*t));return r/np.abs(r).max()*v
def drip(v=0.15):return sine(900,420,0.16,0.07)*v
def pops(v=0.26):return sfxlib.pop(1)*v+0
def typ(v=0.2):
    x=np.zeros(int(0.25*SR));place(x,sine(660,660,0.08,0.05)*0.8,0);place(x,sine(990,990,0.16,0.06)*0.8,0.06);return x*v
F=dict(cheer=lambda:cheer(1.45,0.5),cheer2=lambda:cheer(1.2,0.3),tada=tada,flip=lambda:whoosh(0.2,0.25),rip=rip,stamp=lambda:stamp(0.5),pop=pops,ping=lambda:ding(0.24),type=typ,sweat=drip,sparkle=spark,
 thud=lambda:stamp(0.55),box=lambda:stamp(0.3),keys=keys,sizzle=sizz,cricket=lambda:crickets(2.2,0.05),tickk=lambda:tick(0.15),write=write,ding=lambda:ding(0.26),check=lambda:sine(1500,1900,0.07,0.04)*0.17,gasp=lambda:sine(420,900,0.2,0.09)*0.22,
 popper=lambda:popper(0.4),rustle=lambda:page_()*1,drum=drumr,grumble=grum,bell=bell)
def page_(v=0.16):
    x=np.zeros(int(0.7*SR))
    for i in range(3):place(x,fadeout(filt(whoosh(0.22,1),'highpass',1500))*v,i*0.2)
    return x
for s,n,t in EV:place(buf,F[n](),st[s]+t)
# 완전 무음 방지: 아주 낮은 방 소리 + 시계 초침(제목·엔딩 제외)
room=filt(noise(T+1),'lowpass',700)[:len(buf)];buf[:len(room)]+=room/np.abs(room).max()*0.02
k=0;q=st[1]+0.5
while q<st[17]-0.2:place(buf,filt(noise(0.03),'bandpass',[1800,5200] if k%2 else [1300,4200],2)*env(int(0.03*SR),0.0004,0.007)*0.05,q);q+=0.5;k+=1
buf=buf[:int(T*SR)];buf[-int(0.4*SR):]*=np.linspace(1,0,int(0.4*SR))
save(np.tanh(buf*1.1),'audio/mix.wav')
json.dump(dict(dur=D,starts=st,total=T,ev=EV),open('audio/timing.json','w'),ensure_ascii=False)
subprocess.run(['ffmpeg','-y','-loglevel','error','-i','audio/mix.wav','-af','loudnorm=I=-16:TP=-1.5:LRA=11','-ac','2','-ar','48000','-c:a','aac','-b:a','192k','sound.m4a'],check=True)
open('list.txt','w').write(''.join(f"file 'out/scene_{i}.mp4'\n" for i in range(len(D))))
print('total',T,'events',len(EV))
