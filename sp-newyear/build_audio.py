# 내레이션 + 동작에 맞춘 효과음 (BGM 없음)
import json,numpy as np,subprocess
from fx_base import SR,env,tone,bp,click,swoosh,ping,sparkle,steps,thud,rs,gasp
V=json.load(open('voice.json'));n=[round((v+.25+(1 if i==len(V)-1 else 0))*30) for i,v in enumerate(V)]
st=[sum(n[:i])/30 for i in range(len(n))];TOT=sum(n)/30
voice=np.zeros(int((TOT+3)*SR));out=np.zeros_like(voice)
def put(x,t,b=out): i=int(t*SR);b[i:i+len(x)]+=x
def load(p): return np.frombuffer(subprocess.check_output(['ffmpeg','-loglevel','error','-i',p,'-f','f32le','-ac','1','-ar',str(SR),'-']),np.float32)
for i in range(18): put(load(f'audio/v{i}.wav'),st[i]+.1,voice)
def pop_(v=.13): k=int(.12*SR);t=np.arange(k)/SR;return np.sin(2*np.pi*(500+900*t/.12)*t)*env(k,.002,.04)*v
def down(v=.12): k=int(.4*SR);t=np.arange(k)/SR;return np.sin(2*np.pi*(520*t-380*t*t))*env(k,.005,.16)*v
def rip(v=.1): k=int(.28*SR);t=np.linspace(0,1,k);return bp(rs.standard_normal(k),900,7000)*np.minimum(1,t*25)*(1-t)**1.3*(.6+.4*np.sign(np.sin(t*190)))*v*3
def tada(v=.07):
    o=np.zeros(int(.9*SR))
    for a,fs in((0,(523,659,784)),(.13,(784,1046,1318))):
        for f in fs: x=tone(f,.6,.2,v);i=int(a*SR);o[i:i+len(x)]+=x
    return o
F=dict(zip(range(1,17),[.44,.42,.42,.68,.42,.44,.42,.40,.44,.40,.40,.56,.42,.50,.42,.44]))
D=lambda i:V[i]+.25-.35
def T(i,f=0,d=0): return st[i]+.2+f*D(i)+d
B=lambda i,d=0:T(i,F[i],d)
put(pop_(.18),0);put(sparkle(.06),.15);put(swoosh(.08,.5,300,2500),st[1]-.6)
for i in range(1,17):
    if i>1: put(swoosh(.06,.3,500,3000),st[i])
    put(rip(),B(i));put(pop_(),T(i,0,.08) if i not in(12,) else T(i,.3,.1))
W={1:.25,2:.2,3:.2,4:.15,5:.55,6:.2,7:.2,8:.25,9:.35,10:.1,11:.85,12:.15,13:.15,14:.1,15:.2,16:.75}
for i,d in W.items(): put(pop_(),B(i,d))
CH={3:.7,4:.05,5:.3,6:.6,7:.6,8:.05,9:.1,13:.6}
for i,d in CH.items(): put(ping(.09),B(i,d+.02))
put(thud(.25),B(1,.05));put(down(.1),B(2,.75));put(thud(.35),T(4,.33));put(pop_(),T(4,.33))
for k in range(5): put(thud(.22),B(5,.12+k*.08))
for k in range(16): put(click(.07),B(6,.15)+k*.095)
k=int(1.5*SR);t=np.linspace(0,1,k);put(bp(rs.standard_normal(k),3500,9000)*np.minimum(1,t*8)*np.minimum(1,(1-t)*4)*.03,B(7,.1))
put(down(.1),B(9,.7));put(thud(.25),B(9,.22));put(ping(.14),T(10,.66));put(pop_(.16),T(10,.66))
for k in range(5): put(tone(1500+k*120,.1,.04,.1),B(11,.15+k*.1))
for k in range(4): put(click(.1),T(12,0,.1)+k*.16)
put(thud(.3),T(12,.3));put(sparkle(.06),B(13,.1));put(gasp(.14),B(14,.1));put(pop_(),B(14,.55));put(steps(4,.2,.08),B(15,.3));put(tada(),B(16,.12));put(pop_(),T(16,.21))
put(swoosh(.07,.6,300,2500),st[17]);put(pop_(.16),st[17]+.25);put(sparkle(.08),st[17]+.5)
mix=(voice+out)[:int(TOT*SR)];mix.astype(np.float32).tofile('/tmp/m.f32')
subprocess.run(['ffmpeg','-y','-loglevel','error','-f','f32le','-ar',str(SR),'-ac','1','-i','/tmp/m.f32','-af',f'loudnorm=I=-14:TP=-1.5:LRA=11,afade=t=out:st={TOT-0.4:.3f}:d=0.4','-ac','2','-c:a','aac','-b:a','192k','-ar','48000','voice.m4a'],check=True)
q=lambda x:round(float(20*np.log10(np.sqrt(np.mean(x**2))+1e-9)),1)
print('길이',TOT,'음성',q(voice),'효과음',q(out),'장면 경계 음성',[q(voice[int((st[i+1]-.05)*SR):int(st[i+1]*SR)]) for i in range(17)])
open('list.txt','w').write(''.join(f"file 'out/scene_{i}.mp4'\n" for i in range(18)))
