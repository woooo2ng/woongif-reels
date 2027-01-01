# [ENTP 꼬시는 법] 장면 코드의 EV(효과음 이벤트) → 효과음 합성·배치 + 내레이션 → mix.wav (BGM 없음)
import json, os, subprocess, numpy as np, threading, http.server, functools
from sfxlib import *
from playwright.sync_api import sync_playwright
if not os.path.exists('ev.json'):
    http.server.SimpleHTTPRequestHandler.log_message=lambda *a:None
    srv=http.server.ThreadingHTTPServer(('127.0.0.1',8449),functools.partial(http.server.SimpleHTTPRequestHandler,directory=os.getcwd()));threading.Thread(target=srv.serve_forever,daemon=True).start()
    with sync_playwright() as p:
        b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']);pg=b.new_page(viewport={'width':1080,'height':1920})
        pg.goto('http://localhost:8449/index.html');pg.wait_for_function('window.ready===true',timeout=60000)
        pg.evaluate(f"setTiming(0.1,{json.dumps(json.load(open('voice.json')))})")
        for si in range(8): pg.evaluate(f'renderFrame({si},0)')
        json.dump(pg.evaluate('getEV()'),open('ev.json','w'));b.close()
EV=json.load(open('ev.json'))
V=json.load(open('voice.json'))
ORDER=[0,1,2,3,4,5,6,7]
n={i:round((V[i]+0.25+(0.3 if i==len(V)-1 else 0)+json.load(open('extra.json'))[i])*30) for i in ORDER}
st={};acc=0
for i in ORDER: st[i]=acc/30; acc+=n[i]
T=acc/30
def cat_meow(vol=0.25,f0=720):
    d=0.45;x=sine(f0,f0*1.35,d*0.4,None)[:int(d*0.4*SR)];y=sine(f0*1.35,f0*0.8,d*0.6,None)
    z=np.concatenate([x,y]);z=z*env(len(z),0.03,0.25)+0.3*np.sin(2*np.pi*np.cumsum(np.linspace(f0*2,f0*1.6,len(z)))/SR)*env(len(z),0.03,0.2)
    return filt(z,'bandpass',[400,3000],2)*vol
def boing(vol=0.25): return sine(180,520,0.25,0.15)*vol
def sparkle(vol=0.12):
    x=np.zeros(int(0.6*SR))
    for i,f in enumerate([2093,2637,3136,4186]):place(x,sine(f,f,0.25,0.08)*0.5,i*0.07)
    return x*vol
def gasp(vol=0.25): return filt(noise(0.28),'bandpass',[600,2600],2)*env(int(0.28*SR),0.02,0.08)*vol
def steps4(vol=0.12):
    x=np.zeros(int(0.8*SR))
    for i in range(4):place(x,step(1.0),i*0.18)
    return x*vol*1.5
def shutter(vol=0.2):
    a=filt(noise(0.03),'highpass',2500)*env(int(0.03*SR),0.0003,0.006);b=filt(noise(0.05),'bandpass',[800,4000],2)*env(int(0.05*SR),0.0003,0.01)
    x=np.zeros(int(0.15*SR));place(x,a,0);place(x,b,0.06);return x*vol
def slurp(vol=0.12): return filt(noise(0.35),'bandpass',[300,1500],2)*env(int(0.35*SR),0.05,0.15)*(1+0.5*np.sin(np.arange(int(0.35*SR))/SR*2*np.pi*14))*vol
def gulp(vol=0.3): return filt(sine(260,120,0.18,0.06),'lowpass',800)*vol
def popup(vol=0.18): return sine(600,1200,0.1,0.05)*vol
def key(vol=0.12): return tap(1.0)*vol
def pour(vol=0.1):
    nn=noise(0.8);t=np.linspace(0,1,len(nn));return filt(nn,'bandpass',[700,3500],2)*np.minimum(1,t*8)*np.minimum(1,(1-t)*6)*vol
