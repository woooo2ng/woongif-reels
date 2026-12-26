# ENFP 조선시대편(자객) — 장면별 음성(v{i}.wav) + 효과음(x{i}.wav, BGM 없음) + audio/timing.json
from audiolib import *
SC=[
 [('a1',0.0),('n1',0.15),('k1',0.75),('a2',0.4)],
 [('k2',0.1),('a3',0.25),('k3',0.15),('a4',0.45),('k4',0.12)],
 [('k5',0.25),('a5',0.15),('k6',1.35),('n2',0.35),('a6',1.05),('k7',0.15)],
 [('k8',0.4),('n3',0.2),('n4',0.2)],
 [('d1',0.42),('d2',0.75),('k9',0.2),('d3',0.35),('n5',0.4),('n6',0.15),('k6b',0.55),('all',0.4)],
]
KEY=['hook','sit','sleep','door','raid']
POST={0:0.3,1:0.3,2:0.4,3:0.35,4:2.0}
SPEED={'n1':1.15,'n2':1.12,'n3':1.13,'n4':1.13,'n5':1.12,'n6':1.08,'a1':1.05,'a2':1.0,'a3':1.08,'a4':1.05,'a5':1.05,'a6':1.05,'k1':1.05,'k2':1.12,'k3':1.05,'k4':1.05,'k5':1.05,'k6':1.0,'k6b':1.0,'k7':1.05,'k8':1.08,'k9':1.05,'d1':1.08,'d2':1.0,'d3':1.05}
LOUD=('a1','k1','d1','k8');INNER=();ALIAS={'k6b':'k6'}
TARGET=0.115
def loadv(name):
    if name=='all':  # 합창: 자객·대감·왕 + 피치 변형
        P=[('a7',1.0,1),('d4',1.0,1),('k4',1.0,.9),('a7',0.88,.6),('d4',1.13,.6),('k4',0.9,.6),('a7',1.12,.5),('d4',0.9,.5)];y=np.zeros(int(2.2*SR))
        for i,(n,pt,g) in enumerate(P):
            raw=subprocess.check_output(['ffmpeg','-loglevel','error','-i',f'lines/{n}.wav','-af',f'asetrate={int(SR*pt)},aresample={SR},atempo={1.05/pt:.3f}','-f','f32le','-ac','1','-ar',str(SR),'-']);x=np.frombuffer(raw,np.float32).copy();a=np.where(np.abs(x)>0.01)[0];x=x[max(0,a[0]-600):a[-1]+3000];place(y,x/np.sqrt(np.mean(x**2))*0.06*g,0.0+0.035*(i%4))
        a=np.where(np.abs(y)>0.004)[0];y=y[:a[-1]+4000];y=np.tanh(y/np.abs(y).max()*1.6)/np.tanh(1.6)*0.58;return y
    sp=SPEED.get(name,1.1)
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
def sfx(si,ev):
    T=info[si]['len']+0.25+(0.3 if si==len(SC)-1 else 0);L=info[si]['lines']
    vt=lambda n,k=0:LEAD+L[n][0]+k;end=lambda n,k=0:LEAD+L[n][0]+L[n][1]+k
    b=np.zeros(int(T*SR));k=KEY[si];p=lambda x,t:place(b,x,max(0,t));E=lambda n,v:ev.__setitem__(n,round(max(0,v),3)) or ev[n]
    if k=='hook':
        # 0초: 칼끝이 쑥 들어오며 스르릉 + 큰북
        p(unsheathe(0.34,0.85),0.0);p(bigdrum(0.6),0.0);p(cricket(vt('n1'),0.01),0)
        E('low',vt('a1',L['a1'][1]*0.47));p(bigdrum(0.62),ev['low']);p(whoosh(0.3,0.14),ev['low']-0.05)
        E('wide',vt('n1',-0.06));p(whoosh(0.35,0.1),ev['wide'])
        t0=vt('n1',0.15);i=0
        while t0<end('n1',0.1): p(bigdrum(0.2+0.03*i),t0);t0+=max(0.26,0.6-0.07*i);i+=1
        E('eye',end('n1',0.18));p(popk(0.2),ev['eye']);E('glad',vt('k1',-0.1));p(sparkle(0.13),ev['glad']);E('sit',vt('k1',0.05));p(rustlex(0.3,0.16),ev['sit'])
        E('huh',vt('a2',-0.14));p(whoosh(0.2,0.06),ev['huh'])
    elif k=='sit':
        for q in range(4): p(thud(0.13),vt('k2',1.25+q*0.2))
        p(rustlex(0.3,0.14),0.05);E('pat',vt('k2',1.2));E('down',end('k2',-0.12));p(thud(0.28),ev['down']+0.2);p(rustlex(0.25,0.12),ev['down'])
        E('jag',vt('a3',-0.08));E('two',vt('k3',-0.1));E('chip',end('k3',0.05));p(ping(0.1),ev['chip'])
        E('mask',vt('a4',-0.32));p(rustlex(0.22,0.12),ev['mask']);E('king',vt('k4',-0.08));p(sparkle(0.1),ev['king']);p(whoosh(0.18,0.08),ev['king'])
    elif k=='sleep':
        E('dark',0.0);E('close',end('a5',0.1));p(cricket(end('n2'),0.012),0)
        p(snore(0.07),ev['close']+0.15)
        E('eye',ev['close']+0.95);p(popk(0.2),ev['eye']);E('king',vt('k6',-0.12));E('jag',end('k6',0.04));p(popk(0.24),ev['jag']+0.04);p(sparkle(0.12),ev['jag']+0.08)
        E('talk',vt('n2',-0.06));p(whoosh(0.25,0.1),ev['talk']);E('chip',vt('n2',0.4));p(ping(0.1),ev['chip'])
        for q in range(7): p(whoosh(0.16,0.045),ev['talk']+0.3+q*0.32)
        E('dawn',end('n2',0.12));p(rooster(0.3),ev['dawn']+0.02);p(chirp(0.05),ev['dawn']+0.95)
        E('oh',vt('a6',-0.04));p(rustlex(0.2,0.12),ev['oh']);E('up',vt('a6',0.62));p(thud(0.2),ev['up'])
        E('flop',vt('k7',-0.1));p(rustlex(0.4,0.2),ev['flop']+0.25);p(thud(0.32),ev['flop']+0.4)
    elif k=='door':
        p(slide(0.34),0.02);E('d0',0.02);E('king',vt('k8',-0.1));E('chip0',0.2);p(ping(0.09),ev['chip0'])
        E('m0',vt('n3',-0.1));dt=(vt('n4',-0.12)-ev['m0'])/4;E('dt',dt)
        for q in range(4): p(slide(0.34,0.2),ev['m0']+q*dt);p(popk(0.12),ev['m0']+q*dt+0.24)
        E('sw',vt('n4',-0.1));p(whoosh(0.25,0.08),ev['sw']);p(ding(0.14),ev['sw']+0.35);E('chip',vt('n4',0.75));p(ping(0.11),ev['chip']);p(chirp(0.04),ev['sw']+0.9)
    elif k=='raid':
        p(crash(0.62),0.0);p(bigdrum(0.6),0.0);p(armyrun(0.6,0.14),0.08);p(fire(vt('n5'),0.03),0)
        E('d1',vt('d1'));E('froze',end('d1',0.06));p(bigdrum(0.3),ev['froze']);E('lip',vt('d2',-0.14));p(sad(0.1),end('d2',0.0))
        E('king',vt('k9',-0.08));E('shy',vt('d3',-0.1));p(whoosh(0.18,0.05),ev['shy'])
        for q in range(3): p(thud(0.12),vt('k9',0.2+q*0.2))
        E('row',vt('n5',-0.12));p(whoosh(0.35,0.1),ev['row']);p(rustlex(0.3,0.12),ev['row']+0.05);E('chip',vt('n5',0.35));p(ping(0.11),ev['chip'])
        p(cricket(T-ev['row']-2.0,0.012),ev['row']);E('off',end('n6',0.1));p(click(0.25),ev['off']);E('say',vt('k6b',-0.05))
        E('eyes',end('k6b',0.08));p(popk(0.25),ev['eyes']);p(popk(0.2),ev['eyes']+0.07);p(popk(0.17),ev['eyes']+0.13);p(rustlex(0.35,0.16),ev['eyes']+0.2)
        E('end',end('all',0.2));p(ding(0.13),ev['end'])
    save(b,f'audio/x{si+1}.wav')
for si in range(len(SC)):
    ev={};sfx(si,ev);info[si]['ev']=ev
json.dump(info,open('audio/timing.json','w'),ensure_ascii=False,indent=1);json.dump([x['len'] for x in info],open('voice.json','w'))
for i,x in enumerate(info): print(i,x['len'],x['lines'],x['ev'])
print('total',round(sum(x['len']+0.25 for x in info)+0.3,2))
