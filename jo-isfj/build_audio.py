# ISFJ 조선시대편(도둑) — 장면별 음성(v{i}.wav) + 효과음(x{i}.wav, BGM 없음) + audio/timing.json
from audiolib import *
SC=[
 [('d1',0.0),('n1',0.14),('h1',0.12),('d2',0.75),('h2',0.2),('d3',0.35)],
 [('h3',1.55),('d4',0.2),('h4',0.45),('h5',0.1),('d5',0.12)],
 [('d6',0.5),('h6',3.1),('n2',0.95)],
 [('m1',0.75),('m2',0.25),('n3',0.45),('n4',0.35)],
 [('c1',0.3),('c2',0.1),('d7',1.0),('cA',0.3),('c3',2.1)],
]
KEY=['hook','chop','gift','all','end']
POST={0:0.55,1:0.75,2:0.7,3:0.75,4:3.6}
SPEED={'n1':1.1,'n2':1.15,'n3':1.13,'n4':1.13,'d1':1.05,'d2':1.08,'d3':1.0,'d4':1.05,'d5':1.08,'d6':1.05,'d7':1.05,'h1':1.12,'h2':1.05,'h3':1.12,'h4':1.05,'h5':1.05,'h6':1.05,'c1':1.02,'c2':1.05,'c3':1.05,'m1':1.0,'m2':1.05}
LOUD=('d1','c1','c2','cA','d5');INNER=('d6','h6','c3');ALIAS={}
TARGET=0.115
CH={'cA':({'dod':[17.18,17.8,18.5],'jib':[15.62,16.06,16.72],'mb1':[2.06,2.7,3.45],'mb2':[2.46,3.1,3.8]},[0,0.52,1.2],1.55)}
def chorus(name):
    V,on,D=CH[name];y=np.zeros(int(D*SR));var=[(1.0,1.0)] if name=='oo' else [(1.0,1.0),(0.9,0.6),(1.12,0.55)]
    for vi,(f,c) in enumerate(V.items()):
        for qi,(pt,g) in enumerate(var):
            for k in range(len(c)-1):
                d=c[k+1]-c[k];tg=on[k+1]-on[k];tp=np.clip(d/tg,0.75,1.5)
                raw=subprocess.check_output(['ffmpeg','-loglevel','error','-ss',str(c[k]),'-t',str(d),'-i',f'raw/{f}.mp3','-af',f'aresample={SR},asetrate={int(SR*pt)},aresample={SR},atempo={tp/pt:.4f}','-f','f32le','-ac','1','-ar',str(SR),'-'])
                x=np.frombuffer(raw,np.float32).copy();n=min(300,len(x)//4);x[:n]*=np.linspace(0,1,n);x[-n:]*=np.linspace(1,0,n)
                place(y,x/np.sqrt(np.mean(x**2)+1e-9)*0.06*g,on[k]+0.012*((vi+qi*2)%4))
    a=np.where(np.abs(y)>0.004)[0];y=y[:a[-1]+2400];pk=np.abs(y).max();y=np.tanh(y/pk*1.5)/np.tanh(1.5)*(0.3 if name=='oo' else 0.6);n=1500;y[-n:]*=np.linspace(1,0,n);return y
def loadv(name):
    if name in CH: return chorus(name)
    sp=SPEED.get(name,1.1)
    raw=subprocess.check_output(['ffmpeg','-loglevel','error','-i',f'lines/{ALIAS.get(name,name)}.wav','-af',f'atempo={sp}','-f','f32le','-ac','1','-ar',str(SR),'-'])
    x=np.frombuffer(raw,np.float32).copy()
    if name=='h1':  # 기침이 작게 녹음돼 키움(1.85초 뒤)
        k=int(1.85/sp*SR);c=x[k:];x[k:]=np.tanh(c*3.2)*0.8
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
def chopx(vol=0.5):  # 장작 쩍
    x=np.zeros(int(0.5*SR));place(x,thud(1.0),0);place(x,filt(noise(0.05),'bandpass',[700,4500],2)*env(int(0.05*SR),0.0004,0.012)*1.4,0);place(x,tok(0.6),0.1);place(x,tok(0.45),0.17);return x/np.abs(x).max()*vol
def huff(vol=0.12):  # 낑낑
    x=filt(noise(0.32),'bandpass',[350,1500],2)*np.sin(np.pi*np.linspace(0,1,int(0.32*SR)))**2;return x/np.abs(x).max()*vol
def sfx(si,ev):
    T=info[si]['len']+0.25+(0.3 if si==len(SC)-1 else 0);L=info[si]['lines']
    vt=lambda n,k=0:LEAD+L[n][0]+k;end=lambda n,k=0:LEAD+L[n][0]+L[n][1]+k
    b=np.zeros(int(T*SR));k=KEY[si];p=lambda x,t:place(b,x,max(0,t));E=lambda n,v:ev.__setitem__(n,round(max(0,v),3)) or ev[n]
    if k=='hook':
        p(crash(0.55),0.0);p(bigdrum(0.6),0.02);p(wind(T-0.2,0.06),0);E('hit',vt('d1',1.05));p(bigdrum(0.5),ev['hit'])
        E('wide',vt('n1',-0.08));p(whoosh(0.3,0.14),ev['wide']-0.05);t0=vt('n1',0.3);i=0
        while t0<end('n1',-0.1): p(bigdrum(0.15+0.02*i),t0);t0+=max(0.3,0.62-0.06*i);i+=1
        E('h1',vt('h1',-0.1));p(rustlex(0.5,0.06),ev['h1']);E('cough',vt('h1',1.72))
        E('touch',end('h1',0.05));p(tok(0.2),ev['touch']+0.28);p(sparkle(0.05),ev['touch']+0.34);E('chip',ev['touch']+0.4);p(ping(0.13),ev['chip']);E('d2',vt('d2',-0.08))
        E('h2',vt('h2',-0.12));E('d3',vt('d3',-0.3));E('end',end('d3',0.1))
    elif k=='chop':
        for i,q in enumerate([0.2,0.62,1.04]): E(f'c{i}',q);p(chopx(0.5),q);p(swish(0.16,0.1),q-0.16)
        p(cricket(T,0.012),0);E('chip',0.35);p(ping(0.12),0.35);E('h3',vt('h3',-0.12));E('d4',vt('d4',-0.1));E('go',vt('d4',0.75));p(steps(0.8,0.2,0.1),ev['go'])
        E('grab',vt('h4',-0.18));p(rustlex(0.2,0.14),ev['grab']);p(tok(0.12),ev['grab']+0.02);E('h5',vt('h5',-0.08));p(whoosh(0.2,0.12),ev['h5']);E('d5',vt('d5',-0.02))
        for i in range(4): p(rustlex(0.16,0.12),ev['d5']+0.2+i*0.32)
        E('win',end('d5',0.05));p(popk(0.2),ev['win']);p(thud(0.25),ev['win'])
    elif k=='gift':
        p(cricket(end('d6'),0.016),0);E('up',end('d6',0.05));p(rustlex(0.22,0.18),ev['up']);p(whoosh(0.25,0.14),ev['up']);E('jump',ev['up']+0.55);p(whoosh(0.5,0.2),ev['jump']);E('land',ev['jump']+0.62);p(thud(0.3),ev['land'])
        E('put',ev['land']+0.5);p(stone(0.25),ev['put']);E('morn',ev['put']+0.55);p(rooster(0.2),ev['morn']);E('h6',vt('h6',-0.1));E('tie',end('h6',0.05));p(rustlex(0.2,0.2),ev['tie']);p(ding(0.16),ev['tie']+0.22);p(bigdrum(0.4),ev['tie']+0.2)
        E('mon',vt('n2',-0.15));t0=ev['mon'];i=0;H=[]
        while t0<T-0.62 and i<14:
            d=max(0.3,0.62-0.05*i);H.append(round(t0,3));p(whoosh(d*0.8,0.09),t0);p(thud(0.14),t0+d*0.86);t0+=d;i+=1
        H.append(round(t0,3));ev['hops']=H
    elif k=='all':
        p(cricket(T,0.014),0);p(steps(0.5,0.14,0.07),0.0);E('meet',0.5);p(popk(0.2),ev['meet']);E('m1',vt('m1',-0.05));E('m2',vt('m2',-0.05));E('bow',end('m2',0.02));E('out',vt('n3',-0.1));p(whoosh(0.7,0.18),ev['out'])
        E('chip',vt('n3',1.15));p(ping(0.13),ev['chip'])
        for i in range(9): p(thud(0.1+0.04*(i%3)),ev['out']+0.7+i*0.21)
        E('barn',vt('n4',-0.12));p(whoosh(0.25,0.12),ev['barn'])
        for i in range(12): p(tok(0.14) if i%2 else thud(0.2),ev['barn']+0.35+i*0.22)
        E('full',end('n4',-0.25));p(creak(0.45,0.14),ev['full']);p(sparkle(0.12),ev['full']+0.1)
    elif k=='end':
        p(bigdrum(0.6),0.02);p(armyrun(0.5,0.12),0);p(fire(T*0.55,0.03),0);E('hit',vt('c1',1.05));p(bigdrum(0.45),ev['hit']);E('kneel',vt('c2',-0.05));p(rustlex(0.25,0.08),ev['kneel']);E('hit2',vt('c2',0.95));p(bigdrum(0.5),ev['hit2'])
        E('look',end('c2',0.12));p(scratchlow(0.09),ev['look']);E('hand',ev['look']+0.35);p(tok(0.15),ev['hand']);E('d7',vt('d7',-0.05));E('cA',vt('cA',-0.05));p(armyrun(1.0,0.12),ev['cA']);p(crowd(1.6,0.05),ev['cA'])
        E('bury',end('cA',0.02))
        for i in range(7): p(rustlex(0.12,0.16),ev['bury']+i*0.13);p(popk(0.08),ev['bury']+0.06+i*0.13)
        E('bed',vt('c3',-0.55));p(cricket(T-ev['bed'],0.016),ev['bed']);E('wall',end('c3',0.1));p(whoosh(0.3,0.14),ev['wall'])
        for i in range(8): p(rustlex(0.2,0.11),ev['wall']+0.15+i*0.36);p(tok(0.1),ev['wall']+0.3+i*0.36)
        p(huff(0.12),ev['wall']+0.35);p(huff(0.12),ev['wall']+1.15);E('end',ev['wall']+1.35);p(ding(0.12),ev['end'])
    save(b,f'audio/x{si+1}.wav')
for si in range(len(SC)):
    ev={};sfx(si,ev);info[si]['ev']=ev
json.dump(info,open('audio/timing.json','w'),ensure_ascii=False,indent=1);json.dump([x['len'] for x in info],open('voice.json','w'))
for i,x in enumerate(info): print(i,x['len'],x['lines'],x['ev'])
print('total',round(sum(x['len']+0.25 for x in info)+0.3,2))
