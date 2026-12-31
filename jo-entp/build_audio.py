# ENTP 조선시대편(심심한 왕의 북) — 장면별 음성 + 효과음(BGM 없음) + audio/timing.json
from audiolib import *
SC=[
 [('j1',0.85),('n1',0.12),('k1',0.8),('j2',0.35),('k2',0.55)],
 [('j3',0.8),('k3',0.5),('j4',0.65)],
 [('s1',1.4),('j5',0.6),('s2',1.0)],
 [('e1',0.6),('k4',0.45),('e2',1.75)],
 [('j6',1.0),('k5',0.3),('k6',1.15),('k7',2.2),('k8',0.4)],
]
KEY=['run','two','again','envoy','end']
POST={0:0.6,1:1.7,2:2.1,3:0.9,4:3.9}
SPEED={'n1':1.12,'j1':1.05,'j2':1.08,'j3':1.0,'j4':1.05,'j5':1.0,'j6':1.08,'k1':1.0,'k2':1.0,'k3':1.0,'k4':1.0,'k5':1.0,'k6':1.0,'k7':1.05,'k8':1.05,'s1':1.05,'s2':1.0,'e1':1.05,'e2':1.05}
LOUD=('j1','s1','e1','j6','k8');INNER=();ALIAS={};CH={}
TARGET=0.115
TRIM={}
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
    if name=='s2': c=int(0.62*SR); g=np.ones(len(x)); g[:c]=2.0; g[c:c+2400]=np.linspace(2,1,2400); x=np.clip(x*g,-0.9,0.9)
    n=min(len(x),int(0.05*SR)); x[-n:]*=np.linspace(1,0,n)
    return x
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
def sfx(si,ev):
    T=info[si]['len']+0.25+(0.3 if si==len(SC)-1 else 0);L=info[si]['lines']
    vt=lambda n,k=0:LEAD+L[n][0]+k;end=lambda n,k=0:LEAD+L[n][0]+L[n][1]+k
    b=np.zeros(int(T*SR));k=KEY[si];p=lambda x,t:place(b,x,max(0,t));E=lambda n,v:ev.__setitem__(n,round(max(0,v),3)) or ev[n]
    chips=lambda t:(p(ping(0.13),t))
    if k=='run':
        ev['H']=[0.03,0.27,0.51]
        for h in ev['H']: p(buk(0.62),h)
        p(fire(T,0.02),0);p(wind(T,0.04),0);E('run',0.74);p(steps(end('n1')-0.74,0.03,0.16),0.74);p(rumble(end('n1')-0.74,0.07),0.74)
        E('stop',vt('j1',-0.12));p(scratch(0.10),ev['stop']);E('ask',vt('j1',0.62));E('wide',vt('n1',-0.06));p(whoosh(0.4,0.16),ev['wide']-0.05)
        E('king',vt('k1',-0.62));p(tok(0.12),ev['king']+0.1);E('j2',vt('j2',-0.16));E('k2',vt('k2',-0.36));E('chip',ev['wide']+0.6);chips(ev['chip'])
    elif k=='two':
        p(fire(T,0.018),0);p(cricket(T,0.012),0);p(rumble(end('j3'),0.10),0);p(rustlex(0.6,0.035),0.05);E('k3',vt('k3',-0.3));p(huff(0.10),ev['k3']+0.05)
        E('up',vt('j4',-0.4));p(popk(0.16),ev['up']+0.05);p(sparkle(0.14),ev['up']+0.12);E('give',end('j4',0.12));p(rustlex(0.15,0.12),ev['give']);E('wind',ev['give']+0.22);p(whoosh(0.42,0.2),ev['wind'])
        ev['H']=[round(ev['give']+0.62,3)];p(buk(0.85),ev['H'][0]);p(boom(0.12),ev['H'][0]);E('joy',ev['H'][0]+0.42);p(sparkle(0.12),ev['joy']+0.05)
    elif k=='again':
        p(cricket(0.5,0.02),0);p(snore(0.09),0.0);ev['F']=[0.42];p(far(buk(0.8),900,0.6),0.42);E('eye',0.55);p(popk(0.14),0.6);E('jump',0.82);p(rustlex(0.2,0.14),0.82)
        E('run',0.98);p(steps(end('s1')-0.98,0.03,0.17),0.98);p(rumble(end('s1')-0.98,0.06),0.98);E('gen',vt('j5',-0.46));p(tok(0.12),ev['gen']+0.1);E('chip',ev['gen']+0.12);chips(ev['chip'])
        E('sol',vt('s2',-0.72));p(wind(1.0,0.05),ev['gen']+0.6);E('look',ev['sol']+0.22);E('line',end('s2',0.1));p(whoosh(0.3,0.14),ev['line']-0.04)
        ev['H']=[round(ev['line']+0.24+i*0.25,3) for i in range(6)]
        for i,h in enumerate(ev['H']): p(buk(0.42+0.05*i),h)
    elif k=='envoy':
        p(crash(0.5),0.0);p(bird(0.05),0.3);E('close',vt('e1',0.98));p(stampx(0.22),vt('e1',0.02));E('bow',vt('k4',-0.24));p(rustlex(0.2,0.10),ev['bow']);E('sil',end('k4',0.22));p(wind(1.2,0.06),ev['sil'])
        E('look',ev['sil']+0.34);p(popk(0.10),ev['look']);p(sparkle(0.14),ev['look']+0.44);E('e2',vt('e2',-0.3));p(steps(0.3,0.12,0.12),ev['e2']-0.02);E('react',end('e2',0.1));p(ting(0.12),ev['react']+0.05);p(sparkle(0.1),ev['react']+0.1);E('chip',0.42);chips(0.42)
    elif k=='end':
        p(cricket(T,0.012),0);p(fire(T,0.016),0);ev['F']=[0.03,0.31,0.59]
        for h in ev['F']: p(far(buk(0.8),800,0.5),h)
        E('j6',vt('j6',-0.22));p(unsheathe(0.2,0.8),ev['j6']);E('k5',vt('k5',-0.12));E('ear',end('k5',0.12));f=[round(ev['ear']+0.22,3),round(ev['ear']+0.5,3)];ev['F']+=f
        for h in f: p(far(buk(0.8),800,0.42),h)
        E('k6',vt('k6',-0.1));E('hit',end('k6',0.12));ev['H']=[round(ev['hit']+0.4,3)];p(whoosh(0.35,0.16),ev['hit']+0.1);p(buk(0.75),ev['H'][0])
        E('env',ev['H'][0]+0.42);p(whoosh(0.3,0.12),ev['env']-0.05);ev['V']=[round(ev['env']+0.3,3),round(ev['env']+0.47,3)]
        for h in ev['V']: p(buk(0.62),h)
        E('k7',vt('k7',-0.3));E('k8',vt('k8',-0.1));E('big',end('k8',0.12));p(rumble(1.1,0.22),ev['big']);p(creak(0.8,0.1),ev['big']+0.1);p(whoosh(0.4,0.16),ev['big']-0.04)
        ev['G']=[round(ev['big']+1.25,3)];p(whoosh(0.5,0.24),ev['G'][0]-0.42);p(buk(0.98,1),ev['G'][0]);p(boom(0.3),ev['G'][0]);E('end',ev['G'][0]+0.85);p(ding(0.1),ev['end'])
    save(b,f'audio/x{si+1}.wav')
for si in range(len(SC)):
    ev={};sfx(si,ev);info[si]['ev']=ev
json.dump(info,open('audio/timing.json','w'),ensure_ascii=False,indent=1);json.dump([x['len'] for x in info],open('voice.json','w'))
for i,x in enumerate(info): print(i,x['len'],x['lines'],x['ev'])
print('total',round(sum(x['len']+0.25 for x in info)+0.3,2))
