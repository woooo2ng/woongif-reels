# INFP 조선시대편(곤장) — 장면별 음성(v{i}.wav) + 효과음(x{i}.wav, BGM 없음) + audio/timing.json
from audiolib import *
SC=[
 [('s1',0.0),('n1',0.12),('j1',0.12),('j2',1.35)],
 [('s2',0.1),('p1',0.2),('p2',0.95),('p3',0.3),('j3',0.2),('n2',0.2)],
 [('s3',0.1),('s4',1.75),('n3',0.3)],
 [('j4',0.45),('p4',0.2),('s5',0.2),('n4',0.3)],
 [('g1',1.35),('g2',0.1),('j5',0.2),('n5',0.4)],
]
KEY=['hook','act','satto','night','shop']
POST={0:0.35,1:0.25,2:0.3,3:0.95,4:2.0}
SPEED={'n1':1.12,'n2':1.12,'n3':1.12,'n4':1.1,'n5':1.08,'s1':1.05,'s2':1.05,'s3':1.05,'s4':1.0,'s5':1.05,'j1':1.0,'j2':1.0,'j3':1.05,'j4':1.05,'j5':1.0,'p1':1.08,'p2':1.0,'p3':1.05,'p4':1.05,'g1':1.05,'g2':1.05}
LOUD=('s1','s2','s3','j1');INNER=('p1','j4','p4','s5')
TARGET=0.115
def loadv(name):
    sp=SPEED.get(name,1.1)
    raw=subprocess.check_output(['ffmpeg','-loglevel','error','-i',f'lines/{name}.wav','-af',f'atempo={sp}','-f','f32le','-ac','1','-ar',str(SR),'-'])
    x=np.frombuffer(raw,np.float32).copy()
    a=np.where(np.abs(x)>0.006)[0]; x=x[max(0,a[0]-1200):a[-1]+6000]
    fr=int(0.03*SR); r=np.array([np.sqrt(np.mean(x[i*fr:(i+1)*fr]**2)) for i in range(len(x)//fr)]); act=np.sqrt(np.mean(r[r>r.max()*0.15]**2))
    g=TARGET/act
    if name in LOUD: g*=1.0
    if name in INNER: g*=1.25
    x=x*g; pk=np.abs(x).max()
    if pk>0.9: x=np.tanh(x/pk*1.3)/np.tanh(1.3)*0.9
    if name in INNER:  # 속마음: 가벼운 울림
        y=np.concatenate([x,np.zeros(int(0.25*SR))]); 
        for d,gg in[(0.045,0.28),(0.09,0.18),(0.15,0.1)]: k=int(d*SR); y[k:k+len(x)]+=x*gg
        x=y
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
def sfx(si,ev):
    T=info[si]['len']+0.25+(0.3 if si==len(SC)-1 else 0);L=info[si]['lines']
    vt=lambda n,k=0:LEAD+L[n][0]+k;end=lambda n,k=0:LEAD+L[n][0]+L[n][1]+k
    b=np.zeros(int(T*SR));k=KEY[si];p=lambda x,t:place(b,x,max(0,t));E=lambda n,v:ev.__setitem__(n,round(max(0,v),3)) or ev[n]
    if k=='hook':
        E('stop',end('j1',0.02));E('tok',ev['stop']+0.72)
        fr=np.zeros(int(T*SR));f=fire(ev['stop'],0.035);place(fr,f,0);b+=fr
        p(bigdrum(0.6),0.0);p(boom(0.3),0.0)
        E('wide',0.1+0.86);p(bigdrum(0.6),ev['wide']);p(whoosh(0.3,0.14),ev['wide']-0.05)
        E('pov',vt('n1',L['n1'][1]*0.56));p(whoosh(0.35,0.12),ev['pov']-0.05)
        t0=ev['wide']+0.62;i=0
        while t0<vt('j1')-0.05: p(bigdrum(0.26+0.03*i),t0);t0+=max(0.24,0.62-0.07*i);i+=1
        E('swing',vt('j1',-0.02));d=ev['stop']-ev['swing'];p(swish(d,0.34),ev['swing']);p(bigdrum(0.5),ev['swing'])
        p(tok(0.42),ev['tok']);E('chip',ev['tok']+0.18);p(ping(0.1),ev['chip']);E('face',vt('j2',-0.12))
        p(chirp(0.03),ev['stop']+0.35)
    elif k=='act':
        p(bigdrum(0.4),0.05);p(fire(end('s2'),0.03),0)
        E('pris',vt('p1',-0.12));E('side',end('p1',0.05));E('tok',ev['side']+0.36);p(tok(0.42),ev['tok']);E('back',vt('p2',-0.18))
        E('ham',vt('p3',-0.03));p(steps(1.6,0.11,0.12),ev['ham']+0.1);p(ping(0.1),E('chip',vt('p3',L['p3'][1]*0.45)))
        E('cry',vt('j3',-0.12));p(thud(0.3),ev['cry']+0.1);p(tapw(0.15),ev['cry']+0.3)
        E('both',vt('n2',-0.08));p(whoosh(0.3,0.08),ev['both']);E('two',vt('n2',L['n2'][1]*0.52))
    elif k=='satto':
        p(steps(0.8,0.13,0.2),0.0);E('push',vt('s3',0.12));p(whoosh(0.25,0.14),ev['push']);p(rustlex(0.35,0.1),ev['push'])
        E('up',vt('s3',L['s3'][1]*0.38));p(whoosh(0.35,0.16),ev['up']);p(bigdrum(0.45),ev['up'])
        for q in range(4): p(bigdrum(0.3+0.05*q),ev['up']+0.55+q*0.3)
        E('hold',end('s3',0.05));E('shut',ev['hold']+0.35);p(swish(0.5,0.3),ev['shut'])
        E('cush',ev['shut']+0.55);p(rustlex(0.3,0.16),ev['cush']);p(thud(0.2),ev['cush']+0.12)
        E('care',vt('s4',-0.1))
        E('all',vt('n3',-0.08))
        for q in range(3): p(rustlex(0.16,0.09),E('c%d'%(q+1),ev['all']+0.35+q*0.55));p(popk(0.13),ev['c%d'%(q+1)])
        p(ping(0.1),E('chip',ev['c3']+0.1))
    elif k=='night':
        p(cricket(T,0.014),0);p(wind(T,0.012),0)
        E('a',vt('j4',-0.12));E('b',vt('p4',-0.1));E('c',vt('s5',-0.1));E('all',vt('n4',-0.1))
        for n in 'abc': p(popk(0.09),ev[n])
        p(ping(0.1),E('chip',vt('n4',0.5)))
        E('kick',end('n4',0.06));p(whoosh(0.3,0.2),ev['kick']);p(rustlex(0.45,0.2),ev['kick']);p(thud(0.3),ev['kick']+0.42)
    elif k=='shop':
        p(chirp(0.05),0.15);p(chirp(0.04),0.8);p(chirp(0.04),end('j5',0.6));p(wind(T,0.01),0)
        E('t0',0.12);E('dt',0.3);q=0
        while ev['t0']+q*0.3<vt('n5',-0.1): p(tok(0.26 if q<4 else 0.12),ev['t0']+q*0.3);q+=1
        E('face',vt('g1',-0.15));p(sparkle(0.09),ev['face']+0.1);E('up',vt('g2',0.3));E('poj',vt('j5',-0.12))
        E('wide',vt('n5',-0.12));p(whoosh(0.4,0.1),ev['wide']);p(ping(0.11),E('chip',vt('n5',0.45)))
        E('sign',vt('n5',L['n5'][1]*0.44));p(tapw(0.2),ev['sign']+0.1);E('flip',ev['sign']+0.32);p(whoosh(0.2,0.12),ev['flip']);p(latch(0.3),ev['flip']+0.22);p(ding(0.2),ev['flip']+0.3)
        E('end',end('n5',0.15));p(ding(0.13),ev['end'])
    save(b,f'audio/x{si+1}.wav')
for si in range(len(SC)):
    ev={};sfx(si,ev);info[si]['ev']=ev
json.dump(info,open('audio/timing.json','w'),ensure_ascii=False,indent=1);json.dump([x['len'] for x in info],open('voice.json','w'))
for i,x in enumerate(info): print(i,x['len'],x['lines'],x['ev'])
print('total',round(sum(x['len']+0.25 for x in info)+0.3,2))
