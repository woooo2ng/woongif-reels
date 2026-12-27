# ISFP 조선시대편 — 장면별 음성(v{i}.wav) + 효과음(x{i}.wav, BGM 없음) + audio/timing.json
from audiolib import *
# 합창 '성은이 망극하옵니다!!' : 세 목소리 × 피치
def chorus():
    P=[]
    for n in ['kc','rc','sc']:
        for rate,g in [(1.0,1.0),(0.9,0.6),(1.1,0.55),(0.84,0.4),(1.18,0.3)]:
            x=rd(n,rate); a=np.where(np.abs(x)>0.02)[0]; P.append((x[a[0]:]*g, rs.uniform(0,0.07)))
    L=max(len(x)+int(d*SR) for x,d in P); o=np.zeros(L)
    for x,d in P: k=int(d*SR); o[k:k+len(x)]+=x
    d=int(0.09*SR); w=o.copy(); w[d:]+=o[:-d]*0.3; w[2*d:]+=o[:-2*d]*0.15
    save(w/np.abs(w).max()*0.85,'lines/cr.wav')
chorus()
SC=[
 [('n1',0.12),('k1',0.15),('cr',0.12),('n2',0.3)],
 [('k2',1.0),('k3',0.75),('n3',0.4)],
 [('s1',0.45),('k4',0.3),('s2',0.75),('n4',0.35)],
 [('s3',0.2),('k5',0.2),('s4',0.12),('k6',0.12),('k7',3.0),('s5',0.2),('k8',0.4)],
 [('r1',2.25),('k9',0.4),('r2',0.7),('r3',0.75)],
 [('n5',2.6),('n6',0.2)],
]
KEY=['hall','dawn','lie','menu','rebel','sign']
POST={0:0.3,1:0.25,2:0.8,3:0.9,4:1.6,5:2.0}
SPEED={'n1': 1.05, 'n2': 1.05, 'n3': 1.05, 'n4': 1.05, 'n5': 1.05, 'n6': 1.05, 'k1': 1.0, 'k2': 1.0, 'k3': 1.0, 'k4': 1.0, 'k5': 1.0, 'k6': 1.0, 'k7': 1.0, 'k8': 1.0, 'k9': 1.0, 'r1': 1.0, 'r2': 1.0, 'r3': 1.0, 's1': 1.0, 's2': 1.0, 's3': 1.0, 's4': 1.0, 's5': 1.0, 'cr': 1.0}
TARGET=0.115
def loadv(name):
    sp=SPEED.get(name,1.1)
    raw=subprocess.check_output(['ffmpeg','-loglevel','error','-i',f'lines/{name}.wav','-af',f'atempo={sp}','-f','f32le','-ac','1','-ar',str(SR),'-'])
    x=np.frombuffer(raw,np.float32).copy()
    a=np.where(np.abs(x)>0.006)[0]; x=x[max(0,a[0]-1200):a[-1]+6000]
    fr=int(0.03*SR); r=np.array([np.sqrt(np.mean(x[i*fr:(i+1)*fr]**2)) for i in range(len(x)//fr)]); act=np.sqrt(np.mean(r[r>r.max()*0.15]**2))
    g=TARGET/act
    if name in('k1','r1','cr'): g*=1.25
    if name in('k2','k3'): g*=0.95
    x=x*g; pk=np.abs(x).max()
    if pk>0.9: x=np.tanh(x/pk*1.3)/np.tanh(1.3)*0.9
    if name in('k2','k3'):  # 속마음: 가벼운 울림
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
def slide(vol=0.3,d=0.28):  # heavy wooden door: creak + thud
    n=int(d*SR);t=np.arange(n)/SR;f=np.linspace(210,330,n)*(1+0.06*np.sin(2*np.pi*17*t));s=np.sign(np.sin(2*np.pi*np.cumsum(f)/SR))*np.sin(np.pi*np.linspace(0,1,n))**0.5
    x=filt(s,'bandpass',[350,2400],2);out=np.zeros(int((d+0.2)*SR));place(out,x/np.abs(x).max()*0.35,0);place(out,thud(0.9),d-0.01);return out*vol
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
LEAD=0.1
def sfx(si,ev):
    T=info[si]['len']+0.25+(0.3 if si==len(SC)-1 else 0);L=info[si]['lines']
    vt=lambda n,k=0:LEAD+L[n][0]+k;end=lambda n,k=0:LEAD+L[n][0]+L[n][1]+k
    b=np.zeros(int(T*SR));k=KEY[si];p=lambda x,t:place(b,x,max(0,t));E=lambda n,v:ev.__setitem__(n,round(max(0,v),3)) or ev[n]
    if k=='hall':
        p(fire(T,0.035),0);p(wind(T,0.012),0)
        for t0 in[0.0,0.75,1.5,2.25]: p(bigdrum(0.3),t0)
        p(bigdrum(0.5),E('rise',vt('k1',-0.12)));p(whoosh(0.35,0.12),ev['rise'])
        p(rustlex(0.5,0.12),E('bow',vt('cr',-0.05)));p(thud(0.35),ev['bow']+0.28);p(bigdrum(0.4),end('cr',-0.1))
        p(ping(0.1),E('chip',vt('n2',0.1)))
    elif k=='dawn':
        E('crow',0.0);p(rooster(0.2),0.05);p(wind(T,0.012),0)
        E('bed',0.98);p(popk(0.12),E('eyes',1.02))
        p(popk(0.1),E('me',vt('k3',0.0)))
        E('rooms',vt('n3',-0.1));p(whoosh(0.3,0.08),ev['rooms']);p(ping(0.1),E('chip',vt('n3',0.3)));p(sad(0.12),ev['chip']+0.35)
        E('look',vt('n3',L['n3'][1]*0.47))
    elif k=='lie':
        p(steps(0.35,0.08,0.12),0);p(slide(0.35,0.2),E('open',0.22))
        E('hush',end('k4',0.05));E('glad',vt('s2',-0.05));p(sparkle(0.09),end('s2',-0.2))
        E('wide',vt('n4',-0.12));p(whoosh(0.4,0.1),ev['wide']);p(ping(0.11),E('chip',vt('n4',1.5)))
        for q in range(3): p(snore(0.05),ev['wide']+0.5+q*1.3)
        p(bird(0.03),ev['wide']+0.8)
    elif k=='menu':
        p(bird(0.03),0.3)
        E('m0',end('k6',0.12));E('m1',vt('k7',-0.45));n=12;ev['n']=n;d=(ev['m1']-ev['m0'])/n
        for q in range(n): p(whoosh(0.13,0.1),ev['m0']+q*d);p(tapw(0.14),ev['m0']+q*d+0.08)
        p(sad(0.1),ev['m1'])
        E('bowls',end('k8',0.05)-0.25);p(thud(0.2),ev['bowls']);p(ding(0.14),ev['bowls']+0.12)
        E('chip2',ev['bowls']+0.1)
    elif k=='rebel':
        E('blade',0.0);p(unsheathe(0.42,1.15),0.02);p(ting(0.12),0.72);p(filt(rumble(1.4,0.12),'lowpass',200),0)
        E('crash',1.3);p(crash(0.6),1.3);p(armyrun(0.9,0.12),1.35)
        for t0 in[1.3,1.95,2.6,3.25]: p(bigdrum(0.28),t0)
        p(fire(T,0.03),1.3)
        E('kingcu',vt('k9',-0.2));E('lead',end('k9',0.08));E('droop',vt('r2',-0.35));p(scratchlow(0.12),ev['droop'])
        E('back',end('r2',0.1));p(steps(0.75,0.13,0.07),ev['back'])
        E('door',end('r3',0.05));p(steps(0.4,0.1,0.05),ev['door']);p(slide(0.12,0.4),ev['door']+0.35);p(latch(0.4),E('latch',ev['door']+1.05))
    elif k=='sign':
        p(cricket(T,0.012),0);p(fire(T,0.02),0)
        p(armyrun(1.0,0.14),0.1);E('stop',1.05);p(scratch(0.1),1.0);E('read',1.3);p(popk(0.1),1.35)
        E('turn',vt('n5',0.35));p(steps(2.2,0.12,0.06),ev['turn']);p(ping(0.12),E('chip',vt('n5',1.0)))
        E('inside',vt('n6',-0.1));p(snore(0.07),ev['inside']+0.4);p(snore(0.07),ev['inside']+2.0);p(snore(0.06),ev['inside']+3.6)
        E('end',end('n6',0.1));p(ding(0.13),ev['end'])
    save(b,f'audio/x{si+1}.wav')
def rustlex(dur,vol):
    out=np.zeros(int(dur*SR));t=0
    while t<dur-0.08: place(out,filt(noise(0.06),'bandpass',[900,5000],2)*env(int(0.06*SR),0.004,0.02),t);t+=0.012+rs.random()*0.02
    return out/np.abs(out).max()*vol
def popk(vol=0.12): return sine(900,1800,0.08,0.03,0.001)*vol
def sad(vol=0.1): return np.concatenate([sine(420,390,0.16,0.12),sine(330,250,0.35,0.18)])*vol
def tapw(vol): return thud(vol)
def scratchlow(vol): return sine(500,180,0.4,0.25,0.01)*vol
for si in range(len(SC)):
    ev={};sfx(si,ev);info[si]['ev']=ev
json.dump(info,open('audio/timing.json','w'),ensure_ascii=False,indent=1);json.dump([x['len'] for x in info],open('voice.json','w'))
for i,x in enumerate(info): print(i,x['len'],x['lines'],x['ev'])
print('total',round(sum(x['len']+0.25 for x in info)+0.3,2))