def tickk(vol=0.15): return sine(2200,2200,0.04,0.015)*vol
def rainx(vol=0.05,d=3.6):
    x=filt(noise(d),'bandpass',[1500,8000],2)
    for i in range(80):place(x,filt(noise(0.01),'highpass',3000)*env(int(0.01*SR),0.0002,0.002)*3,rs.random()*d)
    return fadeout(x*np.minimum(1,np.arange(len(x))/SR/0.3),0.4)*vol
def clack(vol=0.3): return filt(noise(0.06),'bandpass',[400,2500],2)*env(int(0.06*SR),0.0005,0.012)*vol+0
def whoosh_up(vol=0.2): return fadeout(filt(whoosh(0.4,1),'bandpass',[500,3000]))*vol
def groan(vol=0.12): return filt(sine(220,160,0.5,None)*env(int(0.5*SR),0.05,0.3),'lowpass',1200)*vol
def beep(vol=0.12):
    x=np.zeros(int(0.5*SR));place(x,sine(880,880,0.1,0.06),0);place(x,sine(660,660,0.15,0.08),0.15);return x*vol
def sniff(vol=0.12): x=np.zeros(int(0.6*SR));place(x,filt(noise(0.12),'highpass',1500)*env(int(0.12*SR),0.01,0.04),0);place(x,filt(noise(0.15),'highpass',1500)*env(int(0.15*SR),0.01,0.05),0.22);return x*vol
def waves(vol=0.04,d=3.4):
    nn=filt(noise(d),'lowpass',900);t=np.arange(len(nn))/SR;return fadeout(nn*(0.6+0.4*np.sin(2*np.pi*t/1.7))*np.minimum(1,t/0.4),0.6)*vol

def strum(vol=0.15):
    x=np.zeros(int(1.2*SR))
    for i,f in enumerate([196,247,294,392,494]):
        n=int(1.1*SR);t=np.arange(n)/SR;y=(np.sin(2*np.pi*f*t)+0.4*np.sin(4*np.pi*f*t)+0.2*np.sin(6*np.pi*f*t))*np.exp(-t*3.2);place(x,y*0.2,i*0.018)
    return x*vol
def clap1(): return filt(noise(0.04),'bandpass',[900,4000],2)*env(int(0.04*SR),0.0005,0.008)
def applause(vol=0.12,d=1.6):
    x=np.zeros(int(d*SR))
    for i in range(int(d*40)):place(x,clap1()*(0.5+rs.random()*0.5),rs.random()*(d-0.05))
    return fadeout(x,0.3)*vol
def slide(vol=0.2): return fadeout(filt(sine(700,180,0.7,None),'lowpass',2000))*env(int(0.7*SR),0.02,0.3)[:int(0.7*SR)]*vol
def kick(vol=0.15): return filt(noise(0.12),'lowpass',900)*env(int(0.12*SR),0.002,0.04)*vol
def bell(vol=0.15):
    x=np.zeros(int(1.0*SR))
    for i,f in enumerate([1568,2093]):place(x,sine(f,f,0.7,0.5)*0.5,i*0.12)
    return x*vol
def alarm(vol=0.12):
    x=np.zeros(int(1.3*SR))
    for i in range(3):place(x,sine(900,1400,0.18,0.05),i*0.4);place(x,sine(1400,900,0.18,0.05),i*0.4+0.2)
    return x*vol
def run(vol=0.18,d=1.2):
    x=np.zeros(int(d*SR))
    for i in range(int(d/0.13)):place(x,step(1.0),i*0.13)
    return x*vol
def dingdong(vol=0.2):
    x=np.zeros(int(1.4*SR));place(x,sine(784,784,0.6,0.45),0);place(x,sine(622,622,0.8,0.6),0.45);return x*vol
def door(vol=0.2): return filt(sine(140,100,0.25,0.12),'lowpass',600)*vol+0
def switch(vol=0.3): return filt(noise(0.02),'highpass',2000)*env(int(0.02*SR),0.0003,0.004)*vol
def cheer(vol=0.12,d=1.6):
    x=np.zeros(int(d*SR))
    for i in range(10):f=300+rs.random()*500;place(x,filt(sine(f,f*1.25,0.6,0.35),'lowpass',2500)*(0.5+rs.random()*0.5)+filt(noise(0.6),'bandpass',[500,2500])*env(int(0.6*SR),0.05,0.35)*0.3,rs.random()*0.4)
    return fadeout(x,0.4)*vol+applause(vol*0.8,d)

