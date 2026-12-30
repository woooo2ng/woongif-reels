# ISTP 조선시대편(봉화·과거시험) — 장면별 음성(v{i}.wav) + 효과음(x{i}.wav, BGM 없음) + audio/timing.json
from audiolib import *
SC=[
 [('b1',0.0),('n1',0.12),('w1',0.62),('w2',0.5)],
 [('e1',0.1),('k1',0.75),('e2',0.4),('k2',0.45),('e3',0.6),('k3',0.5)],
 [('k4',0.12),('k5',2.0),('k6',0.5),('k7',0.5),('k8',0.65),('k9',0.22)],
 [('k10',0.15),('j1',0.75),('k11',0.4),('k12',2.0),('n2',1.55)],
 [('k13',1.75),('e4',0.5),('k14',0.35),('n3',1.0),('n4',0.2)],
]
KEY=['hook','palace','exam','win','end']
POST={0:1.5,1:1.5,2:0.45,3:0.7,4:2.2}
SPEED={'n1':1.1,'n2':1.1,'n3':1.12,'n4':1.12,'b1':1.05,'e1':1.05,'e2':1.08,'e3':1.05,'e4':1.0,'k1':1.0,'k2':1.0,'k3':1.0,'k4':1.08,'k5':1.0,'k6':1.0,'k7':1.05,'k8':1.05,'k9':1.05,'k10':1.08,'k11':1.0,'k12':1.0,'k13':1.05,'k14':1.0,'w1':1.0,'w2':1.05,'j1':1.1}
LOUD=('b1','e1','k4','k9','k10');INNER=();ALIAS={};CH={}
TARGET=0.115
TRIM={'w1':0.27,'w2':0.62,'j1':0.2,'k3':0.6}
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
        p(bigdrum(0.42),0.0);p(fire(T,0.022),0);p(wind(T,0.05),0);E('hit',vt('b1',0.93));p(bigdrum(0.36),ev['hit']);E('wide',vt('n1',-0.08));p(whoosh(0.4,0.16),ev['wide']-0.05)
        p(steps(end('n1')-ev['wide'],0.05,0.055),ev['wide']);t0=vt('n1',0.25);i=0
        while t0<end('n1',-0.1): p(bigdrum(0.18+0.03*i),t0);t0+=max(0.3,0.6-0.05*i);i+=1
        E('cut',vt('w1',-0.55));p(scratchlow(0.08),ev['cut']);E('look',ev['cut']+0.25);E('w1',vt('w1',-0.05));E('down',end('w1',0.02));p(rustlex(0.16,0.12),ev['down']);p(thud(0.28),ev['down']+0.2)
        E('m2',vt('w2',-0.28));p(whoosh(0.22,0.14),ev['m2']-0.04);E('down2',end('w2',0.02));p(rustlex(0.16,0.12),ev['down2']);p(thud(0.28),ev['down2']+0.2)
        E('out',ev['down2']+0.38);p(whoosh(0.7,0.2),ev['out']-0.03);E('chip',ev['out']+0.3);p(ping(0.13),ev['chip']);p(ping(0.13,1500),ev['chip']+0.22)
    elif k=='palace':
        p(crash(0.42),0.0);p(bigdrum(0.4),0.02);p(armyrun(0.7,0.08),0);E('hit',vt('e1',0.82));p(bigdrum(0.36),ev['hit']);p(ting(0.14),ev['hit'])
        E('king',end('e1',0.12));p(tok(0.22),ev['king']+0.12);p(rustlex(0.3,0.05),ev['king']+0.3);E('k1',vt('k1',-0.05));E('e2',vt('e2',-0.15));E('k2',vt('k2',-0.12));E('look',vt('e3',-0.42));p(wind(1.6,0.07),ev['look']);E('chip',ev['look']+0.1);p(ping(0.13),ev['chip']);p(ping(0.13,1500),ev['chip']+0.22)
        E('k3',vt('k3',-0.18));E('bite',end('k3',0.08));p(tok(0.2),ev['bite']+0.05);p(rustlex(0.25,0.06),ev['bite']+0.5)
    elif k=='exam':
        p(bigdrum(0.6),0.02);E('wide',vt('k4',0.75));p(whoosh(0.35,0.18),ev['wide']);E('roll',ev['wide']+0.08);p(rustlex(0.4,0.14),ev['roll']);p(thud(0.35),ev['roll']+0.42)
        E('ready',end('k4',0.05));p(bigdrum(0.5),ev['ready']);p(unsheathe(0.12,0.5),ev['ready']+0.05);E('wr',ev['ready']+0.5);p(scribble(0.3,0.16),ev['wr']);E('done',ev['wr']+0.34)
        for i in range(6): p(tok(0.3),ev['done']+i*0.012)
        E('go',ev['done']+0.3);p(armyrun(0.9,0.14),ev['go']);E('chip',ev['done']+0.05);p(ping(0.13),ev['chip'])
        E('p1',vt('k5',-0.42));E('p2',vt('k6',-0.3));E('p3',vt('k7',-0.3))
        for q in('p1','p2','p3'): p(rustlex(0.2,0.2),ev[q]);p(whoosh(0.18,0.1),ev[q])
        E('k8',vt('k8',-0.42));p(sparkle(0.12),ev['k8']+0.1);E('k9',vt('k9',-0.04));p(bigdrum(0.6),ev['k9']);p(rustlex(0.5,0.12),ev['k9'])
    elif k=='win':
        p(bigdrum(0.55),0.02)
        for i in range(5): p(bigdrum(0.2),0.5+i*0.28);p(ding(0.05),0.5+i*0.28)
        p(crowd(2.0,0.05),0.1);p(clap(0.10),0.5);p(clap(0.10),1.3);E('put',vt('k10',0.95));p(sparkle(0.14),ev['put']);E('j1',vt('j1',-0.45));p(scratchlow(0.09),ev['j1']);E('k11',vt('k11',-0.12))
        E('give',end('k11',0.18));p(rustlex(0.15,0.16),ev['give']);p(popk(0.16),ev['give']+0.12);E('run',ev['give']+0.42);p(whoosh(0.4,0.22),ev['run']);p(steps(1.1,0.075,0.26),ev['run'])
        E('k12',vt('k12',-0.4));E('r2',end('k12',0.18));p(whoosh(0.4,0.22),ev['r2']);p(steps(0.7,0.075,0.24),ev['r2']);E('r3',ev['r2']+0.6);p(whoosh(0.2,0.1),ev['r3']);p(popk(0.14),ev['r3']+0.12)
        E('wide',vt('n2',-0.12));p(wind(T-ev['wide'],0.07),ev['wide']);E('chip',ev['wide']+1.3);p(ping(0.13),ev['chip']);p(ping(0.13,1500),ev['chip']+0.22)
    elif k=='end':
        p(wind(vt('e4'),0.07),0);E('look',0.7);p(creak(0.4,0.06),ev['look']);E('k13',vt('k13',-0.3));E('e4',vt('e4',-0.28));p(popk(0.16),ev['e4']+0.05);E('k14',vt('k14',-0.12));E('drop',end('k14',0.1));p(ting(0.3),ev['drop']+0.1);p(thud(0.2),ev['drop']+0.12);E('run',ev['drop']+0.12);p(whoosh(0.4,0.22),ev['run']);p(steps(0.7,0.075,0.26),ev['run'])
        E('army',vt('n3',-0.12));p(armyrun(end('n3')-ev['army'],0.2),ev['army']);p(rumble(end('n3')-ev['army'],0.12),ev['army']);E('chip',ev['army']+0.9);E('eat',vt('n4',-0.1));p(bird(0.05),ev['eat']+0.2);p(bird(0.05),ev['eat']+1.7)
        for i in range(5): p(tok(0.16),ev['eat']+0.45+i*0.9)
        E('end',end('n4',0.12));p(ding(0.12),ev['end'])
    save(b,f'audio/x{si+1}.wav')
for si in range(len(SC)):
    ev={};sfx(si,ev);info[si]['ev']=ev
json.dump(info,open('audio/timing.json','w'),ensure_ascii=False,indent=1);json.dump([x['len'] for x in info],open('voice.json','w'))
for i,x in enumerate(info): print(i,x['len'],x['lines'],x['ev'])
print('total',round(sum(x['len']+0.25 for x in info)+0.3,2))
