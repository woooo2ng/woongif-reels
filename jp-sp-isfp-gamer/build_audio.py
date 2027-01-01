# ISFP 롤 프로게이머편 — 장면별 음성 + 효과음(BGM 없음) + audio/timing.json
from audiolib import *
SC=[
 [('n1',0.08),('c1',0.1),('y1',0.1),('y2',0.3),('c2',0.6),('y3',0.3)],
 [('u1',0.75),('y4',0.15),('u2',0.5),('y5',0.15),('u3',0.45),('y6',0.25),('y7',0.3),('u4',0.4),('y8',0.2),('n2',0.25)],
 [('d1',1.75),('y9',0.35),('n3',1.0)],
 [('y10',0.35),('t1',0.02),('k1',-0.42),('k2',-0.5),('y11',0.45),('t2',0.18),('y12',0.5)],
 [('p1',0.95),('z1',0.45),('z2',0.04),('z3',0.4),('z4',0.25),('p2',0.04),('z5',0.04),('n4',0.35)],
]
KEY=['pick','cannon','art','baron','win']
POST=[0.45,0.35,0.5,1.0,2.0]
SPEED={'n1':1.12,'n2':1.2,'n3':1.2,'n4':1.18,'c1':1.12,'z1':1.15,'z3':1.12,'y10':1.05,'y11':1.0,'y12':1.0,'y6':1.0,'z5':1.08,'t2':1.0,'u3':1.0}
INNER=('y2','y7','y9','z1','z2','z4')
TARGET=0.115
def loadv(name):
    sp=SPEED.get(name,1.05)
    raw=subprocess.check_output(['ffmpeg','-loglevel','error','-i',f'lines/{name}.wav','-af',f'atempo={sp}','-f','f32le','-ac','1','-ar',str(SR),'-'])
    x=np.frombuffer(raw,np.float32).copy()
    a=np.where(np.abs(x)>0.006)[0]; x=x[max(0,a[0]-1200):a[-1]+6000]
    fr=int(0.03*SR); r=np.array([np.sqrt(np.mean(x[i*fr:(i+1)*fr]**2)) for i in range(len(x)//fr)]); act=np.sqrt(np.mean(r[r>r.max()*0.15]**2))
    g=TARGET/act
    if name in('c1','c2','d1','t1','k1','k2'): g*=1.2
    if name in('y10','y11','y12'): g*=0.72
    if name=='z1': g*=1.1
    x=x*g; pk=np.abs(x).max()
    if pk>0.9: x=np.tanh(x/pk*1.3)/np.tanh(1.3)*0.9
    if name in INNER:
        G=[(0.045,0.28),(0.09,0.18),(0.15,0.1)] if name!='z1' else [(0.07,0.3),(0.15,0.2),(0.26,0.12)]
        y=np.concatenate([x,np.zeros(int(0.3*SR))])
        for d,gg in G: k=int(d*SR); y[k:k+len(x)]+=x*gg
        x=y
    n=min(len(x),int(0.05*SR)); x[-n:]*=np.linspace(1,0,n); return x
info=[]
for si,lines in enumerate(SC):
    t=0;starts={};xs=[];envs={};m=0
    for name,gap in lines:
        x=loadv(name);t+=gap;st=t;t+=len(x)/SR;m=max(m,t)
        starts[name]=[round(st,3),round(len(x)/SR,3)];xs.append((x,st))
        fr=SR//30;n=len(x)//fr;r=np.array([np.sqrt(np.mean(x[i*fr:(i+1)*fr]**2)) for i in range(n)])
        ref=np.percentile(r,90)+1e-6;e=np.clip((r/ref-0.12)/0.88,0,1);e=np.convolve(e,[0.25,0.5,0.25],'same');envs[name]=[round(float(v),2) for v in e]
    T=m+POST[si];v=np.zeros(int(T*SR)+1)
    for x,st in xs: place(v,x,st)
    save(v,f'audio/v{si+1}.wav');info.append({'len':round(T,3),'lines':starts,'env':envs})
# ---------- 전용 소리 ----------
def crowd(dur,vol=0.05,cheer=0):  # 관중 웅성·환호
    n=int(dur*SR);x=np.zeros(n);t=np.arange(n)/SR
    for f,b,g in[(480,140,1),(900,220,.8),(1500,300,.45),(2600,500,.25*(1+cheer))]:
        y=filt(rs.standard_normal(n),'bandpass',[f-b,f+b],2);y/=np.abs(y).max()+1e-9
        x+=y*g*(0.75+0.25*np.sin(2*np.pi*(0.7+f/2000)*t+f))
    return x/(np.abs(x).max()+1e-9)*vol
def roar(dur,vol=0.2,a=0.15):
    x=crowd(dur,1,2);t=np.arange(len(x))/SR;return x*np.minimum(1,t/a)*np.exp(-np.maximum(0,t-dur*0.45)/(dur*0.28))*vol
def beep(f=880,vol=0.12,d=0.09): x=sine(f,f,d,0.05);return (x+0.3*sine(2*f,2*f,d,0.04))*vol
def mclick(vol=0.4):
    x=np.zeros(int(0.12*SR));c=filt(noise(0.012),'bandpass',[1500,7000],2)*env(int(0.012*SR),0.0002,0.003);place(x,c,0);place(x,c*0.8,0.055);return x/np.abs(x).max()*vol
def keys(dur,vol=0.06,rate=0.09):
    x=np.zeros(int(dur*SR));t=0
    while t<dur-0.05: place(x,mclick(0.6+0.4*rs.random()),t);t+=rate*(0.6+rs.random())
    return x*vol
def coin(vol=0.2): x=np.zeros(int(0.5*SR));place(x,sine(1568,1568,0.08,0.05)*0.7,0);place(x,sine(2093,2093,0.35,0.12),0.07);return x*vol
def bonk(vol=0.6):
    x=thud(1.0)*1.2;x=np.concatenate([x,np.zeros(int(0.3*SR))]);place(x,sine(420,170,0.18,0.05,0.001)*0.8,0);place(x,filt(noise(0.08),'bandpass',[700,3000],2)*env(int(0.08*SR),0.0005,0.015)*0.5,0);return x/np.abs(x).max()*vol
def flashs(vol=0.3): x=np.zeros(int(0.5*SR));place(x,whoosh(0.22,0.6),0);place(x,sine(900,2600,0.25,0.12)*0.5,0);return x*vol
def zap(vol=0.18): return (sine(1700,300,0.22,0.09,0.001)+0.3*filt(noise(0.22),'highpass',2000)*env(int(0.22*SR),0.001,0.05))*vol
def birds(vol=0.05): return chirp(vol)
def popk(vol=0.12): return sine(900,1800,0.08,0.03,0.001)*vol
def sad(vol=0.1): return np.concatenate([sine(420,390,0.16,0.12),sine(330,250,0.35,0.18)])*vol
def confet(vol=0.4): x=np.zeros(int(0.9*SR));place(x,boom(0.35)[:int(0.5*SR)],0);place(x,filt(noise(0.7),'highpass',3500)*env(int(0.7*SR),0.002,0.18)*0.25,0.02);return x/np.abs(x).max()*vol
def applause(dur,vol=0.14):
    x=np.zeros(int(dur*SR));n=int(dur*150)
    for _ in range(n):
        c=filt(noise(0.02),'bandpass',[900,4500],2)*env(int(0.02*SR),0.0004,0.005);place(x,c*(0.3+0.7*rs.random()),rs.random()*(dur-0.03))
    t=np.arange(len(x))/SR;x*=np.minimum(1,t/0.3)*np.minimum(1,(dur-t)/0.5);return x/np.abs(x).max()*vol
LEAD=0.1
def sfx(si,ev):
    T=info[si]['len']+0.25+(0.3 if si==len(SC)-1 else 0);L=info[si]['lines']
    vt=lambda n,k=0:LEAD+L[n][0]+k;end=lambda n,k=0:LEAD+L[n][0]+L[n][1]+k
    b=np.zeros(int(T*SR));k=KEY[si];p=lambda x,t:place(b,x,max(0,t));E=lambda n,v:ev.__setitem__(n,round(max(0,v),3)) or ev[n]
    if k=='pick':
        E('look',vt('y2',-0.12));E('click',end('y2',-0.12));E('swipe',vt('y2',0.95));E('hush',ev['click']+0.3)
        p(roar(2.2,0.16,0.03),0);p(crowd(ev['click']+0.35,0.035),0);p(boom(0.3),0)
        t0=ev['click'];ev['count']=[]
        tt=t0-0.05
        while tt>0: ev['count'].append(round(tt,3));tt-=(t0+0.0)/10
        ev['count']=ev['count'][::-1]
        for i,q in enumerate(ev['count']): p(beep(880 if i<7 else 1175,0.09 if i<7 else 0.13),q)
        E('coach',vt('c1',-0.08));p(keys(ev['coach']-0.4,0.05),0.4)
        p(whoosh(0.35,0.1),ev['look']);p(whoosh(0.3,0.12),ev['swipe']);p(sparkle(0.14),ev['swipe']+0.2)
        p(mclick(0.5),ev['click']);p(ding(0.12),ev['click']+0.05)
        E('c2',vt('c2',-0.08));E('sheep',vt('y3',-0.1));p(ping(0.11),E('chip',vt('y3',0.15)));p(popk(0.08),ev['sheep'])
    elif k=='cannon':
        p(birds(0.03),0.2);p(wind(T,0.01),0)
        for i,u in enumerate(['u1','u2','u3']):
            q=E(f'hit{i}',vt(u,-0.22));p(tapw(0.4),q);p(coin(0.16),q+0.06);p(popk(0.08),q)
        for q in range(3): p(keys(0.5,0.04),0.1+q*2)
        for i,y in enumerate(['y4','y5','y6']): p(ping(0.09,1500-i*220),E(f'cnt{i}',vt(y,0.1)))
        E('inner',vt('y7',-0.12));E('leave',vt('u4',-0.5));p(steps(end('n2')-ev['leave'],0.24,0.07),ev['leave'])
        p(sad(0.08),ev['leave']+0.05);p(popk(0.09),E('zero',vt('n2',0.5)));p(birds(0.035),vt('n2',1.2))
    elif k=='art':
        p(rumble(1.8,0.1),0);p(birds(0.03),0)
        E('amb',0.35);p(whoosh(0.3,0.2),0.3);p(ting(0.1),0.32);ev['dg']=[0.62,0.95,1.28]
        for q in ev['dg']: p(zap(0.16),q-0.12);p(whoosh(0.2,0.22),q)
        E('cast',vt('d1',-0.12));p(roar(end('d1')-ev['cast']+0.7,0.22),ev['cast'])
        E('face',vt('y9',-0.28));p(heartbeat(1.4,130,0.15),ev['face']);p(sparkle(0.11),vt('y9',0.35));p(whoosh(0.2,0.08),ev['face'])
        E('game',end('y9',0.02));p(flashs(0.4),E('flash',ev['game']+0.3));p(bonk(0.6),E('bonk',ev['flash']+0.1))
        p(steps(0.4,0.12,0.04),ev['bonk']+0.3);p(popk(0.1),E('q',ev['bonk']+0.45));p(popk(0.09),ev['q']+0.12);p(popk(0.08),ev['q']+0.24)
        p(ping(0.12),E('chip',vt('n3',1.55)))
    elif k=='baron':
        p(crowd(T,0.022),0);p(heartbeat(1.9,110,0.2),0.05);p(popk(0.09),E('memo',vt('y10',1.45)))
        E('yell',vt('t1',-0.04));p(boom(0.22),ev['yell']);p(keys(end('k2')-ev['yell'],0.05),ev['yell']);p(boom(0.16),vt('k1'));p(boom(0.16),vt('k2'))
        E('quiet',end('k2',0.12));E('turn',vt('t2',-0.12));p(whoosh(0.2,0.12),ev['turn']);E('giveup',vt('y12',-0.15))
        E('chip',end('y12',0.0));p(ping(0.12),ev['chip']);p(sad(0.1),ev['chip']+0.15)
    elif k=='win':
        p(confet(0.4),0.02);p(confet(0.25),0.35);p(roar(2.6,0.2,0.05),0)
        E('mic',vt('p1',-0.15));p(whoosh(0.2,0.1),ev['mic'])
        E('dream',vt('z1',-0.25));p(sparkle(0.14),ev['dream']);p(thud(0.4),ev['dream']+0.05);p(applause(end('z1')-ev['dream']-1.9,0.08),ev['dream']+2.0);p(roar(1.6,0.1),vt('z1',5.0))
        p(crowd(ev['dream'],0.03),0)
        E('ok',vt('z2',-0.08));E('real',vt('z3',-0.42));p(scratch(0.3),ev['real']);p(heartbeat(end('z3')-ev['real'],140,0.13),ev['real']+0.35)
        E('fail',vt('z4',-0.12));p(sad(0.12),ev['fail']);E('q2',vt('p2',-0.12));E('ans',vt('z5',-0.03));p(ding(0.14),ev['ans'])
        p(ping(0.12),E('chip',vt('z3',2.0)));E('walk',vt('n4',-0.25));p(steps(3.0,0.26,0.07),ev['walk']);p(roar(2.2,0.1,0.3),ev['walk']);p(applause(2.2,0.08),ev['walk'])
        E('end',end('n4',0.08));p(ding(0.13),ev['end'])
    save(b,f'audio/x{si+1}.wav')
def tapw(vol): return thud(vol)
for si in range(len(SC)):
    ev={};sfx(si,ev);info[si]['ev']=ev
json.dump(info,open('audio/timing.json','w'),ensure_ascii=False,indent=1);json.dump([x['len'] for x in info],open('voice.json','w'))
for i,x in enumerate(info): print(i,x['len'],x['lines'],x['ev'])
print('total',round(sum(x['len']+0.25 for x in info)+0.3,2))