def freeze(vol=0.16):
    x=np.zeros(int(1.0*SR))
    for i,f in enumerate([3520,2960,2489,2093,1760]):place(x,sine(f,f*0.98,0.5,0.18)*0.5,i*0.06)
    return x*vol
def giggle(vol=0.14):
    x=np.zeros(int(1.2*SR))
    for j in range(2):
        for i in range(8):
            f=[330,440][j]*(1.12-i*0.04);place(x,filt(sine(f*1.15,f*0.85,0.1,0.05)+filt(noise(0.1),'bandpass',[900,2600],2)*env(int(0.1*SR),0.005,0.03)*0.3,'lowpass',2600),i*0.15+j*0.07)
    return x*vol
def bangs(vol=0.3):
    x=np.zeros(int(0.7*SR))
    for i in range(3):place(x,knock(1.0)[:int(0.1*SR)],i*0.16)
    return x*vol
def cough(vol=0.25):
    x=np.zeros(int(0.7*SR))
    for i in range(2):place(x,filt(noise(0.16),'bandpass',[350,1700],2)*env(int(0.16*SR),0.004,0.05)+0.4*sine(190,130,0.16,0.05),i*0.26)
    return x*vol
def heart(vol=0.4): return heartbeat(1.0)*vol
def cry(vol=0.12):
    x=np.zeros(int(1.8*SR))
    for j,f0 in enumerate([520,610,700]):
        n=int(1.5*SR);t=np.arange(n)/SR;f=f0*(1+0.12*np.sin(2*np.pi*2.2*t+j))*(1-0.12*t);y=np.sin(2*np.pi*np.cumsum(f)/SR)*np.minimum(1,t*8)*np.minimum(1,(1.5-t)*3)*(0.6+0.4*np.sin(2*np.pi*4*t+j));place(x,filt(y,'lowpass',2200)*0.4,j*0.08)
    return x*vol
def step1(vol=0.2): return step(1.0)*vol
def whisper(vol=0.1):
    x=np.zeros(int(0.8*SR))
    for i in range(8):place(x,filt(noise(0.09),'bandpass',[2200,6500],2)*env(int(0.09*SR),0.02,0.04),i*0.1+rs.random()*0.02)
    return x*vol
def windf(vol=0.1): return wind(2.2,1.0)*vol
def whistle(vol=0.1):
    x=np.zeros(int(1.3*SR))
    for i,f in enumerate([1175,1319,1480,1319,1175]):place(x,sine(f*0.97,f,0.2,None)*env(int(0.2*SR),0.03,0.12)[:int(0.2*SR)],i*0.24)
    return x*vol
def rustle(vol=0.15):
    x=np.zeros(int(0.6*SR))
    for i in range(9):place(x,filt(noise(0.05),'highpass',2200)*env(int(0.05*SR),0.003,0.02),rs.random()*0.5)
    return x*vol
def cloud(vol=0.2): return sine(420,210,0.35,0.2)*vol
def steam(vol=0.15): return fadeout(filt(noise(1.1),'highpass',3200)*np.minimum(1,np.arange(int(1.1*SR))/SR/0.03),0.8)*vol
def dooropen(vol=0.2):
    x=np.zeros(int(1.0*SR));place(x,clack(1.0),0);place(x,filt(sine(150,230,0.6,None)*(1+0.6*np.sin(np.arange(int(0.6*SR))/SR*2*np.pi*23))*env(int(0.6*SR),0.05,0.4),'lowpass',1500)*0.5,0.12);return x*vol
def phone(vol=0.15):
    x=np.zeros(int(0.6*SR))
    for i in range(9):place(x,sine([1100,1400][i%2],[1100,1400][i%2],0.06,0.05)*0.6,i*0.06)
    return x*vol
