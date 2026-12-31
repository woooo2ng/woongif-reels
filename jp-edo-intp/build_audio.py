# INTP 에도시대편(座敷牢) — 장면별 음성(v{i}.wav) + 효과음(x{i}.wav, BGM 없음) + audio/timing.json
from audiolib import *
SC=[
 [('s1',0.0),('n1',0.12),('p1',0.42),('s2',0.6)],
 [('j1',0.3),('s3',0.08),('s4',0.18),('j2',0.35),('p2',0.22),('oo',0.75)],
 [('s5',0.08),('p3',0.8),('s6',0.12),('p4',0.25),('s7',0.12),('p5',0.65),('j3',1.0)],
 [('n2',0.35),('b1',0.45),('s8',0.7)],
 [('k1',0.4),('p6',0.4),('k2',0.15),('k3',0.12),('cA',0.55),('b2',0.55),('k4',1.05),('cB',0.3)],
]
KEY=['hook','belly','cell','gone','party']
POST={0:0.75,1:0.35,2:0.5,3:1.0,4:3.4}
SPEED={'n1':1.15,'n2':1.13,'s1':1.05,'s2':1.0,'s3':1.0,'s4':1.1,'s5':1.05,'s6':1.05,'s7':1.05,'s8':1.0,'j1':1.08,'j2':1.08,'j3':1.1,'p1':1.1,'p2':1.05,'p3':1.0,'p4':1.05,'p5':1.0,'p6':1.12,'k1':1.05,'k2':1.05,'k3':1.08,'k4':1.02,'b1':1.08,'b2':1.13}
LOUD=('s1','s5','k1','k2','k3','cA','cB');INNER=();ALIAS={}
TARGET=0.115
# 합창: 세 역할의 같은 문장 클립(lines/xX.wav)을 같은 길이로 늘려 겹침
CH={'cA':(['sA','jA','pA'],0.60),'cB':(['sB','jB','pB'],0.6),'oo':(['so','jo','po'],0.3)}
def chorus(name):
    fs,vol=CH[name];clips=[]
    for f in fs:
        raw=subprocess.check_output(['ffmpeg','-loglevel','error','-i',f'lines/{f}.wav','-f','f32le','-ac','1','-ar',str(SR),'-']);x=np.frombuffer(raw,np.float32).copy()
        a=np.where(np.abs(x)>0.006)[0];clips.append(x[max(0,a[0]-300):a[-1]+600])
    D=float(np.mean([len(c) for c in clips]))/SR;y=np.zeros(int((D+0.4)*SR));var=[(1.0,1.0)] if name=='oo' else [(1.0,1.0),(0.92,0.6),(1.1,0.55)]
    for vi,x in enumerate(clips):
        for qi,(pt,g) in enumerate(var):
            tp=np.clip((len(x)/SR)/D,0.75,1.5)
            raw=subprocess.check_output(['ffmpeg','-loglevel','error','-f','f32le','-ar',str(SR),'-ac','1','-i','-','-af',f'aresample={SR},asetrate={int(SR*pt)},aresample={SR},atempo={tp/pt:.4f}','-f','f32le','-ac','1','-ar',str(SR),'-'],input=x.tobytes())
            z=np.frombuffer(raw,np.float32).copy();n=min(300,len(z)//4);z[:n]*=np.linspace(0,1,n);z[-n:]*=np.linspace(1,0,n)
            place(y,z/np.sqrt(np.mean(z**2)+1e-9)*0.06*g,0.012*((vi+qi*2)%4))
    a=np.where(np.abs(y)>0.004)[0];y=y[:a[-1]+2400];pk=np.abs(y).max();y=np.tanh(y/pk*1.5)/np.tanh(1.5)*vol;n=1500;y[-n:]*=np.linspace(1,0,n);return y
def loadv(name):
    if name in CH: return chorus(name)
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
def creak(d=0.7,vol=0.2):  # 끼이익
    n=int(d*SR);t=np.arange(n)/SR;f=180+90*np.sin(2*np.pi*0.9*t)+40*t/d;ph=np.cumsum(f)/SR;x=((ph%1)<0.12)*1.0;x=filt(x-x.mean(),'bandpass',[500,2600],2)*np.sin(np.pi*np.linspace(0,1,n))**0.5;return x/np.abs(x).max()*vol
def heaven(d=1.8,vol=0.14):  # 천국 '아~' 화음(효과음)
    n=int(d*SR);t=np.arange(n)/SR;x=sum(np.sin(2*np.pi*f*t*(1+0.002*np.sin(2*np.pi*5*t)))*g for f,g in[(523.3,1),(659.3,.8),(784,.8),(1046.5,.5)]);x*=np.minimum(1,t/0.25)*np.minimum(1,(d-t)/0.6);return x/np.abs(x).max()*vol
def thunder(vol=0.6):
    x=np.zeros(int(2.0*SR));place(x,filt(noise(0.25),'highpass',900)*env(int(0.25*SR),0.0005,0.05),0);y=filt(brown(2.0),'lowpass',420)*env(int(2.0*SR),0.004,0.6);place(x,y/np.abs(y).max()*1.4,0.02);return x/np.abs(x).max()*vol
def sfx(si,ev):
    T=info[si]['len']+0.25+(0.3 if si==len(SC)-1 else 0);L=info[si]['lines']
    vt=lambda n,k=0:LEAD+L[n][0]+k;end=lambda n,k=0:LEAD+L[n][0]+L[n][1]+k
    b=np.zeros(int(T*SR));k=KEY[si];p=lambda x,t:place(b,x,max(0,t));E=lambda n,v:ev.__setitem__(n,round(max(0,v),3)) or ev[n]
    if k=='hook':
        p(bigdrum(0.62),0.0);p(whoosh(0.3,0.16),0.0);E('hit',vt('s1',0.9));p(bigdrum(0.5),ev['hit']);E('wide',vt('n1',-0.1));p(whoosh(0.3,0.14),ev['wide']-0.05)
        E('pri',vt('n1',1.98));p(whoosh(0.25,0.1),ev['pri']);t0=vt('n1',0.25);i=0
        while t0<end('n1',0): p(bigdrum(0.16+0.02*i),t0);t0+=max(0.3,0.62-0.06*i);i+=1
        E('p1',vt('p1',-0.2));p(popk(0.15),ev['p1']);E('s2',end('p1',0.08));p(tok(0.12),ev['s2']);E('q',vt('s2',-0.05));p(popk(0.18),ev['q'])
    elif k=='belly':
        p(armyrun(1.5,0.12),0);p(whoosh(0.5,0.12),0.1);E('stop',end('j1',-0.02));p(scratchlow(0.12),ev['stop']);E('chip',vt('s3',0.12));p(ping(0.13),ev['chip'])
        E('s4',vt('s4',-0.08));E('j2',vt('j2',-0.14));p(popk(0.12),ev['j2']);E('p2',vt('p2',-0.1));E('look',end('p2',0.1));p(whoosh(0.18,0.08),ev['look']);E('down',ev['look']+0.28);p(tok(0.25),ev['down']);p(tok(0.2),ev['down']+0.06)
        E('oo',vt('oo'));p(ding(0.1),end('oo',0.02))
    elif k=='cell':
        p(bigdrum(0.55),0.02);p(bigdrum(0.5),vt('s5',1.34));E('dark',end('s5',0.04));p(creak(0.65,0.2),ev['dark']);p(wind(1.0,0.09),ev['dark']);E('p3',vt('p3',-0.12))
        E('l1',vt('p3',0.1));p(ping(0.1,1180),ev['l1']);E('l2',end('s6',0.02));p(ping(0.12,1480),ev['l2']);E('l3',end('s7',0.02));p(ping(0.14,1760),ev['l3'])
        E('hv',ev['l3']+0.12);p(heaven(end('p5',0.35)-ev['hv'],0.13),ev['hv']);p(sparkle(0.12),ev['hv']+0.1);E('face',vt('p5',-0.06))
        E('poj',end('p5',0.12));p(tok(0.3),ev['poj']+0.42);E('j3',vt('j3',-0.1));p(sparkle(0.09),end('j3',-0.6));E('hope',end('j3',-0.6))
    elif k=='gone':
        p(wind(vt('n2',1.15),0.1),0);p(rustlex(0.5,0.05),0.35);E('line',vt('n2',0.98));p(whoosh(0.35,0.1),ev['line']);E('chip',ev['line']+0.35);p(ping(0.12),ev['chip'])
        E('iba',vt('b1',-0.32));p(slide(0.32,0.24),ev['iba']+0.06);E('sat',end('b1',0.05));E('turn',ev['sat']+0.3);p(popk(0.12),ev['turn']);E('s8',vt('s8',-0.05));E('close',end('s8',0.08));p(slide(0.3,0.5),ev['close']+0.05);E('lab',ev['close']+0.6);p(tok(0.25),ev['lab'])
    elif k=='party':
        p(crash(0.5),0.0);p(bigdrum(0.6),0.05);E('k1',vt('k1',-0.05));p(bigdrum(0.45),vt('k1',1.28));E('pale',end('k1',0.05));p(sad(0.12),ev['pale']);E('k2',vt('k2',-0.08));p(bigdrum(0.4),ev['k2'])
        E('k3',vt('k3'));E('th',vt('k3',1.12));p(thunder(0.62),ev['th']);E('cA',vt('cA',-0.4));p(crowd(0.4,0.05),ev['cA']);E('bow',vt('cA',0.02));p(thud(0.35),ev['bow']+0.1);p(rustlex(0.3,0.1),ev['bow'])
        E('b2',vt('b2',-0.12));p(tok(0.15),ev['b2']);E('fr',end('b2',0.05));p(tok(0.3),ev['fr']);p(heartbeat(0.95,110,0.25),ev['fr']+0.05);E('k4',vt('k4',-0.02))
        E('cB',vt('cB',-0.1));p(whoosh(0.3,0.14),ev['cB']);p(rustlex(0.3,0.1),ev['cB']);E('eye',end('cB',0.06));E('drop',ev['eye']+0.62);p(sine(420,240,0.35,0.3)*0.08,ev['drop']);E('go',ev['eye']+1.2)
        p(steps(T-ev['go']-0.3,0.09,0.1),ev['go']);E('end',ev['go']+0.55);p(ding(0.12),ev['end'])
    save(b,f'audio/x{si+1}.wav')
for si in range(len(SC)):
    ev={};sfx(si,ev);info[si]['ev']=ev
json.dump(info,open('audio/timing.json','w'),ensure_ascii=False,indent=1);json.dump([x['len'] for x in info],open('voice.json','w'))
for i,x in enumerate(info): print(i,x['len'],x['lines'],x['ev'])
print('total',round(sum(x['len']+0.25 for x in info)+0.3,2))
