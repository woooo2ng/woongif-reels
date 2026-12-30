# ENTJ 조선시대편(유배) — 장면별 음성(v{i}.wav) + 효과음(x{i}.wav, BGM 없음) + audio/timing.json
from audiolib import *
SC=[
 [('k1',0.0),('n1',0.12),('k2',0.1),('p1',0.5),('k3',0.3),('p2',0.2),('k4',0.3)],
 [('s1',0.2),('p3',0.85),('s2',0.12),('p4',0.3),('p4b',0.15)],
 [('s3',0.3),('p5',0.2),('s4',1.0),('s5',0.15),('n2',0.35)],
 [('k5',0.35),('c1',1.35),('k6',0.4),('c2',0.25)],
 [('k7',0.45),('k8',0.3),('p1b',0.4),('p3b',0.95),('n3',1.0),('n4',0.12),('p6',0.35),('d1',0.0),('p7',0.75)],
]
KEY=['hook','island','wall','city','loop']
POST={0:0.3,1:1.0,2:0.6,3:0.6,4:1.8}
SPEED={'n1':1.13,'n2':1.13,'n3':1.12,'n4':1.1,'k1':1.05,'k2':1.12,'k3':1.05,'k4':1.0,'k5':1.05,'k6':1.0,'k7':1.05,'k8':1.05,'p1':1.05,'p1b':1.05,'p2':1.05,'p3':1.0,'p3b':1.0,'p4':1.1,'p4b':1.08,'p5':1.05,'p6':1.1,'p7':1.03,'s1':1.08,'s2':1.0,'s3':1.05,'s4':1.1,'s5':1.05,'c1':1.02,'c2':1.05,'d1':1.05}
LOUD=('k1','k2','k5','k8','p7');INNER=();ALIAS={'p1b':'p1','p3b':'p3'}
TARGET=0.115
def loadv(name):
    if name=='all':  # 합창: 자객·대감·왕 + 피치 변형
        P=[('a7',1.0,1),('d4',1.0,1),('k4',1.0,.9),('a7',0.88,.6),('d4',1.13,.6),('k4',0.9,.6),('a7',1.12,.5),('d4',0.9,.5)];y=np.zeros(int(2.2*SR))
        for i,(n,pt,g) in enumerate(P):
            raw=subprocess.check_output(['ffmpeg','-loglevel','error','-i',f'lines/{n}.wav','-af',f'asetrate={int(SR*pt)},aresample={SR},atempo={1.05/pt:.3f}','-f','f32le','-ac','1','-ar',str(SR),'-']);x=np.frombuffer(raw,np.float32).copy();a=np.where(np.abs(x)>0.01)[0];x=x[max(0,a[0]-600):a[-1]+3000];place(y,x/np.sqrt(np.mean(x**2))*0.06*g,0.0+0.035*(i%4))
        a=np.where(np.abs(y)>0.004)[0];y=y[:a[-1]+4000];y=np.tanh(y/np.abs(y).max()*1.6)/np.tanh(1.6)*0.58;return y
    sp=SPEED.get(name,1.1)*1.1
    raw=subprocess.check_output(['ffmpeg','-loglevel','error','-i',f'lines/{ALIAS.get(name,name)}.wav','-af',f'atempo={sp}','-f','f32le','-ac','1','-ar',str(SR),'-'])
    x=np.frombuffer(raw,np.float32).copy()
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
def sfx(si,ev):
    T=info[si]['len']+0.25+(0.3 if si==len(SC)-1 else 0);L=info[si]['lines']
    vt=lambda n,k=0:LEAD+L[n][0]+k;end=lambda n,k=0:LEAD+L[n][0]+L[n][1]+k
    b=np.zeros(int(T*SR));k=KEY[si];p=lambda x,t:place(b,x,max(0,t));E=lambda n,v:ev.__setitem__(n,round(max(0,v),3)) or ev[n]
    if k=='hook':
        p(bigdrum(0.62),0.0);p(whoosh(0.3,0.16),0.0);E('wide',vt('k1',L['k1'][1]*0.36));p(whoosh(0.3,0.16),ev['wide']-0.05)
        E('stamp',vt('k1',L['k1'][1]*0.63));p(stampx(0.62),ev['stamp']);E('pri',vt('n1',-0.08));p(whoosh(0.25,0.1),ev['pri'])
        t0=vt('n1',0.3);i=0
        while t0<end('n1',0): p(bigdrum(0.16+0.02*i),t0);t0+=max(0.3,0.62-0.06*i);i+=1
        E('k2',vt('k2',-0.08));p(bigdrum(0.45),ev['k2']);E('p1',end('k2',0.08));E('lift',vt('p1',-0.22));p(popk(0.16),ev['lift'])
        E('k3',vt('k3',-0.12));p(whoosh(0.18,0.07),ev['k3']);E('p2',vt('p2',-0.1));E('gl',end('p2',-0.5));p(sparkle(0.12),ev['gl']);E('k4',vt('k4',-0.14));p(popk(0.18),ev['k4'])
    elif k=='island':
        p(waves(T,0.055),0);p(gull(0.05),0.3);E('back',end('s1',0.08));E('front',vt('s2',-0.1));p(whoosh(0.2,0.05),ev['front'])
        for q in range(4): p(rustlex(0.1,0.05),ev['back']+0.15+q*0.2)
        E('eye',vt('p4',-0.12));p(sparkle(0.15),ev['eye']);p(popk(0.18),ev['eye']);E('panel',ev['eye']);p(ding(0.14),ev['eye']+0.05)
        E('view',vt('p4',0.95));p(whoosh(0.25,0.09),ev['view']);dt=(vt('p4b',1.35)-ev['view']-0.15)/6.5;E('dt',dt)
        for q in range(7): p(popk(0.2),ev['view']+0.12+q*dt);p(ping(0.05,1200+q*130),ev['view']+0.14+q*dt)
        E('tag',vt('p4b',1.2));p(sparkle(0.12),end('p4b',-0.05));p(ding(0.16),end('p4b',0.0));E('real',end('p4b',0.45));p(tok(0.25),ev['real'])
    elif k=='wall':
        p(waves(T,0.03),0);p(chirp(0.04),0.2);E('pri',vt('p5',-0.08));p(stone(0.2),ev['pri']+0.35)
        E('wait',end('p5',0.06));p(stone(0.2),ev['wait']+0.42)
        for q in range(5): p(thud(0.13),ev['wait']+0.1+q*0.17)
        E('s4',vt('s4',-0.1));E('push',vt('s5',-0.08));p(whoosh(0.2,0.12),ev['push']);p(rustlex(0.2,0.12),ev['push']+0.05)
        E('work',vt('n2',-0.12));p(whoosh(0.3,0.1),ev['work']);t0=ev['work']+0.1;i=0
        while t0<T-0.3: p(stone(0.13+0.05*(i%3==0)),t0);p(tok(0.09),t0+0.09);t0+=max(0.13,0.34-0.02*i);i+=1
        E('chip',vt('n2',1.0));p(ping(0.12),ev['chip'])
    elif k=='city':
        p(waves(T,0.025),0);p(bigdrum(0.55),0.0);p(armyrun(0.5,0.1),0.05);p(bigdrum(0.4),0.36)
        E('rev',end('k5',0.12));p(whoosh(0.5,0.12),ev['rev']-0.05);p(sparkle(0.14),ev['rev']+0.2);p(crowd(T-ev['rev'],0.03),ev['rev'])
        for q in(0.12,0.62): p(fw(0.24),ev['rev']+q)
        E('clk',vt('c1',-0.1));p(ding(0.15),ev['clk']);E('k6',vt('k6',-0.14));E('c2',vt('c2',-0.08));p(rustlex(0.25,0.1),ev['c2']);E('q',end('c2',0.02));p(whoosh(0.3,0.1),ev['q']);p(ping(0.12),ev['q']+0.1);p(fw(0.15),ev['q']+0.2)
    elif k=='loop':
        p(crowd(vt('p1b'),0.022),0);p(sparkle(0.08),0.1);E('gulp',vt('k7',-0.3));p(sine(260,120,0.14,0.08)*0.18,ev['gulp']);E('sp',vt('k7',0.9));p(sparkle(0.12),ev['sp'])
        E('k8',vt('k8',-0.03));p(bigdrum(0.62),ev['k8']);E('stamp',vt('k8',L['k8'][1]*0.62));p(stampx(0.62),ev['stamp']);E('p1',end('k8',0.08));E('lift',vt('p1b',-0.2));p(popk(0.16),ev['lift'])
        E('empty',end('p1b',0.15));p(wind(vt('n3')-ev['empty'],0.05),ev['empty']);E('front',end('p3b',0.03));p(sparkle(0.15),ev['front']);p(popk(0.18),ev['front'])
        for q in range(4): p(popk(0.16),ev['front']+0.18+q*0.14)
        E('year',vt('n3',-0.1));p(whoosh(0.35,0.12),ev['year']);p(ding(0.14),ev['year']+0.05);E('turn',vt('n3',L['n3'][1]*0.52));p(bigdrum(0.5),ev['turn'])
        E('p6',vt('p6',-0.12));p(sparkle(0.09),ev['p6']+0.2);E('d1',vt('d1',-0.04));p(tok(0.35),ev['d1']);E('sil',end('d1',0.06));E('p7',vt('p7',-0.03));p(bigdrum(0.64),ev['p7'])
        E('stamp2',vt('p7',L['p7'][1]*0.62));p(stampx(0.66),ev['stamp2']);E('drag',end('p7',0.1));p(popk(0.2),ev['drag']+0.15);p(sparkle(0.12),ev['drag']+0.2);E('end',end('p7',0.75));p(ding(0.13),ev['end'])
    save(b,f'audio/x{si+1}.wav')
for si in range(len(SC)):
    ev={};sfx(si,ev);info[si]['ev']=ev
json.dump(info,open('audio/timing.json','w'),ensure_ascii=False,indent=1);json.dump([x['len'] for x in info],open('voice.json','w'))
for i,x in enumerate(info): print(i,x['len'],x['lines'],x['ev'])
print('total',round(sum(x['len']+0.25 for x in info)+0.3,2))