def coo(vol=0.2):
    x=np.zeros(int(1.0*SR))
    for i,(f,d) in enumerate([(330,0.16),(420,0.3),(350,0.22)]):
        n=int(d*SR);t=np.arange(n)/SR;y=np.sin(2*np.pi*f*t+1.5*np.sin(2*np.pi*24*t))*env(n,0.03,d*0.6);place(x,filt(y,'lowpass',1100),[0,0.2,0.56][i])
    return x*vol
def unlock(vol=0.3):
    x=np.zeros(int(0.7*SR));place(x,clack(1.0),0);place(x,clack(0.8),0.07);place(x,sine(1760,2349,0.4,0.18)*0.25,0.1);return x*vol
def crow(vol=0.25):
    x=np.zeros(int(1.0*SR))
    for k in range(2):
        n=int(0.32*SR);t=np.arange(n)/SR;f=620-260*t;y=sum(np.sin(2*np.pi*np.cumsum(f*h)/SR)/h for h in(1,2,3,4,5))*(1+0.7*np.sin(2*np.pi*55*t))*env(n,0.02,0.16);place(x,filt(y,'bandpass',[500,3200],2),k*0.42)
    return x*vol
def bark(vol=0.25):
    x=np.zeros(int(0.8*SR))
    for k in range(2):
        n=int(0.14*SR);t=np.arange(n)/SR;f=520-1700*t;y=sum(np.sin(2*np.pi*np.cumsum(f*h)/SR)/h for h in(1,2,3))*env(n,0.006,0.05)+noise(0.14)[:n]*env(n,0.004,0.03)*0.5;place(x,filt(y,'bandpass',[250,2600],2),k*0.3)
    return x*vol
def ball(vol=0.3): return sine(980,760,0.07,0.025)*vol+filt(noise(0.07),'highpass',1800)*env(int(0.07*SR),0.0005,0.006)*vol*0.5
def tambo(vol=0.15):
    x=np.zeros(int(0.35*SR))
    for i in range(5):place(x,filt(noise(0.1),'highpass',5200)*env(int(0.1*SR),0.001,0.03),i*0.045)
    return x*vol
def powerdown(vol=0.2): return fadeout(filt(sine(620,90,0.9,None),'lowpass',1800))*env(int(0.9*SR),0.02,0.5)[:int(0.9*SR)]*vol
def quack(vol=0.2):
    n=int(0.16*SR);t=np.arange(n)/SR;f=760-900*t;y=sum(np.sin(2*np.pi*np.cumsum(f*h)/SR)/h for h in(1,2,3,4))*env(n,0.005,0.07);return filt(y,'bandpass',[500,3600],2)*vol
