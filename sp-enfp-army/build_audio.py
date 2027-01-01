# ENFP 훈련소편 — 장면별 음성 + 효과음(BGM 없음) + audio/timing.json
from audiolib import *
SC=[
 [('k1',0.1),('n1',0.12),('q1',0.2),('yo',0.2),('h8',0.75),('q2',1.15),('q3',0.8),('t9',0.12)],
 [('k4',0.15),('h2',1.35),('t1',0.35),('k5',0.75),('k6',1.3)],
 [('k7',0.35),('h3',0.7),('k12',1.05),('k8',0.75),('n2',0.5)],
 [('k9',0.95),('k10',1.9),('h4',0.45),('n3',0.64)],
 [('k13',0.6),('h5',6.5),('k4b',1.6),('h2b',0.85),('t1b',0.45),('k6b',0.55),('n4',2.4)],
]
KEY=['run','night','march','letter','end']
POST={0:1.35,1:2.3,2:0.9,3:0.9,4:2.6}
SPEED={'n1':1.15,'n2':1.15,'n3':1.15,'n4':1.1,'k8':1.0,'k10':1.0,'k3':1.05,'k2':1.08,'k9':1.05,'k13':1.08,'q1':1.0,'yo':1.0,'h8':1.05,'q2':1.05,'q3':1.08,'h9':1.0,'t9':1.05,'k12':1.05,'k6':1.0,'k6b':1.0,'h2':1.0,'h2b':1.0,'t1':1.0,'t1b':1.0,'h1':1.08}
LOUD=('k1','q1','yo','k4','k5','k7','k9','k10','k12','k13');INNER=();ALIAS={'t9':'wa','k4b':'k4','h2b':'h2','t1b':'t1','k6b':'k6'};CH={}
TARGET=0.115
TRIM={'k3':0.72}
def loadv(name):
    sp=SPEED.get(name,1.1)
    raw=subprocess.check_output(['ffmpeg','-loglevel','error','-i',f'lines/{ALIAS.get(name,name)}.wav','-af',f'atempo={sp}','-f','f32le','-ac','1','-ar',str(SR),'-'])
    x=np.frombuffer(raw,np.float32).copy()
    x=x[int(TRIM.get(name,0)/sp*SR):]
    a=np.where(np.abs(x)>0.006)[0]; x=x[max(0,a[0]-1200):a[-1]+6000]
    fr=int(0.03*SR); r=np.array([np.sqrt(np.mean(x[i*fr:(i+1)*fr]**2)) for i in range(len(x)//fr)]); act=np.sqrt(np.mean(r[r>r.max()*0.15]**2))
    g=TARGET/act
    if name in LOUD: g*=1.22
    x=x*g; pk=np.abs(x).max()
    if pk>0.9: x=np.tanh(x/pk*1.3)/np.tanh(1.3)*0.9
    if name in INNER:  # 속마음: 가벼운 울림
        y=np.concatenate([x,np.zeros(int(0.25*SR))]); 
        for d,gg in[(0.045,0.28),(0.09,0.18),(0.15,0.1)]: k=int(d*SR); y[k:k+len(x)]+=x*gg
        x=y
    if name in('h2','t1','h2b','t1b','k6','k6b'): x=x*0.85
    n=min(len(x),int(0.05*SR)); x[-n:]*=np.linspace(1,0,n)
    return x
def crowdline():  # 전원 '저요!!' : 두 목소리 × 피치 변형 겹치기
    out=np.zeros(int(1.15*SR))
    for n,rt,g,t in[('y1',1,1,0),('y2',1,.9,.03),('y1',.9,.6,.07),('y2',1.1,.55,.05),('y1',1.14,.5,.11),('y2',.92,.5,.13)]: x=rd(n,rt);x=x[np.argmax(np.abs(x)>0.01):];place(out,x*g,t)
    save(out/np.abs(out).max()*0.9,'lines/yo.wav')
def gaspline():  # '헐!!' + '헐, 대박!!' 겹치기
    out=np.zeros(int(1.5*SR));a=rd('h9');a=a[int(0.62*SR):];b=rd('t9',1.0)
    place(out,b,0);place(out,a*1.1,0.0);place(out,rd('h9',0.9)[int(0.7*SR):]*0.6,0.06);place(out,rd('t9',1.1)*0.5,0.1)
    save(out/np.abs(out).max()*0.9,'lines/wa.wav')
crowdline();gaspline()
info=[]
for si,lines in enumerate(SC):
    t=0;starts={};xs=[];envs={}
    for name,gap in lines:
        x=loadv(name);t+=gap;st=t;t+=len(x)/SR
        starts[name]=[round(st,3),round(len(x)/SR,3)];xs.append((x,st))
        fr=SR//30;n=len(x)//fr;r=np.array([np.sqrt(np.mean(x[i*fr:(i+1)*fr]**2)) for i in range(n)])
        ref=np.percentile(r,90)+1e-6;e=np.clip((r/ref-0.12)/0.88,0,1);e=np.convolve(e,[0.25,0.5,0.25],'same');envs[name]=[round(float(v),2) for v in e]
    T=t+POST[si];v=np.zeros(int(T*SR)+1)
    for x,st in xs: place(v,x,st)
    save(v,f'audio/v{si+1}.wav');info.append({'len':round(T,3),'lines':starts,'env':envs})
# ---------- 전용 소리 ----------
def bigdrum(vol=0.5):  # 궁중 큰북
    x=sine(88,46,0.9,0.28,0.002); q=sine(150,90,0.4,0.08,0.001)*0.4; x[:len(q)]+=q; n=filt(noise(0.12),'lowpass',900)*env(int(0.12*SR),0.001,0.025)*0.4
    x[:len(n)]+=n; return x/np.abs(x).max()*vol
def fire(dur,vol=0.03):
    x=filt(noise(dur),'lowpass',700)*0.2; c=(rs.random(len(x))>0.9995)*rs.standard_normal(len(x))*4; x=x+filt(c,'highpass',1200); return x/(np.abs(x).max()+1e-9)*vol
def rooster(vol=0.3):  # 꼬끼오
    out=np.zeros(int(1.0*SR))
    def seg(f0,f1,d,t,g=1):
        n=int(d*SR);tt=np.arange(n)/SR;f=np.linspace(f0,f1,n)*(1+0.03*np.sin(2*np.pi*28*tt));ph=2*np.pi*np.cumsum(f)/SR
        s=np.sin(ph)+0.6*np.sin(2*ph)+0.4*np.sin(3*ph)+0.2*np.sin(4*ph);e=np.sin(np.pi*np.linspace(0,1,n))**0.4;place(out,s*e*g,t)
    seg(620,760,0.09,0,0.7);seg(820,900,0.11,0.13,0.8);seg(980,1120,0.2,0.27);seg(1150,640,0.42,0.48)
    out=filt(out,'bandpass',[500,5000],2);return out/np.abs(out).max()*vol
def slide(vol=0.3,d=0.28):  # 장지문 드르륵 탁
    n=filt(noise(d),'bandpass',[300,2200],2);t=np.arange(len(n))/SR;x=n*(0.5+0.5*np.sign(np.sin(2*np.pi*38*t)))*np.linspace(0.4,1,len(n))
    out=np.zeros(int((d+0.2)*SR));place(out,x/np.abs(x).max()*0.6,0);place(out,thud(0.9),d-0.01);return out*vol
def unsheathe(vol=0.35,d=1.0):  # 스르릉
    n=int(d*SR);t=np.arange(n)/SR;x=np.zeros(n)
    for f,g in[(2150,0.5),(3320,0.4),(4780,0.35),(6100,0.2)]:
        ff=f*(1+0.10*np.clip(t/0.45,0,1));x+=np.sin(2*np.pi*np.cumsum(ff)/SR)*g
    x*=np.minimum(1,t/0.35)**1.5*np.exp(-np.maximum(0,t-0.42)/0.3)
    s=filt(noise(d),'bandpass',[2500,9000],2)*np.where(t<0.45,np.sin(np.pi*np.clip(t/0.45,0,1)),0)*1.2
    x=x+s;return x/np.abs(x).max()*vol
def crash(vol=0.6):
    x=np.zeros(int(1.1*SR));place(x,boom(0.7),0)
    for k in range(9): place(x,filt(noise(0.09),'bandpass',[500,4500],2)*env(int(0.09*SR),0.0005,0.02)*(0.9-k*0.07),0.02+k*0.055+rs.random()*0.03)
    return x/np.abs(x).max()*vol
def latch(vol=0.35):  # 달칵
    x=np.zeros(int(0.3*SR));c=filt(noise(0.03),'bandpass',[900,4500],2)*env(int(0.03*SR),0.0004,0.006);place(x,c,0);place(x,c*1.3,0.1);place(x,sine(300,180,0.06,0.02)*0.5,0.1);return x/np.abs(x).max()*vol
def cricket(dur,vol=0.02):
    t=np.arange(int(dur*SR))/SR;return np.sin(2*np.pi*4300*t)*(np.sin(2*np.pi*22*t)>0)*(np.sin(2*np.pi*0.9*t)>0.1)*vol
def bird(vol=0.05): return chirp(vol)
def snore(vol=0.08):
    x=filt(noise(0.9),'bandpass',[120,700],2);t=np.arange(len(x))/SR;x=x*(0.5+0.5*np.sin(2*np.pi*24*t))*np.sin(np.pi*t/0.9);return x/np.abs(x).max()*vol
def armyrun(dur,vol=0.14):
    return steps(dur,0.045,vol)
def rustlex(dur,vol):
    out=np.zeros(int(dur*SR));t=0
    while t<dur-0.08: place(out,filt(noise(0.06),'bandpass',[900,5000],2)*env(int(0.06*SR),0.004,0.02),t);t+=0.012+rs.random()*0.02
    return out/np.abs(out).max()*vol
def popk(vol=0.12): return sine(900,1800,0.08,0.03,0.001)*vol
def sad(vol=0.1): return np.concatenate([sine(420,390,0.16,0.12),sine(330,250,0.35,0.18)])*vol
def tapw(vol): return thud(vol)
def scratchlow(vol): return sine(500,180,0.4,0.25,0.01)*vol
LEAD=0.1
def tok(vol=0.4):  # 곤장 '톡' (나무 살짝)
    x=np.zeros(int(0.25*SR));place(x,sine(880,620,0.09,0.018,0.0005),0);place(x,sine(1450,1200,0.05,0.008,0.0005)*0.5,0);place(x,filt(noise(0.02),'bandpass',[800,4000],2)*env(int(0.02*SR),0.0003,0.004)*0.5,0);return x/np.abs(x).max()*vol
def swish(d,vol):  # 곤장 내려오는 바람(점점 커지다 뚝)
    x=filt(noise(d),'bandpass',[180,1400],2);t=np.linspace(0,1,len(x));x=x*t**2.2;x[-300:]*=np.linspace(1,0,300);return x/np.abs(x).max()*vol
def waves(dur,vol=0.05,per=3.2):
    x=filt(noise(dur),'bandpass',[180,2600],2);t=np.arange(len(x))/SR;x=x*(0.25+0.75*np.sin(np.pi*t/per)**4);return x/np.abs(x).max()*vol
def gull(vol=0.08):
    out=np.zeros(int(1.0*SR))
    for k in range(3): place(out,(lambda n:np.sin(2*np.pi*np.cumsum(np.linspace(1500,1050,n)*(1+0.05*np.sin(np.linspace(0,60,n))))/SR)*np.sin(np.pi*np.linspace(0,1,n)))(int(0.2*SR)),k*0.27)
    return out/np.abs(out).max()*vol
def stone(vol=0.3):
    x=np.zeros(int(0.3*SR));place(x,thud(1.0),0);place(x,filt(noise(0.03),'bandpass',[900,5000],2)*env(int(0.03*SR),0.0004,0.007)*0.8,0);return x/np.abs(x).max()*vol
def fw(vol=0.25):  # 불꽃놀이
    x=np.zeros(int(1.2*SR));place(x,boom(0.6),0);c=(rs.random(int(0.9*SR))>0.9985)*rs.standard_normal(int(0.9*SR))*np.linspace(1,0,int(0.9*SR));place(x,filt(c,'highpass',1500)*2,0.12);return x/np.abs(x).max()*vol
def stampx(vol=0.6):
    x=np.zeros(int(1.0*SR));place(x,bigdrum(0.9),0);place(x,thud(0.7),0);return x/np.abs(x).max()*vol
def crowd(dur,vol=0.03):
    x=filt(noise(dur),'bandpass',[250,1100],2);t=np.arange(len(x))/SR;x=x*(0.6+0.25*np.sin(2*np.pi*3.1*t)+0.15*np.sin(2*np.pi*5.3*t+1));return x/np.abs(x).max()*vol
def creak(d=0.7,vol=0.2):  # 끼이익
    n=int(d*SR);t=np.arange(n)/SR;f=180+90*np.sin(2*np.pi*0.9*t)+40*t/d;ph=np.cumsum(f)/SR;x=((ph%1)<0.12)*1.0;x=filt(x-x.mean(),'bandpass',[500,2600],2)*np.sin(np.pi*np.linspace(0,1,n))**0.5;return x/np.abs(x).max()*vol
def heaven(d=1.8,vol=0.14):  # 천국 '아~' 화음(효과음)
    n=int(d*SR);t=np.arange(n)/SR;x=sum(np.sin(2*np.pi*f*t*(1+0.002*np.sin(2*np.pi*5*t)))*g for f,g in[(523.3,1),(659.3,.8),(784,.8),(1046.5,.5)]);x*=np.minimum(1,t/0.25)*np.minimum(1,(d-t)/0.6);return x/np.abs(x).max()*vol
def thunder(vol=0.6):
    x=np.zeros(int(2.0*SR));place(x,filt(noise(0.25),'highpass',900)*env(int(0.25*SR),0.0005,0.05),0);y=filt(brown(2.0),'lowpass',420)*env(int(2.0*SR),0.004,0.6);place(x,y/np.abs(y).max()*1.4,0.02);return x/np.abs(x).max()*vol
def chopx(vol=0.5):  # 장작 쩍
    x=np.zeros(int(0.5*SR));place(x,thud(1.0),0);place(x,filt(noise(0.05),'bandpass',[700,4500],2)*env(int(0.05*SR),0.0004,0.012)*1.4,0);place(x,tok(0.6),0.1);place(x,tok(0.45),0.17);return x/np.abs(x).max()*vol
def huff(vol=0.12):  # 낑낑
    x=filt(noise(0.32),'bandpass',[350,1500],2)*np.sin(np.pi*np.linspace(0,1,int(0.32*SR)))**2;return x/np.abs(x).max()*vol
def buk(vol=0.6,big=0):  # 전쟁 북 '둥!!' (폰 스피커에서도 들리게 중음 포함)
    d=1.5 if big else 1.0;k=0.72 if big else 1.0;n=int(d*SR);x=np.zeros(n)
    for f0,f1,de,g in[(150*k,78*k,0.30*(1.6 if big else 1),1.0),(262*k,170*k,0.16,0.55),(420*k,300*k,0.07,0.35)]:
        s=sine(f0,f1,d,de,0.0015);x+=s[:n]*g
    a=filt(noise(0.09),'bandpass',[250,2600],2)*env(int(0.09*SR),0.0005,0.014)*0.55;x[:len(a)]+=a
    x=np.tanh(x*1.5);return fadeout(x/np.abs(x).max()*vol,0.1)
def far(x,f=700,vol=0.3):  # 산 너머에서 들리는 소리(먹먹 + 메아리)
    y=filt(np.concatenate([x,np.zeros(int(0.7*SR))]),'lowpass',f,2);z=y.copy()
    for d,g in[(0.19,0.4),(0.4,0.22)]: k=int(d*SR);z[k:]+=y[:-k]*g
    return z/np.abs(z).max()*vol

def ding2(vol=0.22):  # 메시지 도착 띠링
    x=np.zeros(int(0.6*SR));place(x,sine(1568,1568,0.3,0.1,0.002),0);place(x,sine(2093,2093,0.4,0.14,0.002),0.09);return x*vol
def bark(vol=0.3):  # 멍!
    n=int(0.16*SR);t=np.arange(n)/SR;f=np.interp(t,[0,0.04,0.16],[420,760,360]);ph=2*np.pi*np.cumsum(f)/SR
    x=(np.sin(ph)+0.6*np.sin(2*ph)+0.4*np.sin(3*ph)+0.25*np.sin(5*ph))*np.sin(np.pi*np.linspace(0,1,n))**0.5+filt(noise(0.16),'bandpass',[500,2500],2)[:n]*0.25*env(n,0.004,0.05);return x/np.abs(x).max()*vol
def whistle(vol=0.25,d=0.55):  # 호루라기 삐익
    n=int(d*SR);t=np.arange(n)/SR;f=2850+130*np.sign(np.sin(2*np.pi*34*t));x=np.sin(2*np.pi*np.cumsum(f)/SR)*(0.65+0.35*np.sin(2*np.pi*34*t))*np.minimum(1,t/0.02)*np.minimum(1,(d-t)/0.05)
    return (x+filt(noise(d),'bandpass',[2200,5200],2)[:n]*0.15)*vol
def boots(dur,rate,vol):  # 발맞춘 군화 척척
    out=np.zeros(int(dur*SR));t=0;k=0
    while t<dur-0.12:
        for j in range(5): place(out,filt(noise(0.07),'bandpass',[140,1500],2)*env(int(0.07*SR),0.0005,0.016)*(1 if k%2 else .85),t+rs.random()*0.018)
        place(out,sine(120,60,0.12,0.03,0.001)*2.2,t);t+=rate;k+=1
    return out/np.abs(out).max()*vol
def switch(vol=0.3): return latch(vol)
def sniff(vol=0.1):
    x=filt(noise(0.28),'bandpass',[900,3800],2);t=np.linspace(0,1,len(x));return x*np.sin(np.pi*t)**1.5/np.abs(x).max()*vol
def giggle(dur,vol=0.05):  # 여러 명 킥킥(숨소리)
    out=np.zeros(int(dur*SR));t=0
    while t<dur-0.15:
        place(out,filt(noise(0.07),'bandpass',[500+rs.random()*500,2600],2)*np.sin(np.pi*np.linspace(0,1,int(0.07*SR)))*(0.5+rs.random()*0.5),t);t+=0.085+rs.random()*0.05
    return out/np.abs(out).max()*vol
def sfx(si,ev):
    T=info[si]['len']+0.25+(0.3 if si==len(SC)-1 else 0);L=info[si]['lines']
    vt=lambda n,k=0:LEAD+L[n][0]+k;end=lambda n,k=0:LEAD+L[n][0]+L[n][1]+k
    b=np.zeros(int(T*SR));k=KEY[si];p=lambda x,t:place(b,x,max(0,t));E=lambda n,v:ev.__setitem__(n,round(max(0,v),3)) or ev[n]
    if k=='run':
        p(crash(0.4),0.0);p(whoosh(0.3,0.15),0.0);E('up',0.34);p(rustlex(0.5,0.14),0.34);p(stampx(0.18),0.82);p(rumble(end('n1'),0.05),0)
        E('walk',vt('n1',-0.05));
        t=ev['walk']+0.1
        while t<end('n1')-0.1: p(thud(0.2),t);p(tap(0.06),t);t+=0.48
        E('k2',vt('q1',-0.1));p(stampx(0.18),vt('q1',-0.06));E('yo',vt('yo',-0.06));p(whoosh(0.3,0.2),ev['yo']-0.06);E('chip',ev['yo']+0.35);p(ping(0.15),ev['chip']);E('h8',vt('h8',-0.3));p(popk(0.1),ev['h8'])
        E('jo',end('h8',0.1));p(wind(1.0,0.04),ev['jo']);E('soft',vt('q2',-0.45));E('cut',vt('q3',-0.55));p(whoosh(0.35,0.16),ev['cut']-0.05);p(scribble(0.45,0.12),ev['cut']+0.05);E('q3',vt('q3',0));p(tok(0.2),vt('q3',0.95));E('re',vt('t9',-0.06));E('bk',end('t9',0.1));E('c2',ev['bk']+0.1);p(ping(0.2),ev['c2']);p(stick(0.18),ev['c2']);p(giggle(1.0,0.06),ev['bk'])
    elif k=='night':
        E('off',end('k4',0.16));p(switch(0.45),ev['off']);p(cricket(vt('k5',-0.1)-ev['off']-0.1,0.02),ev['off']+0.15);E('eye',vt('h2',-0.42));p(popk(0.10),ev['eye']);E('t1',vt('t1',-0.1));p(popk(0.10),ev['t1']);p(rustlex(0.25,0.05),ev['eye']+0.1)
        E('bang',vt('k5',-0.14));p(crash(0.34),ev['bang']);E('fake',ev['bang']+0.02);p(rustlex(0.2,0.1),ev['bang']+0.05);E('sil',end('k5',0.12));p(snore(0.07),ev['sil']+0.1);p(cricket(1.0,0.015),ev['sil']+0.15)
        E('sit',vt('k6',-0.62));p(creak(0.3,0.06),ev['sit']);p(rustlex(0.3,0.06),ev['sit']+0.1);E('am',end('k6',0.25));p(whoosh(0.35,0.16),ev['am']-0.06);p(ping(0.13),ev['am']+0.35);E('chip',ev['am']+0.35);p(giggle(T-ev['am'],0.10),ev['am']);p(bird(0.04),ev['am']+1.2)
    elif k=='march':
        p(boots(vt('h3',-0.12),0.36,0.26),0);p(wind(T,0.04),0);E('h3',vt('h3',-0.1));E('dog',end('h3',0.06));p(bark(0.26),ev['dog']+0.14);p(bark(0.22),ev['dog']+0.4)
        E('mad',vt('k12',-0.16));p(stampx(0.2),vt('k12',-0.02));E('fz',end('k12',0.06));p(huff(0.05),ev['fz']+0.15);p(wind(0.8,0.05),ev['fz']);E('k8',vt('k8',-0.05));p(sparkle(0.14),ev['k8']);p(bark(0.12),end('k8',0.1))
        E('sun',vt('n2',-0.16));p(whoosh(0.35,0.14),ev['sun']-0.05);E('chip',ev['sun']+0.55);p(ping(0.13),ev['chip']);p(bird(0.05),ev['sun']+0.5);p(bark(0.12),ev['sun']+1.6);p(giggle(T-ev['sun'],0.04),ev['sun'])
    elif k=='letter':
        p(bird(0.04),0.2);p(sniff(0.12),0.2);p(sniff(0.12),0.55);E('grab',vt('k9',-0.16));p(whoosh(0.22,0.2),ev['grab']-0.04);p(rustlex(0.14,0.16),ev['grab']);E('read',end('k9',0.14));p(rustlex(0.2,0.08),ev['read']);p(wind(1.5,0.03),ev['read'])
        E('lip',vt('k10',-0.55));p(huff(0.06),ev['lip']+0.1);p(huff(0.07),ev['lip']+0.33);E('cry',vt('k10',0));E('pat',vt('h4',-0.25));p(tapw(0.12),ev['pat']+0.1);p(tapw(0.12),ev['pat']+0.5);p(tapw(0.12),ev['pat']+0.9)
        E('week',vt('n3',-0.2));p(whoosh(0.35,0.14),ev['week']-0.05);E('pour',ev['week']+0.15);p(rustlex(1.3,0.16),ev['pour']);E('env',vt('n3',1.25));p(stick(0.25),ev['env']);E('chip',ev['env']+0.5);p(ping(0.13),ev['chip'])
    elif k=='end':
        p(wind(T,0.03),0);p(creak(0.7,0.14),0.0);E('sob',0.1);p(sniff(0.1),0.2);E('step',end('k13',0.15));p(steps(1.0,0.16,0.16),ev['step']);E('sneak',ev['step']+1.05);p(rustlex(0.25,0.08),ev['sneak']+0.15);p(sniff(0.12),ev['sneak']+0.35);E('mk',ev['sneak']+0.6);p(popk(0.12),ev['mk'])
        ev['C']=[round(ev['mk']+0.3+i*0.16,3) for i in range(4)]
        for c in ev['C']: p(click(0.16),c)
        E('tap',ev['mk']+1.35);p(stick(0.28),ev['tap']);p(whoosh(0.3,0.14),ev['tap']+0.08);E('out',ev['tap']+0.42);ev['D']=[round(ev['out']+0.3+i*0.07,3) for i in range(3)]
        for d in ev['D']: p(ding2(0.16),d)
        E('ph',ev['D'][0]+0.1);E('m2',ev['ph']+1.15);p(ding2(0.16),ev['m2']);E('turn',vt('h5',-0.25));E('back',vt('h5',0.28));p(sniff(0.14),ev['back']+0.15);p(sniff(0.12),ev['back']+0.5)
        E('dark',vt('k4b',-0.3));p(cricket(vt('k6b')-ev['dark'],0.016),ev['dark'])
        for n in('k4b','h2b','t1b','k6b'): p(ding2(0.13),vt(n,-0.12))
        E('burst',end('k6b',0.3));ev['M']=[round(ev['burst']+x,3) for x in(0,0.3,0.56,0.8,1.0,1.18,1.34,1.58)]
        for i,m in enumerate(ev['M']): p(ding2(0.15+0.008*i),m)
        t=ev['M'][-1]+0.3
        while t<ev['M'][-1]+1.3: p(ding2(0.07),t);t+=0.11
        E('room',vt('n4',-0.15));p(whoosh(0.35,0.14),ev['room']-0.05);E('chip',ev['room']+0.6);p(ping(0.13),ev['chip']);p(giggle(T-ev['room'],0.05),ev['room']);p(rooster(0.16),end('n4',0.1));E('end',end('n4',0.55));p(ding(0.1),ev['end'])
    save(b,f'audio/x{si+1}.wav')
for si in range(len(SC)):
    ev={};sfx(si,ev);info[si]['ev']=ev
json.dump(info,open('audio/timing.json','w'),ensure_ascii=False,indent=1);json.dump([x['len'] for x in info],open('voice.json','w'))
for i,x in enumerate(info): print(i,x['len'],x['lines'],x['ev'])
print('total',round(sum(x['len']+0.25 for x in info)+0.3,2))