def honk(vol=0.3): return filt(sine(140,90,0.18,0.08),'lowpass',900)*vol+clack(vol)[:1]*0
FX={'quack':lambda v:quack(v),'honk':lambda v:honk(v),'crow':lambda v:crow(v),'bark':lambda v:bark(v),'ball':lambda v:ball(v),'tambo':lambda v:tambo(v),'powerdown':lambda v:powerdown(v),'coo':lambda v:coo(v),'unlock':lambda v:unlock(v),'phone':lambda v:phone(0.15*v),'scratch2':lambda v:scratch(0.35,0.2*v),'steam':lambda v:steam(v),'dooropen':lambda v:dooropen(v),'step1':lambda v:step1(v),'whisper':lambda v:whisper(v),'wind':lambda v:windf(v),'whistle':lambda v:whistle(v),'rustle':lambda v:rustle(v),'cloud':lambda v:cloud(v),'freeze':lambda v:freeze(0.16*v),'giggle':lambda v:giggle(0.2*v),'bangs':lambda v:bangs(0.3*v),'cough':lambda v:cough(0.25*v),'heart':lambda v:heart(0.45*v),'cry':lambda v:cry(0.14*v),'swipe':lambda v:swipe(0.16*v),'strum':lambda v:strum(0.2*v),'clap':lambda v:applause(0.16*v),'slide':lambda v:slide(0.2*v),'kick':lambda v:kick(0.3*v),'bell':lambda v:bell(0.18*v),'alarm':lambda v:alarm(0.14*v),'run':lambda v:run(0.22*v),'dingdong':lambda v:dingdong(0.2*v),'door':lambda v:door(0.3*v),'switch':lambda v:switch(0.4*v),'cheer':lambda v:cheer(0.14*v),'popper':lambda v:popper(0.35*v),
 'waves':lambda v:waves(0.05*v),'pop':lambda v:pop(0.3*v),'ping':lambda v:ding(0.22*v),'boing':lambda v:boing(0.22*v),'meow':lambda v:cat_meow(0.22*v),'meow2':lambda v:cat_meow(0.18*v,560),
 'gasp':lambda v:gasp(0.3*v),'steps':lambda v:steps4(v),'sparkle':lambda v:sparkle(0.14*v),'msgJ':lambda v:kakao(0.16*v),'msg2':lambda v:kakao(0.2*v),'shutter':lambda v:shutter(0.25*v),
 'swoosh':lambda v:whoosh(0.35,0.18*v),'slurp':lambda v:slurp(0.15*v),'gulp':lambda v:gulp(0.3*v),'popup':lambda v:popup(0.2*v),'key':lambda v:key(v),'pour':lambda v:pour(0.12*v),
 'tick':lambda v:tickk(0.18*v),'rain':lambda v:rainx(0.06*v),'clack':lambda v:clack(0.35*v),'whoosh_up':lambda v:whoosh_up(0.22*v),'groan':lambda v:groan(0.15*v),'beep':lambda v:beep(0.14*v),
 'page':lambda v:page(0.22*v),'stamp2':lambda v:stamp(0.45*v),'thudk':lambda v:thudk(0.5*v),'thud':lambda v:thudk(0.6*v),'buzz2':lambda v:buzz(0.22*v),'sniff':lambda v:sniff(0.18*v)}
buf=np.zeros(int((T+0.5)*SR))
for si,evs in EV.items():
    if int(si) not in st: continue
    for t,k,v in evs:
        y=np.asarray(FX[k](1.0),float);h=int(0.05*SR);r=max(np.sqrt((y[i:i+h]**2).mean()) for i in range(0,max(1,len(y)-h),h//2)) if len(y)>h else np.sqrt((y**2).mean())
        LV={'quack':0.035,'honk':0.05,'crow':0.05,'bark':0.045,'tambo':0.022,'ball':0.05,'phone':0.025,'step1':0.02,'whisper':0.02,'wind':0.015,'whistle':0.025,'key':0.015,'cheer':0.03,'rain':0.012,'alarm':0.03,'cry':0.03,'steps':0.03,'swipe':0.022,'tick':0.02,'giggle':0.035,'thud':0.06,'heart':0.055,'popper':0.05,'bangs':0.045}  # 가장 큰 50ms 구간 RMS 목표(목소리 약 0.1)
        y=y*LV.get(k,0.04)/(r+1e-9)*v;p=np.abs(y).max();y=y*min(1,0.32/(p+1e-9));place(buf,y,st[int(si)]+t)
def ld(f): return np.frombuffer(subprocess.check_output(['ffmpeg','-loglevel','error','-i',f,'-f','f32le','-ac','1','-ar',str(SR),'-']),np.float32)
vo=np.zeros_like(buf)
for i in ORDER: place(vo,ld(f'audio/v{i+1}.wav'),st[i]+0.1)
# 효과음 피크가 목소리를 넘지 않게
vp=np.percentile(np.abs(vo[vo!=0]),99.5);sp=np.abs(buf).max();g=1.0
mix=vo+buf*g;print('sfx gain',round(g,2))
save(mix[:int(T*SR)],'mix_raw.wav')
subprocess.run(['ffmpeg','-y','-loglevel','error','-i','mix_raw.wav','-af',f'loudnorm=I=-14:TP=-1.5:LRA=11,afade=t=out:st={T-0.4:.3f}:d=0.4','-ac','2','-ar','48000','-c:a','aac','-b:a','192k','voice.m4a'],check=True)
print('T',T)
